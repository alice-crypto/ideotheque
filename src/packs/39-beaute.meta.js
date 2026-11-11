/* Métadonnées — Pack 39 — Beauté */
const E = (id, cat, intent, feel, params, use, avoid, code, demo, extra) =>
  Object.assign({ id, cat, intent, feel, params, use, avoid, code, demo }, extra || {});

module.exports = [
  E('shade-match', 'Micro-interaction',
    'Clarté et sous-ton trouvent la teinte la plus proche dans une gamme de fond de teint.',
    'Moins d\'erreurs de teinte, plus de confiance.',
    '- `data-fx-items` : « nom:couleur » séparés par `|`, le nom finissant par C, N ou W',
    'Cosmétiques, coloration, retouche.',
    'De promettre une correspondance exacte : l\'écran ne reproduit pas la peau.',
    '<div data-fx="shade-match"></div>',
    '<div data-fx="shade-match" style="color:var(--ink)"></div>',
    { a11y: 'Curseur étiqueté, groupe radio nommé, teinte annoncée.' }),
  E('lip-swatch', 'Micro-interaction',
    'Une teinte choisie colore les lèvres dessinées, en mat ou en brillant.',
    'Essayer cinq teintes sans se démaquiller.',
    '- `data-fx-items` : « nom:couleur » séparés par `|`',
    'Cosmétiques, maquillage, coloration.',
    'De promettre le rendu exact : l\'écran trompe toujours un peu.',
    '<div data-fx="lip-swatch"></div>',
    '<div data-fx="lip-swatch" style="color:var(--ink)"></div>',
    { a11y: 'Groupe radio nommé, case réelle, teinte annoncée.' }),
];
