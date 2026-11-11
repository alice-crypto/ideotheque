# `sample-box`

**Catégorie :** Micro-interaction

## Intention
On choisit un nombre limité d'échantillons, qui tombent dans les cases d'un coffret.

## Ce qu'on ressent
Le plaisir de composer son petit cadeau.

## Utilisation
```html
<div data-fx="sample-box" data-fx-max="3"></div>
```

## Paramètres
- `data-fx-items` : « nom:couleur » séparés par `|`
- `data-fx-max` (3)

## Quand l'utiliser
Coffrets, box d'abonnement, dégustations.

## Quand l'éviter
De masquer la limite : elle doit être claire avant le choix.

## Accessibilité
Boutons `aria-pressed`, désactivés à la limite, reste annoncé.
