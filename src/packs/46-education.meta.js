/* Métadonnées — Pack 46 — Éducation */
const E = (id, cat, intent, feel, params, use, avoid, code, demo, extra) =>
  Object.assign({ id, cat, intent, feel, params, use, avoid, code, demo }, extra || {});

module.exports = [
  E('quiz-feedback', 'Micro-interaction',
    'Un quiz corrige chaque réponse, montre la bonne et l\'explique avant la question suivante.',
    'Se tromper, et comprendre pourquoi.',
    '- `data-fx-data` : JSON `[question, [réponses], index bonne réponse, explication]`',
    'Plateformes d\'apprentissage, musées, formations internes.',
    'Une correction sans explication : c\'est elle qui fait apprendre.',
    '<div data-fx="quiz-feedback" data-fx-data=\'[["Question ?",["A","B"],0,"Parce que…"]]\'></div>',
    '<div data-fx="quiz-feedback" style="color:var(--ink)"></div>',
    { a11y: 'Vrais boutons, correction annoncée, focus remis sur la question suivante.' }),
  E('flashcard-flip', 'Micro-interaction',
    'Des cartes de révision se retournent pour montrer la réponse, puis se trient en « su » ou « à revoir ».',
    'Réviser un peu chaque jour, carte après carte.',
    '- `data-fx-items` : « question:réponse » séparés par `|`',
    'Applications de révision, langues, préparation aux examens.',
    'Des cartes trop chargées : une carte, une idée.',
    '<div data-fx="flashcard-flip" data-fx-items="Capitale du Portugal ?:Lisbonne"></div>',
    '<div data-fx="flashcard-flip" style="color:var(--ink)"></div>',
    { a11y: 'La carte est un bouton nommé selon sa face visible, compteur écrit.' }),
  E('skill-tree', 'Navigation',
    'Un arbre de compétences se débloque étape par étape, les liens s\'allumant au fil des acquis.',
    'Voir le chemin parcouru, et la prochaine marche.',
    'Aucun réglage. Les compétences sont décrites dans le code.',
    'Plateformes d\'apprentissage, onboarding, parcours de formation.',
    'D\'enfermer : laissez voir les compétences verrouillées et ce qui les débloque.',
    '<div data-fx="skill-tree"></div>',
    '<div data-fx="skill-tree" style="color:var(--ink)"></div>',
    { a11y: 'Boutons `aria-pressed`, compétences verrouillées désactivées, changement annoncé.' }),
];
