# `region-tiles`

**Catégorie :** Présentation

## Intention
Une carte en tuiles colore chaque région selon sa valeur, à consulter au toucher.

## Ce qu'on ressent
Une géographie simplifiée, mais lisible.

## Utilisation
```html
<div data-fx="region-tiles" data-fx-items="NO:1:1:42|NE:3:1:58"></div>
```

## Paramètres
- `data-fx-items` : « code:colonne:ligne:valeur » séparés par `|`

## Quand l'utiliser
Médias, rapports régionaux, élections.

## Quand l'éviter
De la présenter comme une vraie carte : les surfaces ne sont pas respectées.

## Accessibilité
Chaque tuile est un bouton nommé avec sa valeur.
