# `training-path`

**Catégorie :** Navigation

## Intention
Un parcours de formation en zigzag marque les modules terminés, fait pulser le prochain et délivre un badge à la fin.

## Ce qu'on ressent
Progresser à son rythme, étape par étape.

## Utilisation
```html
<div data-fx="training-path" data-fx-items="Bienvenue:1|Outils:0"></div>
```

## Paramètres
- `data-fx-items` : « module:0 ou 1 » séparés par `|`

## Quand l'utiliser
Formation interne, onboarding, écoles, associations.

## Quand l'éviter
De bloquer tous les modules : certains peuvent être suivis dans le désordre.

## Accessibilité
Modules en boutons `aria-pressed`, modules verrouillés désactivés, avancement annoncé.
