# `decision-tree`

**Catégorie :** Navigation

## Intention
Des questions oui/non s'enchaînent jusqu'à une recommandation, le chemin parcouru restant visible.

## Ce qu'on ressent
Trouver la bonne offre en trois questions.

## Utilisation
```html
<div data-fx="decision-tree"></div>
```

## Paramètres
- `data-fx-data` : JSON `{q, o: {réponse: nœud}}` ou `{r: recommandation}`

## Quand l'utiliser
Qualification commerciale, aide au choix, diagnostic, orientation.

## Quand l'éviter
Des arbres trop profonds : au-delà de quatre questions, on décroche.

## Accessibilité
Zone annoncée, réponses en boutons, focus placé sur la question suivante.
