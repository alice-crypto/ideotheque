/* Métadonnées — Pack 41 — Musique */
const E = (id, cat, intent, feel, params, use, avoid, code, demo, extra) =>
  Object.assign({ id, cat, intent, feel, params, use, avoid, code, demo }, extra || {});

module.exports = [
  E('vinyl-spin', 'Micro-interaction',
    'Un vinyle démarre et ralentit comme une vraie platine, et le bras se pose sur le disque.',
    'Le craquement d\'un disque qu\'on aime, en silence.',
    'Aucun réglage dans l\'attribut.',
    'Disquaires, artistes, radios, cafés-concerts.',
    'De suggérer une lecture réelle : aucun son n\'est joué.',
    '<div data-fx="vinyl-spin"></div>',
    '<div data-fx="vinyl-spin" style="color:var(--ink)"></div>',
    { trigger: 'Lecture', a11y: 'Vrai bouton `aria-pressed`, platine décorative.' }),
  E('piano-keys', 'Micro-interaction',
    'Un clavier joue de vraies notes, synthétisées dans le navigateur au toucher.',
    'Le plaisir d\'appuyer sur une touche et d\'entendre la note.',
    'Aucun réglage. Le son ne démarre qu\'après un geste.',
    'Écoles de musique, pédagogie, jeux.',
    'Une page silencieuse par nature, comme une bibliothèque : prévenez qu\'il y a du son.',
    '<div data-fx="piano-keys"></div>',
    '<div data-fx="piano-keys" style="color:var(--ink)"></div>',
    { a11y: 'Touches nommées par leur note, jouables au clavier, note annoncée.' }),
  E('drum-pad', 'Micro-interaction',
    'Quatre pads de batterie jouent des sons synthétisés, au toucher ou au clavier.',
    'Taper le rythme, et l\'entendre.',
    'Aucun réglage. Le son ne démarre qu\'après un geste.',
    'Production musicale, écoles, jeux.',
    'Une page où le son surprendrait : prévenez-en le visiteur.',
    '<div data-fx="drum-pad"></div>',
    '<div data-fx="drum-pad"></div>',
    { a11y: 'Pads en vrais boutons nommés, jouables à Entrée.' }),
];
