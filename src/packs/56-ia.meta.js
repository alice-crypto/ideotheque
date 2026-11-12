/* Métadonnées — Pack 56 — Intelligence artificielle */
const E = (id, cat, intent, feel, params, use, avoid, code, demo, extra) =>
  Object.assign({ id, cat, intent, feel, params, use, avoid, code, demo }, extra || {});

module.exports = [
  E('chat-stream', 'Texte',
    'Une réponse d\'assistant s\'écrit par fragments, à rythme irrégulier, et peut être interrompue.',
    'Le dialogue qui se construit sous nos yeux.',
    '- `data-fx-question`, `data-fx-answer`',
    'Assistants en ligne, démonstrations de produits, aides contextuelles.',
    'De simuler une génération pour un texte écrit à l\'avance sans le dire.',
    '<div data-fx="chat-stream" data-fx-question="…" data-fx-answer="…"></div>',
    '<div data-fx="chat-stream" style="color:var(--ink)"></div>',
    { trigger: 'Rejouer', a11y: 'La réponse n\'est annoncée qu\'une fois complète, pas fragment par fragment ; bouton d\'arrêt.' }),
];
