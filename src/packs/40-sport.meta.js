/* Métadonnées — Pack 40 — Sport */
const E = (id, cat, intent, feel, params, use, avoid, code, demo, extra) =>
  Object.assign({ id, cat, intent, feel, params, use, avoid, code, demo }, extra || {});

module.exports = [
  E('pace-calculator', 'Micro-interaction',
    'Distance et temps donnent l\'allure au kilomètre et la vitesse, avec un coureur à ce rythme.',
    'Préparer son objectif, montre en main.',
    '- `data-fx-km` (10), `data-fx-time` (0:52:30)',
    'Course à pied, vélo, natation.',
    'D\'en tirer un plan d\'entraînement : c\'est un simple calcul.',
    '<div data-fx="pace-calculator" data-fx-km="10" data-fx-time="0:52:30"></div>',
    '<div data-fx="pace-calculator" style="color:var(--ink)"></div>',
    { a11y: 'Champs étiquetés, résultat annoncé. La bibliothèque coupe le coureur en mouvement réduit.' }),
];
