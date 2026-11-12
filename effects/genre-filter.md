# `genre-filter`

**Catégorie :** Navigation

## Intention
Des boutons de genre filtrent un catalogue, et les livres restants réapparaissent en cascade.

## Ce qu'on ressent
Trouver son prochain livre en un clic.

## Utilisation
```html
<div data-fx="genre-filter" data-fx-items="Roman:Titre|Polar:Titre"></div>
```

## Paramètres
- `data-fx-items` : « genre:titre » séparés par `|`

## Quand l'utiliser
Librairies, bibliothèques, catalogues d'éditeurs.

## Quand l'éviter
De vider la liste sans message : le compte reste toujours affiché.

## Accessibilité
Groupe de boutons `aria-pressed`, nombre de résultats annoncé.
