# `terminal-session`

**Catégorie :** Entrée

## Intention
Une session de terminal se joue toute seule : chaque commande se tape, puis sa sortie s'affiche.

## Ce qu'on ressent
L'installation en trente secondes, comme si on y était.

## Utilisation
```html
<div data-fx="terminal-session"></div>
```

## Paramètres
- `data-fx-data` : JSON `[[commande, sortie], …]`

## Quand l'utiliser
Pages d'accueil d'outils, documentations, présentations.

## Quand l'éviter
D'y mettre des commandes dangereuses à copier sans réfléchir.

## Accessibilité
Image nommée avec l'ensemble des commandes et sorties ; la frappe n'est pas lue lettre à lettre.
