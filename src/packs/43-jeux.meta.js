/* Métadonnées — Pack 43 — Jeux */
const E = (id, cat, intent, feel, params, use, avoid, code, demo, extra) =>
  Object.assign({ id, cat, intent, feel, params, use, avoid, code, demo }, extra || {});

module.exports = [
  E('dice-roll', 'Micro-interaction',
    'Des dés roulent, s\'arrêtent sur leur face, et la somme s\'écrit.',
    'Le bruit des dés sur la table, sans les perdre sous le canapé.',
    '- `data-fx-dice` (2)',
    'Jeux de société, tirages, animations.',
    'Un tirage engageant de l\'argent : ce hasard n\'est pas certifié.',
    '<div data-fx="dice-roll" data-fx-dice="2"></div>',
    '<div data-fx="dice-roll" style="color:var(--ink)"></div>',
    { trigger: 'Lancer', a11y: 'Vrai bouton, résultat annoncé en texte.' }),
  E('health-bar', 'Micro-interaction',
    'Une jauge de vie encaisse dégâts et soins, avec une traîne qui rattrape.',
    'Le frisson du combat, lisible d\'un coup d\'œil.',
    '- `data-fx-max` (100), `data-fx-value` (80)',
    'Jeux, gamification, progression ludique.',
    'De l\'utiliser pour une jauge sérieuse (budget, santé) : le ton est ludique.',
    '<div data-fx="health-bar" data-fx-value="80"></div>',
    '<div data-fx="health-bar" style="color:var(--ink)"></div>',
    { a11y: 'Rôle `meter` avec sa valeur, vrais boutons.' }),
  E('xp-level', 'Micro-interaction',
    'De l\'expérience remplit une barre, et le niveau éclate quand elle déborde.',
    'La satisfaction du niveau suivant.',
    '- `data-fx-level` (3), `data-fx-xp` (40)',
    'Jeux, formations gamifiées, fidélité.',
    'De gamifier des sujets sensibles, comme une dette ou un traitement.',
    '<div data-fx="xp-level" data-fx-level="3"></div>',
    '<div data-fx="xp-level" style="color:var(--ink)"></div>',
    { a11y: 'Bouton réel, progression et niveau annoncés.' }),
];
