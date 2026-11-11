/* Métadonnées — Pack 38 — Mode */
const E = (id, cat, intent, feel, params, use, avoid, code, demo, extra) =>
  Object.assign({ id, cat, intent, feel, params, use, avoid, code, demo }, extra || {});

module.exports = [
  E('size-finder', 'Micro-interaction',
    'Deux mesures donnent la taille conseillée, qui ressort parmi les autres.',
    'Moins de retours, plus de vêtements qui vont.',
    '- `data-fx-items` : « taille:poitrine:taille » séparés par `|`',
    'Boutiques de mode, uniformes, équipements.',
    'De confondre ce tableau d\'exemple avec celui de votre marque.',
    '<div data-fx="size-finder"></div>',
    '<div data-fx="size-finder" style="color:var(--ink)"></div>',
    { a11y: 'Curseurs étiquetés, taille annoncée.' }),
  E('swatch-stock', 'Micro-interaction',
    'Choisir un coloris teinte le vêtement et barre les tailles épuisées dans cette couleur.',
    'On ne tombe plus amoureux d\'une taille qui n\'existe pas.',
    '- `data-fx-data` : JSON coloris vers couleur et stock par taille',
    'Boutiques de mode, chaussures, accessoires.',
    'Un stock figé dans la page : il doit venir de votre catalogue.',
    '<div data-fx="swatch-stock"></div>',
    '<div data-fx="swatch-stock" style="color:var(--ink)"></div>',
    { a11y: 'Coloris en groupe radio nommé, tailles épuisées désactivées.' }),
];
