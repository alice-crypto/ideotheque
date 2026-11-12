# `release-tags`

**Catégorie :** Navigation

## Intention
Les notes de version se filtrent par type, chaque changement portant son étiquette colorée.

## Ce qu'on ressent
Voir d'un coup d'œil ce qui a changé pour soi.

## Utilisation
```html
<div data-fx="release-tags" data-fx-items="Nouveau:Export PDF"></div>
```

## Paramètres
- `data-fx-items` : « type:changement » séparés par `|` (Nouveau, Amélioré, Corrigé)

## Quand l'utiliser
Logiciels en ligne, applications, documentation.

## Quand l'éviter
D'oublier de mentionner les changements qui cassent un usage existant.

## Accessibilité
Filtres en boutons `aria-pressed`, type écrit en mot.
