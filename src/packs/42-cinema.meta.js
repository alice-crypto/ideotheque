/* Métadonnées — Pack 42 — Cinéma */
const E = (id, cat, intent, feel, params, use, avoid, code, demo, extra) =>
  Object.assign({ id, cat, intent, feel, params, use, avoid, code, demo }, extra || {});

module.exports = [
  E('showtimes', 'Présentation',
    'Les séances du jour s\'affichent, les passées s\'éteignent et la prochaine ressort.',
    'On sait tout de suite si on a le temps d\'y aller.',
    '- `data-fx-items` : « h:m:version » séparés par `|`',
    'Cinémas, théâtres, visites guidées.',
    'Des horaires figés dans la page : reliez-les au vrai programme.',
    '<div data-fx="showtimes" data-fx-items="20:45:VF|22:30:VOST"></div>',
    '<div data-fx="showtimes" style="color:var(--ink)"></div>',
    { a11y: 'Filtres `aria-pressed`, séances passées désactivées, prochaine annoncée.' }),
];
