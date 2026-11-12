# `audio-guide`

**Catégorie :** Micro-interaction

## Intention
Un pavé numérique d'audioguide retrouve le commentaire d'une œuvre et le fait lire.

## Ce qu'on ressent
L'audioguide du musée, sans appareil à rendre.

## Utilisation
```html
<div data-fx="audio-guide" data-fx-data='{"12":"Commentaire…"}'></div>
```

## Paramètres
- `data-fx-data` : JSON numéro vers commentaire

## Quand l'utiliser
Musées, monuments, parcours touristiques.

## Quand l'éviter
De dépendre de la synthèse vocale seule : le texte reste toujours affiché.

## Accessibilité
Touches en boutons nommés, numéro et commentaire annoncés.
