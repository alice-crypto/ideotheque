# `ticket-tiers`

**Catégorie :** Micro-interaction

## Intention
On choisit son tarif et le nombre de billets ; le total, frais compris, se recalcule.

## Ce qu'on ressent
Savoir combien on paie, sans surprise à la dernière étape.

## Utilisation
```html
<div data-fx="ticket-tiers" data-fx-items="Lève-tôt:19:0|Normal:29:120"></div>
```

## Paramètres
- `data-fx-items` : « tarif:prix:places restantes » séparés par `|`

## Quand l'utiliser
Billetteries, ateliers, conférences, spectacles.

## Quand l'éviter
D'ajouter des frais à l'étape suivante : le total affiché doit être le total payé.

## Accessibilité
Groupe radio nommé, tarifs épuisés désactivés, quantité et total annoncés.
