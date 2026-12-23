// Outils partagés par les deux pilotes de navigateur (chrome.mjs, firefox.mjs).
import { once } from 'node:events';
import fs from 'node:fs';
import http from 'node:http';
import { fileURLToPath } from 'node:url';

const WAV_HEADER = 44; // En-tête des fichiers de voices/ : PCM 16 bits, mono, sans autre bloc
const WAV_RATE = 16000;

/** @returns {Promise<void>} Tenue après `ms` millisecondes */
export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Attend qu'une lecture rende une valeur vraie
 * @param {Function} read - Lecture, relancée jusqu'au délai
 * @param {number} timeout - Délai en ms
 * @returns {Promise<*>} La valeur, ou la dernière lue si le délai est dépassé
 */
export async function waitFor(read, timeout) {
    const end = Date.now() + timeout;
    let value = await read();
    while (!value && Date.now() < end) {
        await sleep(100);
        value = await read();
    }
    return value;
}

/**
 * Voix de test entourée de silence : le micro factice rejoue le fichier en boucle, et une dictée ne
 * doit entendre la phrase qu'une fois
 * @param {string} name - Fichier de voices/, sans extension
 * @returns {{wav: Buffer, duration: number}} Le fichier complété, et la durée de la phrase en ms
 */
export function loadVoice(name) {
    const file = fs.readFileSync(fileURLToPath(new URL(`voices/${name}.wav`, import.meta.url)));
    const speech = file.subarray(WAV_HEADER);
    /** @returns {Buffer} Silence de la durée demandée */
    const silence = (seconds) => Buffer.alloc(seconds * WAV_RATE * 2);
    const data = Buffer.concat([silence(0.5), speech, silence(12)]);
    const header = Buffer.from(file.subarray(0, WAV_HEADER));
    header.writeUInt32LE(WAV_HEADER - 8 + data.length, 4);
    header.writeUInt32LE(data.length, 40);
    return {
        wav: Buffer.concat([header, data]),
        duration: 500 + (speech.length / 2 / WAV_RATE) * 1000,
    };
}

/**
 * Page de test : un champ de saisie, et une CSP qui oblige Firefox à passer par le proxy
 * @returns {Promise<{url: string, close: Function}>}
 */
export async function servePage() {
    const server = http.createServer((_request, response) => {
        response.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8',
            'Content-Security-Policy': "connect-src 'self'",
        });
        response.end('<!doctype html><title>Essai</title><textarea id="field"></textarea>');
    });
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    return {
        url: `http://localhost:${server.address().port}/`,
        close: () => server.close(),
    };
}

// Fonctions exécutées dans la page de test, sous les deux navigateurs
export const PAGE = {
    /** Vide le champ, y remet le curseur et retire les boîtes de résultat */
    reset() {
        const field = document.getElementById('field');
        for (const box of document.querySelectorAll('.whisper-content')) box.remove();
        field.value = '';
        field.focus();
    },
    /** @returns {string} Texte inséré dans le champ, sinon celui de la dernière boîte */
    result() {
        const boxes = [...document.querySelectorAll('.whisper-content')];
        return (
            document.getElementById('field').value.trim() || boxes.at(-1)?.textContent.trim() || ''
        );
    },
    /** @returns {string} Texte du bandeau s'il est affiché */
    banner() {
        const banner = document.querySelector('.whisper-status-banner');
        const shown = banner && getComputedStyle(banner).display !== 'none';
        return shown ? banner.querySelector('.whisper-status-text').textContent.trim() : '';
    },
};
