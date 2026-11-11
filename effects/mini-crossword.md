# `mini-crossword`

**Catégorie :** Micro-interaction

## Intention
Une mini grille de mots croisés se remplit au clavier, et se vérifie à la demande.

## Ce qu'on ressent
La pause café du journal, en trois minutes.

## Utilisation
```html
<div data-fx="mini-crossword" data-fx-grid="PORT#|AIRE#" data-fx-clues="Lieu des bateaux|Surface"></div>
```

## Paramètres
- `data-fx-grid` : lignes séparées par `|`, `#` pour une case noire
- `data-fx-clues` : définitions horizontales

## Quand l'utiliser
Médias, newsletters, sites éducatifs.

## Quand l'éviter
Une grande grille : ce composant ne gère que les définitions horizontales.

## Accessibilité
Chaque case est un champ nommé par sa position, définitions en liste, résultat annoncé.
