# `isbn-barcode`

**Catégorie :** Présentation

## Intention
Un ISBN-13 est vérifié par sa clé de contrôle, puis dessiné en code-barres EAN-13.

## Ce qu'on ressent
Le dos du livre, exact au chiffre près.

## Utilisation
```html
<div data-fx="isbn-barcode" data-fx-isbn="978200000123"></div>
```

## Paramètres
- `data-fx-isbn` : 12 ou 13 chiffres (la clé est calculée si elle manque)

## Quand l'utiliser
Éditeurs, libraires, outils d'auto-édition.

## Quand l'éviter
De l'imprimer tel quel sur une couverture : un code-barres imprimé suit des règles de taille et de marges.

## Accessibilité
Le numéro est un champ texte lisible ; le dessin est décoratif.
