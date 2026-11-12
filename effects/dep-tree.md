# `dep-tree`

**Catégorie :** Navigation

## Intention
L'arbre des dépendances d'un projet se déplie branche par branche, avec le compte total.

## Ce qu'on ressent
Savoir d'où vient ce paquet qu'on n'a jamais installé.

## Utilisation
```html
<div data-fx="dep-tree"></div>
```

## Paramètres
- `data-fx-data` : objet JSON imbriqué « nom@version »

## Quand l'utiliser
Documentations, audits de sécurité, revues de projet.

## Quand l'éviter
D'afficher des arbres de centaines de nœuds sans recherche.

## Accessibilité
Rôles `tree` et `treeitem`, navigation aux flèches, état `aria-expanded`.
