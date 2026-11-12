# `env-vars`

**Catégorie :** Micro-interaction

## Intention
Des variables d'environnement se listent et s'éditent, les secrets masqués, avec le fichier généré.

## Ce qu'on ressent
Configurer un déploiement sans exposer une clé par erreur.

## Utilisation
```html
<div data-fx="env-vars"></div>
```

## Paramètres
Aucun réglage. Valeurs fictives.

## Quand l'utiliser
Consoles d'hébergement, documentations de déploiement, outils internes.

## Quand l'éviter
D'y saisir de vrais secrets : ils restent dans la page.

## Accessibilité
Champs nommés, bascule « secret » en bouton `aria-pressed`.
