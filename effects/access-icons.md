# `access-icons`

**Catégorie :** Navigation

## Intention
Les services d'accessibilité d'un lieu s'affichent en pastilles qui se déplient sur leur détail.

## Ce qu'on ressent
Savoir avant de venir que tout est prévu.

## Utilisation
```html
<div data-fx="access-icons"></div>
```

## Paramètres
- `data-fx-data` : JSON `[[pictogramme, service, détail], …]`

## Quand l'utiliser
Musées, salles de spectacle, mairies, commerces.

## Quand l'éviter
D'annoncer un service qui n'existe pas ou qui est en panne.

## Accessibilité
Boutons `aria-expanded` reliés à leur détail, pictogrammes masqués.
