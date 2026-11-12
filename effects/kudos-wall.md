# `kudos-wall`

**Catégorie :** Micro-interaction

## Intention
Un mur affiche les remerciements entre collègues, et chacun peut applaudir.

## Ce qu'on ressent
Une culture où l'on se dit merci.

## Utilisation
```html
<div data-fx="kudos-wall" data-fx-items="Lou → Noé:Merci !:4"></div>
```

## Paramètres
- `data-fx-items` : « de → à:message:applaudissements » séparés par `|`

## Quand l'utiliser
Intranets, messageries d'équipe, associations.

## Quand l'éviter
D'en faire un classement de popularité : pas de tableau des « plus applaudis ».

## Accessibilité
Boutons `aria-pressed` nommés avec le compte.
