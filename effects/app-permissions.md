# `app-permissions`

**Catégorie :** Micro-interaction

## Intention
Les autorisations d'une application se listent avec leur usage, et s'accordent ou se retirent une à une.

## Ce qu'on ressent
Savoir ce qu'une application peut voir, et décider.

## Utilisation
```html
<div data-fx="app-permissions"></div>
```

## Paramètres
- `data-fx-items` : « icône:autorisation:0 ou 1:usage » séparés par `|`

## Quand l'utiliser
Applications, paramètres de confidentialité, pédagogie.

## Quand l'éviter
De demander une autorisation sans expliquer à quoi elle sert.

## Accessibilité
Interrupteurs `role="switch"` nommés, total annoncé.
