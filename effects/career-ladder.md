# `career-ladder`

**Catégorie :** Navigation

## Intention
Une grille d'évolution empile ses niveaux, marque la position actuelle et détaille les attentes de chaque niveau.

## Ce qu'on ressent
Savoir comment progresser, noir sur blanc.

## Utilisation
```html
<div data-fx="career-ladder" data-fx-level="1"></div>
```

## Paramètres
- `data-fx-data` : JSON `[[niveau, attentes], …]` du plus bas au plus haut
- `data-fx-level` : niveau actuel, à partir de 0 (1)

## Quand l'utiliser
Ressources humaines, entretiens annuels, sites carrières.

## Quand l'éviter
Des attentes floues : chaque niveau doit décrire des comportements observables.

## Accessibilité
Niveaux en boutons `aria-pressed`, position écrite, attentes annoncées.
