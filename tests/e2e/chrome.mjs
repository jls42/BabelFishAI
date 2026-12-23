// Pilote Chrome : l'extension telle qu'elle est dans l'arbre testé, le vrai clic sur son icône et
// une voix enregistrée à la place du micro.
/* global chrome, handleContextMenuClick -- fonctions exécutées dans le service worker */
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { PAGE, sleep } from './common.mjs';

/**
 * Lance Chrome avec l'extension, la page de test et la voix
 * @param {Object} options
 * @param {string} options.root - Dossier de l'extension
 * @param {string} options.url - Page de test
 * @param {Buffer} options.wav - Voix rejouée par le micro factice
 * @param {string[]} options.hosts - Seuls hôtes joignables, en plus de la machine
 * @returns {Promise<Object>} Pilote : `set`, `click`, `menu`, `page`, `errors`, `close`
 */
export async function openChrome({ root, url, wav, hosts }) {
    // `require` suit NODE_PATH, que `import` ignore : puppeteer-core s'installe hors du dépôt
    const puppeteer = createRequire(import.meta.url)('puppeteer-core');
    // Le profil contiendra la clé : en mémoire vive si possible, et supprimé à la fermeture
    const profile = fs.mkdtempSync(
        path.join(process.env.XDG_RUNTIME_DIR ?? os.tmpdir(), 'babelfishai-e2e-'),
    );
    const voice = path.join(profile, 'voice.wav');
    fs.writeFileSync(voice, wav);
    const reachable = ['localhost', '127.0.0.1', ...hosts].map((host) => `, EXCLUDE ${host}`);
    const browser = await puppeteer.default.launch({
        executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome',
        pipe: true,
        handleSIGINT: false, // voice.mjs s'en charge, pour supprimer aussi le profil
        handleSIGTERM: false,
        enableExtensions: true,
        userDataDir: profile,
        args: [
            '--no-first-run',
            '--use-fake-ui-for-media-stream',
            '--use-fake-device-for-media-stream',
            `--use-file-for-fake-audio-capture=${voice}`,
            `--host-resolver-rules=MAP * ~NOTFOUND ${reachable.join(' ')}`,
        ],
    });
    // Chrome écrit encore un instant dans son profil après sa fermeture, d'où les reprises
    const removeProfile = () =>
        fs.rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 });
    // Essai interrompu : ni navigateur oublié, ni clé restée sur le disque
    process.once('exit', () => {
        browser.process()?.kill('SIGKILL');
        removeProfile();
    });
    /** Ferme Chrome et supprime son profil */
    const close = async () => {
        await browser.close();
        await sleep(300);
        removeProfile();
    };
    try {
        return { ...(await prepare(browser, { root, url })), close };
    } catch (error) {
        await close();
        throw error;
    }
}

/**
 * Installe l'extension et ouvre la page de test
 * @param {Object} browser - Navigateur de puppeteer
 * @param {{root: string, url: string}} options
 * @returns {Promise<Object>} Pilote, sans `close`
 */
async function prepare(browser, { root, url }) {
    const id = await browser.installExtension(root);
    const target = await browser.waitForTarget(
        (candidate) => candidate.type() === 'service_worker' && candidate.url().includes(id),
    );
    const worker = await target.worker();
    // La page d'options s'ouvre après les migrations de l'installation, dans l'onglet vide : l'ouvrir
    // plus tard remplacerait la page de test
    await browser.waitForTarget((candidate) => candidate.url().includes('/options.html'));
    await sleep(500);
    const extension = (await browser.extensions()).get(id);
    const page = await browser.newPage();
    const errors = [];
    page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text());
    });
    await page.goto(url);
    await page.bringToFront();
    return {
        errors,
        page: (name) => page.evaluate(PAGE[name]),
        click: () => page.triggerExtensionAction(extension),
        set: (settings) => worker.evaluate((values) => chrome.storage.sync.set(values), settings),
        menu: (menuItemId, selectionText) =>
            worker.evaluate(
                async (info, address) => {
                    const [tab] = await chrome.tabs.query({ url: `${address}*` });
                    await handleContextMenuClick(info, tab);
                },
                { menuItemId, selectionText },
                url,
            ),
    };
}
