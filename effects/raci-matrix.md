# `raci-matrix`

**Catégorie :** Micro-interaction

## Intention
Une matrice des responsabilités se remplit au clic, et vérifie qu'il y a un seul responsable final par tâche.

## Ce qu'on ressent
Plus jamais « je croyais que c'était toi ».

## Utilisation
```html
<div data-fx="raci-matrix"></div>
```

## Paramètres
- `data-fx-data` : JSON `[[tâche, "rôles par personne"], …]`

## Quand l'utiliser
Gestion de projet, conseil en organisation, ateliers de cadrage.

## Quand l'éviter
D'en faire un outil de reproche : c'est un outil de clarification.

## Accessibilité
Vrai tableau, chaque case est un bouton nommé avec la tâche, la personne et le rôle en mots.
