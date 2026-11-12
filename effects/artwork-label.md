# `artwork-label`

**Catégorie :** Présentation

## Intention
Le cartel d'une œuvre s'imprime ligne à ligne, et déplie son commentaire à la demande.

## Ce qu'on ressent
La sobriété d'un mur de musée.

## Utilisation
```html
<div data-fx="artwork-label" data-fx-data='{"titre":"…","auteur":"…"}'></div>
```

## Paramètres
- `data-fx-data` : JSON titre, auteur, date, tech, dim, inv, com

## Quand l'utiliser
Collections en ligne, musées, galeries, catalogues d'exposition.

## Quand l'éviter
D'inventer une attribution : un cartel engage l'institution.

## Accessibilité
Commentaire dans un bouton `aria-expanded` relié par `aria-controls`.
