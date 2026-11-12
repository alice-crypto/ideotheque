# `research-gantt`

**Catégorie :** Présentation

## Intention
Le calendrier d'un projet place ses tâches sur les mois, remplies selon leur avancement, avec la ligne du jour.

## Ce qu'on ressent
Où en est le projet, en un regard.

## Utilisation
```html
<div data-fx="research-gantt" data-fx-items="Terrain:2:5|Analyse:6:4"></div>
```

## Paramètres
- `data-fx-items` : « tâche:mois de début:durée » séparés par `|`
- `data-fx-months` (12), `data-fx-now` (5)

## Quand l'utiliser
Projets de recherche, appels à projets, rapports d'étape.

## Quand l'éviter
Plus de six tâches : au-delà, un vrai outil de planification s'impose.

## Accessibilité
Tâches écrites, période dans l'info-bulle, mois en cours écrit sous le graphique.
