# `team-presence`

**Catégorie :** Présentation

## Intention
Un planning montre qui est au bureau, en télétravail ou absent chaque jour, avec le compte des présents.

## Ce qu'on ressent
Savoir quel jour venir pour voir son équipe.

## Utilisation
```html
<div data-fx="team-presence" data-fx-items="Lou:BTBBA|Noé:TBBTB"></div>
```

## Paramètres
- `data-fx-items` : « prénom:code par jour (B, T, A) » séparés par `|`

## Quand l'utiliser
Intranets, outils d'équipe, gestion des bureaux partagés.

## Quand l'éviter
D'afficher le motif d'une absence : « absent » suffit.

## Accessibilité
Vrai tableau, chaque pastille nommée en mots ; motifs doublés par la légende.
