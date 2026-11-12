# `vault-lock`

**Catégorie :** État

## Intention
Un coffre se verrouille seul après une période d'inactivité ; chaque mouvement remet le compteur à zéro.

## Ce qu'on ressent
La sécurité qui ne dépend pas de la mémoire.

## Utilisation
```html
<div data-fx="vault-lock" data-fx-seconds="300"></div>
```

## Paramètres
- `data-fx-seconds` (20)

## Quand l'utiliser
Gestionnaires de mots de passe, banques, outils internes sensibles.

## Quand l'éviter
Un délai trop court qui déconnecte en pleine lecture.

## Accessibilité
État et compte à rebours écrits, bouton explicite.
