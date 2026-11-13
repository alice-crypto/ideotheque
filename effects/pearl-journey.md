# `pearl-journey`

**Catégorie :** Défilement

## Intention
Une perle nacrée flotte derrière la page et voyage de section en section : elle se déplace, grandit ou rétrécit, et change de forme (perle, perle baroque, goutte, anneau, flacon) au fil du défilement.

## Ce qu'on ressent
Un objet précieux qui accompagne la lecture, comme suspendu dans l'eau.

## Utilisation
```html
<div data-fx="pearl-journey"></div>
<section data-fx-pearl="0.5 0.1 0.3 perle 0">…</section>
<section data-fx-pearl="-0.6 -0.3 0.14 baroque 0">…</section>
<section data-fx-pearl="0.4 0 0.26 anneau 0.3" data-fx-pearl-mobile="0 0.3 0.16 anneau 0.3">…</section>
<section data-fx-pearl="0.45 0 0.32 flacon 0.8">…</section>
```

## Paramètres
- Sur l'effet : `data-fx-layer="front"` pour passer devant le contenu (derrière par défaut), `data-fx-auto="true"` pour une perle seule qui enchaîne ses formes dans son cadre
- Sur chaque section : `data-fx-pearl="x y taille forme verre"` (x et y de −1 à 1, taille en part de la hauteur d'écran, forme : perle, baroque, goutte, anneau ou flacon, verre de 0 à 1)
- `data-fx-pearl-mobile` : la même chose pour les petits écrans, `data-fx-pearl-at` : moment de la section, de 0 à 1 (0,5)
- Un bouton `data-fx-pearl-release` dissout la perle, puis la rassemble

## Quand l'utiliser
Pages de marque, produits de luxe, parfums, joaillerie, récits immersifs.

## Quand l'éviter
De placer la perle derrière un texte long : laissez-lui un côté libre. Les sections doivent avoir un fond transparent pour qu'on la voie.

## Accessibilité
Purement décoratif (`aria-hidden`) et sans clic possible sur la perle ; l'animation s'arrête si le mouvement est réduit, et un repli en CSS remplace le rendu 3D quand il n'est pas disponible.
