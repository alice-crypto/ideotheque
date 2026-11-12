# `lesson-segments`

**Catégorie :** État

## Intention
Le déroulé d'une séance avance segment par segment, avec l'étape en cours et le temps restant.

## Ce qu'on ressent
Tenir le rythme d'un cours sans regarder sa montre.

## Utilisation
```html
<div data-fx="lesson-segments" data-fx-items="Accueil:5|Notion:20|Exercice:15"></div>
```

## Paramètres
- `data-fx-items` : « étape:minutes » séparés par `|`
- `data-fx-speed` : minutes simulées par seconde × 60 (60 = temps réel ralenti pour la démo)

## Quand l'utiliser
Formateurs, ateliers, réunions animées, conférences.

## Quand l'éviter
De l'afficher aux participants comme un compte à rebours stressant.

## Accessibilité
Bouton `aria-pressed`, étape et temps restant écrits.
