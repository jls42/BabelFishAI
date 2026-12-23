// Service worker de l'extension BabelFishAI
/* global chrome, importScripts */

// Importer la définition des langues disponibles
// Note: importScripts n'existe que dans les Service Workers (Chrome).
// Sur Firefox, les scripts sont chargés via le manifest background.scripts.
if (typeof importScripts === 'function') {
    importScripts('utils/languages-data.js'); // skipcq: JS-0103
    // Registre, stockage et adaptateurs des providers, avec lesquels le proxy reconstruit
    // l'authentification des requêtes. Leur absence ne doit pas empêcher le démarrage : le
    // proxy refuse alors les requêtes
    try {
        importScripts(
            'utils/providers.js',
            'utils/provider-store.js',
            'utils/provider-adapters.js',
        );
    } catch (error) {
        console.error(
            'Modules des providers indisponibles dans le service worker :',
            error.message,
        );
    }
} else if (!providerModules()) {
    // Firefox les charge avant ce script, par background.scripts du manifest
    console.error('Modules des providers absents de background.scripts : proxy indisponible.');
}

// Configuration spécifique au service worker
const SERVICE_WORKER_CONFIG = {
    DEBUG: false,
    INIT_DELAY: 500,
};

// Actions spécifiques au menu contextuel
const CONTEXT_MENU_ACTIONS = {
    REPHRASE_SELECTION: 'rephraseSelection',
    TRANSLATE_SELECTION: 'translateSelection',
    CORRECT_SELECTION: 'correctSelection',
};

// Définition des constantes nécessaires pour le service worker
// IMPORTANT: Ces constantes sont dupliquées intentionnellement car le service worker
// n'a pas accès à globalThis.BabelFishAIConstants en raison des limitations des service workers
// de Chrome. Assurez-vous que ces valeurs correspondent à celles définies dans constants.js.
//
// Si vous modifiez ces constantes, vous DEVEZ également mettre à jour leurs équivalents dans constants.js:
// - STATES correspond à globalThis.BabelFishAIConstants.STATES
// - ACTIONS correspond à globalThis.BabelFishAIConstants.ACTIONS
// - BADGES correspond à globalThis.BabelFishAIConstants.BADGES
// - ERRORS est un sous-ensemble de globalThis.BabelFishAIConstants.ERRORS

const STATES = {
    RECORDING: 'recording', // Doit correspondre à globalThis.BabelFishAIConstants.STATES.RECORDING
    STOPPED: 'stopped', // Doit correspondre à globalThis.BabelFishAIConstants.STATES.STOPPED
    ERROR: 'error', // Doit correspondre à globalThis.BabelFishAIConstants.STATES.ERROR
};

const ACTIONS = {
    TOGGLE: 'toggleRecording', // Doit correspondre à globalThis.BabelFishAIConstants.ACTIONS.TOGGLE
    STARTED: 'recordingStarted', // Doit correspondre à globalThis.BabelFishAIConstants.ACTIONS.STARTED
    STOPPED: 'recordingStopped', // Doit correspondre à globalThis.BabelFishAIConstants.ACTIONS.STOPPED
    ERROR: 'recordingError', // Doit correspondre à globalThis.BabelFishAIConstants.ACTIONS.ERROR
};

const BADGES = {
    RECORDING: '', // Doit correspondre à globalThis.BabelFishAIConstants.BADGES.RECORDING (l'enregistrement est signalé par l'icône, voir ACTION_ICONS)
    STOPPED: '', // Doit correspondre à globalThis.BabelFishAIConstants.BADGES.STOPPED
    ERROR: '!', // Doit correspondre à globalThis.BabelFishAIConstants.BADGES.ERROR
};

// Icônes de l'action : celle du manifest, et sa variante avec un petit point rouge pendant
// l'enregistrement. Chemins absolus, car le service worker est dans src/
const ACTION_ICONS = {
    DEFAULT: { 16: '/images/icon16.png', 32: '/images/icon32.png', 48: '/images/icon48.png' },
    RECORDING: {
        16: '/images/icon16-recording.png',
        32: '/images/icon32-recording.png',
        48: '/images/icon48-recording.png',
    },
};

const ERRORS = {
    CONTENT_SCRIPT_INJECTION_ERROR: "Erreur lors de l'injection du content script", // Spécifique au service worker
    NO_ACTIVE_TAB: 'Aucun onglet actif trouvé', // Spécifique au service worker
};

// État global
let isRecording = false;
// État affiché par l'icône, pour qu'un arrêt qui suit une erreur n'efface pas le badge « ! »
let displayedState = STATES.STOPPED;

// Entrée du stockage de session (propriété `recordingTabId`) qui retient l'onglet en cours
// d'enregistrement : s'il se ferme, son content script disparaît sans envoyer l'arrêt
const RECORDING_TAB_ITEM = 'recordingTabId';

/**
 * Log conditionnel pour le débogage
 * @param {...any} args - Arguments à logger
 */
function debug(...args) {
    if (SERVICE_WORKER_CONFIG.DEBUG) {
        console.log('[Background]', ...args); // skipcq: JS-0002 - Debug function, only active when DEBUG=true
    }
}

/**
 * Injecte le content script dans un onglet
 * @param {chrome.tabs.Tab} tab - L'onglet cible
 * @returns {Promise<boolean>} true si l'injection a réussi
 * @throws {Error} Si l'injection échoue
 */
async function injectContentScript(tab) {
    try {
        await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            files: [
                'src/constants.js',
                'src/utils/providers.js',
                'src/utils/ui.js',
                'src/utils/banner-utils.js',
                'src/utils/api-utils.js',
                'src/utils/i18n.js',
                'src/content.js',
            ],
        });
        await chrome.scripting.insertCSS({
            target: { tabId: tab.id },
            files: ['src/styles/content.css'],
        });
        debug('Content script injected successfully');
        return true;
    } catch (error) {
        console.error('Error injecting content script:', error);
        throw new Error(ERRORS.CONTENT_SCRIPT_INJECTION_ERROR);
    }
}

/**
 * Envoie un message au content script, avec injection automatique si nécessaire
 * @param {chrome.tabs.Tab} tab - L'onglet cible
 * @param {Object} message - Le message à envoyer
 * @throws {Error} Si l'envoi du message échoue
 */
async function sendMessageToContentScript(tab, message) {
    try {
        // Tenter d'envoyer le message directement
        await chrome.tabs.sendMessage(tab.id, message);
    } catch (sendError) {
        // Si le content script n'est pas prêt, tenter de l'injecter
        debug('Content script not ready, attempting to inject it:', sendError.message);

        try {
            // Injecter le content script
            const injected = await injectContentScript(tab);

            if (injected) {
                // Attendre un court délai pour que le script s'initialise
                await new Promise((resolve) =>
                    setTimeout(resolve, SERVICE_WORKER_CONFIG.INIT_DELAY),
                );

                // Réessayer d'envoyer le message après l'injection
                await chrome.tabs.sendMessage(tab.id, message);
            }
        } catch (injectError) {
            // Propager l'erreur avec un message clair
            throw new Error(`Failed to send message: ${injectError.message}`);
        }
    }
}

/**
 * Met à jour l'état de l'enregistrement et l'interface utilisateur correspondante
 * @param {string} state - Le nouvel état ('recording', 'stopped', 'error')
 * @param {string} [errorMessage] - Le message d'erreur optionnel
 */
function updateRecordingState(state, errorMessage = '') {
    // Configuration pour chaque état
    const stateConfig = {
        [STATES.RECORDING]: {
            isRecording: true,
            icon: ACTION_ICONS.RECORDING,
            badgeText: BADGES.RECORDING,
            badgeColor: '#FF0000',
        },
        [STATES.STOPPED]: {
            isRecording: false,
            icon: ACTION_ICONS.DEFAULT,
            badgeText: BADGES.STOPPED,
            badgeColor: '#808080',
        },
        [STATES.ERROR]: {
            isRecording: false, // En cas d'erreur, on considère que l'enregistrement est arrêté
            icon: ACTION_ICONS.DEFAULT,
            badgeText: BADGES.ERROR,
            badgeColor: '#FF0000',
            logError: true,
        },
    };

    // Vérifier si l'état est valide
    if (!stateConfig[state]) {
        console.error('Unknown state:', state);
        return;
    }

    // Appliquer la configuration pour l'état
    const config = stateConfig[state];

    // Mettre à jour l'état global
    isRecording = config.isRecording;
    displayedState = state;

    // Mettre à jour l'icône et le badge
    chrome.action.setIcon({ path: config.icon });
    chrome.action.setBadgeText({ text: config.badgeText });
    chrome.action.setBadgeBackgroundColor({ color: config.badgeColor });

    // Journaliser l'erreur si nécessaire
    if (config.logError && errorMessage) {
        console.error('BabelFishAI error:', errorMessage);
    }
}

/**
 * Gère les commandes de l'extension (raccourcis clavier)
 * @param {string} command - La commande reçue
 */
async function handleCommand(command) {
    debug('Command received:', command);

    // Ne traiter que la commande _execute_action (raccourci clavier principal)
    if (command !== '_execute_action') {
        debug('Ignoring unknown command:', command);
        return;
    }

    try {
        // Récupérer l'onglet actif
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

        // Vérifier si un onglet actif a été trouvé
        if (!tab) {
            throw new Error(ERRORS.NO_ACTIVE_TAB);
        }

        // Envoyer la commande de basculement au content script
        await sendMessageToContentScript(tab, { action: ACTIONS.TOGGLE });
    } catch (error) {
        console.error('Command handling error:', error);

        // Si aucun enregistrement n'est en cours, on peut ignorer certaines erreurs
        if (!isRecording) {
            console.log('Ignoring command error because no recording is in progress');
            return;
        }

        // Mettre à jour l'état pour indiquer une erreur
        updateRecordingState(STATES.ERROR, error.message);
    }
}

// Note: Les messages du content script sont gérés par handleMessage (unique listener centralisé)

/**
 * Gère le clic sur l'icône de l'extension
 * @param {chrome.tabs.Tab} tab - L'onglet actif lors du clic
 */
async function handleExtensionIconClick(tab) {
    debug('Extension icon clicked!');

    try {
        // Envoyer la commande de basculement au content script
        await sendMessageToContentScript(tab, { action: ACTIONS.TOGGLE });
    } catch (error) {
        console.error('Click handling error:', error);

        // Mettre à jour l'état pour indiquer une erreur
        updateRecordingState(STATES.ERROR, error.message);
    }
}

// Enregistrer le gestionnaire d'événements pour le clic sur l'icône
chrome.action.onClicked.addListener(handleExtensionIconClick);

// Gérer les raccourcis clavier
chrome.commands.onCommand.addListener(handleCommand);

/**
 * URLs par défaut pour la migration (dupliquées depuis constants.js car non accessible dans le service worker)
 */
const DEFAULT_URLS = {
    WHISPER: 'https://api.openai.com/v1/audio/transcriptions',
    GPT: 'https://api.openai.com/v1/chat/completions',
};

/**
 * Migre la configuration existante vers le nouveau schéma multi-provider
 * Cette migration est transparente et préserve la rétrocompatibilité
 * @returns {Promise<void>}
 */
async function migrateToMultiProvider() {
    try {
        // Récupérer la configuration actuelle
        const data = await chrome.storage.sync.get(null);

        // Vérifier si la migration est nécessaire
        if (data.providers) {
            debug('Migration multi-provider déjà effectuée');
            return;
        }

        debug('Début de la migration vers le schéma multi-provider');

        // Détecter si des URLs custom sont configurées (mode LiteLLM)
        const hasCustomTranscriptionUrl = data.apiUrl && data.apiUrl !== DEFAULT_URLS.WHISPER;
        const hasCustomChatUrl =
            data.translationApiUrl && data.translationApiUrl !== DEFAULT_URLS.GPT;
        const hasCustomUrls = hasCustomTranscriptionUrl || hasCustomChatUrl;

        // Créer la nouvelle structure providers
        // Si URLs custom : la clé était pour le proxy, pas pour OpenAI
        const providers = {
            openai: {
                apiKey: hasCustomUrls ? '' : data.apiKey || '',
                enabled: hasCustomUrls ? false : Boolean(data.apiKey),
                transcriptionUrl: '',
                chatUrl: '',
            },
            mistral: {
                apiKey: '',
                enabled: false,
                transcriptionUrl: '',
                chatUrl: '',
            },
        };

        // Ajouter le provider custom seulement si des URLs personnalisées sont détectées
        if (hasCustomUrls) {
            providers.custom = {
                apiKey: data.apiKey || '',
                enabled: Boolean(data.apiKey),
                transcriptionUrl: hasCustomTranscriptionUrl ? data.apiUrl : '',
                chatUrl: hasCustomChatUrl ? data.translationApiUrl : '',
            };
        }

        // Déterminer le provider actif
        const activeProvider = hasCustomUrls ? 'custom' : 'openai';

        // Sauvegarder la nouvelle configuration
        await chrome.storage.sync.set({
            providers,
            transcriptionProvider: activeProvider,
            chatProvider: activeProvider,
        });

        debug('Migration multi-provider terminée avec succès', {
            hasApiKey: Boolean(data.apiKey),
            hasCustomUrls,
            activeProvider,
        });
    } catch (error) {
        console.error('Erreur lors de la migration multi-provider:', error);
    }
}

/**
 * Modèles retirés de la liste (src/utils/providers.js) et leur remplaçant, par réglage sauvegardé.
 * OpenAI : remplaçants officiels (https://developers.openai.com/api/docs/deprecations.md)
 * - gpt-4.1-nano : arrêt de l'API le 2026-10-23 (remplaçant officiel gpt-5.6-luna, retiré à son
 *   tour : gpt-6-luna, son successeur)
 * - gpt-4o, gpt-4o-mini, gpt-4.1 et gpt-4.1-mini : arrêt le 2027-01-14
 * - whisper-1, gpt-4o-transcribe et gpt-4o-mini-transcribe : arrêt le 2027-02-26
 * - gpt-5.4-nano : arrêt le 2027-04-01
 * - gpt-5.4, gpt-5.6-luna, gpt-5.6-terra et gpt-5.6-sol : aucun arrêt annoncé, mais plus chers que
 *   des modèles plus récents (https://developers.openai.com/api/docs/pricing.md, 2026-12-23).
 *   Comme ils répondent encore, `customModels` garde celui que l'utilisateur a rajouté lui-même
 * Mistral (https://docs.mistral.ai/models) :
 * - Codestral s'arrête le 2026-12-31 sans remplaçant indiqué, le modèle par défaut prend sa place
 * - Mistral Medium s'arrête le 2027-04-30, remplacé par Mistral Large 4
 * Rien pour Custom : un proxy LiteLLM peut associer ces noms de modèles à d'autres backends.
 * Rien pour Gemini : son seul modèle retiré, celui de la dictée, laisse la place au modèle par
 * défaut (resolveModel, api-utils.js).
 */
const RETIRED_MODELS = [
    {
        providerId: 'openai',
        setting: 'selectedChatModel',
        replacements: new Map([
            ['gpt-4.1-nano', 'gpt-6-luna'],
            ['gpt-4o', 'gpt-6-luna'],
            ['gpt-4o-mini', 'gpt-6-luna'],
            ['gpt-4.1', 'gpt-6-luna'],
            ['gpt-4.1-mini', 'gpt-6-luna'],
            ['gpt-5.4-nano', 'gpt-6-luna'],
        ]),
    },
    {
        providerId: 'openai',
        setting: 'selectedChatModel',
        customModels: 'chatModels',
        replacements: new Map([
            ['gpt-5.4', 'gpt-6.2-sol'],
            ['gpt-5.6-luna', 'gpt-6-luna'],
            ['gpt-5.6-terra', 'gpt-6.1-terra'],
            ['gpt-5.6-sol', 'gpt-6.2-sol'],
        ]),
    },
    {
        providerId: 'openai',
        setting: 'selectedTranscriptionModel',
        replacements: new Map([
            ['whisper-1', 'gpt-transcribe'],
            ['gpt-4o-transcribe', 'gpt-transcribe'],
            ['gpt-4o-mini-transcribe', 'gpt-transcribe'],
        ]),
    },
    {
        providerId: 'mistral',
        setting: 'selectedChatModel',
        replacements: new Map([
            ['codestral-latest', 'mistral-small-latest'],
            ['mistral-medium-latest', 'mistral-large-latest'],
        ]),
    },
];

/**
 * Remplaçant du modèle enregistré, ou undefined s'il n'a pas été retiré ou s'il est à garder
 * @param {Object|undefined} config - Configuration du provider
 * @param {Object} retired - Entrée de RETIRED_MODELS
 * @returns {string|undefined}
 */
function replacementFor(config, { setting, customModels, replacements }) {
    // eslint-disable-next-line security/detect-object-injection -- setting vient de RETIRED_MODELS
    const selectedModel = config?.[setting];
    // eslint-disable-next-line security/detect-object-injection -- customModels vient de RETIRED_MODELS
    const addedModels = customModels ? config?.[customModels] : [];
    if (Array.isArray(addedModels) && addedModels.includes(selectedModel)) return undefined;
    return replacements.get(selectedModel);
}

/**
 * Remplace les modèles sauvegardés qui ont été retirés de la liste de leur provider.
 * @returns {Promise<void>}
 */
async function migrateRetiredModels() {
    try {
        const { providers } = await chrome.storage.sync.get('providers');
        let migrated = false;
        for (const retired of RETIRED_MODELS) {
            const { providerId, setting } = retired;
            // eslint-disable-next-line security/detect-object-injection -- providerId vient de RETIRED_MODELS
            const config = providers?.[providerId];
            const replacement = replacementFor(config, retired);
            if (replacement) {
                // eslint-disable-next-line security/detect-object-injection -- setting vient de RETIRED_MODELS
                debug(`Modèle retiré migré (${providerId}) : ${config[setting]} -> ${replacement}`);
                // eslint-disable-next-line security/detect-object-injection -- setting vient de RETIRED_MODELS
                config[setting] = replacement;
                migrated = true;
            }
        }
        if (!migrated) return;

        await chrome.storage.sync.set({ providers });
    } catch (error) {
        console.error('Erreur lors de la migration des modèles retirés:', error);
    }
}

// Raccourci prioritaire (Firefox uniquement) : sur certains sites, l'éditeur de la page
// intercepte la combinaison du raccourci et Firefox ne l'exécute plus (bug Mozilla 1555620).
// src/shortcut-guard.js, déclaré dans content_scripts de manifest.firefox.json sur les pages
// web HTTP(S) et WebSocket (moindre privilège, sans file://, ftp:// ni data:), réserve cette
// combinaison à l'extension. Firefox accorde l'accès aux sites à l'installation et
// l'utilisateur peut le retirer depuis la page des options.

/**
 * Indique si le navigateur est Firefox. Dupliqué depuis api-utils.js car le background
 * Firefox (scripts classiques) ne charge pas ce module.
 * @returns {boolean} true si Firefox
 */
function isFirefoxBrowser() {
    return typeof navigator !== 'undefined' && navigator.userAgent.includes('Firefox');
}

/**
 * Copie le raccourci actuel de l'action dans storage.local pour src/shortcut-guard.js,
 * qui n'a pas accès à l'API commands.
 * @returns {Promise<void>}
 */
async function syncExecuteActionShortcut() {
    try {
        const commands = await chrome.commands.getAll();
        const action = commands.find((command) => command.name === '_execute_action');
        await chrome.storage.local.set({ executeActionShortcut: action?.shortcut ?? '' });
    } catch (error) {
        console.error('Erreur lors de la lecture du raccourci clavier:', error);
    }
}

/**
 * Gère les événements d'installation ou de mise à jour de l'extension
 * @param {Object} details - Détails de l'événement d'installation
 */
async function handleExtensionInstalled(details) {
    debug(`Extension ${details.reason} event detected`);

    // Effectuer la migration multi-provider si nécessaire
    await migrateToMultiProvider();

    // Remplacer les modèles retirés de la liste dans les réglages sauvegardés
    await migrateRetiredModels();

    // Firefox : publier le raccourci courant pour le raccourci prioritaire
    if (isFirefoxBrowser()) {
        await syncExecuteActionShortcut();
    }

    // Ouvrir la page des options uniquement lors de l'installation initiale
    if (details.reason === 'install') {
        debug('Opening options page for first-time setup');
        chrome.runtime.openOptionsPage();
    }
}

// Enregistrer le gestionnaire d'événements pour l'installation
chrome.runtime.onInstalled.addListener(handleExtensionInstalled);

// Firefox : tenir à jour le raccourci lu par le raccourci prioritaire, au démarrage et quand
// l'utilisateur le modifie (commands.onChanged n'existe qu'à partir de Firefox 115)
if (isFirefoxBrowser()) {
    chrome.runtime.onStartup.addListener(syncExecuteActionShortcut);
    chrome.commands.onChanged?.addListener(syncExecuteActionShortcut);
}

/**
 * Récupère la liste des langues disponibles pour la traduction
 * @returns {Array} Liste des langues disponibles
 */
function getTargetLanguageOptions() {
    // Utiliser la liste centralisée, si disponible
    return (
        globalThis.AVAILABLE_LANGUAGES || [
            { value: 'en', text: 'English (en)' },
            { value: 'fr', text: 'Français (fr)' },
            { value: 'es', text: 'Español (es)' },
            { value: 'pt', text: 'Português (pt)' },
            { value: 'zh', text: '中文 (zh)' },
            { value: 'hi', text: 'हिंदी (hi)' },
            { value: 'ar', text: 'العربية (ar)' },
            { value: 'it', text: 'Italiano (it)' },
            { value: 'de', text: 'Deutsch (de)' },
            { value: 'sv', text: 'Svenska (sv)' },
            { value: 'pl', text: 'Polski (pl)' },
            { value: 'nl', text: 'Nederlands (nl)' },
            { value: 'ro', text: 'Română (ro)' },
            { value: 'ja', text: '日本語 (ja)' },
            { value: 'ko', text: '한국어 (ko)' },
        ]
    );
}

/**
 * Crée un menu contextuel en silencant les erreurs "duplicate id" qui peuvent
 * survenir si createContextMenus est invoquée en concurrence (event reload
 * dev mode qui fire onInstalled deux fois).
 * @param {Object} props - Propriétés du menu (id, title, contexts...)
 */
function createContextMenuSafe(props) {
    chrome.contextMenus.create(props, () => {
        if (chrome.runtime.lastError) {
            debug('contextMenu create ignored:', chrome.runtime.lastError.message);
        }
    });
}

/**
 * Crée les menus contextuels de l'extension
 */
function createContextMenus() {
    // Vérifier si les menus contextuels existent déjà et les supprimer
    chrome.contextMenus.removeAll(() => {
        // Créer le menu contextuel pour la reformulation
        createContextMenuSafe({
            id: CONTEXT_MENU_ACTIONS.REPHRASE_SELECTION,
            title: chrome.i18n.getMessage('contextMenuRephrase') || 'Rephrase selection',
            contexts: ['selection'],
        });

        // Créer le menu contextuel pour la correction orthographique
        createContextMenuSafe({
            id: CONTEXT_MENU_ACTIONS.CORRECT_SELECTION,
            title: chrome.i18n.getMessage('contextMenuCorrect') || 'Correct spelling',
            contexts: ['selection'],
        });

        // Créer le menu parent pour la traduction
        createContextMenuSafe({
            id: 'translateMenu',
            title: chrome.i18n.getMessage('contextMenuTranslate') || 'Translate selection',
            contexts: ['selection'],
        });

        // Ajouter les langues comme sous-menus
        const languages = getTargetLanguageOptions();
        languages.forEach((lang) => {
            createContextMenuSafe({
                id: `${CONTEXT_MENU_ACTIONS.TRANSLATE_SELECTION}_${lang.value}`,
                parentId: 'translateMenu',
                title: lang.text,
                contexts: ['selection'],
            });
        });
    });
}

/**
 * Gère les clics sur les menus contextuels
 * @param {Object} info - Informations sur le clic
 * @param {Object} tab - L'onglet actif
 */
async function handleContextMenuClick(info, tab) {
    debug('Context menu clicked:', info.menuItemId);

    // Récupérer le texte sélectionné
    const selectedText = info.selectionText;

    if (!selectedText) {
        return; // Sortir si aucun texte n'est sélectionné
    }

    try {
        // Cas 1: Option de reformulation
        if (info.menuItemId === CONTEXT_MENU_ACTIONS.REPHRASE_SELECTION) {
            // Envoyer le texte sélectionné au content script pour reformulation
            await sendMessageToContentScript(tab, {
                action: CONTEXT_MENU_ACTIONS.REPHRASE_SELECTION,
                text: selectedText,
            });
        }
        // Cas 2: Option de correction orthographique
        else if (info.menuItemId === CONTEXT_MENU_ACTIONS.CORRECT_SELECTION) {
            // Envoyer le texte sélectionné au content script pour correction
            await sendMessageToContentScript(tab, {
                action: CONTEXT_MENU_ACTIONS.CORRECT_SELECTION,
                text: selectedText,
            });
        }
        // Cas 3: Option de traduction avec langue spécifique
        else if (
            typeof info.menuItemId === 'string' &&
            info.menuItemId.startsWith(`${CONTEXT_MENU_ACTIONS.TRANSLATE_SELECTION}_`)
        ) {
            // Extraire le code de langue du menuItemId (format: translateSelection_fr)
            const targetLanguage = info.menuItemId.split('_').pop();

            if (targetLanguage) {
                // Envoyer le texte sélectionné au content script pour traduction avec langue cible spécifique
                await sendMessageToContentScript(tab, {
                    action: CONTEXT_MENU_ACTIONS.TRANSLATE_SELECTION,
                    text: selectedText,
                    targetLanguage,
                });
            }
        }
    } catch (error) {
        console.error('Error handling context menu click:', error);

        // Mettre à jour l'état pour indiquer une erreur
        updateRecordingState(STATES.ERROR, error.message);
    }
}

// Créer les menus contextuels uniquement à l'installation/mise à jour.
// Les menus contextuels Chrome/Firefox sont persistants entre sessions du
// navigateur, donc onStartup est superflu et causait des "duplicate id" au
// reload dev mode (deux listeners firaient createContextMenus en concurrence
// avant que removeAll() de l'un n'ait fini, cf. bug pré-existant 9a780854).
chrome.runtime.onInstalled.addListener(createContextMenus);

// Écouter les clics sur les menus contextuels
chrome.contextMenus.onClicked.addListener(handleContextMenuClick);

/**
 * Décode une chaîne Base64 en Blob
 * @param {Object} field - Champ contenant les données Base64
 * @returns {Blob} Le Blob reconstruit
 */
function decodeBase64ToBlob(field) {
    const byteCharacters = atob(field.data);
    const byteNumbers = new Array(byteCharacters.length);
    // charCodeAt est approprié ici car Base64 décodé produit des octets 0-255 (ASCII)
    for (let i = 0; i < byteCharacters.length; i++) {
        // eslint-disable-next-line security/detect-object-injection -- i is a controlled loop index
        byteNumbers[i] = byteCharacters.charCodeAt(i); // NOSONAR skipcq: JS-0242
    }
    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: field.type });
}

/**
 * Reconstruit un FormData depuis les champs sérialisés
 * @param {Array} formDataFields - Tableau de champs sérialisés
 * @returns {FormData} Le FormData reconstruit
 */
function reconstructFormData(formDataFields) {
    const formData = new FormData();
    for (const field of formDataFields) {
        if (field.isFile) {
            const blob = decodeBase64ToBlob(field);
            formData.append(field.name, blob, field.filename);
        } else {
            formData.append(field.name, field.value);
        }
    }
    return formData;
}

/**
 * Capture les headers de la réponse dans un objet simple
 * @param {Response} response - La réponse fetch
 * @returns {Object} Les headers capturés
 */
function captureResponseHeaders(response) {
    const headers = {};
    response.headers.forEach((value, key) => {
        // eslint-disable-next-line security/detect-object-injection -- key from browser's Headers API
        headers[key] = value; // NOSONAR
    });
    return headers;
}

/**
 * Modules des providers chargés avec le background (registre, stockage, adaptateurs)
 * @returns {{store: Object, registry: Object, adapters: Object}|null} null s'il en manque un
 */
function providerModules() {
    const store = globalThis.BabelFishAIProviderStore;
    const registry = globalThis.BabelFishAIProviders;
    const adapters = globalThis.BabelFishAIProviderAdapters;
    return store && registry && adapters ? { store, registry, adapters } : null;
}

// Refus du proxy, par cause (erreur renvoyée au content script)
const PROXY_REFUSALS = Object.freeze({
    modules: {
        error: 'Modules des providers indisponibles dans le background : requête refusée.',
        errorName: 'ProviderModulesError',
    },
    check: {
        error: 'Vérification de la requête impossible dans le background : requête refusée.',
        errorName: 'ProxyCheckError',
    },
    provider: {
        error: 'Provider ou clé API non reconnus côté background (defense-in-depth).',
        errorName: 'ProviderNotAllowedError',
    },
    url: {
        error: 'URL non autorisée côté background (defense-in-depth).',
        errorName: 'UrlNotAllowedError',
    },
});

/**
 * Clé du provider annoncé par une requête du proxy, si le stockage le résout bien pour ce
 * service, avec une clé, et si l'URL vise une origine configurée pour lui
 * @param {Object} store - BabelFishAIProviderStore
 * @param {Object} data - Données lues dans storage.sync
 * @param {Object} request - providerId, service et url de la requête
 * @returns {{key: string}|{refusal: Object}} La clé, ou la cause du refus (PROXY_REFUSALS)
 */
function keyForProxiedRequest(store, data, { providerId, service, url }) {
    const resolved = store.resolveProvider(data, service);
    const key = store.resolveKey(data, resolved);
    if (resolved.providerId !== providerId || !key) return { refusal: PROXY_REFUSALS.provider };
    if (!store.isUrlAllowedForProvider(data, providerId, url)) {
        return { refusal: PROXY_REFUSALS.url };
    }
    return { key };
}

/**
 * Authentification décrite par le registre pour ce service
 * @param {Object} registry - BabelFishAIProviders
 * @param {string} providerId
 * @param {string} service
 * @returns {{header: string, scheme?: string}}
 */
function serviceAuth(registry, providerId, service) {
    return (registry.getService(providerId, service) ?? registry.DEFAULT_SERVICE).auth;
}

/**
 * Entête d'authentification d'une requête du proxy, reconstruit depuis le stockage :
 * défense en profondeur (F7) contre un content script compromis, qui ne peut choisir ni la
 * clé ni l'hôte. Le provider annoncé doit être celui que le stockage résout pour le service
 * et avoir une clé, et l'URL doit viser une origine configurée pour lui
 * @param {Object} request - url, providerId et service de la requête
 * @returns {Promise<{header: Object, redirect: string}|{refusal: Object}>} L'entête et la
 *   politique de redirection, ou la cause du refus (PROXY_REFUSALS)
 */
async function resolveProxyAuth({ url, providerId, service }) {
    const modules = providerModules();
    if (!modules) return { refusal: PROXY_REFUSALS.modules };
    try {
        const data = await chrome.storage.sync.get(modules.store.resolutionDefaults());
        const checked = keyForProxiedRequest(modules.store, data, { providerId, service, url });
        if (checked.refusal) return checked;
        const auth = serviceAuth(modules.registry, providerId, service);
        return {
            header: modules.adapters.authHeaders(auth, checked.key),
            redirect: modules.adapters.redirectPolicy(auth),
        };
    } catch (error) {
        // Stockage illisible, ou message que la vérification ne sait pas lire
        console.error('resolveProxyAuth:', error.message);
        return { refusal: PROXY_REFUSALS.check };
    }
}

/**
 * Récupère le body brut de la réponse sans tenter de parser. Le parsing JSON
 * est délégué au caller (fakeResponse.json côté content script) pour coller
 * au vrai comportement Fetch — `Response.json()` parse toujours le body,
 * indépendamment du Content-Type. Cela évite tout bug silencieux où un body
 * non-JSON (HTML d'erreur, "Service unavailable" en text/plain, body vide)
 * serait passé tel quel au responseProcessor (cf. F2 et ses régressions
 * heuristiques successives).
 *
 * @param {Response} response - La réponse fetch déjà reçue
 * @returns {Promise<{rawText:string, contentType:string}>}
 */
async function safeParseResponseBody(response) {
    const contentType = response.headers.get('content-type') || '';
    try {
        const rawText = await response.text();
        return { rawText, contentType };
    } catch {
        // Body illisible (abort mid-stream, etc.). On garde rawText vide
        // pour que le caller continue d'utiliser status/headers, et .json()
        // rejettera proprement avec SyntaxError sur input vide.
        return { rawText: '', contentType };
    }
}

/**
 * Proxy fetch pour contourner les restrictions CSP sur Firefox
 * Le background script n'est pas soumis aux CSP des pages web
 * @param {Object} request - La requête à effectuer
 * @returns {Promise<Object>} Le résultat de la requête
 */
async function proxyFetch(request) {
    const { url, options, formDataFields } = request;

    // F7 : revérifier côté background même si le content script a déjà vérifié — defense
    // in depth contre un content script compromis. L'entête d'authentification est
    // reconstruit ici depuis le stockage ; celui du content script est ignoré.
    const auth = await resolveProxyAuth(request);
    if (auth.refusal) {
        return { success: false, ...auth.refusal };
    }

    try {
        // Entêtes reçus sans aucun entête d'authentification, derrière celui reconstruit ; la
        // politique de redirection vient du registre, jamais du message
        const fetchOptions = {
            ...options,
            headers: providerModules().adapters.requestHeaders(options?.headers, auth.header),
            redirect: auth.redirect,
        };

        // Si on a des champs FormData (pour l'upload audio)
        if (formDataFields) {
            fetchOptions.body = reconstructFormData(formDataFields);
            // Ne pas définir Content-Type pour FormData (le navigateur doit le faire
            // lui-même pour inclure le boundary). Filtrage case-insensitive via
            // Object.entries/fromEntries pour éviter un `delete` à clé dynamique
            // (règle Codacy "no dynamic delete").
            fetchOptions.headers = Object.fromEntries(
                Object.entries(fetchOptions.headers).filter(
                    ([name]) => name.toLowerCase() !== 'content-type',
                ),
            );
        }

        // URL provient de l'extension elle-même (api-utils.js), pas d'entrée utilisateur arbitraire
        // eslint-disable-next-line security/detect-non-literal-fs-filename -- URL from extension's API config
        const response = await fetch(url, fetchOptions); // NOSONAR

        // F1/F2 : capturer status/headers AVANT le parse du body. On transporte
        // le rawText brut et on délègue le JSON.parse au fakeResponse.json()
        // côté caller, pour coller au vrai comportement Fetch (parse toujours,
        // rejette sur invalide).
        const { rawText, contentType } = await safeParseResponseBody(response);

        return {
            success: true,
            status: response.status,
            statusText: response.statusText,
            headers: captureResponseHeaders(response),
            rawText,
            contentType,
        };
    } catch (error) {
        // Vraie erreur réseau (fetch a échoué avant d'obtenir une réponse)
        return {
            success: false,
            error: error.message,
            errorName: error.name,
        };
    }
}

/**
 * Retient l'onglet qui enregistre, dans le stockage de session qui survit à l'arrêt du
 * service worker, pour pouvoir effacer le badge si cet onglet se ferme pendant l'enregistrement
 * @param {string} action - Action d'état reçue du content script
 * @param {number} [tabId] - Onglet qui a envoyé le message
 * @returns {Promise<void>}
 */
async function rememberRecordingTab(action, tabId) {
    try {
        if (action === ACTIONS.STARTED && Number.isInteger(tabId)) {
            await chrome.storage.session?.set({ recordingTabId: tabId });
        } else {
            await chrome.storage.session?.remove(RECORDING_TAB_ITEM);
        }
    } catch (error) {
        console.error('Recording tab tracking error:', error.message);
    }
}

/**
 * Efface le badge d'enregistrement quand l'onglet qui enregistrait est fermé
 * @param {number} tabId - L'onglet fermé
 * @returns {Promise<void>}
 */
async function clearBadgeIfRecordingTabClosed(tabId) {
    try {
        const { recordingTabId } = (await chrome.storage.session?.get(RECORDING_TAB_ITEM)) ?? {};
        if (recordingTabId !== tabId) return;
        await chrome.storage.session.remove(RECORDING_TAB_ITEM);
        updateRecordingState(STATES.STOPPED);
    } catch (error) {
        console.error('Badge cleanup error:', error.message);
    }
}

/**
 * Applique à l'icône l'état annoncé par le content script. Après une erreur, le content script
 * envoie aussi l'arrêt (nettoyage de l'enregistrement) : le badge « ! » reste alors affiché
 * jusqu'au prochain démarrage, au lieu de disparaître aussitôt
 * @param {string} state - État annoncé
 * @param {string} errorMessage - Message d'erreur éventuel
 */
function applyAnnouncedState(state, errorMessage) {
    if (state === STATES.STOPPED && displayedState === STATES.ERROR) return;
    updateRecordingState(state, errorMessage);
}

/**
 * Gère tous les messages du content script (listener centralisé unique)
 * @param {Object} message - Le message reçu
 * @param {Object} sender - L'expéditeur du message (son onglet sert au suivi du badge)
 * @param {Function} sendResponse - Fonction de réponse
 * @returns {boolean} - Indique si la réponse sera envoyée de manière asynchrone
 */
function handleMessage(message, sender, sendResponse) {
    debug('Message received:', message);

    // Mapping des actions d'état aux états correspondants
    const actionStateMap = {
        [ACTIONS.STARTED]: STATES.RECORDING,
        [ACTIONS.STOPPED]: STATES.STOPPED,
        [ACTIONS.ERROR]: STATES.ERROR,
    };

    // Gestion des notifications d'état d'enregistrement
    if (message.action && actionStateMap[message.action]) {
        applyAnnouncedState(
            actionStateMap[message.action],
            message.action === ACTIONS.ERROR ? message.error : '',
        );
        rememberRecordingTab(message.action, sender?.tab?.id); // NOSONAR javascript:S9383 - gère ses erreurs (try/catch interne) : sa promesse ne rejette pas
        sendResponse({});
        return false;
    }

    // Gestion des demandes d'options de langues
    if (message.action === 'getTargetLanguageOptions') {
        const targetLanguageOptions = getTargetLanguageOptions();
        sendResponse({ options: targetLanguageOptions });
        return false;
    }

    // Gestion du proxy fetch pour Firefox (contournement CSP)
    if (message.action === 'proxyFetch') {
        proxyFetch(message.request)
            .then((result) => sendResponse(result))
            .catch((error) => sendResponse({ success: false, error: error.message }));
        return true; // Indique une réponse asynchrone
    }

    // Message non reconnu - répondre quand même pour fermer proprement le port
    sendResponse({});
    return false;
}

// Enregistrer le gestionnaire d'événements pour la réception de messages
chrome.runtime.onMessage.addListener(handleMessage);

// Effacer le badge si l'onglet qui enregistrait est fermé
chrome.tabs.onRemoved.addListener(clearBadgeIfRecordingTabClosed);

debug('Background script started');
