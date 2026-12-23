// Langue de l'interface à la première utilisation (i18n.js) : celle du navigateur, dont le code
// porte souvent une région (« en-US ») que les dossiers de _locales n'ont pas.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { loadScripts, ROOT, setupEnv } from './helpers/env.mjs';

for (const [browser, locale] of [
    ['en-US', 'en'],
    ['pt-BR', 'pt'],
    ['zh-CN', 'zh'],
    ['de', 'de'],
]) {
    test(`un navigateur en « ${browser} » affiche l'interface en « ${locale} »`, async () => {
        setupEnv({ uiLanguage: browser });
        globalThis.document = { title: '', querySelectorAll: () => [] };
        await loadScripts(['src/utils/i18n.js'], { fresh: true });
        const { i18n } = globalThis.BabelFishAIUtils;
        await i18n.init();
        const file = path.join(ROOT, '_locales', locale, 'messages.json');
        const { bannerRecording } = JSON.parse(fs.readFileSync(file, 'utf8'));
        assert.equal(i18n.getMessage('bannerRecording'), bannerRecording.message);
    });
}
