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
  E('fabric-weave', 'Image',
    'Un rond de tissu montre l\'armure choisie, dessinée fil par fil.',
    'Le regard du drapier, qui comprend le tissu.',
    '- `data-fx-warp`, `data-fx-weft` : couleurs des fils\n- `--fx-s` (120px)',
    'Mode, tissus, ameublement.',
    'De remplacer une vraie photo du tissu : c\'est un schéma.',
    '<div data-fx="fabric-weave" data-fx-warp="#2a3a5c"></div>',
    '<div data-fx="fabric-weave" style="color:var(--ink)"></div>',
    { a11y: 'Image nommée par son armure, boutons `aria-pressed`.' }),
];
