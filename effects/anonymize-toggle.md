# `anonymize-toggle`

**Catégorie :** Texte

## Intention
Un document s'anonymise d'un clic : une bande noire passe sur chaque nom et laisse une étiquette.

## Ce qu'on ressent
Publier une décision sans exposer personne.

## Utilisation
```html
<div data-fx="anonymize-toggle" data-fx-data='{"Camille Orsel":"[Partie A]"}'><p>…</p></div>
```

## Paramètres
- `data-fx-data` : JSON texte vers remplacement

## Quand l'utiliser
Décisions de justice, études de cas, comptes rendus, formations.

## Quand l'éviter
De croire le document anonyme côté serveur : le texte d'origine reste dans la page.

## Accessibilité
Bouton `aria-pressed` ; seule la version visible est lue.
