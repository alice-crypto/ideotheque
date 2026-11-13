/* Métadonnées — Pack 91 — Perle voyageuse */
const E = (id, cat, intent, feel, params, use, avoid, code, demo, extra) =>
  Object.assign({ id, cat, intent, feel, params, use, avoid, code, demo }, extra || {});

module.exports = [
  E('pearl-journey', 'Défilement',
    'Une perle nacrée flotte derrière la page et voyage de section en section : elle se déplace, grandit ou rétrécit, et change de forme (perle, perle baroque, goutte, anneau, flacon) au fil du défilement.',
    'Un objet précieux qui accompagne la lecture, comme suspendu dans l\'eau.',
    '- Sur l\'effet : `data-fx-layer="front"` pour passer devant le contenu (derrière par défaut), `data-fx-auto="true"` pour une perle seule qui enchaîne ses formes dans son cadre\n- Sur chaque section : `data-fx-pearl="x y taille forme verre"` (x et y de −1 à 1, taille en part de la hauteur d\'écran, forme : perle, baroque, goutte, anneau ou flacon, verre de 0 à 1)\n- `data-fx-pearl-mobile` : la même chose pour les petits écrans, `data-fx-pearl-at` : moment de la section, de 0 à 1 (0,5)\n- Un bouton `data-fx-pearl-release` dissout la perle, puis la rassemble',
    'Pages de marque, produits de luxe, parfums, joaillerie, récits immersifs.',
    'De placer la perle derrière un texte long : laissez-lui un côté libre. Les sections doivent avoir un fond transparent pour qu\'on la voie.',
    '<div data-fx="pearl-journey"></div>\n<section data-fx-pearl="0.5 0.1 0.3 perle 0">…</section>\n<section data-fx-pearl="-0.6 -0.3 0.14 baroque 0">…</section>\n<section data-fx-pearl="0.4 0 0.26 anneau 0.3" data-fx-pearl-mobile="0 0.3 0.16 anneau 0.3">…</section>\n<section data-fx-pearl="0.45 0 0.32 flacon 0.8">…</section>',
    '<div data-fx="pearl-journey" data-fx-auto="true"></div>',
    { trigger: 'Libérer la lumière', a11y: 'Purement décoratif (`aria-hidden`) et sans clic possible sur la perle ; l\'animation s\'arrête si le mouvement est réduit, et un repli en CSS remplace le rendu 3D quand il n\'est pas disponible.' }),
];
