/* Métadonnées — Pack 54 — Développeurs */
const E = (id, cat, intent, feel, params, use, avoid, code, demo, extra) =>
  Object.assign({ id, cat, intent, feel, params, use, avoid, code, demo }, extra || {});

module.exports = [
  E('code-tabs', 'Navigation',
    'Un exemple de code s\'affiche dans le langage choisi, et ce choix s\'applique aux autres blocs de la page.',
    'Lire la documentation dans son langage, partout.',
    'Aucun réglage. Les exemples sont décrits dans le code.',
    'Documentations d\'API, tutoriels, blogs techniques.',
    'Des exemples non équivalents d\'un langage à l\'autre.',
    '<div data-fx="code-tabs"></div>',
    '<div data-fx="code-tabs"></div>',
    { a11y: 'Onglets `aria-selected`, bloc de code focalisable pour défiler au clavier.' }),
];
