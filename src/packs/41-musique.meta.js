/* Métadonnées — Pack 41 — Musique */
const E = (id, cat, intent, feel, params, use, avoid, code, demo, extra) =>
  Object.assign({ id, cat, intent, feel, params, use, avoid, code, demo }, extra || {});

module.exports = [
  E('vinyl-spin', 'Micro-interaction',
    'Un vinyle démarre et ralentit comme une vraie platine, et le bras se pose sur le disque.',
    'Le craquement d\'un disque qu\'on aime, en silence.',
    'Aucun réglage dans l\'attribut.',
    'Disquaires, artistes, radios, cafés-concerts.',
    'De suggérer une lecture réelle : aucun son n\'est joué.',
    '<div data-fx="vinyl-spin"></div>',
    '<div data-fx="vinyl-spin" style="color:var(--ink)"></div>',
    { trigger: 'Lecture', a11y: 'Vrai bouton `aria-pressed`, platine décorative.' }),
];
