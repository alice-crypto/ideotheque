# `integration-toggles`

**Catégorie :** Micro-interaction

## Intention
Des interrupteurs connectent des services ; chacun hésite le temps de la connexion, puis passe au vert.

## Ce qu'on ressent
Brancher ses outils sans configuration compliquée.

## Utilisation
```html
<div data-fx="integration-toggles" data-fx-items="Agenda:#2d6fd2:1"></div>
```

## Paramètres
- `data-fx-items` : « service:couleur:0 ou 1 » séparés par `|`

## Quand l'utiliser
Logiciels en ligne, applications, tableaux de bord.

## Quand l'éviter
De connecter un service sans écran d'autorisation explicite.

## Accessibilité
Interrupteurs `role="switch"` nommés, état écrit.
