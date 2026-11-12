# `case-timeline`

**Catégorie :** Présentation

## Intention
Les étapes d'une procédure s'alignent sur un fil ; l'étape en cours pulse et s'explique simplement.

## Ce qu'on ressent
Comprendre où en est son dossier, sans jargon.

## Utilisation
```html
<div data-fx="case-timeline" data-fx-step="2"></div>
```

## Paramètres
- `data-fx-data` : JSON `[[étape, explication], …]`
- `data-fx-step` (2)

## Quand l'utiliser
Cabinets d'avocats, médiation, services publics, assurances.

## Quand l'éviter
D'en faire un conseil juridique : c'est une explication générale.

## Accessibilité
Liste ordonnée, étape courante `aria-current`, explications dépliables.
