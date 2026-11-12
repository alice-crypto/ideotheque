# `feature-flags`

**Catégorie :** Micro-interaction

## Intention
Chaque fonction s'active et se déploie à une part réglable des utilisateurs, avec sa jauge.

## Ce qu'on ressent
Lancer une nouveauté sans risquer tout le monde d'un coup.

## Utilisation
```html
<div data-fx="feature-flags" data-fx-items="export-pdf:1:100"></div>
```

## Paramètres
- `data-fx-items` : « fonction:0 ou 1:pourcentage » séparés par `|`

## Quand l'utiliser
Consoles techniques, équipes produit, documentation interne.

## Quand l'éviter
De confondre ce réglage d'interface avec un vrai mécanisme de déploiement côté serveur.

## Accessibilité
Interrupteurs et curseurs nommés, état écrit.
