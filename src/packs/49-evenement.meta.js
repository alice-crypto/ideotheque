/* Métadonnées — Pack 49 — Événements */
const E = (id, cat, intent, feel, params, use, avoid, code, demo, extra) =>
  Object.assign({ id, cat, intent, feel, params, use, avoid, code, demo }, extra || {});

module.exports = [
  E('doors-open', 'État',
    'Un panneau compte les heures, minutes et secondes avant l\'ouverture des portes, puis s\'illumine.',
    'L\'attente joyeuse devant la salle.',
    '- `data-fx-date` ou `data-fx-seconds` (5400)',
    'Concerts, festivals, salons, lancements.',
    'D\'annoncer une heure d\'ouverture non confirmée.',
    '<div data-fx="doors-open" data-fx-date="2027-06-21T19:00"></div>',
    '<div data-fx="doors-open"></div>',
    { a11y: 'Rôle `timer` avec un libellé en toutes lettres, état final écrit.' }),
];
