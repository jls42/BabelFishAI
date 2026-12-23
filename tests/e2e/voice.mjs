#!/usr/bin/env node
// Essai réel de l'extension : une voix enregistrée est dictée dans un vrai navigateur, chez chaque
// provider, et les textes obtenus sont contrôlés. Dictée seule, reformulée, traduite, les deux,
// dictées rapprochées, puis les menus corriger, reformuler et traduire.
//
// USAGE
//   MISTRAL_API_KEY=… node tests/e2e/voice.mjs                 # providers dont la clé est fournie
//   node tests/e2e/voice.mjs custom                            # sans clé, sur le serveur factice
//   … node tests/e2e/voice.mjs openai:gpt-6.1-terra mistral    # un autre modèle de texte
//   … node tests/e2e/voice.mjs --firefox gemini                # Firefox au lieu de Chrome
//
// Les appels sont facturés, sauf ceux de « custom ». La clé (OPENAI_API_KEY, MISTRAL_API_KEY,
// GEMINI_API_KEY) reste dans un profil temporaire, supprimé à la fin, et n'est jamais affichée.
// BABELFISH_ROOT essaie l'extension d'un autre dossier. puppeteer-core se trouve par NODE_PATH.
import { spawn } from 'node:child_process';
import path from 'node:path';
import { REPO_ROOT, ROOT } from '../helpers/env.mjs';
import { findDefects, MENUS, VOICES } from './checks.mjs';
import { openChrome } from './chrome.mjs';
import { loadVoice, servePage, sleep, waitFor } from './common.mjs';

const HOSTS = {
    openai: 'api.openai.com',
    mistral: 'api.mistral.ai',
    gemini: 'generativelanguage.googleapis.com',
};
const MOCK_PORT = 8799;
const MOCK_URL = `http://localhost:${MOCK_PORT}/v1`;
// Réponses constantes de scripts/mock-openai-server.py
const MOCK_ANSWERS = {
    dictation: /^Bonjour, ceci est une transcription/,
    text: /^\[serveur local\]/,
};
const ANSWER_TIMEOUT = 25000;
const DICTATIONS = [
    ['dictée', {}, 'fr'],
    ['dictée + reformulation', { enableRephrase: true }, 'fr'],
    ['dictée + traduction', { enableTranslation: true }, 'en'],
    [
        'dictée + reformulation + traduction',
        { enableRephrase: true, enableTranslation: true },
        'en',
    ],
];

// Le serveur factice n'a pas de clé, mais l'extension en exige une
const keyOf = (provider) =>
    provider === 'custom' ? 'factice' : (process.env[`${provider.toUpperCase()}_API_KEY`] ?? '');

/**
 * Réglages d'un seul provider, comme les écrit la page d'options
 * @param {string} provider
 * @param {string} [chatModel] - Modèle de texte, sinon celui par défaut
 * @returns {Object} Contenu de storage.sync
 */
function settingsFor(provider, chatModel) {
    const config = { enabled: true, apiKey: keyOf(provider) };
    if (chatModel) config.selectedChatModel = chatModel;
    const settings = {
        transcriptionProvider: provider,
        chatProvider: provider,
        sourceLanguage: 'auto',
        targetLanguage: 'en',
        providers: Object.fromEntries(
            ['openai', 'mistral', 'custom'].map((id) => [id, { enabled: false, apiKey: '' }]),
        ),
    };
    if (provider === 'gemini') settings['extraProvider.gemini'] = config;
    else settings.providers[provider] = config;
    if (provider === 'custom') {
        config.transcriptionUrl = `${MOCK_URL}/audio/transcriptions`;
        config.chatUrl = `${MOCK_URL}/chat/completions`;
    }
    return settings;
}

/** Une session : un navigateur, un provider, une voix. Chaque étape signale son résultat */
class Session {
    constructor({ driver, provider, voice, duration, report }) {
        Object.assign(this, { driver, provider, voice, duration, report });
    }

    /** Contrôle une réponse et signale ses défauts */
    record(step, answer, expected) {
        const mock = this.provider === 'custom' && MOCK_ANSWERS[expected.kind];
        /** @returns {string[]} Défaut d'une réponse qui n'est pas celle du serveur factice */
        const mockDefects = () => (mock.test(answer) ? [] : ['réponse inattendue']);
        const defects = mock ? mockDefects() : findDefects(answer, expected);
        this.report({ step, answer, defects });
    }

    /** Dit la phrase : clic, attente du bandeau, durée de la voix, clic */
    async speak() {
        await this.driver.click();
        if (!(await waitFor(() => this.driver.page('banner'), 5000))) {
            throw new Error('le bandeau ne s’affiche pas : la dictée n’a pas démarré');
        }
        await sleep(this.duration + 700);
        await this.driver.click();
    }

    /** Attend une condition, ou une erreur dans la console, qui rend l'attente inutile */
    until(condition) {
        const { errors } = this.driver;
        const start = errors.length;
        return waitFor(async () => (await condition()) || errors.length > start, ANSWER_TIMEOUT);
    }

    /** Attend le texte affiché, et le laisse se compléter */
    async answer() {
        await this.until(() => this.driver.page('result'));
        await sleep(300);
        return this.driver.page('result');
    }

    /** Les quatre dictées : seule, reformulée, traduite, les deux */
    async dictations() {
        const { source, ...words } = VOICES[this.voice];
        for (const [step, options, language] of DICTATIONS) {
            await this.driver.set({ enableRephrase: false, enableTranslation: false, ...options });
            await this.driver.page('reset');
            await this.speak();
            const kind = Object.keys(options).length ? 'text' : 'dictation';
            const expected = { source, language, words: words[language], kind };
            this.record(step, await this.answer(), expected);
        }
    }

    /** Une dictée lancée pendant la transcription de la précédente, puis une troisième à part */
    async closeDictations() {
        const { source, fr } = VOICES[this.voice];
        const expected = { source, language: 'fr', words: fr, kind: 'dictation' };
        await this.driver.set({ enableRephrase: false, enableTranslation: false });
        await this.driver.page('reset');
        await this.speak();
        await sleep(200);
        await this.speak();
        const word = this.provider === 'custom' ? 'Bonjour' : fr[0];
        /** @returns {number} Nombre de dictées présentes dans le texte */
        const count = (text) => text.split(word).length - 1;
        /** @returns {Promise<boolean>} true quand les deux dictées sont affichées */
        const both = async () => count(await this.driver.page('result')) >= 2;
        await this.until(both);
        const answer = await this.driver.page('result');
        this.report({
            step: 'deux dictées rapprochées',
            answer,
            defects: (await both()) ? [] : ['une dictée manque'],
        });
        await this.driver.page('reset');
        await this.speak();
        this.record('dictée suivante', await this.answer(), expected);
    }

    /** Les trois menus, sur des textes sélectionnés */
    async menus() {
        for (const { item, ...expected } of MENUS) {
            await this.driver.page('reset');
            await this.driver.menu(item, expected.source);
            const step = `menu ${item} « ${expected.source.slice(0, 28)}… »`;
            this.record(step, await this.answer(), { ...expected, kind: 'text' });
        }
    }
}

/**
 * Joue une session ; chaque résultat part vers `report`
 * @returns {Promise<void>}
 */
async function play({ open, provider, chatModel, voice, report }) {
    const { wav, duration } = loadVoice(voice);
    const page = await servePage();
    const hosts = HOSTS[provider] ? [HOSTS[provider]] : [];
    let driver = null;
    try {
        driver = await open({ root: ROOT, url: page.url, wav, hosts });
        await driver.set(settingsFor(provider, chatModel));
        const session = new Session({ driver, provider, voice, duration, report });
        await session.dictations();
        if (voice === 'question') await session.closeDictations();
        else await session.menus();
        const errors = [...new Set(driver.errors)];
        if (errors.length > 0) {
            report({ step: 'console', answer: errors.join(' | '), defects: ['erreur'] });
        }
    } catch (error) {
        report({ step: 'essai interrompu', answer: error.message, defects: ['erreur'] });
    } finally {
        await driver?.close();
        page.close();
    }
}

/** Affiche un résultat, sans jamais laisser passer une clé */
function print(label, { step, answer, defects }) {
    const keys = [...Object.keys(HOSTS)].map(keyOf).filter(Boolean);
    const safe = keys.reduce((text, key) => text.replaceAll(key, '***'), answer);
    const reason = defects.length > 0 ? `  [${defects.join(', ')}]` : '';
    const mark = defects.length > 0 ? '✖' : '✔';
    console.log(`${mark} ${label} | ${step} → ${JSON.stringify(safe.slice(0, 300))}${reason}`); // skipcq: JS-0002 - script Node, résultat attendu sur la sortie
}

/**
 * Lit la ligne de commande ; sans provider nommé, prend ceux dont la clé est fournie
 * @returns {{firefox: boolean, targets: Array<{provider: string, chatModel: string}>}}
 */
function readArguments() {
    const names = process.argv.slice(2).filter((argument) => argument !== '--firefox');
    const available = ['custom', ...Object.keys(HOSTS).filter(keyOf)];
    const targets = (names.length > 0 ? names : available).map((name) => {
        const [provider, chatModel = ''] = name.split(':');
        return { provider, chatModel };
    });
    for (const { provider } of targets) {
        if (!available.includes(provider)) {
            throw new Error(
                `« ${provider} » : provider inconnu, ou clé absente de l'environnement`,
            );
        }
    }
    return { firefox: process.argv.includes('--firefox'), targets };
}

/** Lance le serveur factice si « custom » est essayé */
async function startMock() {
    const script = path.join(REPO_ROOT, 'scripts/mock-openai-server.py');
    const server = spawn('python3', [script, String(MOCK_PORT)], { stdio: 'ignore' });
    process.once('exit', () => server.kill());
    /** @returns {Promise<boolean>} true quand le serveur répond */
    const answers = () =>
        fetch(MOCK_URL, { method: 'OPTIONS' }).then(
            () => true,
            () => false,
        );
    if (!(await waitFor(answers, 5000))) throw new Error('le serveur factice ne répond pas');
}

/** Joue toutes les sessions en parallèle et sort en erreur au moindre défaut */
async function main() {
    for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => process.exit(1));
    const { firefox, targets } = readArguments();
    const open = firefox ? (await import('./firefox.mjs')).openFirefox : openChrome;
    if (targets.some(({ provider }) => provider === 'custom')) await startMock();
    const results = [];
    const sessions = targets.flatMap((target) => {
        const label = [target.provider, target.chatModel].filter(Boolean).join(':');
        /** Garde et affiche un résultat */
        const report = (result) => {
            results.push(result);
            print(label, result);
        };
        return Object.keys(VOICES).map((voice) => play({ ...target, open, voice, report }));
    });
    await Promise.all(sessions);
    const failed = results.filter(({ defects }) => defects.length > 0).length;
    console.log(`\n${results.length - failed} réussis, ${failed} en échec`); // skipcq: JS-0002 - script Node, résultat attendu sur la sortie
    process.exit(failed > 0 ? 1 : 0);
}

await main();
