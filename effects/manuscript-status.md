# `manuscript-status`

**Catégorie :** État

## Intention
Le suivi d'un manuscrit montre les étapes franchies et celle en cours, avec les dates.

## Ce qu'on ressent
Attendre une réponse, mais sans être dans le noir.

## Utilisation
```html
<div data-fx="manuscript-status" data-fx-step="2"></div>
```

## Paramètres
- `data-fx-items` : « étape:date » séparés par `|`
- `data-fx-step` : étape en cours (2)

## Quand l'utiliser
Maisons d'édition, concours, revues, appels à projets.

## Quand l'éviter
D'afficher une étape « en cours » qui ne bouge pas pendant des mois sans explication.

## Accessibilité
Liste ordonnée, étape en cours marquée `aria-current`.
