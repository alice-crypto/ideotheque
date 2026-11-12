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
  E('snippet-copy', 'Micro-interaction',
    'Un bouton copie le bloc de code, sans les invites « $ », et confirme d\'une coche verte.',
    'Copier, coller, lancer : sans erreur de sélection.',
    'Aucun réglage. Copie le `pre` de l\'élément.',
    'Documentations, tutoriels, pages d\'installation.',
    'De copier aussi les invites de commande ou les numéros de ligne.',
    '<div data-fx="snippet-copy"><pre>$ npm install ideotheque</pre></div>',
    '<div data-fx="snippet-copy"><pre>$ npm install ideotheque\n$ npx ideotheque init</pre></div>',
    { a11y: 'Bouton nommé, confirmation annoncée.' }),
];
