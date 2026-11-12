/* Métadonnées — Pack 55 — Cybersécurité */
const E = (id, cat, intent, feel, params, use, avoid, code, demo, extra) =>
  Object.assign({ id, cat, intent, feel, params, use, avoid, code, demo }, extra || {});

module.exports = [
  E('otp-input', 'Micro-interaction',
    'Un code de vérification se saisit chiffre par chiffre ou d\'un collage, et se valide dès qu\'il est complet.',
    'La double authentification, sans friction.',
    '- `data-fx-length` (6), `data-fx-code` : code accepté dans la démonstration',
    'Connexions sécurisées, confirmations de paiement, inscriptions.',
    'De vérifier le code dans la page : la vérification doit se faire côté serveur.',
    '<div data-fx="otp-input"></div>',
    '<div data-fx="otp-input" style="color:var(--ink)"></div>',
    { a11y: 'Groupe nommé, chaque case annonce sa position, collage accepté, saisie automatique du code proposée.' }),
  E('password-meter', 'Micro-interaction',
    'Une jauge estime la solidité d\'un mot de passe, et chaque critère se coche en direct.',
    'Choisir un mot de passe solide, en comprenant pourquoi.',
    'Aucun réglage. Rien n\'est envoyé ni stocké.',
    'Inscriptions, changements de mot de passe, pédagogie de la sécurité.',
    'D\'imposer des règles absurdes : une longue phrase de passe vaut mieux qu\'un mot court compliqué.',
    '<div data-fx="password-meter"></div>',
    '<div data-fx="password-meter" style="color:var(--ink)"></div>',
    { a11y: 'Champ nommé, bouton d\'affichage `aria-pressed`, niveau annoncé, critères écrits.' }),
  E('phishing-spot', 'Micro-interaction',
    'Un faux courriel cache quatre indices de fraude ; chaque indice trouvé s\'entoure et s\'explique.',
    'Apprendre à se méfier, en jouant.',
    'Aucun réglage. Courriel fictif, domaines en .example.',
    'Formations à la sécurité, sensibilisation des équipes, écoles.',
    'D\'utiliser le nom ou le logo d\'une vraie banque dans l\'exemple.',
    '<div data-fx="phishing-spot"></div>',
    '<div data-fx="phishing-spot" style="color:var(--ink)"></div>',
    { a11y: 'Indices en boutons, explication annoncée, score écrit.' }),
];
