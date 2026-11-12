# `diff-lines`

**Catégorie :** Présentation

## Intention
Un correctif colore ses lignes retirées et ajoutées, avec le compte des changements.

## Ce qu'on ressent
Comprendre un changement de code en un coup d'œil.

## Utilisation
```html
<div data-fx="diff-lines" data-fx-text="-ancien&#10;+nouveau"></div>
```

## Paramètres
- `data-fx-text` : lignes préfixées par `+`, `-` ou une espace

## Quand l'utiliser
Blogs techniques, documentations de migration, revues de code.

## Quand l'éviter
De dépendre de la seule couleur : chaque ligne garde son signe + ou −.

## Accessibilité
Signes + et − écrits sur chaque ligne, total en texte.
