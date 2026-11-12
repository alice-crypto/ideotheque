# `workspace-switcher`

**Catégorie :** Navigation

## Intention
Un bouton ouvre la liste des espaces de travail ; on change d'espace et il glisse à sa place.

## Ce qu'on ressent
Jongler entre ses équipes sans se perdre.

## Utilisation
```html
<div data-fx="workspace-switcher" data-fx-items="Atelier Sel:#ff6a3d:12"></div>
```

## Paramètres
- `data-fx-items` : « espace:couleur:membres » séparés par `|`

## Quand l'utiliser
Outils collaboratifs, logiciels en ligne, messageries.

## Quand l'éviter
De mélanger espace et compte : chaque espace doit indiquer clairement où l'on est.

## Accessibilité
Bouton `aria-expanded`, liste `listbox` pilotable aux flèches, Échap pour fermer.
