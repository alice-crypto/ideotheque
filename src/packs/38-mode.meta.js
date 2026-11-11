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
];
