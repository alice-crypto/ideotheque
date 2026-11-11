# `drop-countdown`

**Catégorie :** État

## Intention
Un compte à rebours mène à une sortie, puis cède la place au lien.

## Ce qu'on ressent
L'attente d'une nouveauté, avec une vraie date.

## Utilisation
```html
<div data-fx="drop-countdown" data-fx-date="2027-03-01T10:00"></div>
```

## Paramètres
- `data-fx-date`, `data-fx-href`, `data-fx-label`

## Quand l'utiliser
Collections, lancements, billetteries.

## Quand l'éviter
Un faux compte à rebours qui repart à zéro : ce serait trompeur.

## Accessibilité
Rôle `timer`, lien réel qui apparaît à la sortie.
