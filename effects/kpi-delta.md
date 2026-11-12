# `kpi-delta`

**Catégorie :** Présentation

## Intention
Des indicateurs clés affichent leur valeur, leur évolution en pourcentage et une courbe de tendance.

## Ce qu'on ressent
Le pouls de l'activité, en trois tuiles.

## Utilisation
```html
<div data-fx="kpi-delta" data-fx-items="Délai moyen:4.2:5.1: j:-1"></div>
```

## Paramètres
- `data-fx-items` : « nom:valeur:précédent:unité:sens » séparés par `|` (sens 1 si la hausse est bonne, −1 sinon)

## Quand l'utiliser
Tableaux de bord, comités de direction, rapports mensuels.

## Quand l'éviter
De colorer en vert une hausse qui est une mauvaise nouvelle : le sens est réglable.

## Accessibilité
Valeurs et évolutions écrites ; flèche et couleur doublées par le signe.
