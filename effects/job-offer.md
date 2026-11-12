# `job-offer`

**Catégorie :** Présentation

## Intention
Une offre d'emploi affiche d'emblée contrat, lieu, rythme et salaire, et déplie ses missions.

## Ce qu'on ressent
Savoir en cinq secondes si le poste vaut le détour.

## Utilisation
```html
<div data-fx="job-offer" data-fx-data='{"titre":"…","salaire":"…"}'></div>
```

## Paramètres
- `data-fx-data` : JSON titre, boite, salaire, lieu, rythme, contrat, missions

## Quand l'utiliser
Sites carrières, jobboards, associations, collectivités.

## Quand l'éviter
De masquer le salaire : c'est l'information la plus recherchée.

## Accessibilité
Missions dans un bouton `aria-expanded`, lien de candidature réel.
