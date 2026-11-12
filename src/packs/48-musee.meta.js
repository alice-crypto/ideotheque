/* Métadonnées — Pack 48 — Musées */
const E = (id, cat, intent, feel, params, use, avoid, code, demo, extra) =>
  Object.assign({ id, cat, intent, feel, params, use, avoid, code, demo }, extra || {});

module.exports = [
  E('artwork-label', 'Présentation',
    'Le cartel d\'une œuvre s\'imprime ligne à ligne, et déplie son commentaire à la demande.',
    'La sobriété d\'un mur de musée.',
    '- `data-fx-data` : JSON titre, auteur, date, tech, dim, inv, com',
    'Collections en ligne, musées, galeries, catalogues d\'exposition.',
    'D\'inventer une attribution : un cartel engage l\'institution.',
    '<div data-fx="artwork-label" data-fx-data=\'{"titre":"…","auteur":"…"}\'></div>',
    '<div data-fx="artwork-label" style="color:var(--ink)"></div>',
    { trigger: 'Rejouer', a11y: 'Commentaire dans un bouton `aria-expanded` relié par `aria-controls`.' }),
];
