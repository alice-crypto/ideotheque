# `json-tree`

**Catégorie :** Navigation

## Intention
Une réponse JSON s'explore en arbre, nœud par nœud, les valeurs colorées selon leur type.

## Ce qu'on ressent
Lire une réponse d'API sans se noyer dans les accolades.

## Utilisation
```html
<div data-fx="json-tree" data-fx-data='{"ville":"Nantes"}'></div>
```

## Paramètres
- `data-fx-data` : un objet JSON

## Quand l'utiliser
Documentations d'API, consoles développeurs, tutoriels.

## Quand l'éviter
D'y afficher des données personnelles réelles.

## Accessibilité
`details` natifs, dépliables au clavier ; la valeur reste lisible sans couleur.
