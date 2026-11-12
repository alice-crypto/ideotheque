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
  E('maturity-steps', 'Présentation',
    'Un escalier de maturité monte jusqu\'au niveau atteint, et décrit la marche suivante.',
    'Savoir d\'où l\'on part, et quel est le prochain pas.',
    '- `data-fx-items` : niveaux séparés par `|`\n- `data-fx-level` (3), `data-fx-next` : prochaines étapes',
    'Diagnostics numériques, audits, autoévaluations, formations.',
    'D\'en faire une note : c\'est un repère pour progresser.',
    '<div data-fx="maturity-steps" data-fx-level="3"></div>',
    '<div data-fx="maturity-steps" style="color:var(--ink)"></div>',
    { trigger: 'Rejouer', a11y: 'Niveau et prochaine étape écrits ; l\'escalier est un doublon visuel.' }),
  E('roi-calc', 'Micro-interaction',
    'On saisit l\'investissement et le gain mensuel ; la courbe du cumul montre quand l\'investissement est rentabilisé.',
    'Décider avec un chiffre clair, pas une intuition.',
    '- `data-fx-cost` (12000), `data-fx-gain` (1500)',
    'Offres de conseil, logiciels B2B, rénovation énergétique, équipements.',
    'D\'ignorer les coûts récurrents : ce calcul reste simplifié.',
    '<div data-fx="roi-calc" data-fx-cost="12000" data-fx-gain="1500"></div>',
    '<div data-fx="roi-calc" style="color:var(--ink)"></div>',
    { a11y: 'Champs étiquetés, résultat écrit et annoncé.' }),
];
