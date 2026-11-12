# `consent-purposes`

**Catégorie :** Micro-interaction

## Intention
Le consentement se règle finalité par finalité ; « tout refuser » et « tout accepter » ont le même poids.

## Ce qu'on ressent
Choisir librement, sans bouton piège.

## Utilisation
```html
<div data-fx="consent-purposes"></div>
```

## Paramètres
- `data-fx-data` : JSON `[[finalité, description, obligatoire], …]`
- événement `fx:consent`

## Quand l'utiliser
Sites web, applications, formulaires d'inscription.

## Quand l'éviter
De cocher par défaut les finalités facultatives, ou de cacher le refus.

## Accessibilité
Interrupteurs natifs `role="switch"` étiquetés, choix annoncés.
