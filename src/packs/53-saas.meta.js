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
  E('plan-compare', 'Présentation',
    'Un tableau compare les offres ; la colonne choisie ou survolée s\'éclaire, ses coches grossissent.',
    'Choisir son offre sans plisser les yeux.',
    '- `data-fx-items` : « fonction:inclusions » (ex. `011`) séparés par `|`',
    'Logiciels en ligne, abonnements, forfaits.',
    'De masquer une limite importante dans une note de bas de page.',
    '<div data-fx="plan-compare" data-fx-items="Projets illimités:011"></div>',
    '<div data-fx="plan-compare" style="color:var(--ink)"></div>',
    { a11y: 'Vrai tableau, coches nommées « inclus » ou « non inclus », colonnes en boutons `aria-pressed`.' }),
  E('usage-quota', 'État',
    'Les quotas d\'un forfait se remplissent, passent à l\'orange près du seuil et au rouge à la limite.',
    'Ne jamais être bloqué par surprise.',
    '- `data-fx-items` : « quota:utilisé:limite:unité » séparés par `|`',
    'Logiciels en ligne, hébergement, forfaits mobiles.',
    'De bloquer sans prévenir : l\'alerte doit venir avant la limite.',
    '<div data-fx="usage-quota" data-fx-items="Stockage:3.1:5: Go"></div>',
    '<div data-fx="usage-quota" style="color:var(--ink)"></div>',
    { trigger: 'Rejouer', a11y: 'Valeurs et alertes écrites en texte.' }),
];
