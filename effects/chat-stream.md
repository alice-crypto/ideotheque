# `chat-stream`

**Catégorie :** Texte

## Intention
Une réponse d'assistant s'écrit par fragments, à rythme irrégulier, et peut être interrompue.

## Ce qu'on ressent
Le dialogue qui se construit sous nos yeux.

## Utilisation
```html
<div data-fx="chat-stream" data-fx-question="…" data-fx-answer="…"></div>
```

## Paramètres
- `data-fx-question`, `data-fx-answer`

## Quand l'utiliser
Assistants en ligne, démonstrations de produits, aides contextuelles.

## Quand l'éviter
De simuler une génération pour un texte écrit à l'avance sans le dire.

## Accessibilité
La réponse n'est annoncée qu'une fois complète, pas fragment par fragment ; bouton d'arrêt.
