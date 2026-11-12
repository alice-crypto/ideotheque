# `roadmap-lanes`

**Catégorie :** Présentation

## Intention
Une feuille de route place chaque chantier dans son couloir et sur ses trimestres, le trimestre en cours teinté.

## Ce qu'on ressent
Une stratégie lisible sur une seule ligne de temps.

## Utilisation
```html
<div data-fx="roadmap-lanes" data-fx-now="1"></div>
```

## Paramètres
- `data-fx-data` : JSON `[[couloir, [[début, durée, chantier], …]], …]`
- `data-fx-now` : trimestre en cours, de 0 à 3 (1)

## Quand l'utiliser
Conseil stratégique, produits numériques, collectivités.

## Quand l'éviter
De la présenter comme un engagement ferme : une feuille de route évolue.

## Accessibilité
Chantiers et couloirs en texte, dans l'ordre de lecture.
