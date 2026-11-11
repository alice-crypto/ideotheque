/* Métadonnées — Pack 44 — Presse */
const E = (id, cat, intent, feel, params, use, avoid, code, demo, extra) =>
  Object.assign({ id, cat, intent, feel, params, use, avoid, code, demo }, extra || {});

module.exports = [
  E('breaking-banner', 'État',
    'Un bandeau fait défiler les titres urgents avec leur heure, et s\'arrête au survol.',
    'L\'actualité qui bouge, sans assourdir.',
    '- `data-fx-items` : « hh:mm:titre » séparés par `|`\n- `data-fx-every` (4000)',
    'Médias, collectivités, alertes de service.',
    'De crier à l\'urgence pour une information ordinaire.',
    '<div data-fx="breaking-banner" data-fx-items="14:05:Le pont rouvre ce soir"></div>',
    '<div data-fx="breaking-banner" style="color:var(--ink)"></div>',
    { trigger: 'Titre suivant', a11y: 'Titre annoncé, défilement suspendu au survol et au focus.' }),
  E('live-blog', 'État',
    'Un direct ajoute ses entrées horodatées en haut, avec une pastille « nouveau ».',
    'L\'actualité qui s\'écrit sous nos yeux.',
    '- `data-fx-items` : entrées séparées par `|`\n- `data-fx-every` (6000)',
    'Médias, événements, matchs, élections.',
    'De simuler un direct : branchez de vraies entrées.',
    '<div data-fx="live-blog" data-fx-items="Les bureaux ouvrent."></div>',
    '<div data-fx="live-blog" style="color:var(--ink)"></div>',
    { trigger: 'Nouvelle entrée', a11y: 'Liste ordonnée annoncée, heure écrite.' }),
];
