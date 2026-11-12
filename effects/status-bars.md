# `status-bars`

**Catégorie :** État

## Intention
Une page d'état montre chaque service jour par jour, les incidents en orange, avec la disponibilité.

## Ce qu'on ressent
La confiance par la transparence.

## Utilisation
```html
<div data-fx="status-bars"></div>
```

## Paramètres
- `data-fx-data` : JSON `[[service, [jours d'incident]], …]`

## Quand l'utiliser
Logiciels en ligne, hébergeurs, services publics numériques.

## Quand l'éviter
De cacher un incident : la page d'état doit dire la vérité.

## Accessibilité
Disponibilité écrite par service, état de chaque jour dans l'info-bulle.
