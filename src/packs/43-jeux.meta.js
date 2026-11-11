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
];
