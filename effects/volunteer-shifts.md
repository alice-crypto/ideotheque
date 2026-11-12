# `volunteer-shifts`

**Catégorie :** Micro-interaction

## Intention
Les créneaux de bénévoles montrent leurs places en pastilles ; on s'inscrit d'un clic, les complets se ferment.

## Ce qu'on ressent
Donner un coup de main, sans tableau papier.

## Utilisation
```html
<div data-fx="volunteer-shifts" data-fx-items="Accueil 9 h-12 h:4:3"></div>
```

## Paramètres
- `data-fx-items` : « créneau:places:inscrits » séparés par `|`

## Quand l'utiliser
Festivals, associations, écoles, clubs sportifs.

## Quand l'éviter
D'oublier l'annulation : se désinscrire doit être aussi simple que s'inscrire.

## Accessibilité
Boutons `aria-pressed` nommés avec le créneau et les places restantes.
