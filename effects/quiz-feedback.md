# `quiz-feedback`

**Catégorie :** Micro-interaction

## Intention
Un quiz corrige chaque réponse, montre la bonne et l'explique avant la question suivante.

## Ce qu'on ressent
Se tromper, et comprendre pourquoi.

## Utilisation
```html
<div data-fx="quiz-feedback" data-fx-data='[["Question ?",["A","B"],0,"Parce que…"]]'></div>
```

## Paramètres
- `data-fx-data` : JSON `[question, [réponses], index bonne réponse, explication]`

## Quand l'utiliser
Plateformes d'apprentissage, musées, formations internes.

## Quand l'éviter
Une correction sans explication : c'est elle qui fait apprendre.

## Accessibilité
Vrais boutons, correction annoncée, focus remis sur la question suivante.
