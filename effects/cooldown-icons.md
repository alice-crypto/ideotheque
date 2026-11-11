# `cooldown-icons`

**Catégorie :** Micro-interaction

## Intention
Des compétences se rechargent après usage, avec un voile qui balaie leur icône.

## Ce qu'on ressent
Le rythme du combat, l'attente qui se voit.

## Utilisation
```html
<div data-fx="cooldown-icons" data-fx-items="Bouclier:🛡:3"></div>
```

## Paramètres
- `data-fx-items` : « nom:icône:secondes » séparés par `|`

## Quand l'utiliser
Jeux, limites d'envoi (relances), actions rate-limitées.

## Quand l'éviter
De cacher le temps restant : il reste écrit.

## Accessibilité
Boutons nommés, désactivés pendant la recharge, état annoncé.
