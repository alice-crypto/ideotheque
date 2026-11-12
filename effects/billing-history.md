# `billing-history`

**Catégorie :** Présentation

## Intention
L'historique de facturation liste les factures et leur statut, et filtre celles qui restent à régler.

## Ce qu'on ressent
Retrouver une facture en deux secondes.

## Utilisation
```html
<div data-fx="billing-history" data-fx-items="Nov. 2026:59:payée"></div>
```

## Paramètres
- `data-fx-items` : « période:montant:statut » séparés par `|`

## Quand l'utiliser
Logiciels en ligne, comptes clients, abonnements.

## Quand l'éviter
De signaler un impayé sans proposer de régler immédiatement.

## Accessibilité
Vrai tableau, statut écrit en mot, filtre étiqueté.
