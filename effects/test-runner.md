# `test-runner`

**Catégorie :** État

## Intention
Des tests s'exécutent un à un, se cochent ou échouent avec leur message, puis le bilan s'affiche.

## Ce qu'on ressent
La satisfaction de la ligne toute verte, ou presque.

## Utilisation
```html
<div data-fx="test-runner" data-fx-items="calcule le total:1|refuse un code expiré:0"></div>
```

## Paramètres
- `data-fx-items` : « nom:1 ou 0 » séparés par `|`

## Quand l'utiliser
Documentations, tutoriels, pages de démonstration d'outils.

## Quand l'éviter
De simuler de vrais résultats dans un rapport : c'est une illustration.

## Accessibilité
Signes ✓ et ✕ écrits, bilan annoncé en région `status`.
