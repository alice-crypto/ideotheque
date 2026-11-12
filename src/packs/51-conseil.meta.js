/* Métadonnées — Pack 51 — Conseil */
const E = (id, cat, intent, feel, params, use, avoid, code, demo, extra) =>
  Object.assign({ id, cat, intent, feel, params, use, avoid, code, demo }, extra || {});

module.exports = [
  E('swot-grid', 'Présentation',
    'Une matrice forces, faiblesses, opportunités et menaces se déploie quadrant par quadrant.',
    'Un diagnostic posé sur une seule page.',
    '- `data-fx-data` : JSON `[[quadrant, "élément|élément"], …]`',
    'Cabinets de conseil, plans d\'affaires, ateliers stratégiques.',
    'D\'y mettre trop d\'éléments : trois ou quatre par quadrant suffisent.',
    '<div data-fx="swot-grid"></div>',
    '<div data-fx="swot-grid" style="color:var(--ink)"></div>',
    { trigger: 'Rejouer', a11y: 'Quadrants en sections titrées, éléments en listes.' }),
];
