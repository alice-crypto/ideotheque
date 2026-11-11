# `embargo-countdown`

**Catégorie :** État

## Intention
Un communiqué reste masqué jusqu'à l'heure de levée de l'embargo, puis apparaît.

## Ce qu'on ressent
La rigueur d'une salle de presse.

## Utilisation
```html
<div data-fx="embargo-countdown" data-fx-date="2027-03-01T09:00">…</div>
```

## Paramètres
- `data-fx-date` ou `data-fx-seconds` (8)

## Quand l'utiliser
Communiqués de presse, résultats, annonces.

## Quand l'éviter
D'y mettre un vrai contenu confidentiel : il est déjà dans la page, juste masqué.

## Accessibilité
Rôle `timer`, contenu `hidden` jusqu'à la levée.
