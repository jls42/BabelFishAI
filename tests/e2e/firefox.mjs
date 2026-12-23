// Pilote Firefox, par geckodriver : copie de l'extension avec son manifest Firefox, vraie action de
// la barre d'outils, vrai gestionnaire du menu contextuel. Firefox n'accepte pas de fichier à la
// place du micro : un script ajouté à la copie rejoue la voix dans le flux que reçoit l'extension.
/* global ChromeUtils, Services, WebExtensionPolicy -- fonctions exécutées dans Firefox */
import { execFileSync, spawn } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { PAGE, sleep, waitFor } from './common.mjs';

const ADDON_ID = 'babelfishai@jls42.org';
// Un Firefox en snap ne lit que ses propres dossiers
const SNAP_HOME = path.join(os.homedir(), 'snap/firefox/common');

const FIREFOX_OPTIONS = {
    args: ['-headless'],
    ...(process.env.FIREFOX_PATH && { binary: process.env.FIREFOX_PATH }),
    prefs: {
        'devtools.console.stdout.content': true,
        'media.autoplay.default': 0,
        'media.autoplay.blocking_policy': 0,
        'media.volume_scale': '0.0',
    },
};

/** Client WebDriver réduit aux commandes utilisées */
class WebDriver {
    constructor(port) {
        this.base = `http://127.0.0.1:${port}`;
    }

    /** Envoie une commande à geckodriver et rend sa réponse */
    async send(method, command, body) {
        const response = await fetch(`${this.base}${command}`, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: body && JSON.stringify(body),
        });
        const { value } = await response.json();
        if (value?.error) throw new Error(`${command} : ${value.error} ${value.message}`);
        return value;
    }

    /** Commande de la session */
    post(command, body = {}) {
        return this.send('POST', `/session/${this.id}${command}`, body);
    }

    /** Lecture de la session */
    get(command) {
        return this.send('GET', `/session/${this.id}${command}`);
    }

    /** Exécute une fonction dans la page affichée ; une promesse est attendue */
    run(script, ...args) {
        return this.post('/execute/sync', { script: `return (${script})(...arguments);`, args });
    }

    /** Exécute une fonction dans l'interface de Firefox */
    async runInBrowser(script, ...args) {
        await this.post('/moz/context', { context: 'chrome' });
        try {
            return await this.run(script, ...args);
        } finally {
            await this.post('/moz/context', { context: 'content' });
        }
    }
}

// Remplace le micro dans le monde des content scripts, avant que l'extension ne s'en serve
const FAKE_MICROPHONE = (audio) => {
    navigator.mediaDevices.getUserMedia = async () => {
        const player = new Audio(audio);
        await player.play();
        return player.mozCaptureStream();
    };
};

/** Clique sur l'icône de l'extension, depuis l'interface de Firefox */
const CLICK_ICON = async (addonId) => {
    const { ExtensionParent } = ChromeUtils.importESModule(
        'resource://gre/modules/ExtensionParent.sys.mjs',
    );
    const { extension } = WebExtensionPolicy.getByID(addonId);
    const action = ExtensionParent.apiManager.global.browserActionFor(extension);
    await action.triggerAction(Services.wm.getMostRecentWindow('navigator:browser'));
};

// Depuis la page d'options, qui a accès au stockage et à la page de fond
const SAVE_SETTINGS = (json) => {
    const page = window.wrappedJSObject ?? window;
    return page.browser.storage.sync.set(page.JSON.parse(json));
};
/** Efface les réglages, dont la clé */
const CLEAR_SETTINGS = () => (window.wrappedJSObject ?? window).browser.storage.sync.clear();
/** Choisit une entrée du menu contextuel de la page de test */
const CLICK_MENU = async (json) => {
    const page = window.wrappedJSObject ?? window;
    const background = await page.browser.runtime.getBackgroundPage();
    // Sans la permission `tabs`, l'adresse d'un onglet est illisible : la page de test est le
    // dernier onglet créé
    const tabs = await page.browser.tabs.query({});
    const last = [...tabs].sort((a, b) => b.id - a.id)[0];
    await background.handleContextMenuClick(page.JSON.parse(json), last);
};

/**
 * Copie l'extension avec son manifest Firefox et le faux micro
 * @returns {string} Archive, en base64
 */
function packExtension({ root, work, wav }) {
    const copy = path.join(work, 'extension');
    for (const folder of ['src', 'images', '_locales']) {
        fs.cpSync(path.join(root, folder), path.join(copy, folder), { recursive: true });
    }
    const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.firefox.json'), 'utf8'));
    manifest.content_scripts[0].js.unshift('voice.js');
    fs.writeFileSync(path.join(copy, 'manifest.json'), JSON.stringify(manifest));
    const audio = `data:audio/wav;base64,${wav.toString('base64')}`;
    fs.writeFileSync(
        path.join(copy, 'voice.js'),
        `(${FAKE_MICROPHONE})(${JSON.stringify(audio)});`,
    );
    execFileSync('zip', ['-q', '-r', '../extension.zip', '.'], { cwd: copy });
    return fs.readFileSync(path.join(work, 'extension.zip')).toString('base64');
}

/** @returns {Promise<number>} Port libre */
async function freePort() {
    const server = net.createServer().listen(0, '127.0.0.1');
    await once(server, 'listening');
    const { port } = server.address();
    server.close();
    return port;
}

/** Arrête un programme et ceux qu'il a lancés, s'ils tournent encore */
function killGroup(pid) {
    try {
        process.kill(-pid, 'SIGKILL');
    } catch (error) {
        if (error.code !== 'ESRCH') throw error;
    }
}

/**
 * Lance geckodriver et une session Firefox sans fenêtre
 * @param {string} work - Dossier du profil
 * @returns {Promise<{driver: WebDriver, stop: Function, output: string[]}>}
 */
async function startSession(work) {
    const port = await freePort();
    const args = ['--port', String(port), '--websocket-port', '0', '--allow-system-access'];
    const gecko = spawn(process.env.GECKODRIVER_PATH ?? 'geckodriver', args, {
        env: { ...process.env, TMPDIR: work },
        detached: true, // Groupe à part : l'arrêter arrête aussi Firefox
        stdio: ['ignore', 'pipe', 'pipe'],
    });
    const output = [];
    for (const stream of [gecko.stdout, gecko.stderr]) {
        stream.on('data', (chunk) => output.push(...String(chunk).split('\n')));
    }
    const driver = new WebDriver(port);
    /** @returns {Promise<boolean>} true quand geckodriver répond */
    const ready = () =>
        driver.send('GET', '/status').then(
            () => true,
            () => false,
        );
    if (!(await waitFor(ready, 15000))) throw new Error('geckodriver ne répond pas');
    const { sessionId } = await driver.send('POST', '/session', {
        capabilities: { alwaysMatch: { 'moz:firefoxOptions': FIREFOX_OPTIONS } },
    });
    driver.id = sessionId;
    return { driver, output, stop: () => killGroup(gecko.pid) };
}

/**
 * Lance Firefox avec l'extension, la page de test et la voix
 * @param {{root: string, url: string, wav: Buffer}} options
 * @returns {Promise<Object>} Pilote : `set`, `click`, `menu`, `page`, `errors`, `close`
 */
export async function openFirefox({ root, url, wav }) {
    const home = fs.existsSync(SNAP_HOME) ? SNAP_HOME : os.tmpdir();
    const work = fs.mkdtempSync(path.join(home, 'babelfishai-e2e-'));
    const { driver, output, stop } = await startSession(work);
    /** Arrête Firefox et supprime son profil */
    const remove = () => {
        stop();
        fs.rmSync(work, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 });
    };
    process.once('exit', remove);
    const tabs = {};
    /** Fait une action dans un onglet */
    const inTab = async (name, action) => {
        await driver.post('/window', { handle: tabs[name] });
        return action();
    };
    const close = async () => {
        // Réglages effacés avant la fermeture : la clé ne reste pas dans le profil
        try {
            if (tabs.options) await inTab('options', () => driver.run(CLEAR_SETTINGS));
            await driver.send('DELETE', `/session/${driver.id}`);
        } finally {
            await sleep(500);
            remove();
        }
    };
    try {
        await driver.post('/moz/addon/install', {
            addon: packExtension({ root, work, wav }),
            temporary: true,
        });
        tabs.options = await waitFor(() => findOptionsTab(driver), 15000);
        await sleep(500);
        tabs.page = (await driver.post('/window/new', { type: 'tab' })).handle;
        await inTab('page', () => driver.post('/url', { url }));
    } catch (error) {
        await close();
        throw error;
    }
    return {
        get errors() {
            // Le reste vient de Firefox lui-même
            return output.filter(
                (line) => /console\.error/.test(line) && line.includes('moz-extension://'),
            );
        },
        page: (name) => inTab('page', () => driver.run(`function ${PAGE[name]}`)),
        click: () => inTab('page', () => driver.runInBrowser(CLICK_ICON, ADDON_ID)),
        set: (settings) =>
            inTab('options', () => driver.run(SAVE_SETTINGS, JSON.stringify(settings))),
        menu: async (menuItemId, selectionText) => {
            const info = JSON.stringify({ menuItemId, selectionText });
            await inTab('options', () => driver.run(CLICK_MENU, info));
        },
        close,
    };
}

/** @returns {Promise<string|undefined>} Onglet de la page d'options, ouverte à l'installation */
async function findOptionsTab(driver) {
    for (const handle of await driver.get('/window/handles')) {
        await driver.post('/window', { handle });
        if ((await driver.get('/url')).includes('/options.html')) return handle;
    }
    return undefined;
}
