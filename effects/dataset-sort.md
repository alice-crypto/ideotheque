# `dataset-sort`

**Catégorie :** Présentation

## Intention
Un tableau de données se trie par colonne, ses lignes glissant jusqu'à leur nouvelle place.

## Ce qu'on ressent
Explorer des données sans tableur.

## Utilisation
```html
<div data-fx="dataset-sort" data-fx-items="Nord:11.2:24|Port:13.5:31"></div>
```

## Paramètres
- `data-fx-items` : lignes « station:valeur:valeur » séparées par `|`

## Quand l'utiliser
Données ouvertes, rapports, classements.

## Quand l'éviter
Un tableau de mille lignes : paginez ou filtrez d'abord.

## Accessibilité
Vrai tableau, en-têtes en boutons avec `aria-sort`.
