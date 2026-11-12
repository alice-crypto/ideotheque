# `sensor-stream`

**Catégorie :** État

## Intention
Un capteur envoie ses mesures en direct : la courbe défile, avec la dernière valeur, le minimum et le maximum.

## Ce qu'on ressent
Prendre le pouls d'une station de mesure.

## Utilisation
```html
<div data-fx="sensor-stream" data-fx-label="Température, station Nord"></div>
```

## Paramètres
- `data-fx-label`, `data-fx-start` (18), `data-fx-every` (600 ms)

## Quand l'utiliser
Stations météo, laboratoires, objets connectés, tableaux de bord.

## Quand l'éviter
D'afficher des données simulées sans le dire : branchez de vraies mesures.

## Accessibilité
Valeurs écrites, mise en pause par un bouton `aria-pressed` ; arrêt si l'animation est réduite.
