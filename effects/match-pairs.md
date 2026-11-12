# `match-pairs`

**Catégorie :** Micro-interaction

## Intention
On associe chaque mot à sa définition ; les bonnes paires prennent la même couleur.

## Ce qu'on ressent
Relier les idées, comme au tableau.

## Utilisation
```html
<div data-fx="match-pairs" data-fx-items="Delta:Embouchure en éventail|Méandre:Courbe"></div>
```

## Paramètres
- `data-fx-items` : « mot:définition » séparés par `|`

## Quand l'utiliser
Cours en ligne, langues, vocabulaire technique.

## Quand l'éviter
Plus de cinq paires : au-delà, l'exercice devient une recherche fastidieuse.

## Accessibilité
Vrais boutons, sélection `aria-pressed`, résultat annoncé ; une paire trouvée garde une coche implicite (bouton désactivé).
