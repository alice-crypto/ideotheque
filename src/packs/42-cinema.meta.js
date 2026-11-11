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
  E('clapperboard', 'Micro-interaction',
    'Un clap claque à chaque prise, et le plan s\'incrémente à la demande.',
    '« Moteur… action ! »',
    '- `data-fx-title`, `data-fx-scene` (12)',
    'Production audiovisuelle, écoles de cinéma, festivals.',
    'De l\'utiliser comme bouton principal : le geste reste un clin d\'œil.',
    '<div data-fx="clapperboard" data-fx-title="Les Rives"></div>',
    '<div data-fx="clapperboard" style="color:var(--ink)"></div>',
    { trigger: 'Clap', a11y: 'Boutons réels, plan et prise annoncés.' }),
  E('trailer-button', 'Micro-interaction',
    'Un bouton de lecture bat doucement, puis son anneau suit la lecture de la bande-annonce.',
    'Une invitation, puis une attente qui avance.',
    '- `data-fx-seconds` (12), `data-fx-label`',
    'Films, séries, jeux vidéo, lancements.',
    'D\'en faire le lecteur : reliez-le à une vraie vidéo avec ses sous-titres.',
    '<div data-fx="trailer-button" data-fx-seconds="128"></div>',
    '<div data-fx="trailer-button" style="color:var(--ink)"></div>',
    { a11y: 'Bouton nommé, `aria-pressed` et libellé mis à jour.' }),
];
