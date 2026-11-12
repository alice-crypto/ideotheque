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
  E('gallery-wall', 'Navigation',
    'Un mur d\'exposition : toucher un tableau fait glisser et grossir la vue jusqu\'à lui.',
    'S\'approcher d\'un tableau, pas à pas, dans une salle calme.',
    'Aucun réglage. Les tableaux sont des compositions fictives en CSS.',
    'Expositions virtuelles, galeries, portfolios d\'artistes.',
    'D\'y mettre des reproductions sans les droits correspondants.',
    '<div data-fx="gallery-wall"></div>',
    '<div data-fx="gallery-wall" style="color:var(--ink)"></div>',
    { a11y: 'Chaque tableau est un bouton nommé, retour par bouton ou Échap.' }),
];
