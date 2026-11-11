# `price-tag-swing`

**Catégorie :** Entrée

## Intention
Une étiquette de prix tombe et se balance, avec l'ancien prix barré et la réduction.

## Ce qu'on ressent
Les soldes, avec l'élégance d'une vraie étiquette.

## Utilisation
```html
<div data-fx="price-tag-swing" data-fx-was="89" data-fx-now="59"></div>
```

## Paramètres
- `data-fx-was` (89), `data-fx-now` (59), `--fx-tag`

## Quand l'utiliser
Soldes, vitrines, offres.

## Quand l'éviter
Un faux prix barré : il doit être le vrai prix pratiqué avant.

## Accessibilité
Rôle `img`, prix et réduction dans `aria-label`.
