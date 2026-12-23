// Enregistrement (recording-utils.js) : chaque dictée garde son propre audio, même lancée pendant
// que la précédente est encore en transcription, et ne laisse aucun enregistreur allumé.
/* global chrome */
import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { doNothing, flush, loadScripts, setupEnv } from './helpers/env.mjs';
import { KEYS } from './helpers/fixtures.mjs';

const env = setupEnv({ browser: 'chrome' });
const recorders = [];
const transcriptions = [];
const banners = [];
let micRequests = [];

/** Enregistreur piloté par le test : `record` livre un morceau, `stop` déclenche `onstop` */
class FakeMediaRecorder {
    static isTypeSupported = () => true;
    state = 'inactive';
    constructor(stream) {
        this.stream = stream;
        recorders.push(this);
    }
    /** Commence l'enregistrement */
    start() {
        this.state = 'recording';
    }
    /** Livre un morceau d'audio */
    record(data) {
        this.ondataavailable({ data: new Blob([data]) });
    }
    /** Termine l'enregistrement */
    stop() {
        this.state = 'inactive';
        this.onstop();
    }
}

/** Flux micro réduit à une piste, qui retient si elle a été libérée */
function fakeStream() {
    const track = { readyState: 'live', stop: () => (track.readyState = 'ended') };
    return { active: true, getTracks: () => [track] };
}

globalThis.MediaRecorder = FakeMediaRecorder;
globalThis.navigator.mediaDevices = {
    getUserMedia: () => new Promise((resolve) => micRequests.push(() => resolve(fakeStream()))),
};
globalThis.BabelFishAIConstants = { MESSAGE_TYPES: { ERROR: 'error' } };
globalThis.BabelFishAIUtils = {
    i18n: { getMessage: (key) => key },
    focus: { restoreFocusAndSelection: doNothing },
    api: {
        getApiKey: () => Promise.resolve(KEYS.openai),
        resolveApiConfig: () => Promise.resolve({ apiKey: KEYS.openai }),
        transcribeAudio: (blob) =>
            new Promise((resolve) => transcriptions.push({ blob, answer: resolve })),
    },
};
globalThis.BabelFishAI = {
    ui: {
        showBanner: (text) => banners.push(text),
        hideBanner: () => banners.push(null),
        showTranscription: doNothing,
        handleError: doNothing,
    },
};
await loadScripts(['src/utils/error-utils.js', 'src/utils/recording-utils.js']);
const { recording } = globalThis.BabelFishAIUtils;

/** Démarre une dictée et accorde le micro */
async function start() {
    const started = recording.startRecording();
    await flush();
    for (const grant of micRequests.splice(0)) grant();
    await started;
    return recorders.at(-1);
}

/** Actions envoyées au background depuis un point du journal des appels */
const sentActions = (from) =>
    env.calls
        .slice(from)
        .filter((call) => call.api === 'runtime.sendMessage')
        .map((call) => call.args[0].action);

beforeEach(() => {
    for (const list of [recorders, transcriptions, banners]) list.length = 0;
    micRequests = [];
});

test('une dictée lancée pendant la transcription de la précédente garde son début', async () => {
    const first = await start();
    first.record('A1');
    recording.stopRecording();
    await flush();
    // Micro libéré dès la fin de la dictée, sans attendre sa transcription
    assert.equal(first.stream.getTracks()[0].readyState, 'ended');

    const second = await start();
    second.record('B1');
    const from = env.calls.length;
    transcriptions[0].answer('texte A');
    await flush();
    // La fin de la première ne touche ni à l'état, ni à l'icône, ni au bandeau de la seconde
    assert.equal(recording.isCurrentlyRecording(), true);
    assert.deepEqual(sentActions(from), []);
    assert.equal(banners.at(-1), 'bannerRecording');

    second.record('B2');
    assert.equal(recording.stopRecording(), true);
    await flush();
    assert.equal(await transcriptions[1].blob.text(), 'B1B2');
    transcriptions[1].answer('texte B');
    await flush();
    assert.deepEqual(
        recorders.map(({ state, stream }) => [state, stream.getTracks()[0].readyState]),
        [
            ['inactive', 'ended'],
            ['inactive', 'ended'],
        ],
    );
    assert.deepEqual(sentActions(from), ['recordingStopped']);
    assert.equal(banners.at(-1), null);
});

test('un second appui avant l’accès au micro ne lance pas un autre enregistreur', async () => {
    const presses = [recording.startRecording(), recording.startRecording()];
    await flush();
    for (const grant of micRequests.splice(0)) grant();
    assert.deepEqual(await Promise.all(presses), [true, false]);
    assert.equal(recorders.length, 1);
    recording.cancelRecording();
});

test('une dictée annulée n’est pas transcrite, et la suivante l’est', async () => {
    (await start()).record('A1');
    const from = env.calls.length;
    assert.equal(recording.cancelRecording(), true);
    await flush();
    assert.equal(transcriptions.length, 0);
    assert.deepEqual(sentActions(from), ['recordingStopped']);

    (await start()).record('B1');
    recording.stopRecording();
    await flush();
    assert.equal(await transcriptions[0].blob.text(), 'B1');
    transcriptions[0].answer('texte B');
    await flush();
});

test('une dictée aboutit même si le background ne répond pas', async (t) => {
    // Une promesse rejetée que rien ne rattrape ferait échouer ce test
    t.mock.method(chrome.runtime, 'sendMessage', () =>
        Promise.reject(new Error('Could not establish connection')),
    );
    (await start()).record('A1');
    recording.stopRecording();
    await flush();
    transcriptions[0].answer('texte A');
    await flush();
    assert.equal(recording.isCurrentlyRecording(), false);
    assert.equal(banners.at(-1), null);
});
