# `role-permissions`

**Catégorie :** Micro-interaction

## Intention
Une matrice active ou retire chaque droit par rôle, les droits indispensables étant verrouillés.

## Ce qu'on ressent
Donner à chacun les bons accès, ni plus ni moins.

## Utilisation
```html
<div data-fx="role-permissions"></div>
```

## Paramètres
- `data-fx-data` : JSON `[[droit, "codes par rôle"], …]` (`L` verrouillé, `1` accordé, `0` refusé)

## Quand l'utiliser
Logiciels en ligne, intranets, outils d'administration.

## Quand l'éviter
De permettre de retirer à l'administration ses propres droits essentiels.

## Accessibilité
Cases nommées par droit et rôle, changements annoncés.
