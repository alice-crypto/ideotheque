# `library-due`

**Catégorie :** État

## Intention
Un prêt affiche sa date de retour et une jauge, et se prolonge dans la limite permise.

## Ce qu'on ressent
Rendre ses livres à l'heure, sans stress.

## Utilisation
```html
<div data-fx="library-due" data-fx-title="Les Marées lentes" data-fx-days="3"></div>
```

## Paramètres
- `data-fx-title`, `data-fx-days` (3), `data-fx-renew` (2)

## Quand l'utiliser
Bibliothèques, médiathèques, location de matériel.

## Quand l'éviter
De prolonger un document réservé par quelqu'un d'autre : le bouton doit le refuser côté serveur.

## Accessibilité
État écrit en toutes lettres et annoncé, bouton désactivé quand la limite est atteinte.
