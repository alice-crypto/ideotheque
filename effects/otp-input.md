# `otp-input`

**Catégorie :** Micro-interaction

## Intention
Un code de vérification se saisit chiffre par chiffre ou d'un collage, et se valide dès qu'il est complet.

## Ce qu'on ressent
La double authentification, sans friction.

## Utilisation
```html
<div data-fx="otp-input"></div>
```

## Paramètres
- `data-fx-length` (6), `data-fx-code` : code accepté dans la démonstration

## Quand l'utiliser
Connexions sécurisées, confirmations de paiement, inscriptions.

## Quand l'éviter
De vérifier le code dans la page : la vérification doit se faire côté serveur.

## Accessibilité
Groupe nommé, chaque case annonce sa position, collage accepté, saisie automatique du code proposée.
