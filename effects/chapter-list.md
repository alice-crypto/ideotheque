# `chapter-list`

**Catégorie :** Navigation

## Intention
Un sommaire liste les chapitres avec leur durée, coche ceux qui sont lus et dit ce qui reste.

## Ce qu'on ressent
Savoir où l'on en est, et combien il reste.

## Utilisation
```html
<div data-fx="chapter-list" data-fx-items="Le départ:12|La traversée:18"></div>
```

## Paramètres
- `data-fx-items` : « chapitre:minutes » séparés par `|`
- `data-fx-read` : chapitres déjà lus (1)

## Quand l'utiliser
Livres numériques, formations, documentation longue.

## Quand l'éviter
De cacher les chapitres non lus : le sommaire reste complet.

## Accessibilité
Vraies cases à cocher étiquetées, résumé annoncé.
