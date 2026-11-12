/* Métadonnées — Pack 50 — Juridique */
const E = (id, cat, intent, feel, params, use, avoid, code, demo, extra) =>
  Object.assign({ id, cat, intent, feel, params, use, avoid, code, demo }, extra || {});

module.exports = [
  E('defined-terms', 'Texte',
    'Les termes définis d\'un contrat se soulignent ; un clic éclaire toutes leurs occurrences et donne la définition.',
    'Lire un contrat sans faire des allers-retours vers l\'article 1.',
    '- `data-fx-data` : JSON terme vers définition',
    'Contrats, conditions générales, chartes, règlements.',
    'De remplacer la définition officielle : celle affichée doit être identique au texte.',
    '<div data-fx="defined-terms" data-fx-data=\'{"Client":"…"}\'><p>Le Client…</p></div>',
    '<div data-fx="defined-terms" style="color:var(--ink)"><p>Le Prestataire remet les Livrables au Client dans un délai de trente jours. Le Client dispose de huit jours pour valider les Livrables.</p></div>',
    { a11y: 'Termes en boutons, définition dans une note annoncée.' }),
  E('initial-pages', 'État',
    'Chaque page se paraphe d\'un toucher ; la signature ne s\'active qu\'une fois toutes les pages paraphées.',
    'Le rituel de la signature, sans stylo qui fuit.',
    '- `data-fx-pages` (5), `data-fx-initials` (C.O.)',
    'Signature électronique, baux, contrats de travail, mandats.',
    'De présenter cette démonstration comme une signature électronique ayant valeur légale.',
    '<div data-fx="initial-pages" data-fx-pages="5" data-fx-initials="C.O."></div>',
    '<div data-fx="initial-pages" style="color:var(--ink)"></div>',
    { a11y: 'Pages en boutons `aria-pressed` nommés, signature désactivée tant que tout n\'est pas paraphé.' }),
  E('deadline-calc', 'Micro-interaction',
    'On saisit un point de départ et un délai ; la date limite s\'affiche, en jours calendaires ou ouvrés.',
    'Ne plus compter sur ses doigts devant un calendrier.',
    '- `data-fx-days` : délai par défaut (14)',
    'Cabinets, services clients, ressources humaines, administrations.',
    'De le présenter comme un calcul juridique certain : chaque délai a ses règles propres.',
    '<div data-fx="deadline-calc" data-fx-days="14"></div>',
    '<div data-fx="deadline-calc" style="color:var(--ink)"></div>',
    { a11y: 'Champs étiquetés, résultat annoncé, mention d\'avertissement visible.' }),
];
