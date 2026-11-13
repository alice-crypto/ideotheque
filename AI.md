# Guide pour les assistants IA

Ce fichier explique à une IA (Claude, Copilot, Cursor…) comment utiliser Idéothèque quand un humain lui dit par exemple :

> « Utilise `curtain-soft` pour l'entrée des sections et `magnetic` sur le bouton principal. »

La bibliothèque contient <!-- total -->1351<!-- /total --> effets.

## Règles

1. **Un nom = un effet précis.** Lis la fiche `effects/<nom>.md` avant de l'appliquer. Respecte son *intention* et ses paramètres par défaut, n'invente pas une variante.
2. **Si le projet peut charger les fichiers** (`dist/fx.css` + `dist/fx.js`, ou le CDN jsDelivr), utilise simplement l'attribut `data-fx="<nom>"`.
3. **Si le projet utilise un framework** (React, Vue, Svelte, Flutter…), reproduis l'effet avec les outils du framework, avec la même durée, la même courbe (easing), la même distance et le même ressenti que la fiche. Garde le nom de l'effet en commentaire.
4. **Respecte toujours `prefers-reduced-motion`.**
5. **Respecte les sections « Quand l'éviter ».** Si la demande contredit une fiche, applique l'effet quand même, puis signale le problème en une ligne.
6. **Nom inconnu ?** Dis-le et propose l'effet existant le plus proche par son intention. Ne devine pas.

## Catalogue

<!-- catalogue:start -->
| Nom | Catégorie | Intention |
|---|---|---|
| `curtain-soft` | Entrée | Révéler un contenu important avec calme, comme un rideau qui se lève |
| `rise-stagger` | Entrée | Faire arriver une liste élément par élément pour guider l'œil dans l'ordre de lecture |
| `blur-in` | Entrée | Une mise au point photographique : le contenu sort du flou pour capter l'attention en douceur |
| `line-mask` | Entrée | Chaque ligne d'un texte glisse vers le haut depuis derrière un cache invisible, l'une après l'autre |
| `pixel-dissolve` | Entrée | Une mosaïque de cases colorées recouvre un visuel, puis s'efface case par case dans un ordre aléatoire |
| `fade-up` | Entrée | L'apparition de référence : le contenu monte légèrement en devenant opaque |
| `slide-in` | Entrée | Le contenu glisse depuis un côté de l'écran, au choix gauche, droite, haut ou bas |
| `zoom-in-soft` | Entrée | L'élément grandit doucement de 90 % à sa taille réelle en apparaissant |
| `flip-up` | Entrée | L'élément bascule vers l'avant depuis sa base, comme une carte qu'on relève sur une table |
| `swing-in` | Entrée | L'élément pivote depuis son coin haut gauche et se stabilise avec un léger rebond, comme une enseigne suspendue |
| `iris-open` | Entrée | Un cercle s'ouvre depuis le centre et dévoile le contenu, comme l'ouverture d'un diaphragme |
| `diagonal-wipe` | Entrée | Un bord en biais balaie l'élément de gauche à droite et le révèle |
| `split-reveal` | Entrée | Deux volets de couleur recouvrent l'élément puis s'écartent vers la gauche et la droite |
| `block-reveal` | Entrée | Un bloc de couleur traverse l'élément de gauche à droite ; le contenu apparaît derrière lui |
| `stretch-in` | Entrée | L'élément jaillit de sa base en s'étirant verticalement, avec un léger dépassement |
| `skew-up` | Entrée | Le contenu monte en se redressant d'une légère inclinaison |
| `drop-bounce` | Entrée | L'élément tombe d'en haut, touche le sol et rebondit deux fois avant de se poser |
| `pop-in` | Entrée | L'élément surgit de 55 % à sa taille, la dépasse légèrement puis se stabilise |
| `blinds-open` | Entrée | Huit lames horizontales s'ouvrent comme un store vénitien et laissent voir le contenu |
| `ink-spread` | Entrée | Le contenu se répand depuis le coin bas gauche, comme une goutte d'encre sur du papier |
| `tile-cascade` | Entrée | Les tuiles d'une grille apparaissent en vague diagonale, du coin haut gauche vers le coin bas droit |
| `scatter-gather` | Entrée | Les enfants partent de positions et d'angles éparpillés au hasard, puis se rassemblent à leur place |
| `fold-down` | Entrée | L'élément se déplie depuis son bord supérieur, comme une feuille pliée qu'on ouvre |
| `lift-shadow` | Entrée | L'élément s'élève du fond pendant que son ombre se forme sous lui |
| `rule-draw` | Entrée | Un filet horizontal se trace depuis le centre jusqu'aux bords |
| `cascade-rows` | Entrée | Les éléments d'une grille arrivent rangée par rangée, selon leur position réelle à l'écran |
| `spotlight-in` | Entrée | Un projecteur balaye l'élément dans le noir, puis l'éclaire en entier |
| `typeset-lines` | Entrée | Les lignes d'un texte arrivent une à une depuis des côtés alternés, et se calent sur la marge |
| `bounce-grid` | Entrée | Les cases d'une grille rebondissent en onde, depuis le centre vers les bords |
| `mask-rise-image` | Entrée | Un cadre s'ouvre de bas en haut, et l'image se pose en se réduisant |
| `accordion-unfold` | Entrée | Des panneaux se déplient les uns après les autres, comme une feuille pliée |
| `blur-words` | Entrée | Les mots sortent du flou l'un après l'autre |
| `card-deal` | Entrée | Des cartes partent d'un même paquet en bas et rejoignent leur place, comme distribuées à une table |
| `shutter-text` | Entrée | Des bandes verticales couvrent l'élément et se replient une à une, comme un obturateur |
| `line-draw-box` | Entrée | Un cadre se dessine autour du contenu, puis celui-ci apparaît |
| `stagger-scale-row` | Entrée | Une rangée d'éléments s'ouvre depuis son centre vers ses bords |
| `grain-fade` | Entrée | L'image apparaît d'abord à travers un grain de pellicule, puis ce grain se dissout |
| `rotate-tile-in` | Entrée | Les tuiles d'une mosaïque arrivent en pivotant de quarts de tour, et s'emboîtent |
| `horizon-rise` | Entrée | Une ligne se dessine, puis le contenu se lève derrière elle comme un soleil |
| `number-stack-in` | Entrée | Plusieurs copies en contour d'un grand numéro se rassemblent et forment le numéro final |
| `list-strike-in` | Entrée | Des filets se dessinent de gauche à droite, et le texte de chaque ligne apparaît juste après |
| `depth-focus-in` | Entrée | Les éléments arrivent du fond de l'écran et deviennent nets en approchant |
| `marker-swipe-in` | Entrée | Un bloc de couleur traverse chaque ligne et laisse le texte derrière lui |
| `wipe-columns-in` | Entrée | Des colonnes se déroulent de haut en bas l'une après l'autre, comme des rideaux |
| `glow-on` | Entrée | Le texte s'allume comme un néon : quelques ratés, puis une lueur stable |
| `curtain-words` | Entrée | Chaque mot monte depuis sous sa ligne, avec un léger basculement |
| `flip-board-in` | Entrée | Les cases d'un tableau se retournent dans le désordre et révèlent leur contenu |
| `rubber-in` | Entrée | L'élément tombe étiré, s'écrase au sol et rebondit, comme dans un dessin animé |
| `path-follow-in` | Entrée | Les éléments rejoignent leur place en suivant une trajectoire courbe, chacun la sienne |
| `soft-page-in` | Entrée | Les blocs d'une page apparaissent doucement, de haut en bas, avec un très léger mouvement |
| `slice-column-text` | Entrée | Le mot arrive en tranches verticales, qui montent ou descendent pour se recaler |
| `pop-confetti-title` | Entrée | Un titre gonfle à son arrivée et lance quelques éclats colorés autour de lui |
| `receipt-print` | Entrée | Un reçu sort de la fente par petits à-coups, avec son bord dentelé |
| `covered-list` | Entrée | Deux colonnes montrent ce qui est couvert et ce qui ne l'est pas, avec le même poids |
| `umbrella-open` | Entrée | Un parapluie s'ouvre d'un ressort et les gouttes de pluie s'écartent de lui |
| `eye-chart` | Entrée | Un message se compose comme un tableau de lettres et passe du flou au net |
| `herb-sprout` | Entrée | Une tige pousse de bas en haut, et ses feuilles s'ouvrent une à une |
| `tape-measure` | Entrée | Un mètre ruban sort de son boîtier en comptant la longueur |
| `blueprint-draw` | Entrée | Un plan se trace mur par mur sur un papier bleu quadrillé |
| `key-unlock` | Entrée | Une clé entre dans une serrure, tourne, et la porte s'ouvre sur un message |
| `crane-lift` | Entrée | Une grue fait glisser un bloc de contenu et le dépose à sa place |
| `brick-lay` | Entrée | Un mur se monte brique après brique, rang par rang |
| `dimension-lines` | Entrée | Des lignes de cote mesurent réellement l'élément et écrivent sa taille |
| `tire-track` | Entrée | Une trace de pneu traverse le titre en biais, et le texte apparaît dans son sillage |
| `footsteps` | Entrée | Des empreintes s'impriment une à une vers le contenu |
| `forklift-raise` | Entrée | Un chariot élévateur soulève une palette, dont le chiffre compte en montant |
| `drone-drop` | Entrée | Un drone dépose le contenu dans la page, puis repart |
| `plug-connect` | Entrée | Une prise rejoint sa borne, et le texte s'allume en éclairant la page |
| `cnc-toolpath` | Entrée | Une trajectoire d'outil usine une forme, ligne après ligne, en laissant un trait lumineux |
| `rivet-frame` | Entrée | Les rivets se posent un à un autour d'une plaque d'acier brossé |
| `orchard-grow` | Entrée | Des rangées d'arbres sortent de terre en vague, avec leur total écrit |
| `passport-stamps` | Entrée | Une page de passeport reçoit ses tampons un à un, légèrement de travers |
| `price-tag-swing` | Entrée | Une étiquette de prix tombe et se balance, avec l'ancien prix barré et la réduction |
| `tshirt-fold` | Entrée | Un t-shirt se plie en trois gestes, puis le message apparaît |
| `knit-rows` | Entrée | Un tricot se monte rang par rang, avec un petit motif jacquard |
| `serum-drop` | Entrée | Une goutte de sérum s'étire, tombe de la pipette et fait deux ondes |
| `compact-open` | Entrée | Un poudrier s'ouvre et montre son message dans le miroir du couvercle |
| `medal-podium` | Entrée | Les marches d'un podium montent, puis les médailles tombent sur les gagnants |
| `letterbox-reveal` | Entrée | Deux bandes noires s'écartent sur l'image, jusqu'au format large |
| `film-leader` | Entrée | Une amorce de pellicule compte de 5 à 1, puis s'efface sur le contenu |
| `key-figures` | Entrée | Trois chiffres clés se comptent jusqu'à leur valeur, avec leur contexte et leur source |
| `front-page-grid` | Entrée | Une une de journal se compose, le grand sujet d'abord puis les brèves |
| `newspaper-unfold` | Entrée | Un journal plié s'ouvre sur son contenu, la moitié du haut se dépliant vers l'arrière |
| `book-stack` | Entrée | Des livres tombent l'un après l'autre pour former une pile de nouveautés |
| `colophon-card` | Entrée | L'achevé d'imprimer d'un livre se compose ligne après ligne, sous un fleuron |
| `certificate-seal` | Entrée | Un certificat se compose ligne à ligne, puis un sceau de cire vient s'y apposer |
| `open-access` | Entrée | Un cadenas s'ouvre pour signaler un article en accès libre, avec sa licence |
| `gilded-frame` | Entrée | Un cadre doré se dessine autour d'une œuvre, ses ornements éclosent aux angles, puis l'œuvre apparaît |
| `mosaic-assemble` | Entrée | Les tesselles d'une mosaïque volent de partout et se posent pour former l'image |
| `lineup-poster` | Entrée | Une affiche de festival compose ses lignes, la tête d'affiche en grand puis les noms de plus en plus petits |
| `work-anniversary` | Entrée | Un badge d'ancienneté tourne en se posant, des confettis jaillissent, avec un mot de l'équipe |
| `terminal-session` | Entrée | Une session de terminal se joue toute seule : chaque commande se tape, puis sa sortie s'affiche |
| `dive-intro` | Entrée | Une ouverture plein écran : on descend en comptant, des anneaux s'ouvrent, puis la page apparaît dans un éclat |
| `node-bloom` | Entrée | Une petite constellation se forme : un noyau, des liens qui se tracent, des points qui éclosent, puis une orbite très lente |
| `text-split` | Texte | Donner du poids à un titre en le faisant apparaître lettre par lettre |
| `text-scramble` | Texte | Un texte brouillé en signes aléatoires qui se décode lettre par lettre, de gauche à droite |
| `typewriter` | Texte | Le texte s'écrit lettre par lettre, suivi d'un curseur qui clignote |
| `word-rise` | Texte | Les mots montent un par un depuis la ligne de base |
| `wave-text` | Texte | Une vague parcourt les lettres en boucle, de gauche à droite |
| `glitch-text` | Texte | Le texte se dédouble en rouge et cyan par à-coups, comme un signal numérique perturbé |
| `gradient-flow` | Texte | Un dégradé de couleurs coule en continu à l'intérieur des lettres |
| `highlight-sweep` | Texte | Un trait de surligneur passe derrière le texte, de gauche à droite, même sur plusieurs lignes |
| `strike-draw` | Texte | Un trait barre le texte de gauche à droite |
| `track-in` | Texte | Les lettres se resserrent depuis un interlettrage très large en sortant du flou |
| `proximity-weight` | Texte | Les lettres proches du curseur s'épaississent et prennent la couleur d'accent |
| `word-rotator` | Texte | Un mot change régulièrement en glissant vers le haut, et la largeur s'adapte au nouveau mot |
| `odometer` | Texte | Chaque chiffre défile verticalement jusqu'à sa valeur, comme un compteur mécanique |
| `stroke-fill` | Texte | Un texte en contour se remplit de couleur au survol, de gauche à droite |
| `long-shadow` | Texte | Une ombre portée en escalier se déploie sous le texte, en diagonale |
| `letter-focus` | Texte | Chaque lettre sort du flou à un instant aléatoire, comme une image qui se précise |
| `slice-hover` | Texte | Au survol, le texte se coupe horizontalement en deux moitiés qui glissent en sens opposés |
| `scroll-ink` | Texte | Les mots d'un paragraphe passent du gris à la couleur un par un, au rythme du défilement |
| `char-flip` | Texte | Chaque lettre bascule en 3D depuis le haut pour se mettre en place |
| `neon-flicker` | Texte | Une enseigne néon lumineuse qui grésille de temps en temps |
| `wavy-underline` | Texte | Un soulignement ondulé qui se met à filer quand on le survole |
| `image-text` | Texte | Une image ou un dégradé se promène lentement à l'intérieur des lettres |
| `velocity-stretch` | Texte | Le texte s'étire verticalement et penche selon la vitesse du défilement, puis revient au repos |
| `edge-label` | Texte | Un texte vertical posé sur le bord, qui glisse doucement au fil du défilement |
| `stream-text` | Texte | La réponse arrive par petits groupes de mots, à un rythme irrégulier, derrière un curseur plein : comme un modèle qui génère |
| `text-shimmer` | Texte | Un reflet traverse le texte en boucle, pour dire « en train de réfléchir » |
| `weight-wave` | Texte | Une vague de graisse parcourt le titre, de la lettre la plus fine à la plus épaisse |
| `letter-rain` | Texte | Les lettres tombent du haut de l'écran et rebondissent sur la ligne de base |
| `headline-collapse` | Texte | Un titre très espacé se resserre peu à peu au défilement jusqu'à former un mot compact |
| `cursor-repel` | Texte | Les lettres s'écartent du curseur comme des aimants de même pôle, puis reviennent en place |
| `scroll-weight` | Texte | Le mot s'épaissit en approchant du centre de l'écran, puis s'affine en le quittant |
| `letter-accordion` | Texte | La lettre survolée s'étire et pousse ses voisines, comme un accordéon qu'on ouvre |
| `spot-fill` | Texte | Un titre en simple contour se remplit de couleur seulement autour du curseur |
| `letter-orbit` | Texte | Les lettres tournent en cercle, puis se déposent une à une sur la ligne |
| `mirror-type` | Texte | Le titre se reflète sous lui-même, avec un reflet qui ondule lentement |
| `echo-stack` | Texte | Le titre se répète derrière lui en copies de contour, qui s'ouvrent et se referment lentement |
| `slot-letters` | Texte | Chaque lettre défile comme un rouleau de machine à sous, puis s'arrête à son tour sur le bon signe |
| `dot-matrix` | Texte | Le titre s'allume point par point, de gauche à droite, comme un panneau d'affichage |
| `ascii-decay` | Texte | Les lettres émergent d'une suite de blocs de densité, du plus plein au plus léger |
| `hop-row` | Texte | Au survol, un petit saut se propage depuis la lettre touchée vers les deux bords |
| `half-shift` | Texte | Le mot est coupé à l'horizontale, et ses deux moitiés glissent en sens contraire au défilement |
| `hover-marquee` | Texte | Au repos, une ligne de texte immobile ; au survol, elle défile en continu |
| `cube-words` | Texte | Plusieurs mots sont posés sur les faces d'un cube, qui tourne d'un quart de tour pour passer au suivant |
| `case-shuffle` | Texte | Majuscules et minuscules se mélangent à toute vitesse, puis le mot retrouve sa casse |
| `breathe-track` | Texte | L'espacement entre les lettres s'ouvre et se referme au rythme d'une respiration calme |
| `ink-bleed` | Texte | Les lettres apparaissent déformées comme de l'encre humide, puis se fixent et deviennent nettes |
| `redact-reveal` | Texte | Le texte est caviardé de barres noires, qui se retirent mot à mot dans le désordre |
| `sticker-letters` | Texte | Chaque lettre est une étiquette collée de travers, qui claque à son arrivée |
| `drift-title` | Texte | Quand on défile vite, le titre glisse de côté et s'incline, puis revient à sa place |
| `path-type` | Texte | Le texte suit une ligne ondulée et y avance en continu, comme un ruban |
| `color-cycle-words` | Texte | Une couleur vive passe de mot en mot dans la phrase, comme une lecture guidée |
| `sun-shadow` | Texte | Une longue ombre pleine part à l'opposé du curseur, comme si celui-ci était le soleil |
| `depth-crawl` | Texte | Un bloc de texte monte et s'éloigne vers l'horizon sur un plan incliné |
| `gravity-letters` | Texte | Au clic, les lettres se décrochent, sont projetées puis tombent, avant de revenir à leur place |
| `pixel-type` | Texte | Le mot apparaît en très gros pixels, puis gagne en netteté par paliers jusqu'à l'image finale |
| `scribble-circle` | Texte | Un cercle dessiné à la main, un peu imparfait, vient entourer un mot important |
| `drop-cap-draw` | Texte | Une grande lettrine entre en réduisant, puis le paragraphe apparaît autour d'elle |
| `margin-note` | Texte | Survoler un mot annoté ouvre sa note, numérotée comme dans un livre |
| `pull-quote-rise` | Texte | Un grand guillemet surgit, puis les lignes d'une citation montent une à une |
| `reading-time-bar` | Texte | Un petit bandeau indique le temps de lecture restant et avance avec la lecture |
| `kerning-focus` | Texte | Autour du curseur, les mots sont nets ; le reste du paragraphe s'estompe |
| `news-ticker-pause` | Texte | Un bandeau d'informations défile en continu, et un bouton permet de l'arrêter |
| `bilingual-toggle` | Texte | Une phrase bascule entre deux langues, en passant par quelques signes aléatoires |
| `word-counter-goal` | Texte | Un compteur de mots avance vers un objectif, et salue d'une pulsation quand il est atteint |
| `typo-specimen` | Texte | Un spécimen de police à régler en direct : on change la taille, la graisse et le texte |
| `headline-replace-scroll` | Texte | Dans une phrase fixe, un mot change selon la section qu'on est en train de lire |
| `highlight-terms-sweep` | Texte | Des mots clés se surlignent l'un après l'autre dans un paragraphe |
| `typing-correct` | Texte | Le texte s'écrit, fait une faute, efface et se corrige comme une vraie personne |
| `letter-tilt-cursor` | Texte | Chaque lettre se penche vers le curseur, comme des herbes hautes |
| `vertical-type-flip` | Texte | Un mot écrit verticalement se couche en ligne au survol |
| `stamp-word` | Texte | Les mots sont frappés l'un après l'autre, comme des coups de tampon |
| `word-bubbles` | Texte | Une conversation apparaît bulle après bulle, à un rythme proche de la vraie frappe |
| `line-clamp-expand` | Texte | Un texte replié se déplie jusqu'à sa vraie hauteur, sans saut |
| `hatch-reveal` | Texte | Un titre apparaît en hachures de plan, puis une encre pleine le recouvre |
| `weld-sparks` | Texte | Un point de soudure court sous le titre, en projetant des étincelles |
| `tractor-plow` | Texte | Un tracteur traverse le titre, et le texte apparaît dans son sillage |
| `chalk-board` | Texte | Une ardoise s'écrit à la craie, ligne après ligne, avec ses prix |
| `stitch-underline` | Texte | Une aiguille coud un soulignement pointillé sous le titre, point par point |
| `blush-stroke` | Texte | Un pinceau à blush balaie le titre et laisse une trace poudrée dessous |
| `karaoke-lines` | Texte | Des paroles se colorent mot après mot, au tempo, et la ligne active se met en avant |
| `beat-letters` | Texte | Les lettres du titre sautent au tempo, par groupes de quatre temps |
| `dialog-box` | Texte | Une boîte de dialogue écrit chaque réplique lettre par lettre, et passe à la suivante d'un appui |
| `press-start` | Texte | Un écran titre fait clignoter son invitation, et part au premier appui |
| `line-measure` | Texte | On règle la largeur d'un paragraphe et on voit s'il reste entre 45 et 75 caractères par ligne |
| `font-pairing` | Texte | Des couples de polices s'essaient sur un titre et un texte, en un clic |
| `proof-marks` | Texte | Des corrections d'épreuves se posent au stylo rouge, puis s'appliquent d'un clic |
| `dedication-ink` | Texte | Une dédicace s'écrit ligne après ligne, comme à la plume, puis s'encre |
| `translation-swap` | Texte | Un passage bascule entre sa version originale et sa traduction, en se retournant |
| `conjugation-table` | Texte | Un verbe en -er se conjugue au présent, avec les terminaisons en couleur au bout du radical |
| `reading-ruler` | Texte | Une bande claire suit la ligne lue, au pointeur ou aux flèches, et atténue le reste du texte |
| `syllable-split` | Texte | Des mots s'affichent en syllabes de couleurs alternées, et se lisent à voix haute au toucher |
| `equation-steps` | Texte | Une équation se résout ligne à ligne, chaque étape annonçant l'opération qui y mène |
| `label-languages` | Texte | Le commentaire d'une œuvre bascule d'une langue à l'autre, comme une plaque pivotante |
| `defined-terms` | Texte | Les termes définis d'un contrat se soulignent ; un clic éclaire toutes leurs occurrences et donne la définition |
| `clause-diff` | Texte | Deux versions d'une clause se comparent mot à mot : les mots retirés se barrent, les ajoutés se surlignent |
| `anonymize-toggle` | Texte | Un document s'anonymise d'un clic : une bande noire passe sur chaque nom et laisse une étiquette |
| `code-highlight` | Texte | Un code s'explique étape par étape : les lignes concernées s'éclairent, les autres s'estompent |
| `markdown-preview` | Texte | Un texte en Markdown simple se met en forme en direct, à côté du texte brut |
| `chat-stream` | Texte | Une réponse d'assistant s'écrit par fragments, à rythme irrégulier, et peut être interrompue |
| `answer-citations` | Texte | Chaque affirmation d'une réponse porte un renvoi numéroté qui allume sa source au survol |
| `attention-weights` | Texte | Un mot choisi éclaire les autres mots de la phrase selon l'attention qu'il leur porte |
| `speech-transcript` | Texte | Une transcription s'écrit mot à mot ; un mot douteux apparaît en gris puis se corrige |
| `uncertain-spans` | Texte | Les passages peu sûrs d'une réponse portent un soulignement ondulé, qui explique son doute au toucher |
| `water-title` | Texte | Un grand titre rendu sous l'eau : il apparaît par grains, ondule en continu et se trouble autour du curseur |
| `film-sheen` | Texte | Un reflet de nacre qui tourne vers le curseur, sur un texte ou sur la bordure d'une carte |
| `count-up` | Présentation | Mettre en scène un chiffre clé en le faisant défiler de 0 jusqu'à sa valeur |
| `pill-grow` | Présentation | Une gélule s'ouvre au milieu d'un titre, puis une pastille glisse à l'intérieur, comme un interrupteur qu'on active |
| `preloader` | Présentation | Un écran de chargement chiffré de 0 à 100 %, avec une barre de progression, qui se lève vers le haut pour révéler la page |
| `marquee` | Présentation | Un bandeau de texte qui défile à l'infini, accélère quand on fait défiler la page et change de sens quand on remonte |
| `band-loader` | Présentation | Un écran de chargement en bandes de couleur, avec des messages qui changent ; à la fin, les bandes s'envolent une à une |
| `bars-grow` | Présentation | Les barres d'un graphique poussent l'une après l'autre, puis leur valeur apparaît au-dessus |
| `marquee-vertical` | Présentation | Une colonne d'éléments défile à l'infini vers le haut, avec des bords qui s'estompent ; le survol met en pause |
| `timeline` | Présentation | La ligne d'une frise se trace au fil du défilement et allume chaque étape qu'elle atteint |
| `spotlight-focus` | Présentation | Un projecteur assombrit tout sauf l'élément mis en avant, puis passe à l'étape suivante, avec une bulle d'explication |
| `logo-cycle` | Présentation | Quelques emplacements font tourner, à tour de rôle, une collection plus grande de logos |
| `quote-rotator` | Présentation | Les témoignages se succèdent dans un fondu flou ; le survol met en pause |
| `circle-text` | Présentation | Un texte écrit en cercle tourne lentement, comme un tampon ou un autocollant |
| `split-flap` | Présentation | Un tableau d'affichage de gare : les lettres tournent rapidement avant de s'arrêter sur le mot suivant |
| `line-chart` | Présentation | La courbe d'un graphique se trace de gauche à droite, puis ses points apparaissent un à un |
| `scroll-cue` | Présentation | Une petite souris dont la molette descend en boucle, pour inviter à faire défiler |
| `peel` | Présentation | Le coin de l'élément se décolle au survol, comme un autocollant qu'on soulève |
| `holo-card` | Présentation | Une carte holographique : des reflets irisés et une lueur suivent le curseur pendant qu'elle s'incline |
| `donut` | Présentation | Un graphique en anneau dont les parts se tracent l'une après l'autre, avec un libellé au centre |
| `expand-panels` | Présentation | Des panneaux côte à côte ; celui qu'on survole s'élargit pendant que les autres se resserrent |
| `prompt-box` | Présentation | Un champ de saisie qui écrit tout seul des exemples de demandes, les garde un instant, puis les efface |
| `radial-bars` | Présentation | Des barres rayonnent autour d'un centre et poussent une à une vers l'extérieur |
| `sparkline-draw` | Présentation | Une petite courbe de tendance se dessine, sa zone apparaît et un point marque la dernière valeur |
| `heat-calendar` | Présentation | Un calendrier d'activité : de petites cases plus ou moins colorées s'allument en vague |
| `stacked-progress` | Présentation | Une seule barre répartie en segments, qui s'étendent à la suite, avec leur légende en dessous |
| `versus-bars` | Présentation | Deux valeurs se font face : les barres partent de chaque bord et se rencontrent à la frontière |
| `gauge-needle` | Présentation | Un cadran dont l'aiguille monte jusqu'à la valeur, puis oscille un instant |
| `rank-race` | Présentation | Un classement où les valeurs évoluent, et les lignes se dépassent en glissant |
| `timeline-scrub` | Présentation | Une frise de dates : survoler ou choisir une date remplit le rail et affiche son histoire |
| `number-ticker-reel` | Présentation | Chaque chiffre est une bobine qui tourne et s'arrête sur la bonne valeur, de gauche à droite |
| `quote-card-shuffle` | Présentation | Une pile de témoignages : la première carte s'envole et part au fond, la suivante avance |
| `pricing-toggle-cards` | Présentation | La bascule mensuel / annuel fait défiler les prix des cartes et fait apparaître le badge d'économie |
| `feature-orbit-card` | Présentation | Une liste de fonctions dont l'élément actif change seul, avec une barre qui montre le temps restant |
| `logo-wall-flip` | Présentation | Un mur de noms ou de logos : à tour de rôle, une case se retourne pour en montrer un autre |
| `stat-reveal-split` | Présentation | Un très grand chiffre monte en comptant, puis son libellé se dévoile juste en dessous |
| `world-pins` | Présentation | Une carte du monde en points, sur laquelle des épingles s'allument et émettent une onde |
| `compare-table-sweep` | Présentation | Dans un tableau comparatif, toute la colonne survolée s'éclaire, jusqu'à son titre |
| `map-route-draw` | Présentation | Un itinéraire se dessine au fil du défilement, et chaque étape atteinte s'allume |
| `team-card-spotlight` | Présentation | Des visages se chevauchent : celui qu'on survole passe devant, grandit, et son nom s'affiche |
| `changelog-feed` | Présentation | Un journal des nouveautés dont les lignes arrivent en cascade, filtrable par type |
| `pie-explode` | Présentation | Un camembert arrive en tournant, et la part survolée sort légèrement du disque |
| `funnel-steps` | Présentation | Un entonnoir de barres centrées montre ce qui reste à chaque étape, avec le taux de passage |
| `treemap-grow` | Présentation | Une carte de rectangles proportionnels s'assemble : plus la valeur est grande, plus la surface l'est |
| `bubble-pack` | Présentation | Des bulles proportionnelles gonflent et se serrent les unes contre les autres |
| `kanban-move` | Présentation | Sur un tableau de tâches, les cartes passent d'une colonne à l'autre comme si une équipe travaillait |
| `countdown-rings` | Présentation | Un compte à rebours vers une vraie date, où chaque unité a son anneau |
| `ticker-tape` | Présentation | Un bandeau fait défiler des cours, avec le sens de chaque variation écrit par une flèche et un signe |
| `candlestick-draw` | Présentation | Un graphique en chandeliers se dessine bougie après bougie |
| `loan-calculator` | Présentation | Deux curseurs, montant et durée, donnent en direct la mensualité et le coût du crédit |
| `savings-curve` | Présentation | Un curseur règle l'épargne mensuelle, et la courbe montre l'écart croissant entre les versements et le capital |
| `rate-best-row` | Présentation | Dans un tableau de taux, la meilleure valeur de chaque colonne se remplit de couleur |
| `budget-envelopes` | Présentation | Des enveloppes de budget se remplissent, et un dépassement est hachuré et écrit en toutes lettres |
| `goal-jar` | Présentation | Une tirelire transparente se remplit vers un objectif, et quelques pièces y tombent |
| `coin-stacks` | Présentation | Des piles de pièces grandissent, une pièce à la fois, pour comparer des valeurs |
| `interest-accrual` | Présentation | Un montant grandit à la seconde près, jusqu'au millionième, pour rendre concret l'effet d'un taux |
| `order-book` | Présentation | Les ordres d'achat et de vente s'affichent de part et d'autre du prix, avec une barre de profondeur |
| `tax-brackets` | Présentation | Un curseur de revenu montre la part qui tombe dans chaque tranche et l'impôt moyen |
| `cashflow-waterfall` | Présentation | Un graphique en cascade montre les entrées et les sorties, jusqu'au solde final |
| `coverage-matrix` | Présentation | Un tableau de garanties éclaire la formule choisie sur toute sa colonne |
| `peril-shield` | Présentation | Un bouclier s'allume secteur par secteur selon les risques cochés |
| `claim-tracker` | Présentation | Une liste d'étapes montre l'avancement d'un dossier, avec l'étape en cours qui bat |
| `reimbursement-split` | Présentation | Une barre découpe une dépense entre la base, la complémentaire et le reste à payer |
| `bonus-ladder` | Présentation | Un curseur parcourt les années sans accident, et l'échelle montre le coefficient qui baisse |
| `renewal-window` | Présentation | Un repère place aujourd'hui sur l'année du contrat, face à la fenêtre de résiliation |
| `attestation-card` | Présentation | Une carte présente une attestation avec un motif propre au numéro et sa validité réelle |
| `life-events-rail` | Présentation | Un curseur d'âge parcourt les grands moments de la vie et le besoin qui s'y rattache |
| `gap-coverage` | Présentation | Deux colonnes comparent un besoin aux ressources, et l'écart à couvrir apparaît hachuré |
| `lab-range` | Présentation | Un résultat d'analyse se place sur sa plage de référence, et le statut est écrit |
| `sleep-stages` | Présentation | Une nuit se dessine en escalier, avec le temps passé dans chaque stade |
| `steps-week-goal` | Présentation | Une semaine de barres se compare à une ligne d'objectif, et le bilan s'écrit |
| `care-team` | Présentation | Une pile d'initiales s'écarte, et chaque personne dit son nom et son rôle |
| `vaccine-calendar` | Présentation | Des repères par âge se situent selon une date de naissance, et le prochain ressort |
| `cycle-ring` | Présentation | Un anneau découpé en phases situe le jour du cycle |
| `blood-level` | Présentation | Des gouttes se remplissent selon les réserves de chaque groupe sanguin |
| `record-fold` | Présentation | Un historique se range par année : la plus récente est ouverte, les autres se déplient |
| `fever-curve` | Présentation | Une courbe se trace, et la partie au-dessus du seuil se remplit d'une couleur chaude |
| `refill-date` | Présentation | Une jauge indique les jours restants et la date où la boîte sera vide |
| `side-effect-scale` | Présentation | Cent points montrent combien de personnes sont concernées par chaque effet |
| `generic-compare` | Présentation | Deux barres comparent deux prix, et l'écart annuel est calculé |
| `on-duty-list` | Présentation | Une liste met en tête ce qui est ouvert maintenant, selon l'heure locale |
| `uv-index` | Présentation | Un soleil glisse sur l'échelle de l'indice UV, avec le niveau et le conseil |
| `pollen-months` | Présentation | Un calendrier montre les périodes de pollens, et le mois en cours se repère |
| `energy-label` | Présentation | Une étiquette énergie déroule ses classes, et la valeur du logement vient se placer sur la sienne |
| `walk-score` | Présentation | Un score de quartier s'accompagne des temps de marche vers l'essentiel |
| `rent-vs-buy` | Présentation | Deux courbes de coût montrent à partir de quelle année acheter devient avantageux |
| `closing-costs` | Présentation | Une barre empilée montre le prix et les frais, et se recalcule selon le neuf ou l'ancien |
| `commute-rings` | Présentation | Une zone s'étend autour d'une adresse selon le temps choisi, et les lieux atteints s'allument |
| `area-square` | Présentation | Une surface devient un carré à l'échelle, à côté d'un repère connu |
| `axo-explode` | Présentation | Des étages empilés en axonométrie s'écartent au survol, et chacun donne son nom |
| `construction-phases` | Présentation | Un curseur fait avancer un chantier en quatre temps, du terrassement aux fenêtres allumées |
| `scale-figure` | Présentation | Une silhouette de 1,75 m rend concrète la hauteur d'un volume |
| `leader-labels` | Présentation | Des lignes de renvoi relient des points d'une image à leurs étiquettes |
| `project-sheet` | Présentation | Une fiche technique trace ses filets et révèle ses informations ligne par ligne |
| `fuel-vs-electric` | Présentation | Un curseur de kilométrage compare le coût annuel d'énergie, essence et électrique |
| `resale-curve` | Présentation | Un curseur d'âge place le véhicule sur sa courbe de décote |
| `service-odometer` | Présentation | Un compteur et des barres classent les opérations d'entretien par urgence |
| `spec-duel` | Présentation | Un tableau compare deux modèles, et la meilleure valeur de chaque ligne ressort |
| `safety-stars` | Présentation | Une note en étoiles se tamponne, et les sous-scores s'étirent dessous |
| `co2-per-mode` | Présentation | Une distance donne les émissions de chaque moyen de transport, avec des barres comparées |
| `transit-ticket` | Présentation | Un billet s'active, et sa validité s'écoule avec des bandes qui défilent |
| `traffic-strip` | Présentation | Une bande d'itinéraire montre le trafic par tronçon, avec le retard calculé |
| `elevation-profile` | Présentation | Un curseur suit le profil d'un parcours, et donne l'altitude et la pente au point choisi |
| `train-crowding` | Présentation | Chaque voiture d'un train se remplit selon l'affluence, et la plus calme est indiquée |
| `battery-radius` | Présentation | Un disque montre jusqu'où l'on peut aller avec la batterie restante |
| `timetable-grid` | Présentation | Une grille horaire estompe les passages finis et fait ressortir le prochain |
| `parcel-journey` | Présentation | Un camion avance sur le trajet d'un colis jusqu'à l'étape en cours |
| `pallet-stack` | Présentation | Une palette se remplit de couches de cartons, selon la hauteur de chaque carton |
| `container-fill` | Présentation | Un calcul place les caisses dans un conteneur, et donne le taux de remplissage |
| `route-optimize` | Présentation | Une tournée en désordre se réorganise d'un clic, avec les kilomètres gagnés |
| `eta-range` | Présentation | Une heure d'arrivée s'affiche avec sa marge, en un dégradé autour du moment probable |
| `cold-chain` | Présentation | Une courbe de température montre si le trajet est resté dans la plage permise |
| `dock-schedule` | Présentation | Un planning montre l'occupation des quais sur la journée et ceux qui sont libres maintenant |
| `bill-slices` | Présentation | Une barre découpe la facture en postes, et chacun s'explique au clic |
| `grid-mix` | Présentation | Une barre montre la composition de l'électricité, qui varie doucement dans le temps |
| `heat-pump-flow` | Présentation | Selon la température, un flux de chaleur s'épaissit à la sortie d'une pompe à chaleur |
| `self-consumption` | Présentation | Deux courbes se croisent, et leur zone commune montre la part de solaire utilisée sur place |
| `cheapest-window` | Présentation | Selon la durée demandée, les heures consécutives les moins chères s'allument dans la journée |
| `co2-by-hour` | Présentation | Des barres horaires montrent l'intensité carbone de l'électricité, avec l'heure actuelle et la meilleure heure |
| `reservoir-level` | Présentation | L'eau monte derrière un barrage, avec l'énergie stockée et le seuil de vigilance |
| `heating-compare` | Présentation | Des modes de chauffage se reclassent selon le coût ou les émissions choisis |
| `wind-rose` | Présentation | Une rose des vents ouvre ses secteurs selon la fréquence de chaque direction |
| `oee-gauge` | Présentation | Trois taux donnent le rendement global d'une ligne, et le plus faible est désigné |
| `piston-cycle` | Présentation | Un piston monte et descend avec sa bielle, et chaque temps du moteur est nommé |
| `defect-pareto` | Présentation | Un diagramme de Pareto trie les causes et désigne celles qui font 80 % des défauts |
| `reorder-point` | Présentation | Un seuil de commande redessine le stock en dents de scie, et signale les ruptures |
| `cert-badges` | Présentation | Des sceaux de certification se tamponnent avec leur vraie date de validité |
| `part-explode` | Présentation | Une pièce s'éclate le long d'un axe, et chaque composant donne son nom |
| `crop-calendar` | Présentation | Un calendrier montre semis et récoltes par culture, et dit ce qu'on fait ce mois-ci |
| `rain-gauge` | Présentation | Un pluviomètre se remplit du cumul de la semaine, à côté de la normale |
| `food-miles` | Présentation | Des barres comparent la distance parcourue par un même produit, selon son origine |
| `soil-layers` | Présentation | Un curseur descend dans une coupe de sol, et chaque couche se décrit |
| `honeycomb-fill` | Présentation | Un rayon de ruche se remplit de miel, du centre vers les bords, selon une valeur |
| `degree-days` | Présentation | Un cumul de degrés-jours monte en escalier vers le besoin de la culture, avec une date estimée |
| `sow-window` | Présentation | Une semaine de prévisions fait ressortir les jours favorables pour semer |
| `menu-leaders` | Présentation | Une carte de restaurant se révèle plat par plat, avec des points qui courent jusqu'au prix |
| `latte-layers` | Présentation | Une tasse montre ses couches selon la boisson choisie, versées l'une après l'autre |
| `allergen-matrix` | Présentation | Un tableau d'allergènes éclaire une colonne au choix, et les plats concernés se détachent |
| `daily-special` | Présentation | Le plat du jour s'écrit selon la vraie date, avec la semaine repliée en dessous |
| `nutri-panel` | Présentation | Un curseur de portion recalcule les valeurs nutritionnelles et leur part des repères quotidiens |
| `price-calendar` | Présentation | Un mois de prix se colore du moins cher au plus cher, avec le meilleur jour entouré |
| `amenity-grid` | Présentation | Les équipements essentiels s'affichent, et le reste se déplie à la demande |
| `cancel-policy` | Présentation | Une ligne de temps montre les conditions d'annulation, et situe aujourd'hui dessus |
| `loyalty-nights` | Présentation | Une barre situe les nuits de l'année face aux paliers de fidélité, et dit ce qui reste |
| `review-bars` | Présentation | Des barres résument les avis par critère, avec un point fort et un point à noter |
| `stay-bill` | Présentation | Le détail d'un séjour s'ajoute ligne par ligne, puis le total arrive, sans frais cachés |
| `flight-arc` | Présentation | Un arc relie deux villes, et donne la vraie distance et une durée de vol estimée |
| `boarding-pass` | Présentation | Une carte d'embarquement sort d'une fente, avec ses informations de vol |
| `jetlag-plan` | Présentation | Un décalage horaire donne l'heure de coucher, jour après jour, pour s'y préparer |
| `climate-months` | Présentation | Température et pluie, mois par mois, avec les meilleurs mois nommés |
| `compass-bearing` | Présentation | Une boussole cherche puis trouve le vrai cap vers une autre ville |
| `care-labels` | Présentation | Les symboles d'entretien d'un vêtement s'expliquent au survol, au focus ou au toucher |
| `fiber-composition` | Présentation | Une bande se tisse selon la composition du tissu, avec la part de fibres naturelles |
| `mannequin-measure` | Présentation | Un mannequin montre, ruban à l'appui, où prendre chaque mesure |
| `perfume-pyramid` | Présentation | Les notes d'un parfum se posent en pyramide, de la base au sommet, avec leur durée |
| `hydration-meter` | Présentation | Une goutte se remplit jusqu'au niveau d'hydratation, avec un conseil simple |
| `heart-zones` | Présentation | L'âge donne les cinq zones cardiaques, et un repère situe la fréquence du moment |
| `race-splits` | Présentation | Chaque kilomètre se compare à l'allure visée, plus rapide en vert, plus lent en rouge |
| `match-timeline` | Présentation | Un match se déroule sur une ligne de 90 minutes, avec buts et cartons à leur minute |
| `standings-table` | Présentation | Un classement se trie par points et différence, avec la tendance de chaque équipe |
| `chord-diagram` | Présentation | Un accord choisi affiche sa grille, avec les doigts qui se posent sur les cases |
| `festival-lineup` | Présentation | On choisit ses concerts sur la grille, et les chevauchements sont signalés |
| `showtimes` | Présentation | Les séances du jour s'affichent, les passées s'éteignent et la prochaine ressort |
| `age-rating` | Présentation | Une pastille donne la limite d'âge, avec les avertissements de contenu |
| `scene-timeline` | Présentation | Un film se découpe en séquences proportionnelles à leur durée, chacune décrite au survol |
| `box-office-bars` | Présentation | Les entrées de la semaine se classent en barres, avec l'évolution de chaque film |
| `storyboard-panels` | Présentation | Une planche de storyboard apparaît case par case, chaque plan avec sa légende |
| `screenplay-format` | Présentation | Un texte simple se met en forme de scénario, avec les marges et la police du métier |
| `cast-cards` | Présentation | Des cartes de distribution se retournent pour montrer le rôle de chacun |
| `paywall-fade` | Présentation | Un article réservé s'efface en fondu, au-dessus d'une offre aux conditions claires |
| `fact-check` | Présentation | Une affirmation reçoit son verdict en tampon, puis l'explication chiffrée |
| `update-diff` | Présentation | Une mise à jour montre l'ancien passage barré et le nouveau surligné, avec l'heure |
| `hemicycle` | Présentation | Un hémicycle se remplit siège par siège, groupe par groupe, avec la majorité indiquée |
| `poll-margin` | Présentation | Un sondage montre chaque résultat avec sa marge d'erreur, et dit si l'écart est significatif |
| `region-tiles` | Présentation | Une carte en tuiles colore chaque région selon sa valeur, à consulter au toucher |
| `print-preview` | Présentation | Une page change de format, et affiche à la demande ses marges et son fond perdu |
| `isbn-barcode` | Présentation | Un ISBN-13 est vérifié par sa clé de contrôle, puis dessiné en code-barres EAN-13 |
| `excerpt-reveal` | Présentation | Un bouton déplie un extrait du livre sur une page crème, et le replie |
| `grade-scale` | Présentation | Une note sur 20 se compte et glisse sur son échelle, puis sa mention apparaît |
| `timetable-week` | Présentation | Un emploi du temps de la semaine met en évidence le jour et le cours en cours |
| `fraction-pie` | Présentation | Une fraction se manipule en parts de tarte, avec sa valeur décimale |
| `times-table` | Présentation | Une table de multiplication éclaire la ligne et la colonne du produit choisi, et écrit l'opération |
| `element-tile` | Présentation | Une case d'élément chimique affiche ses données, et se retourne pour une anecdote |
| `angle-gauge` | Présentation | Un angle s'ouvre au curseur, se mesure en degrés et se nomme : aigu, droit, obtus ou plat |
| `clock-reading` | Présentation | Une horloge à aiguilles avance de cinq en cinq minutes, et l'heure s'écrit comme on la dit |
| `abstract-toggle` | Présentation | Un résumé bascule entre une phrase claire et la version complète, en s'allongeant doucement |
| `dataset-sort` | Présentation | Un tableau de données se trie par colonne, ses lignes glissant jusqu'à leur nouvelle place |
| `sample-tubes` | Présentation | Des tubes à essai se remplissent au niveau de leurs mesures, et livrent le détail au toucher |
| `research-gantt` | Présentation | Le calendrier d'un projet place ses tâches sur les mois, remplies selon leur avancement, avec la ligne du jour |
| `hypothesis-card` | Présentation | Une carte suit la démarche scientifique : hypothèse, méthode, puis résultat |
| `citation-graph` | Présentation | Les articles qui citent un travail se disposent en étoile autour de lui, et se nomment au clic |
| `spectrum-slider` | Présentation | On parcourt le spectre visible au curseur, et une pastille prend la couleur de la longueur d'onde |
| `histogram-bins` | Présentation | Un histogramme se redessine selon le nombre de classes, pour voir la forme de la distribution |
| `scatter-fit` | Présentation | Un nuage de points se dessine, puis sa droite de tendance et son coefficient de corrélation |
| `half-life` | Présentation | Cent noyaux se désintègrent au hasard, la moitié environ à chaque demi-vie, comparés à l'attendu |
| `petri-growth` | Présentation | Une population double à chaque génération dans une boîte de Petri, jusqu'à la remplir |
| `word-frequency` | Présentation | Les mots les plus fréquents d'un texte s'alignent en barres, et se recalculent en direct |
| `unit-prefix` | Présentation | Un curseur passe du nanomètre au gigamètre, chaque échelle avec sa puissance de dix et un exemple |
| `artwork-label` | Présentation | Le cartel d'une œuvre s'imprime ligne à ligne, et déplie son commentaire à la demande |
| `crowd-level` | Présentation | L'affluence habituelle d'un lieu monte en barres heure par heure, avec l'heure présente et le moment le plus calme |
| `provenance-trail` | Présentation | La provenance d'une œuvre se déroule, propriétaire après propriétaire, lacunes comprises |
| `scale-compare` | Présentation | Une œuvre et une silhouette humaine se mettent à la même échelle, pour sentir sa taille réelle |
| `pigment-cards` | Présentation | Des cartes de pigments donnent leur origine, et se retournent sur une anecdote |
| `speaker-grid` | Présentation | Une grille d'intervenants dévoile la biographie de chacun au survol ou au focus |
| `sponsor-tiers` | Présentation | Les partenaires d'un événement apparaissent par niveau, les plus importants en plus grand |
| `legal-tldr` | Présentation | Les points clés de conditions générales s'alignent, avantages et points d'attention, chacun avec son article |
| `case-timeline` | Présentation | Les étapes d'une procédure s'alignent sur un fil ; l'étape en cours pulse et s'explique simplement |
| `argument-balance` | Présentation | Une balance penche selon les arguments pour et contre que l'on retient, chacun avec son poids |
| `retention-timeline` | Présentation | Les durées de conservation de chaque catégorie de données s'allongent sur une même échelle |
| `privacy-label` | Présentation | Une étiquette résume les données collectées, leurs usages, leur partage et leur conservation |
| `dispute-options` | Présentation | Trois voies de règlement d'un litige se comparent sur la durée, le coût et le caractère contraignant |
| `watermark-draft` | Présentation | Un document porte un filigrane selon son statut, qui disparaît une fois validé |
| `swot-grid` | Présentation | Une matrice forces, faiblesses, opportunités et menaces se déploie quadrant par quadrant |
| `maturity-steps` | Présentation | Un escalier de maturité monte jusqu'au niveau atteint, et décrit la marche suivante |
| `kpi-delta` | Présentation | Des indicateurs clés affichent leur valeur, leur évolution en pourcentage et une courbe de tendance |
| `roadmap-lanes` | Présentation | Une feuille de route place chaque chantier dans son couloir et sur ses trimestres, le trimestre en cours teinté |
| `risk-matrix` | Présentation | Des risques se placent dans une matrice probabilité × impact, et livrent leur criticité au toucher |
| `cohort-grid` | Présentation | Une grille de cohortes colore la part de clients restants, mois après mois, pour chaque mois d'arrivée |
| `pareto-chart` | Présentation | Un diagramme de Pareto trie les causes, trace le cumul et repère celles qui font 80 % du problème |
| `benchmark-bars` | Présentation | Chaque critère se compare à la moyenne du secteur, avec l'écart en points |
| `case-study` | Présentation | Une étude de cas bascule entre les chiffres avant et après la mission, un à un |
| `milestone-path` | Présentation | Un chemin de mission se trace jusqu'au jalon en cours, des drapeaux plantés sur les étapes franchies |
| `scenario-toggle` | Présentation | Trois scénarios se comparent : la courbe choisie se transforme, les autres restent en filigrane |
| `nps-gauge` | Présentation | Le score de recommandation se calcule à partir des notes de 0 à 10, et l'aiguille se cale sur la jauge |
| `market-bubbles` | Présentation | Des marchés se placent selon leur part et leur croissance, en bulles à la taille de leur chiffre d'affaires |
| `lean-canvas` | Présentation | Un canevas de modèle d'affaires se remplit case par case, dans l'ordre de la réflexion |
| `job-offer` | Présentation | Une offre d'emploi affiche d'emblée contrat, lieu, rythme et salaire, et déplie ses missions |
| `salary-band` | Présentation | Une fourchette de salaire se dessine, et le curseur de l'offre glisse à sa place, avec le point médian |
| `candidate-pipeline` | Présentation | Des candidatures se rangent en colonnes par étape, et avancent d'un toucher |
| `skills-match` | Présentation | Les compétences demandées se cochent selon le profil, et un anneau calcule la correspondance |
| `team-presence` | Présentation | Un planning montre qui est au bureau, en télétravail ou absent chaque jour, avec le compte des présents |
| `cv-scan` | Présentation | Une ligne de lecture balaye un CV, et les rubriques s'encadrent une à une, listées à côté |
| `benefits-flip` | Présentation | Les avantages d'un poste s'affichent en cartes qui se retournent sur leur détail concret |
| `headcount-bars` | Présentation | Les effectifs montent en piles année après année, chaque équipe dans sa couleur, avec le total au-dessus |
| `feedback-compare` | Présentation | Sur chaque critère, l'autoévaluation et la moyenne de l'équipe se placent sur la même échelle, l'écart souligné |
| `payslip-breakdown` | Présentation | Le salaire brut se décompose en une barre : cotisations d'un côté, net avant impôt de l'autre |
| `culture-values` | Présentation | Les valeurs d'une équipe défilent, chacune avec une preuve concrète en dessous |
| `plan-compare` | Présentation | Un tableau compare les offres ; la colonne choisie ou survolée s'éclaire, ses coches grossissent |
| `billing-history` | Présentation | L'historique de facturation liste les factures et leur statut, et filtre celles qui restent à régler |
| `storage-donut` | Présentation | L'espace de stockage se répartit en anneau par type de fichier ; survoler la légende isole une part |
| `diff-lines` | Présentation | Un correctif colore ses lignes retirées et ajoutées, avec le compte des changements |
| `git-graph` | Présentation | Un graphe trace la branche principale, une branche de fonction qui s'en écarte, puis la fusion |
| `bundle-size` | Présentation | Le poids des dépendances se compare en barres, brut ou compressé, avec l'impact sur le temps de chargement |
| `breakpoint-preview` | Présentation | Un curseur fait varier la largeur d'écran simulée, et la grille passe d'une à trois colonnes aux points de rupture |
| `perf-race` | Présentation | Deux approches font la course : leurs barres avancent à la vitesse de leurs durées mesurées |
| `severity-badge` | Présentation | Un score de vulnérabilité se place sur l'échelle de gravité, avec son niveau et l'action à mener |
| `backup-rule` | Présentation | On coche ses sauvegardes ; les trois chiffres de la règle 3-2-1 s'allument quand elle est respectée |
| `key-fingerprint` | Présentation | Deux empreintes de clé se calculent et se comparent groupe par groupe, en vert ou en rouge |
| `hash-avalanche` | Présentation | Deux textes presque identiques donnent des empreintes totalement différentes, caractères changés surlignés |
| `login-heatmap` | Présentation | Une carte de chaleur montre les connexions par jour et par heure, et entoure la connexion inhabituelle |
| `passkey-flow` | Présentation | Les étapes d'une connexion par clé d'accès s'allument une à une, du défi à la validation |
| `class-confidence` | Présentation | Les probabilités d'une classification s'alignent en barres, la plus probable en couleur, avec un avertissement en cas de doute |
| `ai-disclosure` | Présentation | Une pastille indique le degré d'intervention d'une IA dans un contenu, et en détaille la nature |
| `embedding-map` | Présentation | Des mots se placent sur une carte selon leur proximité de sens ; un mot touché se relie à ses voisins |
| `underline-draw` | Micro-interaction | Un lien qui se souligne au survol depuis la gauche, puis repart vers la droite |
| `roll-text` | Micro-interaction | Au survol, chaque lettre roule vers le haut et laisse la place à son double, avec un léger décalage entre les lettres |
| `magnetic` | Micro-interaction | Un bouton attiré par le curseur, qui invite au clic |
| `tilt-card` | Micro-interaction | Une carte qui s'incline en 3D sous le curseur, comme un objet qu'on tient |
| `corner-marks` | Micro-interaction | Quatre repères d'angle viennent cadrer l'élément au survol, comme un viseur qui fait la mise au point |
| `cursor` | Micro-interaction | Un point qui suit la souris avec un léger retard, grossit sur les liens et les boutons, et peut afficher un mot |
| `ripple-click` | Micro-interaction | Une onde circulaire se propage depuis le point exact où l'on clique |
| `fill-up` | Micro-interaction | Le fond se remplit depuis le bas au survol, avec un bord arrondi qui s'aplatit en montant |
| `border-trace` | Micro-interaction | Une bordure se dessine tout autour de l'élément au survol : le haut, la droite, puis le bas et la gauche |
| `shine-sweep` | Micro-interaction | Un reflet lumineux traverse l'élément en diagonale au survol |
| `spotlight-card` | Micro-interaction | Une lueur colorée suit le curseur à l'intérieur de la carte |
| `press-squash` | Micro-interaction | L'élément s'écrase quand on appuie dessus et rebondit au relâchement |
| `icon-nudge` | Micro-interaction | Une icône placée après le texte (→ par défaut) avance d'un pas au survol |
| `lift-hover` | Micro-interaction | L'élément se soulève de quelques pixels et son ombre s'allonge au survol |
| `jelly` | Micro-interaction | L'élément tremble comme une gelée au survol avant de se stabiliser |
| `swap-text` | Micro-interaction | Au survol, le texte glisse vers le haut et cède la place à un autre texte |
| `conic-border` | Micro-interaction | Une bordure dégradée tourne en continu autour de l'élément |
| `underline-fill` | Micro-interaction | Le soulignement monte au survol jusqu'à devenir un fond plein derrière le texte |
| `zoom-frame` | Micro-interaction | L'image s'approche lentement à l'intérieur de son cadre au survol, sans que le cadre bouge |
| `tooltip-pop` | Micro-interaction | Une bulle d'aide jaillit au-dessus de l'élément au survol, avec un petit rebond |
| `click-burst` | Micro-interaction | Des éclats de couleur jaillissent en cercle autour de l'élément au clic |
| `switch-morph` | Micro-interaction | Un interrupteur dont la pastille s'étire pendant qu'on appuie puis glisse avec un rebond |
| `shake` | Micro-interaction | L'élément est secoué horizontalement, pour signaler une erreur ou un refus |
| `fan-out` | Micro-interaction | Une pile de cartes s'ouvre en éventail au survol |
| `depth-hover` | Micro-interaction | Les calques d'une composition bougent à des profondeurs différentes sous le curseur |
| `blob-morph` | Micro-interaction | La forme ondule comme une goutte d'eau tant qu'on la survole |
| `pulse-ring` | Micro-interaction | Des anneaux s'échappent de l'élément en continu pour attirer l'attention |
| `invert-sweep` | Micro-interaction | Un aplat balaie l'élément de gauche à droite en inversant ses couleurs |
| `spring-follow` | Micro-interaction | Un point coloré suit le curseur dans l'élément, avec le retard souple d'un ressort |
| `squish-drag` | Micro-interaction | On attrape l'élément : il s'étire selon la vitesse du geste, puis revient en rebondissant |
| `cursor-label` | Micro-interaction | Au survol, une pastille portant un mot accompagne le curseur |
| `hover-tilt-text` | Micro-interaction | Le mot pivote en 3D vers le curseur et son ombre se déplace à l'opposé |
| `press-ripple-text` | Micro-interaction | Au clic, un cercle part du doigt et inverse les couleurs du bouton, y compris celles du texte |
| `swipe-reveal-row` | Micro-interaction | Un bandeau unique glisse de ligne en ligne dans une liste et inverse le texte qu'il recouvre |
| `trail-dots` | Micro-interaction | Une chaîne de perles suit le curseur, chacune poursuivant la précédente |
| `hold-confirm` | Micro-interaction | Il faut maintenir le bouton enfoncé jusqu'à ce qu'il soit plein : c'est la confirmation |
| `snap-toggle` | Micro-interaction | Le bouton de l'interrupteur s'étire avant de sauter de l'autre côté, comme une goutte |
| `stepper-pop` | Micro-interaction | Un compteur plus / moins dont le chiffre glisse dans le sens du changement et qui tremble aux limites |
| `star-rate` | Micro-interaction | Les étoiles s'allument en vague et sautillent au survol et au choix |
| `ink-button` | Micro-interaction | Une goutte de couleur entre dans le bouton par le côté d'où arrive le curseur, et ressort par le côté où il part |
| `gooey-menu` | Micro-interaction | Les actions s'échappent du bouton comme des gouttes, liées à lui par un pont liquide |
| `liquid-glass` | Micro-interaction | Une plaque de verre floute ce qui passe derrière, et son reflet suit le curseur |
| `jelly-list` | Micro-interaction | Les icônes d'une rangée grossissent à l'approche du curseur et poussent leurs voisines, comme un dock |
| `focus-beam` | Micro-interaction | Le cadre de focus glisse d'un champ à l'autre au lieu d'apparaître et de disparaître |
| `border-chase` | Micro-interaction | Une lumière fait le tour de la carte, et accélère lorsqu'on la survole |
| `sticky-note-peel` | Micro-interaction | Le coin d'une note se soulève à l'approche du curseur, comme un vrai papier |
| `image-pop-link` | Micro-interaction | Au survol du lien, une petite image s'ouvre au milieu de la ligne et écarte les mots |
| `drag-reorder` | Micro-interaction | On fait glisser une ligne de la liste, et les autres s'écartent pour lui faire de la place |
| `swipe-card` | Micro-interaction | Une pile de cartes : on balaye la première vers la gauche ou la droite, et la suivante avance |
| `sound-bars-hover` | Micro-interaction | Un petit égaliseur dont les barres ne s'animent qu'au survol, ou en continu |
| `pressure-word` | Micro-interaction | Plus on appuie longtemps sur le mot, plus il s'écrase et s'étale, puis il rebondit au relâchement |
| `price-flip` | Micro-interaction | Un prix passe d'une valeur à l'autre par un croisement vertical, sans saut de mise en page |
| `checkbox-scribble` | Micro-interaction | Cocher dessine une coche au stylo, puis un trait vient biffer le libellé |
| `search-expand` | Micro-interaction | Une icône de recherche s'ouvre en un champ de saisie, et se referme s'il reste vide |
| `tag-delete` | Micro-interaction | L'étiquette supprimée s'envole vers le haut, et les autres glissent pour combler la place |
| `copy-pop-toast` | Micro-interaction | Une petite bulle apparaît à l'endroit du clic pour confirmer l'action, puis s'envole |
| `knob-dial` | Micro-interaction | Un bouton rotatif qu'on tourne en glissant vers le haut ou vers le bas, comme sur une console |
| `footnote-spring` | Micro-interaction | Un clic sur une référence amène à sa note, qui rebondit et s'allume pour se signaler |
| `sticker-peel-hover` | Micro-interaction | Un autocollant de travers se soulève et s'oriente vers le curseur au survol |
| `underline-wave-draw` | Micro-interaction | Au survol, un soulignement ondulé se dessine sous le lien, et s'efface par l'autre côté en partant |
| `emoji-burst` | Micro-interaction | Au clic, quelques symboles s'envolent en dérivant au-dessus de l'élément |
| `cursor-compass` | Micro-interaction | Une grille d'aiguilles s'oriente toute entière vers le curseur, comme des boussoles |
| `double-click-like` | Micro-interaction | Un double appui sur l'image fait apparaître un gros cœur à cet endroit |
| `range-bubble` | Micro-interaction | Un curseur de réglage dont la valeur suit dans une petite bulle au-dessus du pouce |
| `rich-tooltip-follow` | Micro-interaction | Une info-bulle suit le curseur en restant toujours à l'intérieur de l'écran |
| `color-picker-orbit` | Micro-interaction | Des pastilles de couleur changent la teinte d'un produit, avec un anneau qui marque le choix |
| `pagination-squeeze` | Micro-interaction | Une pagination dont l'indicateur glisse et rebondit d'une page à l'autre |
| `accordion-plus-morph` | Micro-interaction | Une foire aux questions : le panneau s'ouvre en douceur et le plus se change en moins |
| `balance-mask` | Micro-interaction | Un bouton masque le solde derrière des points, et le choix peut être retenu |
| `card-number-reveal` | Micro-interaction | Un numéro de carte reste masqué, sauf ses derniers chiffres, et se révèle quelques secondes à la demande |
| `currency-converter` | Micro-interaction | Deux montants reliés par un taux, qu'on peut inverser d'un clic |
| `bill-splitter` | Micro-interaction | Le total se partage entre plusieurs personnes, et les centimes restants sont répartis pour tomber juste |
| `iban-input` | Micro-interaction | Un champ groupe l'IBAN par quatre et vérifie sa clé, sans empêcher la saisie |
| `trend-arrow` | Micro-interaction | Une flèche pivote jusqu'à un angle qui dit la force de la variation |
| `premium-builder` | Micro-interaction | Des garanties à cocher font varier la cotisation mensuelle, annoncée à chaque changement |
| `deductible-slider` | Micro-interaction | Un curseur règle la franchise, et la cotisation mensuelle baisse quand la franchise monte |
| `damage-spots` | Micro-interaction | On touche les zones abîmées d'une voiture vue de dessus, et le résumé s'écrit dessous |
| `document-checklist` | Micro-interaction | Une liste de pièces se coche, une barre avance et le message dit ce qui manque |
| `family-builder` | Micro-interaction | On ajoute adultes et enfants, les silhouettes arrivent et la cotisation se recalcule |
| `open-hours-call` | Micro-interaction | Un bouton d'appel indique en direct si la ligne répond, selon l'heure locale |
| `room-inventory` | Micro-interaction | On estime ses biens pièce par pièce, et la barre se compare au capital assuré |
| `plan-quiz` | Micro-interaction | Quelques questions, une à la fois, mènent à la formule conseillée |
| `signature-pad` | Micro-interaction | On signe au doigt ou à la souris, et la validation s'ouvre quand le tracé est assez long |
| `callback-slots` | Micro-interaction | On choisit parmi les prochains créneaux celui où l'on veut être rappelé |
| `payment-frequency` | Micro-interaction | Un choix de fréquence montre le prix par échéance, le total et l'économie réelle |
| `glossary-tip` | Micro-interaction | Les mots techniques d'un texte s'ouvrent sur leur définition, un à la fois |
| `quote-resume` | Micro-interaction | Un formulaire s'enregistre en local à chaque saisie, et se reprend à la visite suivante |
| `incident-timer` | Micro-interaction | Un compteur indique le temps restant pour déclarer un sinistre |
| `appointment-week` | Micro-interaction | On choisit un jour de la semaine, puis une heure, et le rendez-vous s'écrit en toutes lettres |
| `body-map` | Micro-interaction | Une silhouette se découpe en zones, et toucher une zone oriente vers le bon contenu |
| `pain-scale` | Micro-interaction | Un curseur de 0 à 10 fait changer un visage et le mot qui décrit la douleur |
| `hydration-glasses` | Micro-interaction | Des verres se remplissent d'un geste jusqu'à l'objectif du jour |
| `triage-flow` | Micro-interaction | Des questions oui ou non orientent vers le bon interlocuteur, avec un retour possible |
| `pregnancy-week` | Micro-interaction | Un curseur parcourt les semaines de grossesse, avec le trimestre et les semaines restantes |
| `dental-chart` | Micro-interaction | Une arcade dentaire numérotée permet de désigner les dents concernées |
| `blood-compat` | Micro-interaction | On choisit un groupe sanguin, et ceux qui peuvent recevoir ses globules rouges s'allument |
| `consent-scroll` | Micro-interaction | La case de consentement ne s'active qu'une fois le texte lu jusqu'au bout |
| `pulse-tap` | Micro-interaction | On tapote au rythme de son pouls, et une estimation par minute se calcule |
| `practitioner-sort` | Micro-interaction | On trie une liste de praticiens, et les lignes glissent à leur nouvelle place |
| `dose-grid` | Micro-interaction | Une grille matin, midi et soir se coche, et le compte des prises s'écrit |
| `pill-organizer` | Micro-interaction | Un pilulier montre la semaine, on ouvre les couvercles et la pilule du jour disparaît |
| `interaction-check` | Micro-interaction | On choisit deux éléments, et la table donne leur niveau de compatibilité |
| `capsule-switch` | Micro-interaction | Un interrupteur prend la forme d'une gélule dont la moitié colorée glisse |
| `blister-pop` | Micro-interaction | Une plaquette laisse sortir ses comprimés un par un, et le compte descend |
| `dropper-count` | Micro-interaction | Chaque geste fait tomber une goutte, et le verre se remplit |
| `measure-cup` | Micro-interaction | Un curseur règle le niveau d'un gobelet gradué et convertit le volume |
| `allergen-filter` | Micro-interaction | On coche ses allergies, et les produits concernés sortent de la liste |
| `expiry-check` | Micro-interaction | Une date saisie donne le temps restant avant péremption, en trois états |
| `ingredient-lookup` | Micro-interaction | On cherche un ingrédient dans une longue composition, et la réponse s'écrit par oui ou non |
| `budget-reach` | Micro-interaction | Trois curseurs donnent un budget d'achat possible, recalculé à chaque geste |
| `floorplan-rooms` | Micro-interaction | Un plan montre le nom et la surface de la pièce survolée, sur le total du logement |
| `sun-exposure` | Micro-interaction | Un curseur fait tourner le soleil autour d'un logement, et les façades qu'il touche s'éclairent |
| `price-per-m2` | Micro-interaction | Le prix au mètre carré se recalcule et se situe par rapport à celui du quartier |
| `search-alert` | Micro-interaction | Un bouton enregistre une recherche, la cloche sonne et les critères sont rappelés |
| `sold-sign` | Micro-interaction | Une pancarte se balance à chaque changement d'état, jusqu'à « vendu » en rouge |
| `rent-split` | Micro-interaction | Le loyer se répartit selon la taille des chambres, avec une part commune à égalité |
| `floor-view` | Micro-interaction | Choisir un étage déplace la vue par la fenêtre, et le prix suit |
| `rent-ratio` | Micro-interaction | Revenu et loyer remplissent des blocs, et le seuil des trois fois est vérifié |
| `rooms-range` | Micro-interaction | Deux clics sur des pastilles définissent une plage continue, soudée en une barre |
| `moving-boxes` | Micro-interaction | Chaque tâche cochée fait tomber un carton sur la pile du déménagement |
| `material-swatch` | Micro-interaction | Des échantillons changent le matériau de la façade dans un balayage |
| `scale-bar` | Micro-interaction | Un plan zoome et sa barre d'échelle reste juste, en changeant de valeur par paliers lisibles |
| `modular-grid` | Micro-interaction | Un bouton fait descendre la grille modulaire par-dessus une mise en page |
| `roof-pitch` | Micro-interaction | Un curseur règle la pente d'un toit et donne le pourcentage et la hauteur du faîtage |
| `car-colorizer` | Micro-interaction | Des pastilles repeignent la voiture, et le prix suit la peinture choisie |
| `range-conditions` | Micro-interaction | Température et vitesse font varier l'autonomie réelle d'un véhicule électrique |
| `charge-time` | Micro-interaction | Le type de borne et le niveau visé donnent le temps de recharge, ralenti après 80 % |
| `rev-meter` | Micro-interaction | Maintenir le bouton fait monter l'aiguille jusqu'à la zone rouge, où le rupteur coupe |
| `gear-selector` | Micro-interaction | Un levier P R N D sert de contrôle à plusieurs états, avec un petit claquement |
| `headlight-sweep` | Micro-interaction | Un bouton allume des phares, et le faisceau suit la souris pour révéler le texte |
| `lease-monthly` | Micro-interaction | Durée, kilométrage et apport donnent le loyer mensuel estimé |
| `road-cta` | Micro-interaction | Un bouton montre une route qui défile, et une petite voiture qui rejoint le bout |
| `plate-input` | Micro-interaction | Un champ prend l'apparence d'une plaque, met en forme la saisie et valide le format français |
| `parking-sensor` | Micro-interaction | Plus la distance baisse, plus les arcs s'allument, rougissent et battent vite |
| `trip-computer` | Micro-interaction | Un écran à cristaux liquides fait défiler les informations d'un trajet |
| `seat-fold` | Micro-interaction | Rabattre les sièges agrandit la zone de chargement et le volume écrit |
| `key-fob` | Micro-interaction | Deux boutons verrouillent la voiture, qui répond en faisant clignoter ses feux |
| `mode-compare` | Micro-interaction | Selon la distance, des barres comparent le temps de chaque mode et marquent le plus rapide |
| `zone-fare` | Micro-interaction | Des zones en anneaux s'allument et donnent le tarif du trajet |
| `carpool-split` | Micro-interaction | Chaque passager installé dans la voiture fait baisser le prix par personne |
| `step-free-route` | Micro-interaction | Une option redessine l'itinéraire pour éviter les marches, en annonçant la différence |
| `platform-guide` | Micro-interaction | On choisit sa sortie, et la voiture où monter s'allume, avec une flèche |
| `pass-or-ticket` | Micro-interaction | Un curseur montre si les tickets ou l'abonnement sont les plus avantageux, avec le seuil |
| `gear-cogs` | Micro-interaction | Deux pignons tournent au rapport exact, et le développement par coup de pédale s'écrit |
| `transfer-check` | Micro-interaction | Le temps de correspondance se compare à la marche à prévoir, et le risque s'écrit |
| `box-finder` | Micro-interaction | Trois dimensions trouvent le plus petit carton qui contient l'objet, dans n'importe quel sens |
| `volumetric-weight` | Micro-interaction | Dimensions et poids donnent le poids facturé, le plus élevé entre le réel et le volume |
| `barcode-scan` | Micro-interaction | Un laser balaie un code-barres, et la lecture se confirme en vert |
| `customs-fee` | Micro-interaction | Selon la valeur du colis, droits et TVA s'additionnent jusqu'au total à payer |
| `weight-tier` | Micro-interaction | Un curseur de poids allume le palier de tarif correspondant, et le seuil suivant |
| `incoterm-bar` | Micro-interaction | Un Incoterm choisi colore chaque étape du transport selon qui paie |
| `pick-counter` | Micro-interaction | Une liste de préparation compte chaque article prélevé et annonce la commande complète |
| `return-flow` | Micro-interaction | Trois étapes guident un retour de colis, chacune débloquant la suivante |
| `locker-grid` | Micro-interaction | Le bon code ouvre le bon casier, et un mauvais code fait trembler la consigne |
| `tracking-detect` | Micro-interaction | Un champ reconnaît le format d'un numéro de suivi pendant la saisie |
| `eco-delivery-day` | Micro-interaction | Parmi les jours de livraison, celui où le livreur passe déjà est mis en avant |
| `axle-load` | Micro-interaction | Une charge qu'on déplace répartit le poids sur les essieux, avec une alerte en cas d'excès |
| `solar-roof` | Micro-interaction | Un curseur pose des panneaux sur le toit et donne production, économie et rentabilité |
| `wind-turbine` | Micro-interaction | Le vent fait tourner une éolienne, et la puissance grimpe avec son cube, jusqu'à l'arrêt de sécurité |
| `insulation-loss` | Micro-interaction | Cocher les postes isolés fait passer la maison du rouge au bleu et chiffre l'économie |
| `thermostat-dial` | Micro-interaction | Un cadran règle la température et traduit chaque degré en écart de dépense |
| `appliance-meter` | Micro-interaction | Allumer des appareils accélère le disque du compteur et chiffre le coût à l'heure |
| `tariff-choice` | Micro-interaction | Selon la part de consommation en heures creuses, l'option la plus avantageuse s'affiche |
| `outage-check` | Micro-interaction | Un code postal saisi indique s'il y a une coupure, et l'heure de retour prévue |
| `burner-flame` | Micro-interaction | Un curseur règle une rangée de flammes bleues, et leur puissance en kilowatts |
| `bulb-compare` | Micro-interaction | Deux ampoules brillent et l'écart de coût annuel se calcule selon l'usage |
| `standby-drain` | Micro-interaction | Une liste d'appareils en veille chiffre le coût annuel ; les débrancher fait baisser la note |
| `aid-estimate` | Micro-interaction | Le revenu et les travaux cochés donnent une estimation d'aide, écrite et animée |
| `solar-tilt` | Micro-interaction | Un curseur incline un panneau et montre le rendement perdu par rapport à l'angle optimal |
| `tolerance-gauge` | Micro-interaction | Une mesure glisse sur une zone de tolérance, et le verdict tombe par écrit |
| `press-stamp` | Micro-interaction | Maintenir un bouton fait descendre une presse, qui marque la pièce à fond de course |
| `tank-valve` | Micro-interaction | Deux vannes font monter ou descendre le niveau d'une cuve, en continu |
| `steel-glow` | Micro-interaction | Un curseur chauffe une barre d'acier, qui change de couleur et prend le nom de cette couleur |
| `torque-click` | Micro-interaction | Maintenir serre un écrou jusqu'au clic du couple réglé, et signale tout dépassement |
| `takt-time` | Micro-interaction | Le rythme de la ligne se calcule et se voit : un bloc bat la cadence |
| `robot-arm` | Micro-interaction | Un bras à deux segments cherche à atteindre le pointeur, grâce à un vrai calcul d'angles |
| `field-rotation` | Micro-interaction | Un curseur d'années fait tourner les cultures de parcelle en parcelle |
| `harvest-yield` | Micro-interaction | Surface et rendement font lever les épis, et donnent la production et le revenu estimés |
| `sprout-stages` | Micro-interaction | Un curseur de jours fait pousser une plante, de la graine à la récolte |
| `veg-basket` | Micro-interaction | Des produits s'ajoutent au panier, avec le prix et le poids par rapport au maximum |
| `ph-meter` | Micro-interaction | Un curseur de pH glisse sur une bandelette et liste les cultures adaptées |
| `crow-scatter` | Micro-interaction | Des oiseaux posés sur un fil s'envolent à l'approche du pointeur, puis reviennent |
| `compost-ratio` | Micro-interaction | On ajoute vert et brun dans un composteur, et l'équilibre du mélange s'écrit |
| `greenhouse-vent` | Micro-interaction | Plus la température monte dans la serre, plus les vantaux du toit s'ouvrent |
| `seed-packet` | Micro-interaction | Un sachet de graines se retourne pour montrer ses conseils de culture |
| `npk-triangle` | Micro-interaction | Trois curseurs placent un engrais dans un triangle, et donnent son effet dominant |
| `tree-rings` | Micro-interaction | Un curseur d'âge ajoute des cernes à un tronc, et signale les années sèches |
| `menu-diet-filter` | Micro-interaction | Des filtres de régime retirent les plats incompatibles, et le compte s'écrit |
| `table-booking` | Micro-interaction | On choisit le nombre de couverts, seuls les créneaux possibles restent et la réservation se confirme |
| `floor-tables` | Micro-interaction | Sur un plan de salle, on choisit une table libre, et sa capacité s'écrit |
| `bowl-builder` | Micro-interaction | Des ingrédients tombent dans un bol, avec le prix et les calories recalculés |
| `pizza-builder` | Micro-interaction | Les garnitures se placent sur la moitié choisie, et le prix se met à jour |
| `tip-split` | Micro-interaction | Addition, pourboire et nombre de personnes donnent la part de chacun |
| `egg-timer` | Micro-interaction | Des préréglages lancent un minuteur, avec un œuf qui change et qui saute à la fin |
| `recipe-scale` | Micro-interaction | Un nombre de parts adapte toutes les quantités d'une recette, avec des valeurs arrondies pratiques |
| `wine-pairing` | Micro-interaction | Un plat choisi propose un type de vin, avec son verre et son profil de goût |
| `spice-level` | Micro-interaction | Une rangée de piments s'allume selon le niveau, et le mot décrit le goût |
| `brew-ratio` | Micro-interaction | Le volume d'eau et l'intensité donnent la dose exacte de café moulu |
| `dough-rise` | Micro-interaction | La température de la pièce change le temps de levée d'une pâte, qui gonfle à l'écran |
| `fork-rating` | Micro-interaction | Une note s'affiche ou se donne en fourchettes, avec des demi-valeurs |
| `stay-range` | Micro-interaction | Deux clics choisissent un séjour, et les nuits et le prix se calculent |
| `room-type` | Micro-interaction | Le type de chambre choisi affiche ses détails, et un carré montre sa surface à l'échelle |
| `guest-steppers` | Micro-interaction | Trois compteurs composent un voyage, avec des limites et un résumé clair |
| `key-card` | Micro-interaction | Une carte passe devant un lecteur, le voyant s'allume et la porte s'ouvre |
| `door-hanger` | Micro-interaction | Une accroche-porte se retourne entre deux messages, comme dans une vraie chambre |
| `breakfast-tray` | Micro-interaction | Des articles se posent sur un plateau, avec le total et l'heure de service |
| `concierge-bell` | Micro-interaction | Une sonnette de réception oscille, et un conseil de concierge apparaît |
| `bed-merge` | Micro-interaction | Deux lits simples se rapprochent pour former un grand lit, et le choix s'écrit |
| `wakeup-call` | Micro-interaction | On choisit une heure de réveil, et on voit le temps de sommeil restant, en passant minuit |
| `pillow-menu` | Micro-interaction | On choisit un oreiller, qui s'écrase à l'écran selon sa fermeté |
| `luggage-tag` | Micro-interaction | Une étiquette de bagage se remplit à la saisie, et se balance à chaque lettre |
| `timezone-slider` | Micro-interaction | Un curseur déplace l'heure, et donne celle des autres villes avec leur vrai fuseau |
| `packing-weight` | Micro-interaction | Des objets cochés remplissent une valise, et le poids se compare à la limite |
| `trip-budget` | Micro-interaction | Durée et niveau de confort donnent un budget de voyage, réparti par poste |
| `seat-map` | Micro-interaction | Un plan de cabine laisse choisir ses sièges, jusqu'au nombre de voyageurs, avec les suppléments |
| `postcard-flip` | Micro-interaction | Une carte postale se retourne, avec son image, son message et son timbre |
| `plug-adapter` | Micro-interaction | Le pays choisi affiche sa prise et sa tension, et indique s'il faut un adaptateur |
| `trip-stops` | Micro-interaction | Les nuits par étape se règlent, et les dates de tout le voyage s'ajustent |
| `suitcase-open` | Micro-interaction | Une valise s'ouvre d'un clic, et son contenu se déplie en dessous |
| `phrase-card` | Micro-interaction | Une carte retourne une expression sur sa traduction, sa prononciation, et peut la lire à voix haute |
| `baggage-allowance` | Micro-interaction | On entre les dimensions d'un sac, et l'on voit s'il passe dans le gabarit de cabine |
| `ticket-tear` | Micro-interaction | On tire la souche d'un billet, qui se détache au-delà d'un seuil, ou d'un appui au clavier |
| `size-finder` | Micro-interaction | Deux mesures donnent la taille conseillée, qui ressort parmi les autres |
| `swatch-stock` | Micro-interaction | Choisir un coloris teinte le vêtement et barre les tailles épuisées dans cette couleur |
| `outfit-mix` | Micro-interaction | Le haut et le bas défilent séparément, et la tenue affiche son prix total |
| `fit-silhouette` | Micro-interaction | Trois coupes montrent la même pièce plus ou moins ample, sur une silhouette fixe |
| `hanger-swing` | Micro-interaction | Des vêtements pendus se balancent quand le pointeur les frôle |
| `cost-per-wear` | Micro-interaction | Le prix d'un vêtement se divise par le nombre de ports, pour comparer deux pièces |
| `color-season` | Micro-interaction | Un sous-ton choisi ouvre un éventail de couleurs qui lui conviennent |
| `pattern-mixer` | Micro-interaction | On choisit un imprimé et ses deux couleurs, et la chemise se met à jour |
| `shoe-size-convert` | Micro-interaction | Une longueur de pied donne la pointure européenne, britannique et américaine |
| `discount-tiers` | Micro-interaction | La quantité choisie allume les paliers de remise, et dit ce qui reste pour le suivant |
| `hem-length` | Micro-interaction | Un curseur raccourcit le pantalon, marque l'ourlet et donne le prix de la retouche |
| `button-sew` | Micro-interaction | Un bouton se coud au clic, le fil croisant ses quatre trous |
| `shade-match` | Micro-interaction | Clarté et sous-ton trouvent la teinte la plus proche dans une gamme de fond de teint |
| `lip-swatch` | Micro-interaction | Une teinte choisie colore les lèvres dessinées, en mat ou en brillant |
| `skin-routine` | Micro-interaction | Une routine de soin se coche étape par étape, selon le moment de la journée |
| `skin-type-quiz` | Micro-interaction | Trois questions mènent à un type de peau, avec une barre d'avancement |
| `nail-polish` | Micro-interaction | Une couleur choisie se pose ongle après ongle, avec un reflet de vernis |
| `hair-length` | Micro-interaction | Un curseur allonge la chevelure, et donne le nom de la coupe correspondante |
| `spritz-mist` | Micro-interaction | Une pression sur le flacon projette un nuage de gouttelettes qui se disperse |
| `eyeshadow-palette` | Micro-interaction | Une palette de fards montre le nom et le fini de chaque godet, avec un reflet pour les irisés |
| `treatment-menu` | Micro-interaction | Des soins cochés composent une séance, avec durée, prix et heure de fin |
| `refill-saving` | Micro-interaction | Un curseur montre ce qu'on évite en rechargeant un flacon au lieu de le racheter |
| `pao-check` | Micro-interaction | La date d'ouverture d'un produit donne la date limite d'utilisation, avec un pot qui se remplit |
| `holo-swatch` | Micro-interaction | Un échantillon holographique change de reflet selon l'angle du pointeur |
| `face-zones` | Micro-interaction | Les zones d'un visage stylisé donnent chacune un conseil de soin |
| `sample-box` | Micro-interaction | On choisit un nombre limité d'échantillons, qui tombent dans les cases d'un coffret |
| `scent-wheel` | Micro-interaction | Une roue des familles de parfums fait sortir la famille choisie, avec ses notes typiques |
| `pace-calculator` | Micro-interaction | Distance et temps donnent l'allure au kilomètre et la vitesse, avec un coureur à ce rythme |
| `scoreboard-flip` | Micro-interaction | Un tableau de score fait basculer chaque chiffre qui change |
| `lap-timer` | Micro-interaction | Un chronomètre enregistre des tours et met en valeur le meilleur |
| `week-load` | Micro-interaction | Les séances de la semaine se cochent, et la charge réalisée se compare à la charge prévue |
| `rep-counter` | Micro-interaction | Un grand bouton compte les répétitions, valide la série et lance le repos |
| `jersey-builder` | Micro-interaction | Un maillot affiche le nom et le numéro saisis, en direct |
| `formation-switch` | Micro-interaction | Un schéma tactique choisi fait glisser les joueurs vers leur nouvelle place |
| `grade-convert` | Micro-interaction | Une cotation française se convertit en cotations américaine et britannique, avec une paroi qui s'allume |
| `tennis-score` | Micro-interaction | Un compteur applique les règles du tennis jusqu'à l'avantage et au jeu |
| `one-rep-max` | Micro-interaction | Une charge et un nombre de répétitions estiment la charge maximale et les charges d'entraînement |
| `goal-shot` | Micro-interaction | On tire à gauche, au centre ou à droite, le gardien plonge au hasard et le score s'écrit |
| `activity-calories` | Micro-interaction | Une activité, une durée et un poids donnent une estimation des calories dépensées |
| `recovery-score` | Micro-interaction | Sommeil, fatigue et courbatures donnent un score de récupération et le conseil du jour |
| `tournament-bracket` | Micro-interaction | Un tableau à élimination directe fait avancer chaque vainqueur choisi jusqu'à la finale |
| `plank-timer` | Micro-interaction | On maintient le bouton aussi longtemps qu'on tient la planche, et le record est gardé |
| `vinyl-spin` | Micro-interaction | Un vinyle démarre et ralentit comme une vraie platine, et le bras se pose sur le disque |
| `piano-keys` | Micro-interaction | Un clavier joue de vraies notes, synthétisées dans le navigateur au toucher |
| `drum-pad` | Micro-interaction | Quatre pads de batterie jouent des sons synthétisés, au toucher ou au clavier |
| `eq-sliders` | Micro-interaction | Cinq curseurs verticaux règlent un égaliseur, et une courbe lissée les relie |
| `tuner-needle` | Micro-interaction | Une fréquence donne la note la plus proche et son écart en cents, sur un cadran |
| `setlist-duration` | Micro-interaction | Une setlist se réordonne morceau par morceau, avec la durée totale et l'heure de fin |
| `waveform-scrub` | Micro-interaction | Une forme d'onde se parcourt du doigt, la partie lue prenant la couleur |
| `metronome-pendulum` | Micro-interaction | Un balancier bat au tempo choisi, avec le nom italien du tempo |
| `venue-zones` | Micro-interaction | Un plan de salle découpé en zones donne le prix et les places de chacune |
| `cassette-reels` | Micro-interaction | Une cassette fait passer sa bande d'une bobine à l'autre, en lecture ou en rembobinage |
| `staff-notes` | Micro-interaction | On clique sur une portée pour poser des notes, qui s'entendent et se nomment |
| `scale-builder` | Micro-interaction | Une tonique et un mode allument les notes de la gamme sur un clavier, et les nomment |
| `volume-knob` | Micro-interaction | Un bouton rotatif d'ampli se règle de 0 à 11, au glissé, à la molette ou au clavier |
| `mood-plot` | Micro-interaction | Un point choisi sur un plan humeur et énergie propose le morceau le plus proche |
| `step-sequencer` | Micro-interaction | Une grille de pas joue une boucle de batterie, qu'on compose en allumant des cases |
| `crossfader` | Micro-interaction | Un crossfader mixe deux platines avec une courbe qui évite les trous de son |
| `fifths-circle` | Micro-interaction | Le cercle des quintes montre une tonalité, ses voisines et sa relative mineure |
| `clapperboard` | Micro-interaction | Un clap claque à chaque prise, et le plan s'incrémente à la demande |
| `trailer-button` | Micro-interaction | Un bouton de lecture bat doucement, puis son anneau suit la lecture de la bande-annonce |
| `popcorn-pop` | Micro-interaction | Chaque clic fait éclater des grains de pop-corn qui retombent dans le cornet |
| `subtitle-size` | Micro-interaction | Taille, fond et position des sous-titres se règlent, avec un aperçu sur l'image |
| `aspect-ratio-switch` | Micro-interaction | Le cadre d'une image se recadre selon le format choisi, avec son nom d'usage |
| `spoiler-reveal` | Micro-interaction | Un passage qui dévoile l'intrigue reste flou jusqu'au clic sur l'avertissement |
| `genre-blend` | Micro-interaction | Trois curseurs mélangent des genres, et le film le plus proche est proposé |
| `watchlist-add` | Micro-interaction | Ajouter un film à sa liste fait voler son affiche vers le compteur, qui rebondit |
| `frame-step` | Micro-interaction | Une courte séquence avance image par image, avec le numéro et le temps de chaque image |
| `dice-roll` | Micro-interaction | Des dés roulent, s'arrêtent sur leur face, et la somme s'écrit |
| `health-bar` | Micro-interaction | Une jauge de vie encaisse dégâts et soins, avec une traîne qui rattrape |
| `xp-level` | Micro-interaction | De l'expérience remplit une barre, et le niveau éclate quand elle déborde |
| `memory-pairs` | Micro-interaction | Un petit jeu de paires retourne les cartes et compte les coups jusqu'à la victoire |
| `loot-chest` | Micro-interaction | Un coffre tremble, s'ouvre et révèle une récompense, avec ses probabilités affichées |
| `gamepad-buttons` | Micro-interaction | Une manette s'allume quand on presse les touches du clavier qui lui correspondent |
| `pixel-avatar` | Micro-interaction | Une petite grille permet de dessiner son avatar pixel par pixel, avec une palette |
| `combo-counter` | Micro-interaction | Un compteur de combo grandit à chaque coup enchaîné, avant que la jauge ne s'épuise |
| `prize-wheel` | Micro-interaction | Une roue tourne et ralentit jusqu'à un secteur tiré selon des poids |
| `board-move` | Micro-interaction | Un pion avance au dé sur un plateau en serpent, avec des cases qui font avancer ou reculer |
| `cooldown-icons` | Micro-interaction | Des compétences se rechargent après usage, avec un voile qui balaie leur icône |
| `stamina-ring` | Micro-interaction | Une jauge d'endurance se vide quand on maintient le bouton, et se recharge au repos |
| `quest-log` | Micro-interaction | Les objectifs d'une quête se cochent, et un sceau tombe avec la récompense à la fin |
| `tic-tac-toe` | Micro-interaction | Un morpion se joue contre un adversaire simple qui sait gagner et bloquer |
| `chess-clock` | Micro-interaction | Une pendule d'échecs décompte le temps de chaque joueur, qui appuie pour passer la main |
| `stat-radar` | Micro-interaction | On répartit un budget de points entre cinq attributs, et la toile se redessine |
| `coin-collect` | Micro-interaction | Des pièces tournent dans un décor, et chaque pièce ramassée vole jusqu'au compteur |
| `save-slots` | Micro-interaction | Trois emplacements de sauvegarde gardent la progression et la date, en local |
| `difficulty-select` | Micro-interaction | Trois niveaux de difficulté se choisissent, chacun avec sa description |
| `quote-share` | Micro-interaction | Sélectionner une phrase d'un article fait apparaître un bouton pour la partager |
| `byline-card` | Micro-interaction | La signature d'un article ouvre la fiche de l'auteur, avec sa bio et ses derniers articles |
| `edition-preview` | Micro-interaction | On choisit une newsletter, on voit son aperçu, et on s'inscrit avec une confirmation par mail |
| `read-later` | Micro-interaction | Un marque-page met l'article de côté sur l'appareil, et compte la liste |
| `reader-poll` | Micro-interaction | On vote à un sondage de lecteurs, puis les résultats se remplissent, avec un rappel méthodologique |
| `reader-settings` | Micro-interaction | Taille, interligne et thème d'un article se règlent et restent mémorisés |
| `mini-crossword` | Micro-interaction | Une mini grille de mots croisés se remplit au clavier, et se vérifie à la demande |
| `listen-article` | Micro-interaction | Un article se lit à voix haute par le navigateur, à la vitesse choisie |
| `book-spin` | Micro-interaction | Un livre en volume pivote pour montrer son dos, au survol ou au clic |
| `highlight-note` | Micro-interaction | On sélectionne un passage et on le surligne dans une couleur, d'un coup de feutre |
| `bookmark-ribbon` | Micro-interaction | Un ruban de signet descend sur la page quand on la marque, et remonte quand on l'enlève |
| `cover-maker` | Micro-interaction | Une couverture se compose en direct, avec le titre, l'auteur et un style de fond |
| `quiz-feedback` | Micro-interaction | Un quiz corrige chaque réponse, montre la bonne et l'explique avant la question suivante |
| `flashcard-flip` | Micro-interaction | Des cartes de révision se retournent pour montrer la réponse, puis se trient en « su » ou « à revoir » |
| `dictation-check` | Micro-interaction | Un mot est lu à voix haute, on l'écrit, et la correction montre l'orthographe juste |
| `number-line` | Micro-interaction | On place un nombre sur une droite graduée, et la réponse dit s'il faut aller à gauche ou à droite |
| `hint-ladder` | Micro-interaction | Des indices se révèlent un par un, puis la réponse, pour chercher sans rester bloqué |
| `raise-hand` | Micro-interaction | On lève la main dans une classe virtuelle, on voit sa place dans la file, et la file avance |
| `match-pairs` | Micro-interaction | On associe chaque mot à sa définition ; les bonnes paires prennent la même couleur |
| `letter-sound` | Micro-interaction | Un abécédaire coloré dit chaque lettre avec un mot exemple quand on la touche |
| `word-builder` | Micro-interaction | Des syllabes mélangées se touchent dans l'ordre pour reconstituer un mot, syllabes en couleurs alternées |
| `abacus` | Micro-interaction | Un boulier à trois tiges forme un nombre en centaines, dizaines et unités |
| `citation-format` | Micro-interaction | Une référence se met en forme selon le style choisi, et se copie en un clic |
| `sample-size` | Micro-interaction | On règle la marge d'erreur et la confiance, et le nombre de réponses nécessaires se recalcule |
| `audio-guide` | Micro-interaction | Un pavé numérique d'audioguide retrouve le commentaire d'une œuvre et le fait lire |
| `ticket-slot` | Micro-interaction | Les créneaux de visite montrent leur remplissage ; les complets sont barrés, le choix se résume |
| `palette-extract` | Micro-interaction | Les couleurs d'une œuvre montent en nuancier, et chacune se copie au toucher |
| `guestbook-wall` | Micro-interaction | Les visiteurs collent un petit mot sur un mur de papillons colorés, en sortie d'exposition |
| `kids-trail` | Micro-interaction | Un parcours-jeu fait chercher des détails dans les salles, tamponne chaque trouvaille et décerne une médaille |
| `arena-zones` | Micro-interaction | Un plan de salle montre les zones et leurs prix ; la zone choisie s'allume, les complètes sont barrées |
| `attendee-badge` | Micro-interaction | Un badge de participant se compose en direct, sa couleur suivant le rôle, et se balance à son cordon |
| `rsvp-toggle` | Micro-interaction | On répond à une invitation ; les compteurs se mettent à jour et son avatar rejoint la pile des « oui » |
| `session-feedback` | Micro-interaction | Cinq visages pour noter une session d'un toucher, puis un commentaire facultatif |
| `applause-meter` | Micro-interaction | Un applaudimètre monte à chaque clic, retombe peu à peu et garde la trace du record |
| `photo-booth` | Micro-interaction | Un photomaton compte trois, deux, un, déclenche un flash, et fait tomber un tirage légendé |
| `qna-upvote` | Micro-interaction | Les questions du public se votent et se reclassent en glissant, la plus demandée en haut |
| `ticket-tiers` | Micro-interaction | On choisit son tarif et le nombre de billets ; le total, frais compris, se recalcule |
| `save-the-date` | Micro-interaction | Une carte « réservez la date » s'ouvre et propose d'ajouter l'événement à son agenda |
| `interest-match` | Micro-interaction | On coche ses intérêts ; les participants qui les partagent accourent, et leur nombre s'affiche |
| `volunteer-shifts` | Micro-interaction | Les créneaux de bénévoles montrent leurs places en pastilles ; on s'inscrit d'un clic, les complets se ferment |
| `deadline-calc` | Micro-interaction | On saisit un point de départ et un délai ; la date limite s'affiche, en jours calendaires ou ouvrés |
| `consent-purposes` | Micro-interaction | Le consentement se règle finalité par finalité ; « tout refuser » et « tout accepter » ont le même poids |
| `fee-compare` | Micro-interaction | On règle le nombre d'heures estimé ; deux barres comparent forfait et taux horaire, la moins chère en couleur |
| `rights-request` | Micro-interaction | On choisit un droit sur ses données ; il s'explique et la date de réponse attendue s'affiche |
| `clause-builder` | Micro-interaction | Des clauses types s'ajoutent ou se retirent d'un projet de contrat, numérotées automatiquement |
| `notice-period` | Micro-interaction | On saisit la date de notification et la durée du préavis ; la date de fin s'affiche avec le nombre de jours |
| `roi-calc` | Micro-interaction | On saisit l'investissement et le gain mensuel ; la courbe du cumul montre quand l'investissement est rentabilisé |
| `raci-matrix` | Micro-interaction | Une matrice des responsabilités se remplit au clic, et vérifie qu'il y a un seul responsable final par tâche |
| `stakeholder-map` | Micro-interaction | Des parties prenantes se placent dans une carte influence × intérêt, et changent de quadrant au toucher |
| `sticky-cluster` | Micro-interaction | Des post-it éparpillés se regroupent par thème d'un clic, puis se remélangent |
| `priority-matrix` | Micro-interaction | Des tâches se classent en quatre quadrants selon qu'elles sont urgentes ou importantes, avec la consigne associée |
| `five-whys` | Micro-interaction | Une chaîne de « pourquoi ? » remonte d'un problème à sa cause profonde, encadrée à la fin |
| `interview-picker` | Micro-interaction | On choisit un jour puis une heure d'entretien ; le rendez-vous se récapitule en clair |
| `kudos-wall` | Micro-interaction | Un mur affiche les remerciements entre collègues, et chacun peut applaudir |
| `pulse-survey` | Micro-interaction | Un baromètre hebdomadaire recueille l'humeur d'un curseur, et montre ensuite la moyenne anonyme de l'équipe |
| `shift-swap` | Micro-interaction | On propose d'échanger son créneau avec celui d'un collègue ; une fois accepté, les deux créneaux se croisent |
| `timesheet-week` | Micro-interaction | Une feuille de temps additionne les heures de la semaine, compare au contrat et signale les heures en plus |
| `job-alerts` | Micro-interaction | On choisit métier, lieu et contrat ; l'alerte estime le volume d'offres, puis se crée d'un clic |
| `remote-days` | Micro-interaction | Un curseur règle le nombre de jours de télétravail, et la semaine type se redessine jour par jour |
| `desk-booking` | Micro-interaction | Un plan d'étage montre les postes libres et occupés ; on réserve le sien d'un toucher |
| `seat-pricing` | Micro-interaction | Un curseur règle le nombre d'utilisateurs ; le palier tarifaire s'allume et le total se recalcule |
| `integration-toggles` | Micro-interaction | Des interrupteurs connectent des services ; chacun hésite le temps de la connexion, puis passe au vert |
| `api-key-reveal` | Micro-interaction | Une clé d'API reste masquée, s'affiche, se copie, et se renouvelle après confirmation |
| `plan-upgrade` | Micro-interaction | Deux offres se comparent côte à côte, avec le surcoût exact au prorata du mois en cours |
| `invite-chips` | Micro-interaction | Chaque adresse saisie devient une étiquette validée ; on choisit le rôle et on invite d'un clic |
| `role-permissions` | Micro-interaction | Une matrice active ou retire chaque droit par rôle, les droits indispensables étant verrouillés |
| `feature-flags` | Micro-interaction | Chaque fonction s'active et se déploie à une part réglable des utilisateurs, avec sa jauge |
| `cancel-flow` | Micro-interaction | Un parcours de résiliation demande le motif, propose une alternative, et résilie sans obstacle |
| `sla-calc` | Micro-interaction | Un taux de disponibilité se traduit en durée d'interruption tolérée par mois et par an |
| `snippet-copy` | Micro-interaction | Un bouton copie le bloc de code, sans les invites « $ », et confirme d'une coche verte |
| `regex-tester` | Micro-interaction | Une expression régulière s'applique en direct au texte de test, ses correspondances surlignées |
| `cron-explain` | Micro-interaction | Une expression de planification à cinq champs se traduit en phrase française, à chaque frappe |
| `contrast-check` | Micro-interaction | On choisit une couleur de texte et de fond ; le rapport de contraste se calcule et se compare aux seuils |
| `http-status` | Micro-interaction | On saisit un code de réponse HTTP ; sa famille et sa signification s'affichent, dans la couleur de la famille |
| `semver-bump` | Micro-interaction | Un numéro de version avance selon le type de changement, les niveaux inférieurs retombant à zéro |
| `base64-convert` | Micro-interaction | Un texte s'encode en base 64, accents et symboles compris, ou se décode dans l'autre sens |
| `timestamp-convert` | Micro-interaction | Un horodatage Unix se convertit en date locale et universelle, et inversement, avec la durée relative |
| `uuid-gen` | Micro-interaction | Des identifiants uniques aléatoires se génèrent et se copient d'un clic |
| `easing-editor` | Micro-interaction | On déplace les deux points d'une courbe d'accélération ; une bille rejoue le mouvement et la valeur CSS s'affiche |
| `query-builder` | Micro-interaction | Des conditions champ-opérateur-valeur s'empilent, liées par ET ou OU, et la requête se réécrit en direct |
| `env-vars` | Micro-interaction | Des variables d'environnement se listent et s'éditent, les secrets masqués, avec le fichier généré |
| `otp-input` | Micro-interaction | Un code de vérification se saisit chiffre par chiffre ou d'un collage, et se valide dès qu'il est complet |
| `password-meter` | Micro-interaction | Une jauge estime la solidité d'un mot de passe, et chaque critère se coche en direct |
| `phishing-spot` | Micro-interaction | Un faux courriel cache quatre indices de fraude ; chaque indice trouvé s'entoure et s'explique |
| `active-sessions` | Micro-interaction | Les appareils connectés au compte se listent ; on déconnecte un appareil ou tous les autres d'un clic |
| `app-permissions` | Micro-interaction | Les autorisations d'une application se listent avec leur usage, et s'accordent ou se retirent une à une |
| `encrypt-demo` | Micro-interaction | Un message se chiffre réellement avec une phrase secrète, puis se déchiffre, ou échoue si la phrase est fausse |
| `recovery-codes` | Micro-interaction | Des codes de secours se génèrent, se téléchargent, et l'on confirme les avoir sauvegardés avant de continuer |
| `privacy-blur` | Micro-interaction | Les informations sensibles restent floutées, et se révèlent une à une ou toutes ensemble |
| `scam-quiz` | Micro-interaction | Un message s'affiche ; on décide s'il s'agit d'une arnaque, puis l'explication tombe |
| `mfa-methods` | Micro-interaction | Les méthodes de double authentification se comparent sur la sécurité et la simplicité |
| `tone-rewrite` | Micro-interaction | Un message se reformule selon le ton choisi : courtois, direct ou chaleureux |
| `token-counter` | Micro-interaction | Une jauge estime la longueur d'une consigne et la compare à la limite, en direct |
| `temperature-demo` | Micro-interaction | Un curseur de « température » montre des réponses identiques au froid, et de plus en plus inventives au chaud |
| `answer-feedback` | Micro-interaction | Un pouce levé ou baissé note la réponse ; un avis négatif propose d'en préciser le motif |
| `summary-length` | Micro-interaction | Un curseur règle le niveau de détail d'un résumé, du très court au détaillé |
| `lang-detect` | Micro-interaction | La langue d'un texte se devine en direct, les trois plus probables comparées en barres |
| `sentiment-meter` | Micro-interaction | Le ton d'un avis se mesure en direct : une aiguille glisse entre négatif et positif, mots repérés à l'appui |
| `smart-replies` | Micro-interaction | Des réponses rapides éclosent sous le message reçu ; un toucher les insère dans le champ, à relire avant envoi |
| `blind-compare` | Micro-interaction | Deux réponses se comparent sans connaître leur source ; après le vote, l'auteur de chacune est révélé |
| `dataset-label` | Micro-interaction | Des exemples s'annotent un par un, au clic ou aux touches 1 à 3, avec une barre d'avancement |
| `prompt-template` | Micro-interaction | Un modèle de consigne se complète variable par variable, et la consigne finale s'affiche prête à copier |
| `glow-wake` | Micro-interaction | Le curseur laisse derrière lui un sillage de grains lumineux qui remontent et s'éteignent |
| `tide-score` | Micro-interaction | Un bouton lance une musique générée sur place, sans fichier : un fond grave, une houle et des notes rares |
| `scroll-expand` | Défilement | Un visuel encadré, aux coins arrondis, s'agrandit jusqu'au plein cadre au fil du défilement, pendant que l'image se recadre doucement |
| `parallax` | Défilement | L'élément défile plus lentement (ou plus vite) que la page, ce qui crée une profondeur |
| `progress-bar` | Défilement | Une fine barre en haut de l'écran indique jusqu'où on a lu la page |
| `stack-cards` | Défilement | Les cartes restent collées en haut en défilant et s'empilent ; celles du dessous reculent et s'assombrissent |
| `pin-horizontal` | Défilement | La section reste fixe à l'écran pendant que son contenu défile horizontalement, au rythme du défilement vertical |
| `scroll-rotate` | Défilement | L'élément tourne sur lui-même au rythme du défilement |
| `scale-on-scroll` | Défilement | L'élément grandit de 70 % à sa taille réelle et devient opaque à mesure qu'il entre à l'écran |
| `fade-exit` | Défilement | L'élément s'efface et remonte légèrement en sortant par le haut de l'écran |
| `hero-shrink` | Défilement | En quittant l'écran, le bloc rétrécit légèrement et ses coins s'arrondissent, comme une carte qu'on range |
| `bg-shift` | Défilement | Chaque section change la couleur de fond de la page (ou d'un conteneur) quand elle passe au milieu de l'écran |
| `scroll-unveil` | Défilement | Le visuel se dévoile du bas vers le haut à mesure qu'il entre à l'écran |
| `scroll-count` | Défilement | Un nombre augmente de 0 à sa valeur au fil du défilement, et redescend si on remonte |
| `path-scroll` | Défilement | Un tracé SVG se dessine au fil du défilement, comme un chemin qui avance avec le lecteur |
| `perspective-scroll` | Défilement | L'élément arrive couché en 3D et se redresse à mesure qu'il entre à l'écran |
| `skew-scroll` | Défilement | Le contenu penche légèrement selon la vitesse du défilement, puis se redresse |
| `split-columns` | Défilement | Les colonnes d'une grille défilent en sens opposés : les impaires montent, les paires descendent |
| `blur-exit` | Défilement | L'élément devient flou et s'estompe en quittant l'écran par le haut |
| `scatter-scroll` | Défilement | Les lettres d'un titre se dispersent dans toutes les directions quand il quitte l'écran, et se rassemblent si on remonte |
| `fill-scroll` | Défilement | Le texte se remplit de couleur de gauche à droite à mesure qu'il entre à l'écran |
| `circle-unveil` | Défilement | Une image apparaît dans un cercle qui s'agrandit à mesure qu'on défile |
| `slat-scroll` | Défilement | Des lames horizontales recouvrent l'image et s'ouvrent une à une au défilement |
| `scroll-typing` | Défilement | Le texte s'écrit à mesure qu'on défile, et s'efface si on remonte |
| `band-slide` | Défilement | Une bande de texte géant traverse l'écran à l'horizontale, au rythme du défilement |
| `cross-rows` | Défilement | Plusieurs lignes d'images ou de logos glissent en sens opposé au défilement |
| `fan-scroll` | Défilement | Des cartes empilées s'ouvrent en éventail à mesure qu'on défile |
| `tunnel-scroll` | Défilement | Des cadres concentriques grandissent au défilement : on a l'impression de traverser un couloir |
| `depth-stack` | Défilement | Plusieurs couches se déplacent à des vitesses différentes selon leur profondeur |
| `plane-land` | Défilement | Un écran couché en perspective se redresse et se pose face à nous au défilement |
| `wheel-scroll` | Défilement | Une liste de mots tourne sur une roue verticale au rythme du défilement |
| `thread-line` | Défilement | Un fil vertical se remplit de couleur le long d'une section, à mesure qu'on avance |
| `dot-swell` | Défilement | Une vague de points gonfle et traverse une grille au fil du défilement |
| `aperture-text` | Défilement | Un grand mot grandit au défilement jusqu'à remplir l'écran, et on passe à travers |
| `hue-drift` | Défilement | La couleur de l'élément glisse doucement sur le cercle chromatique au fil du défilement |
| `bars-scrub` | Défilement | Les barres d'un graphique montent et redescendent selon qu'on défile dans un sens ou l'autre |
| `door-scroll` | Défilement | Deux battants s'ouvrent en perspective sur le contenu, au fil du défilement |
| `grid-breathe` | Défilement | Les cases d'une grille s'écartent en bord d'écran et se resserrent au centre |
| `flip-scrub` | Défilement | Une carte à deux faces se retourne au fil du défilement |
| `curtain-scrub` | Défilement | Un rideau de couleur au bord arrondi se lève sur le contenu au fil du défilement |
| `letters-scrub` | Défilement | Les lettres d'un titre, dispersées, se rassemblent à mesure qu'on défile vers lui |
| `reading-marker` | Défilement | Les mots passent du gris au plein quand ils atteignent la ligne de lecture |
| `chapter-ticker` | Défilement | Un petit compteur indique le chapitre en cours, et son chiffre coulisse quand on change de section |
| `frame-drift` | Défilement | L'image glisse lentement à l'intérieur de son cadre, qui reste immobile |
| `wave-morph` | Défilement | Le bord qui sépare deux sections est une vague qui ondule selon le défilement |
| `orbit-scrub` | Défilement | Des éléments tournent autour d'un centre à mesure qu'on défile, tout en restant droits |
| `stairs-scroll` | Défilement | Une rangée de blocs forme un escalier qui s'aplanit jusqu'à une ligne parfaite |
| `wipe-scrub` | Défilement | Un balayage en biais au bord adouci dévoile l'élément au fil du défilement |
| `card-recede` | Défilement | En sortant par le haut, une section recule, s'arrondit et s'assombrit, comme une carte glissée sous la suivante |
| `speed-lines` | Défilement | Des traits verticaux apparaissent quand on défile vite, puis s'effacent au repos |
| `scroll-gauge` | Défilement | Une jauge circulaire se remplit jusqu'à sa valeur quand elle entre à l'écran |
| `sticky-slideshow` | Défilement | Le cadre reste fixe à l'écran, et les images se succèdent au fil du défilement |
| `scroll-clock` | Défilement | Les aiguilles d'une horloge tournent au rythme du défilement |
| `parallax-letters` | Défilement | Chaque lettre du titre se déplace à sa propre vitesse, et elles s'alignent au centre de l'écran |
| `tilted-band` | Défilement | Un bandeau de couleur incliné traverse la section et son texte glisse au défilement |
| `grid-open-scroll` | Défilement | Une grille de cases recouvre l'image, et elles disparaissent au hasard au fil du défilement |
| `zoom-out-frame` | Défilement | L'image part très agrandie et recule au fil du défilement jusqu'à entrer dans son cadre |
| `wave-text-scroll` | Défilement | Une onde parcourt le mot quand on défile, et il s'immobilise à l'arrêt |
| `title-fade-pass` | Défilement | Un titre n'est pleinement visible et net que lorsqu'il passe au centre de l'écran |
| `north-arrow` | Défilement | Une flèche de nord tourne au fil du défilement de la page |
| `colonnade` | Défilement | Une rangée de colonnes en perspective s'ouvre et se resserre au fil du défilement |
| `arch-tunnel` | Défilement | Des arches emboîtées grandissent au fil du défilement, comme si l'on avançait |
| `stair-climb` | Défilement | Une silhouette monte un escalier, marche par marche, au fil de la lecture |
| `louver-facade` | Défilement | Des lames de bois tournent et laissent voir ce qu'elles cachaient, au fil du défilement |
| `skyline-rise` | Défilement | Une silhouette de ville se lève, tour après tour, au fil du défilement |
| `wheel-roll` | Défilement | Une voiture avance au fil du défilement, et ses roues tournent en proportion exacte |
| `chandelier-sway` | Défilement | Un lustre se balance selon la vitesse de défilement, et s'immobilise peu à peu |
| `sailboat-progress` | Défilement | Un voilier traverse la largeur de la page à mesure qu'on avance dans la lecture |
| `credits-roll` | Défilement | Un générique de fin défile au rythme de la page, rôle après rôle |
| `dolly-zoom` | Défilement | Le fond s'éloigne au fil du défilement pendant que le sujet reste presque immobile |
| `silk-ribbon` | Défilement | Un ruban de soie irisée en 3D se dessine sur toute la largeur au rythme du défilement, en se vrillant et en faisant une boucle |
| `depth-meter` | Défilement | Une règle graduée glisse sur le côté et compte les mètres : la page devient une distance à parcourir |
| `chapter-pin` | Défilement | Un récit en chapitres tenu à l'écran : le défilement fait passer de l'un à l'autre, et une frise segmentée montre l'avancement |
| `spark-path` | Défilement | Des grains s'allument un à un le long d'un tracé, comme des bulles qui montent au fil du défilement |
| `pearl-journey` | Défilement | Une perle nacrée flotte derrière la page et voyage de section en section : elle se déplace, grandit ou rétrécit, et change de forme (perle, perle baroque, goutte, anneau, flacon) au fil du défilement |
| `page-wipe` | Transition | Deux panneaux (couleur d'accent, puis couleur de fond) montent pour recouvrir l'écran, puis repartent par le haut sur la page suivante |
| `bands` | Transition | Cinq bandes verticales de couleurs vives tombent l'une après l'autre pour couvrir l'écran, puis continuent leur chute |
| `circle-expand` | Transition | Un cercle grandit depuis le point exact du clic jusqu'à couvrir l'écran, puis se referme au centre |
| `slash` | Transition | Un pan incliné traverse l'écran de gauche à droite, comme un coup de lame |
| `pixel-wipe` | Transition | L'écran se remplit de cases au hasard, puis elles disparaissent pour révéler la page suivante |
| `shutter` | Transition | Huit lames horizontales se ferment de haut en bas, comme un rideau métallique, puis se rouvrent |
| `curtain-close` | Transition | Deux rideaux de théâtre se rejoignent au centre, puis se rouvrent sur la nouvelle page |
| `fade-through` | Transition | Un fondu au noir (ou à la couleur choisie), puis un fondu vers la page suivante |
| `zoom-through` | Transition | La page se floute pendant qu'un voile surgit du centre en se rétrécissant, puis se dissipe |
| `push-slide` | Transition | Un panneau arrive par la droite, couvre l'écran, puis repart par la gauche, comme un diaporama |
| `arc-rise` | Transition | Un panneau au bord supérieur arrondi monte du bas de l'écran, puis repart vers le haut |
| `glitch-cut` | Transition | Des bandes horizontales arrivent en saccades de chaque côté, avec des éclats rouges et cyan |
| `tile-flip` | Transition | Une mosaïque de 40 tuiles se retourne en vague diagonale pour couvrir l'écran |
| `iris` | Transition | Un diaphragme se referme sur le centre de l'écran, puis se rouvre sur la page suivante |
| `title-card` | Transition | Un carton plein écran monte avec un titre au centre, comme au cinéma, puis laisse place à la page |
| `view-morph` | Transition | Les éléments passent d'un état à l'autre en se transformant (position, taille), grâce à l'API View Transitions du navigateur |
| `diagonal-tiles` | Transition | Une grille de tuiles couvre l'écran en une vague qui part d'un coin |
| `spiral-tiles` | Transition | Des tuiles couvrent l'écran en spirale, du bord vers le centre |
| `clock-wipe` | Transition | L'écran est balayé par un secteur qui tourne, comme l'aiguille d'une horloge |
| `ink-drops` | Transition | Plusieurs gouttes d'encre apparaissent et grandissent jusqu'à recouvrir l'écran |
| `stair-bars` | Transition | Des colonnes montent l'une après l'autre en escalier, puis repartent vers le haut |
| `wave-cover` | Transition | Une vague liquide monte du bas, recouvre l'écran, puis s'en va vers le haut |
| `cross-blinds` | Transition | Des lames verticales et horizontales s'ouvrent et se croisent jusqu'à couvrir l'écran |
| `fold-doors` | Transition | Deux panneaux se referment en 3D comme les portes d'un ascenseur qui se rabat |
| `shatter-tris` | Transition | Des éclats triangulaires convergent depuis le point de clic et se referment sur l'écran |
| `word-flash` | Transition | Pendant le passage, quelques mots géants s'enchaînent en rafale sur un aplat de couleur |
| `text-cover` | Transition | Des rangées de texte géant glissent en sens alternés pour couvrir l'écran |
| `dots-cover` | Transition | Une trame de points grossit depuis le point de clic jusqu'à former un aplat |
| `scan-cover` | Transition | Un rayon lumineux traverse l'écran de haut en bas et laisse un aplat derrière lui |
| `color-stack` | Transition | Plusieurs aplats de couleur montent à la suite et laissent voir chacun leur bande |
| `x-cross` | Transition | Un grand X s'épaissit jusqu'à couvrir l'écran, puis se retire par les côtés |
| `page-turn` | Transition | Une feuille pivote depuis le bord de l'écran, comme une page de livre qu'on tourne |
| `ripple-rings` | Transition | Des anneaux de couleur partent du point de clic et recouvrent l'écran l'un après l'autre |
| `corner-sweep` | Transition | Un grand pan de couleur balaye l'écran en diagonale depuis le coin le plus proche du clic |
| `zigzag-cover` | Transition | Un pan au bord en dents de scie monte du bas, couvre l'écran et repart par le haut |
| `mirror-split` | Transition | Deux moitiés se ferment vers le centre de l'écran, avec une ligne de lumière à leur rencontre |
| `svg-draw` | Image | Les tracés d'une illustration SVG se dessinent l'un après l'autre, comme à la main |
| `ken-burns` | Image | L'image avance et glisse très lentement en boucle, comme dans un documentaire |
| `color-reveal` | Image | L'image en noir et blanc retrouve ses couleurs (et grossit à peine) au survol |
| `image-trail` | Image | En bougeant la souris, des images apparaissent dans le sillage du curseur puis s'effacent |
| `hover-preview` | Image | Survoler un élément de liste fait flotter son image près du curseur ; les autres éléments s'estompent |
| `slice-in` | Image | L'image arrive en tranches verticales qui glissent en alternance, vers le haut et vers le bas |
| `rgb-split` | Image | Au survol, les couches rouge et bleue de l'image se décalent de part et d'autre, avec une légère vibration |
| `blob-mask` | Image | L'image est découpée dans une forme molle qui ondule en continu |
| `compare` | Image | Deux images superposées et une poignée qu'on fait glisser pour comparer l'avant et l'après |
| `glare` | Image | Un reflet de lumière suit le curseur sur l'image, qui grossit légèrement |
| `lens` | Image | Une loupe circulaire agrandit l'image sous le curseur |
| `photo-stack` | Image | Une pile de photos posées de travers ; un clic envoie celle du dessus glisser sous la pile |
| `liquid-hover` | Image | Au survol, l'image ondule un instant comme un reflet dans l'eau, puis se stabilise |
| `pixelate` | Image | L'image s'affiche en gros pixels et devient nette progressivement au survol |
| `flip-card` | Image | La carte se retourne en 3D au survol (ou au clic) et montre son verso |
| `carousel-ring` | Image | Les éléments tournent lentement sur un anneau en 3D ; le survol met la rotation en pause |
| `drag-gallery` | Image | Une galerie horizontale qu'on fait glisser à la souris ou au doigt, avec de l'inertie et un rebond aux extrémités |
| `noise-reveal` | Image | L'image se reconstitue à partir d'un bruit fortement déformé, comme un signal qui se stabilise |
| `ascii-image` | Image | L'image se change en texte ASCII au survol, chaque signe suivant sa luminosité |
| `dither-reveal` | Image | L'image apparaît en tramage noir et blanc de type 1-bit, puis passe par paliers à ses vraies couleurs |
| `duotone-hover` | Image | L'image est tirée en deux couleurs franches, et retrouve ses teintes au survol |
| `mosaic-hover` | Image | Au repos, l'image est éparpillée en petites cellules, qui se recomposent au survol |
| `wave-image` | Image | L'image ondule comme une surface d'eau au survol, puis retrouve son calme |
| `scan-reveal` | Image | L'image apparaît par fines lignes horizontales qui s'épaississent jusqu'à se toucher |
| `strip-slider` | Image | Un diaporama où l'image suivante arrive par bandes verticales décalées |
| `tilt-focus` | Image | Une bande de l'image reste nette et suit le curseur, le reste est flou, comme une photo de maquette |
| `polaroid-drop` | Image | Des photos à cadre blanc tombent sur la table et se posent en désordre ; un clic en ramène une au premier plan |
| `x-ray` | Image | Le curseur fait apparaître une seconde image dans un cercle, comme une radio de la première |
| `hover-zoom-pan` | Image | Au survol, l'image s'agrandit et suit le curseur pour montrer les détails |
| `hotspot-image` | Image | Des points pulsent sur une image, et chacun ouvre une courte explication |
| `grid-dim-hover` | Image | Dans une galerie, tout s'estompe sauf l'image qu'on survole |
| `film-scrub` | Image | On parcourt une séquence d'images en déplaçant le curseur, comme une pellicule qu'on fait glisser |
| `vignette-focus` | Image | Les bords de l'image s'assombrissent et le centre clair suit le curseur |
| `lightbox-flip` | Image | Une miniature grandit sans coupure jusqu'au plein écran, et revient à sa place à la fermeture |
| `scratch-reveal` | Image | On gratte une surface avec le curseur ou le doigt pour découvrir ce qu'il y a dessous |
| `color-splash` | Image | L'image est en noir et blanc, et la couleur n'apparaît qu'autour du curseur |
| `bank-card-flip` | Image | Une carte bancaire s'oriente vers le curseur, et se retourne au clic pour montrer son dos |
| `panorama-drag` | Image | Une image se fait glisser en boucle avec une inertie, et une boussole suit le regard |
| `listing-photos` | Image | Passer la souris sur la carte fait défiler les photos, des flèches font de même au doigt |
| `staging-toggle` | Image | Une pièce vide se meuble d'un geste, chaque meuble tombant à sa place |
| `section-cut` | Image | Un curseur coupe le bâtiment et montre ses pièces derrière la façade |
| `tracing-overlay` | Image | Un papier calque se déplace sur une image, avec ses traits d'esquisse |
| `sketch-render` | Image | Une image passe d'une esquisse contrastée à sa vue finale au fil du défilement |
| `turntable-top` | Image | On fait tourner une voiture sur son plateau, au pointeur ou au clavier, avec de l'inertie |
| `day-night-room` | Image | Un curseur d'heure fait passer la chambre du jour à la nuit, et allume la lampe |
| `door-reveal` | Image | Une porte numérotée s'ouvre sur une image, au survol, au focus ou au toucher |
| `poster-parallax` | Image | Une affiche de voyage en aplats a des plans qui se déplacent avec le pointeur |
| `fabric-weave` | Image | Un rond de tissu montre l'armure choisie, dessinée fil par fil |
| `lookbook-split` | Image | Un lookbook tourne ses doubles pages, qui s'ouvrent depuis le pli |
| `mirror-fog` | Image | Un miroir embué se nettoie au passage du doigt, puis s'embue à nouveau lentement |
| `album-fan` | Image | Des pochettes d'albums en éventail se redressent au premier plan quand on les désigne |
| `focus-pull` | Image | La mise au point passe du premier plan à l'arrière-plan, au survol ou d'un bouton |
| `color-grade` | Image | Des préréglages étalonnent l'image, et un appui long montre l'original |
| `photo-credit` | Image | Une photo garde son crédit visible, et sa légende monte au survol ou au focus |
| `telescope-view` | Image | Une lunette ronde suit le pointeur sur un champ d'étoiles et grossit le ciel sous elle |
| `underdrawing-lens` | Image | Une lentille suit le pointeur sur un tableau et révèle le dessin préparatoire caché dessous |
| `zoom-detail` | Image | Une œuvre s'agrandit au curseur ou à la molette, et se parcourt en la faisant glisser |
| `vase-turntable` | Image | Un vase tourne lentement sur lui-même, et se fait tourner à la main en glissant |
| `coin-inspect` | Image | Une pièce ancienne se retourne d'avers en revers, chaque face décrite |
| `denoise-reveal` | Image | Une image émerge du bruit étape par étape, le grain se dissipant jusqu'à l'image nette |
| `ocr-scan` | Image | Une ligne de lecture balaye un ticket, encadre chaque ligne de texte et la recopie en texte brut |
| `burger-morph` | Navigation | Les trois barres du bouton de menu se transforment en croix quand le menu est ouvert |
| `menu-reveal` | Navigation | Un menu plein écran s'ouvre en cercle depuis le bouton, puis ses liens arrivent en cascade |
| `smart-header` | Navigation | L'en-tête se cache quand on descend dans la page et réapparaît dès qu'on remonte |
| `tab-slider` | Navigation | Un indicateur en forme de pastille glisse jusqu'à l'onglet choisi |
| `dot-nav` | Navigation | Des points de navigation verticaux ; celui de la section visible s'étire et prend la couleur d'accent |
| `top-ring` | Navigation | Un bouton « haut de page » entouré d'un anneau qui se remplit à mesure qu'on lit la page |
| `hover-pill` | Navigation | Une pastille de fond glisse d'un lien à l'autre au survol de la navigation |
| `accordion` | Navigation | Un élément `<details>` qui s'ouvre et se ferme en douceur, avec un « + » qui pivote en croix |
| `dropdown` | Navigation | Un menu déroulant qui jaillit sous le bouton avec un rebond, ses éléments arrivant en cascade |
| `scroll-spy` | Navigation | Dans un sommaire, le lien de la section en cours de lecture est mis en avant et une barre le suit |
| `dots-morph` | Navigation | L'indicateur d'un diaporama : le point actif s'étire en barre qui se remplit pendant le temps d'affichage |
| `drawer` | Navigation | Un panneau latéral glisse depuis la droite au-dessus d'un voile sombre |
| `modal-zoom` | Navigation | Une fenêtre s'ouvre en grandissant depuis le bouton qui l'a appelée, sur un fond flouté |
| `header-shrink` | Navigation | L'en-tête s'affine, prend un fond et réduit son logo dès qu'on commence à défiler |
| `focus-list` | Navigation | Survoler un élément de liste estompe les autres et le décale légèrement vers la droite |
| `bento-expand` | Navigation | Une case de la grille s'agrandit au clic, et les autres glissent pour se ranger autour d'elle |
| `mega-index` | Navigation | Une liste de très grands liens : l'aperçu du lien survolé apparaît à côté, les autres s'estompent |
| `pill-nav-morph` | Navigation | Une barre en pilule se réduit à l'essentiel quand on descend, et s'ouvre de nouveau au survol |
| `rail-progress-nav` | Navigation | Un rail vertical de petits traits : le trait de la section en cours s'allonge et se remplit au fil de la lecture |
| `command-dock` | Navigation | Une palette de commandes : on tape, la liste se filtre en direct, et on valide au clavier |
| `breadcrumb-fold` | Navigation | Un fil d'Ariane replie ses niveaux intermédiaires derrière « … » et les déroule au clic |
| `sticky-stack-nav` | Navigation | Les titres de section s'empilent en haut de l'écran pendant qu'on descend, et ceux à venir attendent en bas |
| `page-peek` | Navigation | Un panneau dépasse du bas de l'écran : on le tire vers le haut, il s'arrête à mi-hauteur ou en haut |
| `horizontal-snap` | Navigation | Une rangée horizontale qui s'accroche à chaque élément, avec des flèches et des points qui suivent |
| `split-hover-hero` | Navigation | Deux panneaux se partagent l'écran : celui qu'on survole prend presque toute la place |
| `masonry-flow` | Navigation | Un mur de cartes irrégulier : chacune va dans la colonne la plus courte, et tout glisse quand la largeur change |
| `tab-underline-ink` | Navigation | Le trait sous l'onglet s'étire jusqu'au suivant, puis se rétracte, comme une goutte d'encre |
| `mobile-tabbar-bump` | Navigation | Une barre d'onglets mobile : une pastille glisse sous l'icône active, qui se soulève |
| `toc-minimap` | Navigation | Une miniature de la page montre la longueur de chaque section et où se trouve l'écran |
| `cursor-menu-ring` | Navigation | Un clic droit ouvre un menu en cercle sous le curseur, et les actions rejoignent leur place autour de lui |
| `stacked-sections-tabs` | Navigation | Des sections empilées côte à côte, comme les onglets d'un classeur : celle qu'on ouvre prend la place |
| `carousel-3d-coverflow` | Navigation | Des couvertures sont disposées en perspective : celle du centre est de face, les autres pivotent sur les côtés |
| `skip-link-reveal` | Navigation | Un lien « Aller au contenu » reste caché et descend quand on arrive sur la page au clavier |
| `language-switch-flip` | Navigation | Un petit bouton rond affiche la langue en cours, et son sigle bascule en 3D quand on change |
| `progress-steps-rail` | Navigation | Une ligne court d'étape en étape, et chaque étape franchie change de couleur |
| `drawer-push` | Navigation | Un panneau latéral s'ouvre et pousse tout le contenu, comme un seul objet |
| `back-to-top-progress` | Navigation | Un bouton de remontée apparaît au bout de quelques écrans, avec un anneau qui montre la part lue |
| `tag-filter-flip` | Navigation | Une grille se filtre par étiquette, et les éléments restants glissent vers leur nouvelle place |
| `sidebar-collapse` | Navigation | Une barre latérale se replie sur ses icônes, et retient ce choix |
| `floor-finder` | Navigation | On cherche un service et son étage s'allume sur la coupe du bâtiment |
| `ask-pharmacist` | Navigation | Une bulle s'ouvre sur les questions fréquentes, en petites cartes qui arrivent en cascade |
| `map-price-pins` | Navigation | Des bulles de prix sur une carte ouvrent le détail de l'annonce choisie |
| `project-index` | Navigation | Une liste de projets par année ouvre une ligne à la fois sur son image |
| `metro-line` | Navigation | On touche un arrêt sur la ligne pour voir le trajet s'allumer et le temps de parcours |
| `network-lines` | Navigation | Des pastilles de ligne allument ou éteignent les tracés sur le plan du réseau |
| `warehouse-slot` | Navigation | On tape un emplacement et il s'allume sur le plan des allées |
| `lot-trace` | Navigation | Un numéro de lot déroule toute la chaîne, de la matière à l'expédition |
| `bom-tree` | Navigation | Une nomenclature en arbre se déplie, et les coûts remontent des pièces vers le produit |
| `elevator-dial` | Navigation | On choisit un étage, et l'aiguille d'un vieux cadran prend le temps de s'y rendre |
| `itinerary-days` | Navigation | Un programme s'ouvre jour par jour, et un point glisse jusqu'au jour choisi |
| `source-trail` | Navigation | Les sources d'un article se déplient, chacune avec son type et sa date |
| `trending-tags` | Navigation | Les sujets du moment s'affichent en nuage, à la taille de leur importance |
| `shelf-browse` | Navigation | Une étagère de dos de livres : celui qu'on choisit se soulève et affiche sa fiche |
| `chapter-list` | Navigation | Un sommaire liste les chapitres avec leur durée, coche ceux qui sont lus et dit ce qui reste |
| `genre-filter` | Navigation | Des boutons de genre filtrent un catalogue, et les livres restants réapparaissent en cascade |
| `series-order` | Navigation | Une série liste ses tomes dans l'ordre, coche les tomes lus et met en avant le prochain |
| `ebook-pages` | Navigation | Un texte se découpe en pages à la largeur de l'écran, et se tourne au bouton ou au clavier |
| `skill-tree` | Navigation | Un arbre de compétences se débloque étape par étape, les liens s'allumant au fil des acquis |
| `author-affil` | Navigation | Survoler un auteur éclaire ses institutions, et une institution éclaire ses auteurs |
| `preprint-versions` | Navigation | Les versions d'une prépublication s'alignent sur une frise, chacune avec sa date et ses changements |
| `gallery-wall` | Navigation | Un mur d'exposition : toucher un tableau fait glisser et grossir la vue jusqu'à lui |
| `era-timeline` | Navigation | Une frise des grandes périodes s'élargit sur celle que l'on choisit, avec ses dates |
| `museum-map` | Navigation | Un plan de musée éclaire les salles de la collection choisie, depuis le point « vous êtes ici » |
| `access-icons` | Navigation | Les services d'accessibilité d'un lieu s'affichent en pastilles qui se déplient sur leur détail |
| `agenda-tracks` | Navigation | Le programme de deux salles s'aligne sur une grille horaire, avec la ligne du présent et des favoris étoilés |
| `stand-finder` | Navigation | On tape le nom d'un exposant ; ses stands s'allument sur le plan et se listent en dessous |
| `exhibit-list` | Navigation | Un bordereau de pièces se renumérote seul quand une pièce est déplacée ou retirée |
| `faq-filter` | Navigation | Une FAQ se filtre à la saisie et surligne les mots cherchés dans les questions et les réponses |
| `article-outline` | Navigation | Le plan d'un texte réglementaire se déplie titre par titre, sur ses articles numérotés et leurs alinéas |
| `version-in-force` | Navigation | Un curseur d'années retrouve la version d'un article en vigueur à la date choisie |
| `org-chart` | Navigation | Un organigramme fait pousser ses branches depuis la direction, et déplie chaque équipe à la demande |
| `decision-tree` | Navigation | Des questions oui/non s'enchaînent jusqu'à une recommandation, le chemin parcouru restant visible |
| `value-chain` | Navigation | Une chaîne de valeur s'emboîte en chevrons, et chaque maillon choisi livre son détail |
| `first-week` | Navigation | La première semaine d'une recrue se parcourt jour par jour, chaque jour avec ses activités |
| `training-path` | Navigation | Un parcours de formation en zigzag marque les modules terminés, fait pulser le prochain et délivre un badge à la fin |
| `career-ladder` | Navigation | Une grille d'évolution empile ses niveaux, marque la position actuelle et détaille les attentes de chaque niveau |
| `release-tags` | Navigation | Les notes de version se filtrent par type, chaque changement portant son étiquette colorée |
| `workspace-switcher` | Navigation | Un bouton ouvre la liste des espaces de travail ; on change d'espace et il glisse à sa place |
| `shortcut-sheet` | Navigation | La touche « ? » ouvre un aide-mémoire des raccourcis, filtrable, refermé par Échap |
| `audit-log` | Navigation | Un journal d'activité liste qui a fait quoi et quand, filtrable par type d'action |
| `facet-filters` | Navigation | Des facettes se combinent et chaque option affiche en direct le nombre de résultats qu'elle donnerait |
| `code-tabs` | Navigation | Un exemple de code s'affiche dans le langage choisi, et ce choix s'applique aux autres blocs de la page |
| `json-tree` | Navigation | Une réponse JSON s'explore en arbre, nœud par nœud, les valeurs colorées selon leur type |
| `dep-tree` | Navigation | L'arbre des dépendances d'un projet se déplie branche par branche, avec le compte total |
| `cert-details` | Navigation | Le cadenas d'une adresse se déplie sur les détails du certificat et sa validité restante |
| `incident-playbook` | Navigation | Une fiche réflexe guide la réponse à un piratage étape par étape ; chaque étape terminée ouvre la suivante |
| `answer-versions` | Navigation | Plusieurs versions d'une réponse se feuillettent, avec leur position, et une nouvelle peut être demandée |
| `scanlines` | Ambiance | Des lignes d'écran cathodique et un balayage lumineux passent sur un visuel, avec un léger scintillement |
| `dot-grid` | Ambiance | Une trame de points recouvre le fond ; autour du curseur, les points grossissent et prennent la couleur d'accent |
| `grain` | Ambiance | Un grain de pellicule animé recouvre le contenu, comme un film argentique |
| `aurora` | Ambiance | Des voiles de couleur floue ondulent lentement derrière le contenu, comme une aurore boréale |
| `gradient-drift` | Ambiance | Un dégradé maillé de quatre couleurs dérive lentement en fond |
| `grid-floor` | Ambiance | Un sol quadrillé en perspective défile vers l'horizon, sous une lueur |
| `starfield` | Ambiance | Un champ d'étoiles défile vers le spectateur, et le centre suit légèrement le curseur |
| `constellation` | Ambiance | Des points dérivent et se relient par des lignes quand ils sont proches ; le curseur se relie aussi à eux |
| `wave-lines` | Ambiance | Des lignes ondulantes se superposent et se déplacent comme des ondes sonores |
| `vhs` | Ambiance | L'image d'une cassette vidéo : couleurs saturées, bande de distorsion qui défile, « ● REC » et compteur de lecture |
| `crt` | Ambiance | Un vieil écran cathodique : coins arrondis, vignette, lignes, et un allumage en trait lumineux à l'entrée |
| `flashlight` | Ambiance | L'obscurité recouvre l'élément et seul le cercle éclairé par le curseur laisse voir le contenu |
| `bokeh` | Ambiance | Des taches de lumière floues et colorées flottent lentement, comme un arrière-plan photographique |
| `code-rain` | Ambiance | Des colonnes de signes tombent en traînées lumineuses, comme une pluie de code |
| `blob-bg` | Ambiance | Une grande forme dégradée et floue se déforme et tourne lentement derrière le contenu |
| `halftone` | Ambiance | Une trame de points d'imprimerie apparaît en tache qui se déplace lentement |
| `orbit-rings` | Ambiance | Trois anneaux pointillés tournent autour du centre, chacun portant une petite planète |
| `light-beams` | Ambiance | Des faisceaux de lumière tombent du haut et balancent doucement, comme des projecteurs de scène |
| `water-ripple` | Ambiance | Des ondes se forment à la surface quand on bouge ou clique, et des gouttes tombent d'elles-mêmes de temps en temps |
| `glow-grid` | Ambiance | Une grille fine, estompée sur les bords, dont les lignes s'allument autour du curseur |
| `flow-field` | Ambiance | Des milliers de petits traits suivent un courant invisible et dessinent des veines qui s'effacent lentement |
| `metaballs` | Ambiance | Des bulles se rencontrent, s'étirent et fusionnent en une masse liquide |
| `voronoi-cells` | Ambiance | Un réseau de cellules se déforme lentement, comme un tissu vivant vu au microscope |
| `contour-lines` | Ambiance | Des courbes de niveau se déplacent doucement, comme une carte de relief qui respire |
| `game-of-life` | Ambiance | Un automate cellulaire vit en fond : des motifs naissent, voyagent et s'éteignent |
| `ribbon-sine` | Ambiance | Un ruban formé de dizaines de lignes fines ondule comme un tissu dans le vent |
| `particle-text` | Ambiance | Des particules se rassemblent pour former un mot, et s'écartent quand le curseur passe |
| `rain-glass` | Ambiance | Des gouttes glissent par à-coups sur l'élément, comme de la pluie sur une vitre |
| `snow-fall` | Ambiance | Des flocons tombent à plusieurs profondeurs, les plus proches plus vite et plus grands |
| `fireflies` | Ambiance | Des lucioles errent lentement et s'allument chacune à leur rythme |
| `matrix-dots-wave` | Ambiance | Une grille de points forme un terrain qui ondule en perspective |
| `sun-rays` | Ambiance | Des rayons de couleur tournent lentement autour d'un point, comme un soleil de dessin animé |
| `plasma` | Ambiance | Un plasma coloré se déforme en continu, calculé point par point entre trois couleurs |
| `equalizer-bg` | Ambiance | Un grand égaliseur rythme le bas de la section et s'estompe vers le haut |
| `kaleidoscope` | Ambiance | Des formes colorées se multiplient par symétrie autour d'un centre, et se transforment lentement |
| `lightning` | Ambiance | Un éclair généré au hasard zèbre le fond, quelques instants, à des moments imprévus |
| `sand-grain` | Ambiance | Des grains tombent et s'accumulent en dunes qui glissent, jusqu'à recommencer |
| `mesh-gradient` | Ambiance | Un dégradé maillé à quatre couleurs se déforme lentement, sans jamais se répéter |
| `tiles-flicker` | Ambiance | Une grille de tuiles s'allume et s'éteint au hasard, comme les fenêtres d'un immeuble la nuit |
| `spiral-galaxy` | Ambiance | Une galaxie en spirale tourne sur elle-même, ses bras se tordant lentement |
| `noise-terrain` | Ambiance | Des lignes de crêtes se succèdent et frémissent, chacune masquant la suivante |
| `bubble-rise` | Ambiance | Des bulles montent en ondulant et éclatent si le curseur les touche |
| `stipple-sun` | Ambiance | Un soleil dessiné en points denses respire légèrement, comme une gravure ancienne devenue vivante |
| `wire-globe` | Ambiance | Un globe en fil de fer tourne sur lui-même, et sa vitesse et son inclinaison suivent le curseur |
| `heat-haze` | Ambiance | L'image tremble légèrement, comme l'air au-dessus d'une route brûlante |
| `radar-sweep` | Ambiance | Un faisceau de radar tourne et révèle des échos, qui s'effacent lentement |
| `circuit-pulse` | Ambiance | Des impulsions de lumière voyagent sur un réseau de pistes à angles droits |
| `sea-layers` | Ambiance | Plusieurs couches de vagues se balancent à des rythmes différents |
| `dust-motes` | Ambiance | Des poussières flottent lentement dans un rayon de lumière, légèrement attirées par le curseur |
| `hex-glow` | Ambiance | Une grille d'alvéoles reste invisible, sauf autour du curseur où elle s'éclaire |
| `cloud-drift` | Ambiance | Des nuages dérivent à plusieurs profondeurs, les plus proches plus vite |
| `star-warp` | Ambiance | Les étoiles défilent depuis le centre, comme un voyage spatial qui s'accélère au survol |
| `pendulum-wave` | Ambiance | Des pendules de longueurs différentes se désynchronisent, dessinent des vagues, puis se réalignent |
| `ecg-line` | Ambiance | Un tracé cardiaque défile en effaçant devant lui, au rythme choisi |
| `led-cross` | Ambiance | Une croix en points lumineux enchaîne ses animations comme une enseigne |
| `facade-windows` | Ambiance | Une façade montre des fenêtres qui s'allument et s'éteignent selon l'heure locale |
| `concrete-grain` | Ambiance | Un fond de béton brut est généré sans image, avec ses joints et ses trous de coffrage |
| `window-light` | Ambiance | Une lumière de fenêtre glisse lentement sur un mur |
| `road-dashes` | Ambiance | Une route défile en perspective vers un horizon au soleil couchant |
| `blind-spot` | Ambiance | Une voiture passe dans l'angle mort : la zone se teinte et le témoin s'allume |
| `ferry-crossing` | Ambiance | Un petit bateau traverse à la position réelle du trajet, et le temps restant s'écrit |
| `conveyor-belt` | Ambiance | Des colis de tailles différentes passent en boucle sur un tapis roulant |
| `assembly-line` | Ambiance | Une pièce avance de poste en poste, et se complète à chaque arrêt |
| `sort-gate` | Ambiance | Des pièces arrivent, bifurquent vers le bon bac et les comptes montent |
| `flock-gather` | Ambiance | Un troupeau broute dans le pré, et rejoint l'enclos en se serrant d'un clic |
| `wheat-field` | Ambiance | Un champ de blé ondule au vent et s'écarte sous le pointeur |
| `steam-rise` | Ambiance | De la vapeur monte en volutes au-dessus d'un plat, d'une tasse ou d'un titre |
| `pool-card` | Ambiance | Une carte de piscine donne température et horaires, et fait des ondes au toucher |
| `plane-window` | Ambiance | Un hublot montre des nuages qui passent, avec un ciel réglé sur l'heure réelle |
| `lighthouse-beam` | Ambiance | Un faisceau balaie la nuit, et le texte s'éclaire à son passage |
| `train-window` | Ambiance | Une fenêtre de train montre le paysage qui file sur trois vitesses |
| `runway-walk` | Ambiance | Des silhouettes avancent sur un podium, sous les flashs des photographes |
| `foam-bubbles` | Ambiance | Des bulles de savon montent, et éclatent quand on les touche |
| `cream-swirl` | Ambiance | Un pot de crème vu de dessus montre une spirale qui tourne très lentement |
| `swim-lanes` | Ambiance | Des nageurs avancent chacun dans leur couloir, et le premier arrivé est annoncé |
| `stadium-wave` | Ambiance | Une ola fait le tour des tribunes, spectateur après spectateur |
| `radial-spectrum` | Ambiance | Des barres rayonnent autour d'un disque qui bat au tempo, sans écouter de micro |
| `vu-meter` | Ambiance | Un vumètre à aiguille suit un niveau qui varie, avec une diode qui s'allume dans les crêtes |
| `projector-beam` | Ambiance | Un faisceau de projecteur traverse le noir, avec sa poussière qui danse |
| `minimap-radar` | Ambiance | Une mini-carte balaie son secteur, et les signaux s'allument à son passage |
| `molecule-spin` | Ambiance | Une molécule en 3D tourne lentement, se fait pivoter à la main et se change au menu |
| `orbit-model` | Ambiance | Quatre planètes tournent autour du Soleil, les plus proches plus vite, selon la troisième loi de Kepler |
| `stained-glass` | Ambiance | Un vitrail en ogive aux verres colorés est balayé lentement par un rai de lumière |
| `stage-lights` | Ambiance | Des projecteurs colorés balaient la scène à des rythmes décalés, et éclairent le titre au passage |
| `firewall-flow` | Ambiance | Des paquets filent vers un pare-feu : les verts le traversent, les rouges rebondissent, et les compteurs tournent |
| `pearl-orb` | Ambiance | Une perle irisée calculée en temps réel : ses reflets suivent le curseur et, au clic, elle se dissout en poussière de lumière, puis se reforme |
| `depth-journey` | Ambiance | Toute la page change de lumière en continu pendant le défilement : chaque repère donne une couleur de fond et une couleur de texte, le reste est interpolé |
| `shimmer` | État | Indiquer un chargement par un reflet qui balaie la forme du futur contenu |
| `orbit-loader` | État | Deux points tournent à des vitesses différentes autour d'un cœur qui respire |
| `loading-bar` | État | Une barre de chargement indéterminée : un segment accélère et s'étire en traversant la piste |
| `typing-dots` | État | Trois points sautillent dans une bulle : quelqu'un est en train d'écrire |
| `check-draw` | État | Une coche verte se dessine dans un cercle, puis fait un petit bond de satisfaction |
| `cross-draw` | État | Une croix rouge se dessine dans un cercle, puis secoue la tête |
| `confetti` | État | Une gerbe de confettis jaillit depuis l'élément, retombe en tournoyant et s'efface |
| `toast` | État | Une notification glisse depuis le bas avec un rebond, puis disparaît d'elle-même |
| `progress-ring` | État | Un anneau se remplit jusqu'à sa valeur pendant que le pourcentage défile au centre |
| `badge-bump` | État | La pastille de compteur rebondit à chaque nouvelle valeur |
| `heart-like` | État | Au clic, le cœur se remplit avec un rebond et un anneau qui éclate autour de lui |
| `copy-morph` | État | Au clic, le bouton copie un texte et se transforme en « Copié ✓ », en vert, avant de revenir |
| `liquid-fill` | État | Un liquide ondulant monte dans le récipient jusqu'au niveau voulu |
| `float` | État | L'élément flotte doucement de haut en bas, son ombre s'éloigne et se rapproche |
| `live-dot` | État | Un point rouge qui pulse à côté d'un libellé, pour signaler un direct |
| `flip-clock` | État | Des chiffres qui basculent comme une horloge à palettes : l'heure actuelle, ou un compte à rebours |
| `loading-quips` | État | Pendant un chargement, des phrases sympathiques se succèdent au-dessus d'une barre qui avance |
| `ai-orb` | État | Un orbe de couleur qui respire doucement, puis tourbillonne quand l'assistant réfléchit |
| `thinking-steps` | État | Les étapes d'un agent s'enchaînent : chacune tourne le temps du travail, puis se coche |
| `agent-graph` | État | Un agent d'IA parcourt ses étapes : chaque nœud s'active, pulse, puis se valide |
| `voice-wave` | État | Une onde de barres réagit à la voix, plus haute au centre, quand l'assistant écoute |
| `citation-pop` | État | Des pastilles numérotées marquent les sources d'une réponse, et s'ouvrent en aperçu au survol |
| `confidence-meter` | État | Une petite barre indique, en mots et en longueur, à quel point une réponse est sûre |
| `diff-reveal` | État | Le texte se corrige sous nos yeux : les mots retirés se barrent, les mots ajoutés se surlignent |
| `context-chips` | État | De petites étiquettes apparaissent une à une pour montrer ce que l'assistant lit |
| `skeleton-morph` | État | Des lignes grises de chargement se dissolvent en place pour laisser apparaître le vrai texte |
| `streaming-code` | État | Du code s'écrit tout seul, par petits groupes de signes, avec une coloration simple |
| `queue-position` | État | Une file d'attente qui avance : on voit sa place et le nombre de personnes restantes |
| `error-glitch-shake` | État | Le champ refuse d'une petite secousse, se colore et explique en mots ce qui ne va pas |
| `success-stamp` | État | Un tampon « Validé » s'écrase sur l'élément, avec une petite secousse au moment du choc |
| `unlock-slide` | État | Pour confirmer, on fait glisser le pouce jusqu'au bout du rail ; en lâchant avant, il revient |
| `upload-drop` | État | Une zone de dépôt dont la bordure se met à tourner quand un fichier arrive au-dessus |
| `offline-banner` | État | Un bandeau descend quand la connexion se perd, puis passe au vert au retour et s'efface |
| `battery-level` | État | Une petite pile se remplit jusqu'à son niveau, et clignote doucement si elle est faible ou en charge |
| `typing-indicator-name` | État | Une phrase « Noa est en train d'écrire… » s'accorde selon le nombre de personnes, avec trois points qui dansent |
| `save-pill` | État | Une pastille discrète indique « Enregistrement… » puis « Enregistré », et s'efface |
| `empty-state-float` | État | Une illustration flotte doucement, son ombre suit, et un message invite à commencer |
| `multi-file-progress` | État | Plusieurs tâches avancent en même temps, chacune avec sa barre, sa valeur et sa coche |
| `notification-stack` | État | Des notifications s'empilent, les plus anciennes reculent, puis se retirent seules |
| `prompt-suggestions` | État | Des pastilles arrivent en cascade et proposent des idées ; un clic remplit le champ de l'assistant |
| `model-switcher` | État | Un petit bouton ouvre une liste de modes ou de modèles, avec une coche sur le choix en cours |
| `transaction-feed` | État | Les nouvelles opérations arrivent en haut de la liste, avec leur montant signé |
| `price-tick-flash` | État | Une valeur clignote brièvement dans la couleur de son changement, avec une flèche |
| `secure-lock` | État | Un cadenas ouvert se ferme et le message passe à « chiffré » |
| `due-date-bar` | État | Une barre montre le temps écoulé vers une échéance, et le message devient plus ferme à l'approche |
| `er-wait` | État | Un temps d'attente s'affiche avec son niveau, l'heure de sa mise à jour et le rappel des urgences vitales |
| `device-check` | État | Une liste vérifie pas à pas que le navigateur peut tenir une consultation à distance |
| `next-dose` | État | Un anneau compte le temps restant avant la prochaine prise, après un geste de confirmation |
| `rx-ready` | État | Une ordonnance avance de reçue à prête, et l'état final se détache en vert |
| `capsule-progress` | État | Une gélule se remplit de petits granules jusqu'à la valeur |
| `pill-tumble` | État | Trois gélules font une culbute à tour de rôle pendant une attente |
| `mortar-grind` | État | Un pilon tourne dans son mortier et fait sauter quelques grains pendant l'attente |
| `pickup-code` | État | Un code de retrait s'affiche en grand, avec sa date limite et un bouton pour le copier |
| `tire-pressure` | État | Les quatre pneus montrent leur pression, et celui qui manque d'air clignote |
| `charger-status` | État | Des bornes changent d'état en direct, et le nombre de bornes libres s'écrit |
| `next-departures` | État | Un écran liste les prochains passages, et leurs minutes descendent en temps réel |
| `ride-timer` | État | Un compteur affiche le temps de trajet et son coût, en direct |
| `wheel-loader` | État | Une roue de vélo à rayons tourne pendant une attente |
| `traffic-light` | État | Un feu tricolore indique un état, écrit en toutes lettres à côté |
| `live-bus` | État | Un point suit le bus d'arrêt en arrêt, et le temps avant votre arrêt se met à jour |
| `disruption-banner` | État | Une alerte de perturbation prend la couleur et le rôle de sa gravité, et peut être fermée |
| `delivery-window` | État | Un créneau de livraison se pose sur la journée, avec un repère à l'heure actuelle |
| `fleet-dots` | État | Des véhicules circulent sur un plan, et leur état se distingue par la forme et la couleur |
| `peak-clock` | État | Une horloge de 24 heures montre les heures creuses, avec l'heure réelle et le temps avant la prochaine |
| `energy-flow` | État | Selon l'heure, des tirets circulent entre le soleil, la maison, la batterie et le réseau |
| `smart-meter` | État | Un compteur communicant affiche son index qui monte et sa puissance qui varie |
| `machine-wall` | État | Un mur de tuiles montre l'état de chaque machine et le temps passé dans cet état |
| `safety-days` | État | Un panneau affiche le nombre de jours sans accident et le record d'équipe |
| `print-layers` | État | Une pièce se construit couche après couche, avec le temps restant |
| `shift-wheel` | État | Une roue de 24 heures montre l'équipe en poste et le temps avant la relève |
| `vibration-monitor` | État | Un signal vibratoire défile, et une alerte apparaît quand il franchit le seuil |
| `moisture-grid` | État | Une grille montre l'humidité du sol par zone, et un bouton arrose les zones sèches |
| `frost-alert` | État | Une semaine de nuits repère celles sous le seuil de gel, et alerte clairement |
| `kitchen-ticket` | État | Un bon de cuisine compte le temps écoulé, et ses plats se barrent à l'envoi |
| `pickup-board` | État | Un écran montre les numéros en préparation et ceux qui sont prêts, qui arrivent en grand |
| `opening-today` | État | Les horaires de la semaine s'affichent avec aujourd'hui en avant, et l'état d'ouverture en temps réel |
| `happy-countdown` | État | Pendant le créneau d'offre, le prix baisse et un compte à rebours réel tourne |
| `chop-loader` | État | Un couteau découpe un légume en rondelles qui glissent, pendant l'attente |
| `neon-open` | État | Une enseigne néon s'allume en grésillant, et dit vraiment si l'établissement est ouvert |
| `checkin-ready` | État | Un compte à rebours et une liste préparent l'arrivée, jusqu'au message final |
| `sunset-bar` | État | L'heure réelle du coucher de soleil est calculée pour un lieu, et le temps restant s'écrit |
| `rooms-left` | État | Une façade montre les chambres encore libres, avec la date de la donnée et sans fausse urgence |
| `gate-countdown` | État | Un compte à rebours d'embarquement change d'état, jusqu'à la fermeture de la porte |
| `world-clock` | État | Plusieurs villes affichent leur heure réelle, sur une bande de jour et de nuit |
| `drop-countdown` | État | Un compte à rebours mène à une sortie, puis cède la place au lien |
| `thread-spool` | État | Une bobine tourne et déroule un fil ondulé pendant l'attente |
| `stitch-progress` | État | Une barre de progression se coud en points de croix jusqu'à la valeur |
| `spf-reapply` | État | Un minuteur compte le temps depuis la dernière application de crème solaire |
| `nail-dry-timer` | État | Un minuteur de séchage dépend du nombre de couches, et un ventilateur tourne pendant l'attente |
| `piste-status` | État | Les pistes du jour s'affichent avec leur couleur, ouvertes ou fermées en toutes lettres |
| `warmup-sequence` | État | Un échauffement enchaîne ses exercices, chacun avec son minuteur |
| `ball-bounce` | État | Une balle rebondit avec son ombre, pendant l'attente |
| `now-playing` | État | Une barre de lecture avance, avec un titre qui défile seulement s'il est trop long |
| `timecode` | État | Un code temporel défile image par image, à la cadence choisie, avec une pause |
| `achievement-toast` | État | Une carte de succès glisse, son étoile tourne, puis elle repart ; les suivants attendent leur tour |
| `respawn-overlay` | État | Un écran de fin de manche compte quelques secondes avant de rendre la main |
| `breaking-banner` | État | Un bandeau fait défiler les titres urgents avec leur heure, et s'arrête au survol |
| `live-blog` | État | Un direct ajoute ses entrées horodatées en haut, avec une pastille « nouveau » |
| `correction-notice` | État | Un rectificatif daté s'affiche en tête d'article, avec le détail dépliable |
| `embargo-countdown` | État | Un communiqué reste masqué jusqu'à l'heure de levée de l'embargo, puis apparaît |
| `word-goal` | État | Un anneau se remplit à mesure qu'on écrit, jusqu'à l'objectif de mots de la séance |
| `manuscript-status` | État | Le suivi d'un manuscrit montre les étapes franchies et celle en cours, avec les dates |
| `reading-challenge` | État | Un défi de lecture colore un dos de livre par lecture, et compare au rythme de l'année |
| `library-due` | État | Un prêt affiche sa date de retour et une jauge, et se prolonge dans la limite permise |
| `release-date` | État | Une annonce de parution compte les jours restants et propose une alerte à la sortie |
| `homework-check` | État | Un cahier de textes trie les devoirs par échéance, et raye ceux qui sont faits |
| `lesson-segments` | État | Le déroulé d'une séance avance segment par segment, avec l'étape en cours et le temps restant |
| `lab-timer` | État | Plusieurs minuteurs tournent en parallèle, chacun avec son anneau, et sonnent visuellement à leur terme |
| `sensor-stream` | État | Un capteur envoie ses mesures en direct : la courbe défile, avec la dernière valeur, le minimum et le maximum |
| `exhibit-dates` | État | Une exposition temporaire situe aujourd'hui entre ses dates et compte les jours restants |
| `patron-goal` | État | Une campagne de mécénat remplit sa jauge vers l'objectif de restauration, donateurs comptés |
| `doors-open` | État | Un panneau compte les heures, minutes et secondes avant l'ouverture des portes, puis s'illumine |
| `wristband-scan` | État | Un trait laser balaie le bracelet ; le premier passage est validé, le second signalé comme déjà scanné |
| `waitlist-position` | État | Sa position sur la liste d'attente descend, la jauge avance, jusqu'à la place obtenue |
| `shuttle-times` | État | Un panneau affiche les prochaines navettes et leurs minutes d'attente, la navette à quai clignotant |
| `session-clash` | État | On coche ses sessions ; celles qui se chevauchent se signalent en orange, avec le compte |
| `livestream-badge` | État | Une pastille « en direct » pulse, avec la durée de la retransmission et son audience |
| `stage-clock` | État | L'horloge de l'intervenant décompte son temps de parole, passe à l'orange, au rouge, puis signale le dépassement |
| `initial-pages` | État | Chaque page se paraphe d'un toucher ; la signature ne s'active qu'une fois toutes les pages paraphées |
| `signature-status` | État | Le suivi d'un document montre qui a signé, qui doit encore signer, et permet de relancer |
| `hearing-countdown` | État | Les jours avant une audience se comptent, avec les échéances préparatoires placées sur une frise |
| `okr-progress` | État | Un objectif affiche l'avancement moyen de ses résultats clés, chacun avec sa barre colorée |
| `meeting-cost` | État | Un compteur affiche le coût d'une réunion qui tourne, à partir du nombre de participants et du coût horaire |
| `leave-balance` | État | Un compteur de congés répartit jours pris, posés et restants, et simule une nouvelle demande |
| `referral-reward` | État | Une cooptation se suit étape par étape, jusqu'à la prime qui se débloque |
| `usage-quota` | État | Les quotas d'un forfait se remplissent, passent à l'orange près du seuil et au rouge à la limite |
| `status-bars` | État | Une page d'état montre chaque service jour par jour, les incidents en orange, avec la disponibilité |
| `trial-countdown` | État | Un bandeau compte les jours d'essai restants, et passe à l'orange dans les derniers jours |
| `setup-checklist` | État | Les premiers pas d'un produit se cochent un à un ; la barre avance et la fin se fête |
| `webhook-log` | État | On envoie un événement de test ; le journal affiche le code de réponse et la durée |
| `rate-limit-gauge` | État | Une jauge compte les requêtes de la dernière minute, et signale le dépassement de la limite |
| `data-export` | État | Un export de données passe par ses étapes, puis propose son fichier au téléchargement |
| `deploy-pipeline` | État | Un déploiement passe d'étape en étape avec sa durée ; un échec l'arrête net, en rouge |
| `test-runner` | État | Des tests s'exécutent un à un, se cochent ou échouent avec leur message, puis le bilan s'affiche |
| `log-tail` | État | Un journal défile en direct, ses lignes colorées par niveau, filtrables et mises en pause |
| `security-score` | État | Un score de sécurité se calcule à partir des mesures prises, et désigne la prochaine plus utile |
| `login-alerts` | État | Les connexions récentes se listent ; une connexion inhabituelle pulse et propose de réagir d'un clic |
| `vault-lock` | État | Un coffre se verrouille seul après une période d'inactivité ; chaque mouvement remet le compteur à zéro |
| `patch-status` | État | Un parc d'appareils affiche sa part à jour, liste les retardataires et les met à jour un à un |
| `secure-wipe` | État | Un effacement sécurisé écrase les blocs passe après passe, après confirmation, jusqu'à les éteindre |
| `human-review` | État | Un brouillon généré passe par la relecture humaine : correction possible, puis validation visible |
| `context-gauge` | État | La mémoire d'une conversation se remplit par segments (consignes, documents, échanges) et prévient avant d'être pleine |
| `agent-steps` | État | Les étapes d'un assistant s'affichent une à une, jusqu'à la décision laissée à l'humain |
<!-- catalogue:end -->

## Réglages communs (variables CSS)

`--fx-duration` (700ms), `--fx-delay` (0ms), `--fx-ease`, `--fx-stagger` (70ms), `--fx-distance` (24px), `--fx-accent`, `--fx-accent-2`.

## API JavaScript

- `FX.init(conteneur)` : active les effets d'un contenu ajouté dynamiquement
- `FX.replay(element)` : rejoue une entrée
- `FX.trigger(element)` : déclenche un effet ponctuel (secousse, confettis, notification…)
- `FX.play(nom, callback, event)` : joue une transition plein écran autour d'une action
- `FX.go(nom, adresse, event)` : joue une transition puis change de page (la page suivante la termine)
- `data-fx-tr="nom"` sur un lien qui porte déjà un autre effet : il joue cette transition avant de changer de page
- `FX.register(nom, définition)` : ajoute un effet (voir `CONTRIBUTING.md`)

## Combinaisons qui marchent bien

- Page d'accueil : `preloader` → `line-mask` sur le titre → `dot-grid` en fond → `magnetic` sur le bouton principal
- Portfolio : `cursor` sur `<body>`, `corner-marks` sur les vignettes, `pixel-dissolve` sur les images, `page-wipe` entre les projets
- Univers science-fiction : `scanlines` sur les visuels, `text-scramble` sur les sur-titres, `marquee` entre les sections

Au plus un effet « fort » (`preloader`, `scroll-expand`, `pixel-dissolve`, transitions plein écran) par écran.
