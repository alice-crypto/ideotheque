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
  E('quote-share', 'Micro-interaction',
    'Sélectionner une phrase d\'un article fait apparaître un bouton pour la partager.',
    'Citer un article, sans copier-coller maladroit.',
    'Aucun réglage. Utilise le partage natif s\'il existe, sinon le presse-papiers.',
    'Médias, blogs, essais, rapports.',
    'De gêner la sélection pour copier : le bouton disparaît dès qu\'on désélectionne.',
    '<article data-fx="quote-share"><p>…</p></article>',
    '<div data-fx="quote-share" style="width:215px;color:var(--ink);font-size:13px;line-height:1.5;padding-top:30px"><p style="margin:0">Sélectionnez une phrase de ce paragraphe pour faire apparaître le bouton de partage juste au-dessus.</p></div>',
    { a11y: 'Vrai bouton, résultat annoncé. Le partage reste aussi possible par les menus du navigateur.' }),
];
