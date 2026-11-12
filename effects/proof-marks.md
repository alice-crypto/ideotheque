# `proof-marks`

**Catégorie :** Texte

## Intention
Des corrections d'épreuves se posent au stylo rouge, puis s'appliquent d'un clic.

## Ce qu'on ressent
Le travail invisible du correcteur, rendu visible.

## Utilisation
```html
<div data-fx="proof-marks" data-fx-text="Le bateau [partis|partit] à l'heure."></div>
```

## Paramètres
- `data-fx-text` : texte avec `[faute|correction]` (correction vide pour une suppression)

## Quand l'utiliser
Éditeurs, outils de relecture, cours d'orthographe.

## Quand l'éviter
Des marques trop nombreuses : au-delà de quelques corrections par phrase, la lecture devient pénible.

## Accessibilité
Balises `del` et `ins` réelles ; le bouton dit ce qu'il fait.
