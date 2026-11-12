# `wristband-scan`

**Catégorie :** État

## Intention
Un trait laser balaie le bracelet ; le premier passage est validé, le second signalé comme déjà scanné.

## Ce qu'on ressent
Le bip libérateur à l'entrée du festival.

## Utilisation
```html
<div data-fx="wristband-scan" data-fx-code="PASS 3 JOURS"></div>
```

## Paramètres
- `data-fx-code` : texte imprimé sur le bracelet

## Quand l'utiliser
Festivals, salons, parcs, contrôles d'accès.

## Quand l'éviter
De servir de vrai contrôle : la validation doit se faire côté serveur.

## Accessibilité
Verdict en région `status`, écrit en toutes lettres et pas seulement en couleur.
