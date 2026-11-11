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
  E('heart-zones', 'Présentation',
    'L\'âge donne les cinq zones cardiaques, et un repère situe la fréquence du moment.',
    'S\'entraîner juste, sans trop forcer.',
    '- `data-fx-age` (35), `data-fx-bpm` (148)',
    'Montres, applications de sport, coaching.',
    'De prendre la formule 220 moins l\'âge pour une mesure : c\'est une approximation grossière.',
    '<div data-fx="heart-zones" data-fx-age="35"></div>',
    '<div data-fx="heart-zones" style="color:var(--ink)"></div>',
    { a11y: 'Champs étiquetés, zone annoncée en mots.' }),
  E('scoreboard-flip', 'Micro-interaction',
    'Un tableau de score fait basculer chaque chiffre qui change.',
    'L\'ambiance du stade, le compteur qui tourne.',
    '- `data-fx-teams`, `data-fx-home` (2), `data-fx-away` (1)',
    'Clubs, tournois, jeux de société en ligne.',
    'De donner un score en direct sans source fiable.',
    '<div data-fx="scoreboard-flip" data-fx-teams="Lyon|Lens"></div>',
    '<div data-fx="scoreboard-flip" style="color:var(--ink)"></div>',
    { a11y: 'Boutons nommés par équipe, score annoncé.' }),
];
