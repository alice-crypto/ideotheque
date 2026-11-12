# `exhibit-list`

**Catégorie :** Navigation

## Intention
Un bordereau de pièces se renumérote seul quand une pièce est déplacée ou retirée.

## Ce qu'on ressent
Un dossier en ordre, sans renuméroter à la main.

## Utilisation
```html
<div data-fx="exhibit-list" data-fx-items="Contrat signé|Facture"></div>
```

## Paramètres
- `data-fx-items` : pièces séparées par `|`

## Quand l'utiliser
Cabinets, services contentieux, dossiers administratifs, appels d'offres.

## Quand l'éviter
Plus d'une trentaine de pièces : passez à un tableau avec glisser-déposer.

## Accessibilité
Boutons nommés avec la pièce, focus conservé après déplacement, changement annoncé.
