# `desk-booking`

**Catégorie :** Micro-interaction

## Intention
Un plan d'étage montre les postes libres et occupés ; on réserve le sien d'un toucher.

## Ce qu'on ressent
Arriver au bureau en sachant où s'asseoir.

## Utilisation
```html
<div data-fx="desk-booking" data-fx-items="0110|1001"></div>
```

## Paramètres
- `data-fx-items` : rangées de postes (`1` occupé, `0` libre) séparées par `|`

## Quand l'utiliser
Bureaux partagés, espaces de coworking, bibliothèques.

## Quand l'éviter
D'afficher qui occupe quel poste sans l'accord des personnes.

## Accessibilité
Postes en boutons nommés avec leur état, occupés désactivés, réservation annoncée.
