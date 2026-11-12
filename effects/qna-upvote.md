# `qna-upvote`

**Catégorie :** Micro-interaction

## Intention
Les questions du public se votent et se reclassent en glissant, la plus demandée en haut.

## Ce qu'on ressent
Le public choisit les questions, pas le micro le plus rapide.

## Utilisation
```html
<div data-fx="qna-upvote" data-fx-items="Question ?:12"></div>
```

## Paramètres
- `data-fx-items` : « question:votes » séparés par `|`

## Quand l'utiliser
Conférences, assemblées, webinaires, réunions d'équipe.

## Quand l'éviter
De publier les questions sans modération lors d'un événement public.

## Accessibilité
Votes en boutons `aria-pressed` nommés avec la question, champ nommé.
