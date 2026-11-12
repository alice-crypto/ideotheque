# `shortcut-sheet`

**Catégorie :** Navigation

## Intention
La touche « ? » ouvre un aide-mémoire des raccourcis, filtrable, refermé par Échap.

## Ce qu'on ressent
Gagner du temps, sans tout apprendre par cœur.

## Utilisation
```html
<div data-fx="shortcut-sheet" data-fx-items="Ctrl+K:Rechercher|N:Nouvelle tâche"></div>
```

## Paramètres
- `data-fx-items` : « touches:action » séparés par `|` (`+` et « puis » sont reconnus)

## Quand l'utiliser
Logiciels en ligne, outils de productivité, applications web.

## Quand l'éviter
De détourner des raccourcis du navigateur ou des technologies d'assistance.

## Accessibilité
Bouton `aria-expanded`, dialogue nommé, champ de filtre focalisé, Échap pour fermer.
