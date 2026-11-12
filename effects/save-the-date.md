# `save-the-date`

**Catégorie :** Micro-interaction

## Intention
Une carte « réservez la date » s'ouvre et propose d'ajouter l'événement à son agenda.

## Ce qu'on ressent
Ne plus pouvoir dire « je ne savais pas ».

## Utilisation
```html
<div data-fx="save-the-date" data-fx-title="Fête du Port" data-fx-date="2027-07-03T18:00"></div>
```

## Paramètres
- `data-fx-title`, `data-fx-date` (ISO), `data-fx-place`

## Quand l'utiliser
Mariages, festivals, assemblées, lancements.

## Quand l'éviter
D'oublier le fuseau horaire : le fichier utilise l'heure universelle.

## Accessibilité
Date en texte réel, bouton explicite ; le fichier d'agenda est au format standard.
