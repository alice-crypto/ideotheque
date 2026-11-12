/* Métadonnées — Pack 45 — Édition */
const E = (id, cat, intent, feel, params, use, avoid, code, demo, extra) =>
  Object.assign({ id, cat, intent, feel, params, use, avoid, code, demo }, extra || {});

module.exports = [
  E('book-spin', 'Micro-interaction',
    'Un livre en volume pivote pour montrer son dos, au survol ou au clic.',
    'Prendre le livre en main, comme en librairie.',
    '- `data-fx-title`, `data-fx-author`, `data-fx-color`',
    'Maisons d\'édition, librairies, auteurs indépendants.',
    'De remplacer une vraie photo de couverture quand elle existe.',
    '<div data-fx="book-spin" data-fx-title="Les Marées lentes" data-fx-author="Camille Orsel"></div>',
    '<div data-fx="book-spin" style="color:var(--ink)"></div>',
    { trigger: 'Retourner', a11y: 'Bouton nommé `aria-pressed`, titre et auteur écrits sous le livre.' }),
  E('shelf-browse', 'Navigation',
    'Une étagère de dos de livres : celui qu\'on choisit se soulève et affiche sa fiche.',
    'Flâner devant les rayons, comme en vrai.',
    '- `data-fx-items` : « titre:auteur:couleur:hauteur » séparés par `|`',
    'Librairies, bibliothèques, catalogues d\'éditeurs.',
    'Une étagère de cent livres : au-delà d\'une dizaine, préférez une liste filtrable.',
    '<div data-fx="shelf-browse" data-fx-items="Le Phare:Noé Variel:#8c2f39:120"></div>',
    '<div data-fx="shelf-browse" style="color:var(--ink)"></div>',
    { a11y: 'Chaque dos est un bouton `aria-pressed`, la fiche est annoncée.' }),
  E('chapter-list', 'Navigation',
    'Un sommaire liste les chapitres avec leur durée, coche ceux qui sont lus et dit ce qui reste.',
    'Savoir où l\'on en est, et combien il reste.',
    '- `data-fx-items` : « chapitre:minutes » séparés par `|`\n- `data-fx-read` : chapitres déjà lus (1)',
    'Livres numériques, formations, documentation longue.',
    'De cacher les chapitres non lus : le sommaire reste complet.',
    '<div data-fx="chapter-list" data-fx-items="Le départ:12|La traversée:18"></div>',
    '<div data-fx="chapter-list" style="color:var(--ink)"></div>',
    { trigger: 'Rejouer', a11y: 'Vraies cases à cocher étiquetées, résumé annoncé.' }),
];
