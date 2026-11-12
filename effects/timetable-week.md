# `timetable-week`

**Catégorie :** Présentation

## Intention
Un emploi du temps de la semaine met en évidence le jour et le cours en cours.

## Ce qu'on ressent
Savoir d'un regard où l'on doit être.

## Utilisation
```html
<div data-fx="timetable-week" data-fx-data='[["Maths","Français","Histoire","Sport"]]'></div>
```

## Paramètres
- `data-fx-data` : JSON d'un tableau par jour, un cours par créneau

## Quand l'utiliser
Espaces numériques de travail, centres de formation, clubs.

## Quand l'éviter
Plus de cinq créneaux par jour sur mobile : passez à une vue par jour.

## Accessibilité
Vrai tableau avec légende et en-têtes, jour courant `aria-current`.
