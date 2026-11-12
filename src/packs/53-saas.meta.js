/* Métadonnées — Pack 53 — Logiciels en ligne */
const E = (id, cat, intent, feel, params, use, avoid, code, demo, extra) =>
  Object.assign({ id, cat, intent, feel, params, use, avoid, code, demo }, extra || {});

module.exports = [
  E('seat-pricing', 'Micro-interaction',
    'Un curseur règle le nombre d\'utilisateurs ; le palier tarifaire s\'allume et le total se recalcule.',
    'Connaître son prix exact avant de parler à un commercial.',
    '- `data-fx-seats` (12)',
    'Logiciels en ligne, outils d\'équipe, abonnements professionnels.',
    'D\'afficher un prix hors taxes sans le dire.',
    '<div data-fx="seat-pricing" data-fx-seats="12"></div>',
    '<div data-fx="seat-pricing" style="color:var(--ink)"></div>',
    { a11y: 'Curseur étiqueté, total annoncé.' }),
];
