# `article-outline`

**Catégorie :** Navigation

## Intention
Le plan d'un texte réglementaire se déplie titre par titre, sur ses articles numérotés et leurs alinéas.

## Ce qu'on ressent
S'orienter dans un règlement de cinquante pages.

## Utilisation
```html
<div data-fx="article-outline"></div>
```

## Paramètres
- `data-fx-data` : JSON `[[titre, [[article, [alinéas]], …]], …]`

## Quand l'utiliser
Règlements intérieurs, statuts, conditions générales, codes de conduite.

## Quand l'éviter
De renuméroter différemment du texte officiel.

## Accessibilité
Titres en boutons `aria-expanded`, listes imbriquées.
