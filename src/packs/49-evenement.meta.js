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
  E('arena-zones', 'Micro-interaction',
    'Un plan de salle montre les zones et leurs prix ; la zone choisie s\'allume, les complètes sont barrées.',
    'Savoir où l\'on sera assis avant de payer.',
    'Aucun réglage. Zones et prix décrits dans le code.',
    'Billetteries, théâtres, stades, salles de concert.',
    'D\'afficher des prix sans les frais : le total doit être connu avant le paiement.',
    '<div data-fx="arena-zones"></div>',
    '<div data-fx="arena-zones" style="color:var(--ink)"></div>',
    { a11y: 'Groupe radio nommé, zones complètes désactivées et écrites ; le plan est un doublon visuel.' }),
  E('attendee-badge', 'Micro-interaction',
    'Un badge de participant se compose en direct, sa couleur suivant le rôle, et se balance à son cordon.',
    'L\'arrivée au salon, badge autour du cou.',
    '- `data-fx-event` : nom de l\'événement',
    'Salons, conférences, séminaires, inscriptions.',
    'De faire passer le motif décoratif pour un vrai code de contrôle.',
    '<div data-fx="attendee-badge" data-fx-event="Rencontres 2027"></div>',
    '<div data-fx="attendee-badge" style="color:var(--ink)"></div>',
    { a11y: 'Champs nommés ; le motif du badge est décoratif.' }),
];
