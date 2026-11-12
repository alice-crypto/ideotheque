/* Métadonnées — Pack 52 — Ressources humaines */
const E = (id, cat, intent, feel, params, use, avoid, code, demo, extra) =>
  Object.assign({ id, cat, intent, feel, params, use, avoid, code, demo }, extra || {});

module.exports = [
  E('job-offer', 'Présentation',
    'Une offre d\'emploi affiche d\'emblée contrat, lieu, rythme et salaire, et déplie ses missions.',
    'Savoir en cinq secondes si le poste vaut le détour.',
    '- `data-fx-data` : JSON titre, boite, salaire, lieu, rythme, contrat, missions',
    'Sites carrières, jobboards, associations, collectivités.',
    'De masquer le salaire : c\'est l\'information la plus recherchée.',
    '<div data-fx="job-offer" data-fx-data=\'{"titre":"…","salaire":"…"}\'></div>',
    '<div data-fx="job-offer" style="color:var(--ink)"></div>',
    { trigger: 'Rejouer', a11y: 'Missions dans un bouton `aria-expanded`, lien de candidature réel.' }),
  E('salary-band', 'Présentation',
    'Une fourchette de salaire se dessine, et le curseur de l\'offre glisse à sa place, avec le point médian.',
    'La transparence qui rassure avant l\'entretien.',
    '- `data-fx-min` (38), `data-fx-max` (52), `data-fx-value` (46), `data-fx-title`',
    'Sites carrières, grilles internes, négociations annuelles.',
    'De publier une fourchette qui ne correspond pas aux pratiques réelles.',
    '<div data-fx="salary-band" data-fx-min="38" data-fx-max="52" data-fx-value="46"></div>',
    '<div data-fx="salary-band" style="color:var(--ink)"></div>',
    { trigger: 'Rejouer', a11y: 'Bornes et valeur écrites en texte.' }),
];
