# `regex-tester`

**Catégorie :** Micro-interaction

## Intention
Une expression régulière s'applique en direct au texte de test, ses correspondances surlignées.

## Ce qu'on ressent
Mettre au point une expression sans aller-retour.

## Utilisation
```html
<div data-fx="regex-tester" data-fx-pattern="\d+"></div>
```

## Paramètres
- `data-fx-pattern`, `data-fx-text`

## Quand l'utiliser
Documentations, outils développeurs, cours de programmation.

## Quand l'éviter
Des expressions catastrophiques sur de longs textes : le nombre de correspondances est limité.

## Accessibilité
Champs nommés, résultat et erreurs annoncés.
