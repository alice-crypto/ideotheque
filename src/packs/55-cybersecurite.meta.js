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
];
