# `sticky-cluster`

**Catégorie :** Micro-interaction

## Intention
Des post-it éparpillés se regroupent par thème d'un clic, puis se remélangent.

## Ce qu'on ressent
L'atelier post-it, sans le mur couvert de papier.

## Utilisation
```html
<div data-fx="sticky-cluster" data-fx-items="Prix:Trop cher|Délai:Livraison lente"></div>
```

## Paramètres
- `data-fx-items` : « thème:idée » séparés par `|` (thèmes : Prix, Délai, Service)

## Quand l'utiliser
Ateliers de conseil, rétrospectives, analyse de verbatims.

## Quand l'éviter
Plus d'une douzaine de post-it : la démonstration devient illisible.

## Accessibilité
Bouton `aria-pressed` ; les idées restent du texte lisible dans l'ordre.
