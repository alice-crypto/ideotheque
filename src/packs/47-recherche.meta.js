/* Métadonnées — Pack 47 — Recherche */
const E = (id, cat, intent, feel, params, use, avoid, code, demo, extra) =>
  Object.assign({ id, cat, intent, feel, params, use, avoid, code, demo }, extra || {});

module.exports = [
  E('citation-format', 'Micro-interaction',
    'Une référence se met en forme selon le style choisi, et se copie en un clic.',
    'Citer juste, sans recopier à la main.',
    '- `data-fx-data` : JSON nom, prénom, année, titre, revue, volume, numéro, pages',
    'Revues, archives ouvertes, bibliothèques universitaires.',
    'De promettre la conformité à une norme précise : ces formats sont simplifiés.',
    '<div data-fx="citation-format" data-fx-data=\'{"nom":"…","prenom":"…"}\'></div>',
    '<div data-fx="citation-format" style="color:var(--ink)"></div>',
    { a11y: 'Groupe de styles nommé, référence focalisable, copie annoncée.' }),
];
