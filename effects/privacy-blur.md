# `privacy-blur`

**Catégorie :** Micro-interaction

## Intention
Les informations sensibles restent floutées, et se révèlent une à une ou toutes ensemble.

## Ce qu'on ressent
Consulter son compte dans le train, sans regards indiscrets.

## Utilisation
```html
<div data-fx="privacy-blur" data-fx-items="Solde:2 418,30 €"></div>
```

## Paramètres
- `data-fx-items` : « libellé:valeur » séparés par `|`

## Quand l'utiliser
Banques, espaces clients, tableaux de bord partagés à l'écran.

## Quand l'éviter
De croire la donnée protégée : elle reste dans la page, seul l'affichage est flouté.

## Accessibilité
Valeurs masquées aussi aux lecteurs d'écran tant qu'elles ne sont pas révélées ; boutons `aria-pressed` explicites.
