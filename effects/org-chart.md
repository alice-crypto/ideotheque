# `org-chart`

**Catégorie :** Navigation

## Intention
Un organigramme fait pousser ses branches depuis la direction, et déplie chaque équipe à la demande.

## Ce qu'on ressent
Comprendre qui fait quoi, sans tableur.

## Utilisation
```html
<div data-fx="org-chart"></div>
```

## Paramètres
- `data-fx-data` : JSON `[racine, [[service, [équipes]], …]]`

## Quand l'utiliser
Pages équipe, diagnostics, onboarding, intranets.

## Quand l'éviter
D'y afficher des noms de personnes sans leur accord.

## Accessibilité
Services en boutons `aria-expanded`, équipes en listes imbriquées.
