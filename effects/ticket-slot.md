# `ticket-slot`

**Catégorie :** Micro-interaction

## Intention
Les créneaux de visite montrent leur remplissage ; les complets sont barrés, le choix se résume.

## Ce qu'on ressent
Réserver sans mauvaise surprise à l'entrée.

## Utilisation
```html
<div data-fx="ticket-slot" data-fx-items="10:00:12|11:00:0"></div>
```

## Paramètres
- `data-fx-items` : « hh:mm:places » séparés par `|`
- `data-fx-capacity` (40)

## Quand l'utiliser
Musées, monuments, ateliers, piscines.

## Quand l'éviter
D'inventer une rareté : le compteur doit refléter les vraies places.

## Accessibilité
Groupe radio nommé, créneaux complets désactivés et écrits « Complet ».
