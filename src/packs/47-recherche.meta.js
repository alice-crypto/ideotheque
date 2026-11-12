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
  E('abstract-toggle', 'Présentation',
    'Un résumé bascule entre une phrase claire et la version complète, en s\'allongeant doucement.',
    'Comprendre l\'essentiel avant d\'entrer dans le détail.',
    '- `data-fx-short`, `data-fx-long`',
    'Revues, archives ouvertes, vulgarisation, rapports.',
    'Un résumé court qui exagère les conclusions de l\'étude.',
    '<div data-fx="abstract-toggle" data-fx-short="…" data-fx-long="…"></div>',
    '<div data-fx="abstract-toggle" style="color:var(--ink)"></div>',
    { a11y: 'Onglets avec `aria-selected`, contenu textuel.' }),
  E('dataset-sort', 'Présentation',
    'Un tableau de données se trie par colonne, ses lignes glissant jusqu\'à leur nouvelle place.',
    'Explorer des données sans tableur.',
    '- `data-fx-items` : lignes « station:valeur:valeur » séparées par `|`',
    'Données ouvertes, rapports, classements.',
    'Un tableau de mille lignes : paginez ou filtrez d\'abord.',
    '<div data-fx="dataset-sort" data-fx-items="Nord:11.2:24|Port:13.5:31"></div>',
    '<div data-fx="dataset-sort" style="color:var(--ink)"></div>',
    { a11y: 'Vrai tableau, en-têtes en boutons avec `aria-sort`.' }),
];
