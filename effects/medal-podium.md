# `medal-podium`

**Catégorie :** Entrée

## Intention
Les marches d'un podium montent, puis les médailles tombent sur les gagnants.

## Ce qu'on ressent
La cérémonie, en petit.

## Utilisation
```html
<div data-fx="medal-podium" data-fx-items="Alex|Sam|Noa"></div>
```

## Paramètres
- `data-fx-items` : trois noms, du premier au troisième, séparés par `|`

## Quand l'utiliser
Compétitions, concours, classements internes.

## Quand l'éviter
Un classement contestable : un podium donne du poids au résultat.

## Accessibilité
Le classement complet est dans `aria-label` et la liste est ordonnée.
