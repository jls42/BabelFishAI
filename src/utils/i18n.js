// Utilitaire d'internationalisation pour BabelFishAI
/* global chrome */
globalThis.BabelFishAIUtils = globalThis.BabelFishAIUtils || {};

(function (exports) {
    'use strict';

    let currentLanguage = 'fr';
    let translations = {};

    /**
     * Charge les traductions pour une langue
     * @param {string} lang - Code de la langue
     * @returns {Promise<void>}
     */
    async function loadTranslations(lang) {
        try {
            const response = await fetch(chrome.runtime.getURL(`_locales/${lang}/messages.json`));
            const data = await response.json();
            translations = data;
        } catch (error) {
            console.error(`Failed to load translations for ${lang}:`, error);
            // Fallback to French
            if (lang !== 'fr') {
                await loadTranslations('fr');
            }
        }
    }

    /**
     * Langue du navigateur, sans sa région : les traductions existent pour `en`, pas pour `en-US`
     * @returns {string}
     */
    function browserLanguage() {
        return chrome.i18n.getUILanguage().split('-')[0];
    }

    /**
     * Obtient une chaîne traduite à partir de sa clé
     * @param {string} key - La clé de traduction
     * @param {Object} [substitutions] - Les substitutions à effectuer
     * @returns {string} La chaîne traduite
     */
    function getMessage(key, substitutions = null) {
        const translation = translations[key];
        if (!translation) {
            console.warn(`Missing translation for key: ${key}`);
            return key;
        }

        let message = translation.message;
        if (substitutions) {
            Object.entries(substitutions).forEach(([name, value]) => {
                // Fonction de remplacement : les motifs $&, $' ou $$ d'un texte substitué (un
                // message d'erreur du navigateur par exemple) restent du texte
                message = message.replace(`$${name}$`, () => String(value));
            });
        }
        return message;
    }

    /**
     * Change la langue de l'interface
     * @param {string} lang - Code de la langue ('fr' ou 'en')
     * @returns {Promise<void>}
     */
    async function changeLanguage(lang) {
        await loadTranslations(lang);
        currentLanguage = lang;
        // Remplacer les placeholders dans les messages de traduction
        processTranslationPlaceholders();
        await chrome.storage.sync.set({ interfaceLanguage: lang });
        translatePage();
    }

    /**
     * Traduit tous les éléments avec l'attribut data-i18n
     * @param {HTMLElement} [root=document] - L'élément racine à partir duquel traduire
     */
    function translatePage(root = document) {
        // Traduire le titre de la page
        if (document.title) {
            const titleKey = document.documentElement.dataset.i18nTitle;
            if (titleKey) {
                document.title = getMessage(titleKey);
            }
        }

        // Traduire les éléments avec data-i18n
        const elements = root.querySelectorAll('[data-i18n]');
        elements.forEach((element) => {
            const key = element.dataset.i18n;
            const translated = getMessage(key);
            if (translated) {
                const sanitized = sanitizeHTML(translated);
                const parser = new DOMParser();
                const doc = parser.parseFromString(sanitized, 'text/html');
                const fragment = document.createDocumentFragment();
                doc.body.childNodes.forEach((node) => {
                    fragment.appendChild(node.cloneNode(true));
                });
                element.replaceChildren(fragment);
            }
        });

        // Traduire les placeholders avec data-i18n-placeholder
        const placeholders = root.querySelectorAll('[data-i18n-placeholder]');
        placeholders.forEach((element) => {
            const key = element.dataset.i18nPlaceholder;
            const translated = getMessage(key);
            if (translated) {
                element.placeholder = translated;
            }
        });

        // Traduire les titres avec data-i18n-title
        const titles = root.querySelectorAll('[data-i18n-title]');
        titles.forEach((element) => {
            const key = element.dataset.i18nTitle;
            const translated = getMessage(key);
            if (translated) {
                element.title = translated;
            }
        });

        // Traduire les options des select
        const selects = root.querySelectorAll('select[data-i18n-options]');
        selects.forEach((select) => {
            Array.from(select.options).forEach((option) => {
                const key = option.dataset.i18n;
                if (key) {
                    option.text = getMessage(key);
                }
            });
        });
    }

    /**
     * Traduit dynamiquement un nouvel élément
     * @param {HTMLElement} element - L'élément à traduire
     * @param {string} key - La clé de traduction
     * @param {string} [type='text'] - Le type de traduction ('text', 'placeholder', 'title')
     */
    function translateElement(element, key, type = 'text') {
        const translated = getMessage(key);
        if (translated) {
            switch (type) {
                case 'placeholder':
                    element.placeholder = translated;
                    break;
                case 'title':
                    element.title = translated;
                    break;
                default:
                    element.textContent = translated;
            }
        }
    }

    /**
     * Crée un élément avec traduction
     * @param {string} tag - Le tag HTML
     * @param {string} i18nKey - La clé de traduction
     * @param {Object} [attributes] - Les attributs additionnels
     * @returns {HTMLElement} L'élément créé et traduit
     */
    function createTranslatedElement(tag, i18nKey, attributes = {}) {
        const element = document.createElement(tag);
        const translated = getMessage(i18nKey);
        if (translated) {
            element.textContent = translated;
        }
        Object.entries(attributes).forEach(([key, value]) => {
            element.setAttribute(key, value);
        });
        return element;
    }
    /**
     * Remplace les placeholders dans un message
     * @param {string} message - Le message original
     * @param {Object} placeholders - Un objet contenant les placeholders et leurs valeurs
     * @returns {string} Le message avec les placeholders remplacés
     */
    function replacePlaceholders(message, placeholders) {
        let newMessage = message;
        for (const key in placeholders) {
            if (Object.prototype.hasOwnProperty.call(placeholders, key)) {
                const escapedKey = escapeRegExp(key);
                newMessage = newMessage.replaceAll(`{${escapedKey}}`, placeholders[key]);
            }
        }
        return newMessage;
    }

    /**
     * Escapes special characters in a string for use in a regular expression.
     * @param {string} string - The string to escape.
     * @returns {string} The escaped string.
     */
    function escapeRegExp(string) {
        // Intentional: regex pattern escapes special chars, replaceAll not applicable
        return string.replace(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`); // NOSONAR skipcq: JS-0377 - $& means the whole matched string
    }

    /**
     * Traite les placeholders dans les messages de traduction
     */
    function processTranslationPlaceholders() {
        // Calculer les placeholders une seule fois, pas à chaque itération
        const placeholders = {
            defaultAudioModel: getMessage('defaultAudioModel'),
            defaultTranslationModel: getMessage('defaultTranslationModel'),
        };
        for (const key in translations) {
            if (Object.prototype.hasOwnProperty.call(translations, key)) {
                // Extraire l'entrée dans une variable locale pour éviter un second
                // accès indexé qui pourrait confondre les analyseurs generic-object-injection
                // (l'accès par crochets est sûr ici : key vient de for...in + hasOwnProperty).
                // eslint-disable-next-line security/detect-object-injection -- key garanti par hasOwnProperty
                const entry = translations[key];
                entry.message = replacePlaceholders(entry.message, placeholders);
            }
        }
    }

    /**
     * Sanitize HTML content to prevent XSS attacks while preserving legitimate HTML and attributes
     * @param {string} html - The HTML content to sanitize
     * @returns {string} - Sanitized HTML
     */
    function sanitizeHTML(html) {
        if (!html) return '';

        // Use a more comprehensive approach that preserves attributes
        const parser = new DOMParser();
        const doc = parser.parseFromString(`<div>${html}</div>`, 'text/html');
        const container = doc.body.firstChild;

        // Define allowed tags and attributes
        const allowedTags = new Set([
            'a',
            'b',
            'i',
            'strong',
            'em',
            'br',
            'span',
            'p',
            'ul',
            'ol',
            'li',
            'img',
            'div',
        ]);
        const allowedAttributes = {
            // Global attributes allowed on any element
            all: ['class', 'id', 'style', 'title'],
            // Element-specific attributes
            a: ['href', 'target', 'rel'],
            img: ['src', 'alt', 'width', 'height'],
        };

        // Function to sanitize a DOM node and its children
        function sanitizeNode(node) {
            // If this is a text node, it's safe
            if (node.nodeType === Node.TEXT_NODE) {
                return node.cloneNode(true);
            }

            // If not an element node, skip it
            if (node.nodeType !== Node.ELEMENT_NODE) {
                return document.createDocumentFragment();
            }

            const tagName = node.tagName.toLowerCase();

            // If the tag is not in our allowed list, just take its text content
            if (!allowedTags.has(tagName)) {
                const text = document.createTextNode(node.textContent);
                return text;
            }

            // Create a new element that we'll build up with allowed attributes
            const newElement = document.createElement(tagName);

            // Add allowed global attributes
            allowedAttributes.all.forEach((attr) => {
                if (node.hasAttribute(attr)) {
                    newElement.setAttribute(attr, node.getAttribute(attr));
                }
            });

            // Ajouter les attributs spécifiques à l'élément
            // eslint-disable-next-line security/detect-object-injection -- tagName provient de node.tagName (DOM), allowedAttributes est une whitelist statique
            if (allowedAttributes[tagName]) {
                // eslint-disable-next-line security/detect-object-injection -- tagName est dans la whitelist (vérification ci-dessus)
                allowedAttributes[tagName].forEach((attr) => {
                    if (node.hasAttribute(attr)) {
                        // Special handling for links
                        if (tagName === 'a' && attr === 'href') {
                            const href = node.getAttribute(attr);
                            // Only allow http, https, and mailto protocols
                            if (
                                href.startsWith('http:') ||
                                href.startsWith('https:') ||
                                href.startsWith('mailto:')
                            ) {
                                newElement.setAttribute(attr, href);
                            }
                        } else {
                            newElement.setAttribute(attr, node.getAttribute(attr));
                        }
                    }
                });
            }

            // If it's an anchor, ensure it has noopener
            if (
                tagName === 'a' &&
                newElement.hasAttribute('target') &&
                newElement.getAttribute('target') === '_blank'
            ) {
                newElement.setAttribute('rel', 'noopener noreferrer');
            }

            // Recursively sanitize child nodes
            Array.from(node.childNodes).forEach((child) => {
                const sanitizedChild = sanitizeNode(child);
                newElement.appendChild(sanitizedChild);
            });

            return newElement;
        }

        // Process all nodes in the container
        const fragment = document.createDocumentFragment();
        Array.from(container.childNodes).forEach((child) => {
            fragment.appendChild(sanitizeNode(child));
        });

        // Create a temporary div to get the HTML string
        const output = document.createElement('div');
        output.appendChild(fragment);

        return output.innerHTML;
    }

    /**
     * Déclare la langue de l'interface sur un élément de l'extension inséré dans une page web.
     * La page garde sa propre langue (<html lang>) : les lecteurs d'écran prononcent ainsi le
     * bandeau et la boîte de dialogue dans la langue de l'interface
     * @param {HTMLElement} element - Racine d'un élément de l'extension
     */
    function setElementLanguage(element) {
        element.lang = currentLanguage;
    }

    /**
     * Indique si le module tourne dans une page de l'extension (options), et non dans une page web
     * où le content script l'a chargé
     * @returns {boolean}
     */
    function isExtensionPage() {
        return globalThis.location?.href.startsWith(chrome.runtime.getURL('')) === true;
    }

    /**
     * Initialise l'internationalisation
     */
    async function init() {
        // Charger la langue préférée depuis le stockage, utiliser getUILanguage comme fallback
        const result = await chrome.storage.sync.get(['interfaceLanguage']);
        const userLanguage = result.interfaceLanguage || browserLanguage();

        // Charger les traductions
        await loadTranslations(userLanguage);
        currentLanguage = userLanguage;

        // Remplacer les placeholders dans les messages de traduction
        processTranslationPlaceholders();

        // Dans une page web, ne toucher ni à <html lang>, ni aux éléments [data-i18n] de la page,
        // ni à ses mutations : le bandeau et la boîte de dialogue traduisent leurs propres éléments
        if (!isExtensionPage()) return;

        // Définir la langue sur l'élément HTML
        document.documentElement.lang = currentLanguage;

        // Traduire la page
        translatePage();

        // Observer les changements DOM pour traduire les nouveaux éléments
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.addedNodes.length) {
                    mutation.addedNodes.forEach((node) => {
                        if (node.nodeType === Node.ELEMENT_NODE) {
                            translatePage(node);
                        }
                    });
                }
            });
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true,
        });
    }

    // Exporter les fonctions dans l'espace BabelFishAIUtils
    exports.i18n = {
        getMessage,
        browserLanguage,
        changeLanguage,
        translatePage,
        translateElement,
        createTranslatedElement,
        sanitizeHTML,
        setElementLanguage,
        init,
        getCurrentLanguage: () => currentLanguage,
    };

    // Initialiser l'internationalisation au chargement
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init(); // NOSONAR javascript:S9383 - initialisation au chargement, sans appelant ; un rejet reste signalé par le navigateur
    }
})(globalThis.BabelFishAIUtils);
