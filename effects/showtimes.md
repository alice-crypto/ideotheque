# `showtimes`

**Catégorie :** Présentation

## Intention
Les séances du jour s'affichent, les passées s'éteignent et la prochaine ressort.

## Ce qu'on ressent
On sait tout de suite si on a le temps d'y aller.

## Utilisation
```html
<div data-fx="showtimes" data-fx-items="20:45:VF|22:30:VOST"></div>
```

## Paramètres
- `data-fx-items` : « h:m:version » séparés par `|`

## Quand l'utiliser
Cinémas, théâtres, visites guidées.

## Quand l'éviter
Des horaires figés dans la page : reliez-les au vrai programme.

## Accessibilité
Filtres `aria-pressed`, séances passées désactivées, prochaine annoncée.
