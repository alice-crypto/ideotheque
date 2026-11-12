# `shelf-browse`

**Catégorie :** Navigation

## Intention
Une étagère de dos de livres : celui qu'on choisit se soulève et affiche sa fiche.

## Ce qu'on ressent
Flâner devant les rayons, comme en vrai.

## Utilisation
```html
<div data-fx="shelf-browse" data-fx-items="Le Phare:Noé Variel:#8c2f39:120"></div>
```

## Paramètres
- `data-fx-items` : « titre:auteur:couleur:hauteur » séparés par `|`

## Quand l'utiliser
Librairies, bibliothèques, catalogues d'éditeurs.

## Quand l'éviter
Une étagère de cent livres : au-delà d'une dizaine, préférez une liste filtrable.

## Accessibilité
Chaque dos est un bouton `aria-pressed`, la fiche est annoncée.
