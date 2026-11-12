# `bookmark-ribbon`

**Catégorie :** Micro-interaction

## Intention
Un ruban de signet descend sur la page quand on la marque, et remonte quand on l'enlève.

## Ce qu'on ressent
Le geste du livre papier, à l'écran.

## Utilisation
```html
<div data-fx="bookmark-ribbon" data-fx-page="128"><p>…</p></div>
```

## Paramètres
- `data-fx-page` : numéro de page (128)

## Quand l'utiliser
Liseuses, sites de lecture, documentation longue.

## Quand l'éviter
De confondre signet et favori : le signet marque un endroit dans un texte.

## Accessibilité
Bouton nommé `aria-pressed`, état annoncé.
