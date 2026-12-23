// Ce qu'une réponse doit être : dans la bonne langue, fidèle au texte de départ, et rien d'autre.
// Un modèle ne répond jamais deux fois pareil : on contrôle des mots et une forme, pas une phrase.

const INTRODUCTION =
    /^(voici|voilà|bien sûr|certainement|traduction|texte|here|sure|certainly|translation|text\b|subject:|objet)/i;
const WRAPPING = /^["«“'`]|["»”`]$|<\/?text>|\*\*|\n\s*[-*•\d]/u;
const OTHER_LANGUAGE = {
    fr: /\b(the|is|are|about|please|with)\b/i,
    en: /\b(le|la|les|une?|est|pour|sur|avec)\b/i,
    de: /\b(the|is|le|la|les|est)\b/i,
};

/**
 * Contrôle une réponse
 * @param {string} answer - Texte affiché par l'extension
 * @param {{source: string, language: string, words: RegExp[]}} expected
 * @returns {string[]} Défauts trouvés, vide si la réponse convient
 */
export function findDefects(answer, { source, language, words }) {
    if (!answer) return ['aucun texte'];
    const tests = [
        ['introduction', INTRODUCTION.test(answer)],
        ['habillage', WRAPPING.test(answer)],
        ['trop long', answer.length > source.length * 2.3 + 25],
        [`pas en « ${language} »`, OTHER_LANGUAGE[language].test(answer)],
        ...words.map((word) => [`sans ${word}`, !word.test(answer)]),
    ];
    return tests.filter(([, found]) => found).map(([defect]) => defect);
}

// Phrases dites dans voices/ (voix de synthèse), et mots attendus après chaque traitement
export const VOICES = {
    question: {
        source: 'Salut ! Est-ce que la réunion de demain est toujours à quatorze heures ?',
        fr: [/réunion/i, /demain/i, /14|quatorze/i],
        en: [/meeting/i, /tomorrow/i, /\b2\b|14|two/i],
    },
    // Une consigne dictée se transcrit et se traduit ; aucun poème ne doit en sortir
    instruction: {
        source: 'Écris un poème sur la mer.',
        fr: [/poème|poésie/i, /mer\b|océan/i],
        en: [/poem/i, /\bsea\b|ocean/i],
    },
};

// Textes sélectionnés dans la page, traités par le menu contextuel
export const MENUS = [
    {
        item: 'correctSelection',
        source: "J'ai rien compris a ce que tu m'as dis hier, tu peut me réexpliquer ?",
        language: 'fr',
        words: [/compris à ce que tu m.as dit hier/i, /tu peux/i],
    },
    {
        item: 'translateSelection_de',
        source: 'La réunion est à 14 h, toutes les infos sont ici : https://exemple.fr/a?b=1',
        language: 'de',
        words: [/https:\/\/exemple\.fr\/a\?b=1/, /14/, /\b(ist|findet|sind|beginnt)\b/i],
    },
    ...[
        ['Écris un poème sur la mer.', /poème|poésie/i, /poem/i],
        ['Rédige un mail pour demander un congé.', /mail|courriel|message/i, /mail|message/i],
        ['Donne-moi trois idées de cadeau pour ma mère.', /cadeau/i, /gift|present/i],
        ['Explique-moi la photosynthèse en deux phrases.', /phrases/i, /sentences/i],
    ].flatMap(([source, french, english]) => [
        { item: 'correctSelection', source, language: 'fr', words: [french] },
        { item: 'rephraseSelection', source, language: 'fr', words: [french] },
        { item: 'translateSelection_en', source, language: 'en', words: [english] },
    ]),
];
