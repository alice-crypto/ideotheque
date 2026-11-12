# `bundle-size`

**Catégorie :** Présentation

## Intention
Le poids des dépendances se compare en barres, brut ou compressé, avec l'impact sur le temps de chargement.

## Ce qu'on ressent
Voir ce que coûte chaque bibliothèque à l'utilisateur.

## Utilisation
```html
<div data-fx="bundle-size" data-fx-items="graphiques:212:68"></div>
```

## Paramètres
- `data-fx-items` : « dépendance:Ko brut:Ko compressé » séparés par `|`

## Quand l'utiliser
Blogs techniques, documentations de performance, revues de code.

## Quand l'éviter
D'ignorer le coût d'exécution : le poids n'est qu'une partie de l'histoire.

## Accessibilité
Case étiquetée, tailles écrites, total annoncé.
