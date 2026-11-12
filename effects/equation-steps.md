# `equation-steps`

**Catégorie :** Texte

## Intention
Une équation se résout ligne à ligne, chaque étape annonçant l'opération qui y mène.

## Ce qu'on ressent
Comprendre le raisonnement, pas seulement le résultat.

## Utilisation
```html
<div data-fx="equation-steps" data-fx-items="2x + 3 = 11:|2x = 8:on retire 3|x = 4:on divise par 2"></div>
```

## Paramètres
- `data-fx-items` : « ligne:justification » séparés par `|`

## Quand l'utiliser
Cours de mathématiques, physique, soutien scolaire.

## Quand l'éviter
D'y mettre des formules complexes : pour cela, utilisez un vrai moteur de rendu mathématique.

## Accessibilité
Étapes en liste ordonnée annoncée, justification écrite.
