# `risk-matrix`

**Catégorie :** Présentation

## Intention
Des risques se placent dans une matrice probabilité × impact, et livrent leur criticité au toucher.

## Ce qu'on ressent
Voir d'un coup d'œil ce qui doit empêcher de dormir.

## Utilisation
```html
<div data-fx="risk-matrix" data-fx-items="R1:Panne serveur:2:4"></div>
```

## Paramètres
- `data-fx-items` : « code:risque:probabilité 1-5:impact 1-5 » séparés par `|`

## Quand l'utiliser
Audits, gestion de projet, conformité, comités des risques.

## Quand l'éviter
De considérer la matrice comme une vérité : les notes sont des estimations.

## Accessibilité
Chaque risque est un bouton nommé avec ses notes, criticité annoncée en mots.
