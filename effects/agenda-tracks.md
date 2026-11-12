# `agenda-tracks`

**Catégorie :** Navigation

## Intention
Le programme de deux salles s'aligne sur une grille horaire, avec la ligne du présent et des favoris étoilés.

## Ce qu'on ressent
Ne rater aucune session, même en courant d'une salle à l'autre.

## Utilisation
```html
<div data-fx="agenda-tracks" data-fx-now="11"></div>
```

## Paramètres
- `data-fx-data` : JSON `[salle, début, fin, titre]` (heures décimales)
- `data-fx-now` : heure courante (11)

## Quand l'utiliser
Conférences, festivals, salons, colloques.

## Quand l'éviter
Plus de trois salles sur mobile : passez à une liste par salle.

## Accessibilité
Sessions en boutons `aria-pressed` pour les favoris, titres écrits.
