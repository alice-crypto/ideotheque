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
  E('tone-rewrite', 'Micro-interaction',
    'Un message se reformule selon le ton choisi : courtois, direct ou chaleureux.',
    'Trouver le bon ton avant d\'appuyer sur « envoyer ».',
    '- `data-fx-data` : JSON ton vers texte',
    'Messageries, outils d\'écriture, formations à la communication.',
    'De reformuler sans laisser la personne relire et choisir.',
    '<div data-fx="tone-rewrite"></div>',
    '<div data-fx="tone-rewrite" style="color:var(--ink)"></div>',
    { a11y: 'Groupe radio nommé, nouvelle version annoncée.' }),
  E('class-confidence', 'Présentation',
    'Les probabilités d\'une classification s\'alignent en barres, la plus probable en couleur, avec un avertissement en cas de doute.',
    'Comprendre que la machine hésite, elle aussi.',
    '- `data-fx-items` : « étiquette:probabilité » séparés par `|`',
    'Démonstrations d\'IA, outils de tri, vulgarisation.',
    'De présenter une probabilité comme une certitude.',
    '<div data-fx="class-confidence" data-fx-items="Chat:0.62|Renard:0.27"></div>',
    '<div data-fx="class-confidence" style="color:var(--ink)"></div>',
    { trigger: 'Rejouer', a11y: 'Pourcentages et avertissement écrits.' }),
];
