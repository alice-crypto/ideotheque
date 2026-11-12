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
];
