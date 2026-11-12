# Idéothèque : une bibliothèque d'idées visuelles

> Avant, on avait des bibliothèques de style. Avec l'IA, on passe aux bibliothèques d'idées.

**[▶ Voir le catalogue en ligne](https://alice-crypto.github.io/ideotheque/)**

Chaque animation, transition ou mise en scène porte **un nom** et **une intention**. On peut l'utiliser à la main :

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/alice-crypto/ideotheque@main/dist/fx.css">
<script src="https://cdn.jsdelivr.net/gh/alice-crypto/ideotheque@main/dist/fx.js" defer></script>

<section data-fx="curtain-soft">…</section>
```

…ou la demander directement à son IA :

> « Utilise `rise-stagger` pour la liste des fonctionnalités et `count-up` sur les chiffres. »

L'IA lit [`AI.md`](AI.md) et la fiche de l'effet, puis reproduit exactement le même rendu, quel que soit le framework.

## Installation

**Par CDN (jsDelivr)**, sans rien installer :

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/alice-crypto/ideotheque@main/dist/fx.css">
<script src="https://cdn.jsdelivr.net/gh/alice-crypto/ideotheque@main/dist/fx.js" defer></script>
```

`@main` suit toujours la dernière version. Pour un site en production, remplacez `@main` par un numéro de version publiée (par exemple `@v0.3.0`) afin que le rendu ne change pas sans vous.

**En local :** téléchargez `dist/fx.css` et `dist/fx.js`, puis incluez-les dans votre page.

## Avec Claude

Idéothèque existe en plugin pour Claude Code. Une fois installé, Claude connaît les <!-- total -->1249<!-- /total --> effets : il lit leur fiche et les applique par leur nom, sans que vous ayez à lui donner `AI.md`.

```
/plugin install ideotheque --marketplace alice-crypto/ideotheque
```

Sur une version plus ancienne de Claude Code, en deux commandes :

```
/plugin marketplace add alice-crypto/ideotheque
/plugin install ideotheque@ideotheque
```

**Sur claude.ai :** compressez le dossier [`plugin/skills/ideotheque`](plugin/skills/ideotheque) en `.zip`, puis importez-le dans les réglages, rubrique des skills.

Le plugin se met à jour avec la bibliothèque : `npm run build` y recopie le catalogue et les fiches.

## Contenu

| Dossier | Rôle |
|---|---|
| `dist/` | Les fichiers à utiliser : `fx.css` + `fx.js`, sans dépendance (générés) |
| `src/` | Les sources : le moteur (`core.*`) et les effets rangés par packs |
| `effects/` | Une fiche par effet : intention, ressenti, paramètres, quand l'utiliser ou l'éviter (générées) |
| `assets/` | Les visuels de démonstration, dessinés en SVG pour la bibliothèque |
| `index.html` | Le catalogue vivant, avec une démo de chaque effet |
| `AI.md` | Le mode d'emploi pour les assistants IA |
| `plugin/` | Le plugin Claude Code et son skill (catalogue et fiches recopiés par le build) |

## Voir le catalogue

En ligne : **https://alice-crypto.github.io/ideotheque/**

En local, le catalogue charge des fichiers voisins : ouvrez-le via un petit serveur plutôt qu'en double-cliquant dessus.

```bash
npm start
```

Puis ouvrez http://localhost:5180. Pour contribuer, voir [CONTRIBUTING.md](CONTRIBUTING.md).

## Exemples

Cinq marques fictives, chacune avec une landing page, un dashboard et un assistant IA (réflexion visible, réponse mot à mot, palette ⌘K), construites uniquement avec les effets de la bibliothèque : **https://alice-crypto.github.io/ideotheque/exemples/**

| Marque | Landing page | Dashboard |
| --- | --- | --- |
| Brume, application de sommeil | [brume.html](exemples/brume.html) | [dashboard-brume.html](exemples/dashboard-brume.html) |
| Maison Ocre, atelier de céramique | [ocre.html](exemples/ocre.html) | [dashboard-ocre.html](exemples/dashboard-ocre.html) |
| Verdure, balcons végétalisés | [verdure.html](exemples/verdure.html) | [dashboard-verdure.html](exemples/dashboard-verdure.html) |
| Halo, musique de concentration | [halo.html](exemples/halo.html) | [dashboard-halo.html](exemples/dashboard-halo.html) |
| Atlas, voyages lents en train | [atlas.html](exemples/atlas.html) | [dashboard-atlas.html](exemples/dashboard-atlas.html) |

Trois autres marques n'utilisent que le rouge, le bleu et le jaune primaires, avec le noir et le blanc pour le texte et les filets. Elles n'ont pas d'assistant IA.

| Marque | Landing page | Dashboard |
| --- | --- | --- |
| Prisme, analyse pour petites équipes | [prisme.html](exemples/prisme.html) | [dashboard-prisme.html](exemples/dashboard-prisme.html) |
| Cadence, pratique musicale | [cadence.html](exemples/cadence.html) | [dashboard-cadence.html](exemples/dashboard-cadence.html) |
| Relais, livraison à vélo | [relais.html](exemples/relais.html) | [dashboard-relais.html](exemples/dashboard-relais.html) |

Les illustrations sont des SVG originaux (`exemples/img/`).

## Les <!-- total -->1249<!-- /total --> effets

<!-- effets:start -->
- **Entrée (93) :** `curtain-soft`, `rise-stagger`, `blur-in`, `line-mask`, `pixel-dissolve`, `fade-up`, `slide-in`, `zoom-in-soft`, `flip-up`, `swing-in`, `iris-open`, `diagonal-wipe`, `split-reveal`, `block-reveal`, `stretch-in`, `skew-up`, `drop-bounce`, `pop-in`, `blinds-open`, `ink-spread`, `tile-cascade`, `scatter-gather`, `fold-down`, `lift-shadow`, `rule-draw`, `cascade-rows`, `spotlight-in`, `typeset-lines`, `bounce-grid`, `mask-rise-image`, `accordion-unfold`, `blur-words`, `card-deal`, `shutter-text`, `line-draw-box`, `stagger-scale-row`, `grain-fade`, `rotate-tile-in`, `horizon-rise`, `number-stack-in`, `list-strike-in`, `depth-focus-in`, `marker-swipe-in`, `wipe-columns-in`, `glow-on`, `curtain-words`, `flip-board-in`, `rubber-in`, `path-follow-in`, `soft-page-in`, `slice-column-text`, `pop-confetti-title`, `receipt-print`, `covered-list`, `umbrella-open`, `eye-chart`, `herb-sprout`, `tape-measure`, `blueprint-draw`, `key-unlock`, `crane-lift`, `brick-lay`, `dimension-lines`, `tire-track`, `footsteps`, `forklift-raise`, `drone-drop`, `plug-connect`, `cnc-toolpath`, `rivet-frame`, `orchard-grow`, `passport-stamps`, `price-tag-swing`, `tshirt-fold`, `knit-rows`, `serum-drop`, `compact-open`, `medal-podium`, `letterbox-reveal`, `film-leader`, `key-figures`, `front-page-grid`, `newspaper-unfold`, `book-stack`, `colophon-card`, `certificate-seal`, `open-access`, `gilded-frame`, `mosaic-assemble`, `lineup-poster`, `work-anniversary`, `dive-intro`, `node-bloom`
- **Texte (98) :** `text-split`, `text-scramble`, `typewriter`, `word-rise`, `wave-text`, `glitch-text`, `gradient-flow`, `highlight-sweep`, `strike-draw`, `track-in`, `proximity-weight`, `word-rotator`, `odometer`, `stroke-fill`, `long-shadow`, `letter-focus`, `slice-hover`, `scroll-ink`, `char-flip`, `neon-flicker`, `wavy-underline`, `image-text`, `velocity-stretch`, `edge-label`, `stream-text`, `text-shimmer`, `weight-wave`, `letter-rain`, `headline-collapse`, `cursor-repel`, `scroll-weight`, `letter-accordion`, `spot-fill`, `letter-orbit`, `mirror-type`, `echo-stack`, `slot-letters`, `dot-matrix`, `ascii-decay`, `hop-row`, `half-shift`, `hover-marquee`, `cube-words`, `case-shuffle`, `breathe-track`, `ink-bleed`, `redact-reveal`, `sticker-letters`, `drift-title`, `path-type`, `color-cycle-words`, `sun-shadow`, `depth-crawl`, `gravity-letters`, `pixel-type`, `scribble-circle`, `drop-cap-draw`, `margin-note`, `pull-quote-rise`, `reading-time-bar`, `kerning-focus`, `news-ticker-pause`, `bilingual-toggle`, `word-counter-goal`, `typo-specimen`, `headline-replace-scroll`, `highlight-terms-sweep`, `typing-correct`, `letter-tilt-cursor`, `vertical-type-flip`, `stamp-word`, `word-bubbles`, `line-clamp-expand`, `hatch-reveal`, `weld-sparks`, `tractor-plow`, `chalk-board`, `stitch-underline`, `blush-stroke`, `karaoke-lines`, `beat-letters`, `dialog-box`, `press-start`, `line-measure`, `font-pairing`, `proof-marks`, `dedication-ink`, `translation-swap`, `conjugation-table`, `reading-ruler`, `syllable-split`, `equation-steps`, `label-languages`, `defined-terms`, `clause-diff`, `anonymize-toggle`, `water-title`, `film-sheen`
- **Présentation (235) :** `count-up`, `pill-grow`, `preloader`, `marquee`, `band-loader`, `bars-grow`, `marquee-vertical`, `timeline`, `spotlight-focus`, `logo-cycle`, `quote-rotator`, `circle-text`, `split-flap`, `line-chart`, `scroll-cue`, `peel`, `holo-card`, `donut`, `expand-panels`, `prompt-box`, `radial-bars`, `sparkline-draw`, `heat-calendar`, `stacked-progress`, `versus-bars`, `gauge-needle`, `rank-race`, `timeline-scrub`, `number-ticker-reel`, `quote-card-shuffle`, `pricing-toggle-cards`, `feature-orbit-card`, `logo-wall-flip`, `stat-reveal-split`, `world-pins`, `compare-table-sweep`, `map-route-draw`, `team-card-spotlight`, `changelog-feed`, `pie-explode`, `funnel-steps`, `treemap-grow`, `bubble-pack`, `kanban-move`, `countdown-rings`, `ticker-tape`, `candlestick-draw`, `loan-calculator`, `savings-curve`, `rate-best-row`, `budget-envelopes`, `goal-jar`, `coin-stacks`, `interest-accrual`, `order-book`, `tax-brackets`, `cashflow-waterfall`, `coverage-matrix`, `peril-shield`, `claim-tracker`, `reimbursement-split`, `bonus-ladder`, `renewal-window`, `attestation-card`, `life-events-rail`, `gap-coverage`, `lab-range`, `sleep-stages`, `steps-week-goal`, `care-team`, `vaccine-calendar`, `cycle-ring`, `blood-level`, `record-fold`, `fever-curve`, `refill-date`, `side-effect-scale`, `generic-compare`, `on-duty-list`, `uv-index`, `pollen-months`, `energy-label`, `walk-score`, `rent-vs-buy`, `closing-costs`, `commute-rings`, `area-square`, `axo-explode`, `construction-phases`, `scale-figure`, `leader-labels`, `project-sheet`, `fuel-vs-electric`, `resale-curve`, `service-odometer`, `spec-duel`, `safety-stars`, `co2-per-mode`, `transit-ticket`, `traffic-strip`, `elevation-profile`, `train-crowding`, `battery-radius`, `timetable-grid`, `parcel-journey`, `pallet-stack`, `container-fill`, `route-optimize`, `eta-range`, `cold-chain`, `dock-schedule`, `bill-slices`, `grid-mix`, `heat-pump-flow`, `self-consumption`, `cheapest-window`, `co2-by-hour`, `reservoir-level`, `heating-compare`, `wind-rose`, `oee-gauge`, `piston-cycle`, `defect-pareto`, `reorder-point`, `cert-badges`, `part-explode`, `crop-calendar`, `rain-gauge`, `food-miles`, `soil-layers`, `honeycomb-fill`, `degree-days`, `sow-window`, `menu-leaders`, `latte-layers`, `allergen-matrix`, `daily-special`, `nutri-panel`, `price-calendar`, `amenity-grid`, `cancel-policy`, `loyalty-nights`, `review-bars`, `stay-bill`, `flight-arc`, `boarding-pass`, `jetlag-plan`, `climate-months`, `compass-bearing`, `care-labels`, `fiber-composition`, `mannequin-measure`, `perfume-pyramid`, `hydration-meter`, `heart-zones`, `race-splits`, `match-timeline`, `standings-table`, `chord-diagram`, `festival-lineup`, `showtimes`, `age-rating`, `scene-timeline`, `box-office-bars`, `storyboard-panels`, `screenplay-format`, `cast-cards`, `paywall-fade`, `fact-check`, `update-diff`, `hemicycle`, `poll-margin`, `region-tiles`, `print-preview`, `isbn-barcode`, `excerpt-reveal`, `grade-scale`, `timetable-week`, `fraction-pie`, `times-table`, `element-tile`, `angle-gauge`, `clock-reading`, `abstract-toggle`, `dataset-sort`, `sample-tubes`, `research-gantt`, `hypothesis-card`, `citation-graph`, `spectrum-slider`, `histogram-bins`, `scatter-fit`, `half-life`, `petri-growth`, `word-frequency`, `unit-prefix`, `artwork-label`, `crowd-level`, `provenance-trail`, `scale-compare`, `pigment-cards`, `speaker-grid`, `sponsor-tiers`, `legal-tldr`, `case-timeline`, `argument-balance`, `retention-timeline`, `privacy-label`, `dispute-options`, `watermark-draft`, `swot-grid`, `maturity-steps`, `kpi-delta`, `roadmap-lanes`, `risk-matrix`, `cohort-grid`, `pareto-chart`, `benchmark-bars`, `case-study`, `milestone-path`, `scenario-toggle`, `nps-gauge`, `market-bubbles`, `lean-canvas`, `job-offer`, `salary-band`, `candidate-pipeline`, `skills-match`, `team-presence`, `cv-scan`, `benefits-flip`, `headcount-bars`, `feedback-compare`, `payslip-breakdown`, `culture-values`
- **Micro-interaction (370) :** `underline-draw`, `roll-text`, `magnetic`, `tilt-card`, `corner-marks`, `cursor`, `ripple-click`, `fill-up`, `border-trace`, `shine-sweep`, `spotlight-card`, `press-squash`, `icon-nudge`, `lift-hover`, `jelly`, `swap-text`, `conic-border`, `underline-fill`, `zoom-frame`, `tooltip-pop`, `click-burst`, `switch-morph`, `shake`, `fan-out`, `depth-hover`, `blob-morph`, `pulse-ring`, `invert-sweep`, `spring-follow`, `squish-drag`, `cursor-label`, `hover-tilt-text`, `press-ripple-text`, `swipe-reveal-row`, `trail-dots`, `hold-confirm`, `snap-toggle`, `stepper-pop`, `star-rate`, `ink-button`, `gooey-menu`, `liquid-glass`, `jelly-list`, `focus-beam`, `border-chase`, `sticky-note-peel`, `image-pop-link`, `drag-reorder`, `swipe-card`, `sound-bars-hover`, `pressure-word`, `price-flip`, `checkbox-scribble`, `search-expand`, `tag-delete`, `copy-pop-toast`, `knob-dial`, `footnote-spring`, `sticker-peel-hover`, `underline-wave-draw`, `emoji-burst`, `cursor-compass`, `double-click-like`, `range-bubble`, `rich-tooltip-follow`, `color-picker-orbit`, `pagination-squeeze`, `accordion-plus-morph`, `balance-mask`, `card-number-reveal`, `currency-converter`, `bill-splitter`, `iban-input`, `trend-arrow`, `premium-builder`, `deductible-slider`, `damage-spots`, `document-checklist`, `family-builder`, `open-hours-call`, `room-inventory`, `plan-quiz`, `signature-pad`, `callback-slots`, `payment-frequency`, `glossary-tip`, `quote-resume`, `incident-timer`, `appointment-week`, `body-map`, `pain-scale`, `hydration-glasses`, `triage-flow`, `pregnancy-week`, `dental-chart`, `blood-compat`, `consent-scroll`, `pulse-tap`, `practitioner-sort`, `dose-grid`, `pill-organizer`, `interaction-check`, `capsule-switch`, `blister-pop`, `dropper-count`, `measure-cup`, `allergen-filter`, `expiry-check`, `ingredient-lookup`, `budget-reach`, `floorplan-rooms`, `sun-exposure`, `price-per-m2`, `search-alert`, `sold-sign`, `rent-split`, `floor-view`, `rent-ratio`, `rooms-range`, `moving-boxes`, `material-swatch`, `scale-bar`, `modular-grid`, `roof-pitch`, `car-colorizer`, `range-conditions`, `charge-time`, `rev-meter`, `gear-selector`, `headlight-sweep`, `lease-monthly`, `road-cta`, `plate-input`, `parking-sensor`, `trip-computer`, `seat-fold`, `key-fob`, `mode-compare`, `zone-fare`, `carpool-split`, `step-free-route`, `platform-guide`, `pass-or-ticket`, `gear-cogs`, `transfer-check`, `box-finder`, `volumetric-weight`, `barcode-scan`, `customs-fee`, `weight-tier`, `incoterm-bar`, `pick-counter`, `return-flow`, `locker-grid`, `tracking-detect`, `eco-delivery-day`, `axle-load`, `solar-roof`, `wind-turbine`, `insulation-loss`, `thermostat-dial`, `appliance-meter`, `tariff-choice`, `outage-check`, `burner-flame`, `bulb-compare`, `standby-drain`, `aid-estimate`, `solar-tilt`, `tolerance-gauge`, `press-stamp`, `tank-valve`, `steel-glow`, `torque-click`, `takt-time`, `robot-arm`, `field-rotation`, `harvest-yield`, `sprout-stages`, `veg-basket`, `ph-meter`, `crow-scatter`, `compost-ratio`, `greenhouse-vent`, `seed-packet`, `npk-triangle`, `tree-rings`, `menu-diet-filter`, `table-booking`, `floor-tables`, `bowl-builder`, `pizza-builder`, `tip-split`, `egg-timer`, `recipe-scale`, `wine-pairing`, `spice-level`, `brew-ratio`, `dough-rise`, `fork-rating`, `stay-range`, `room-type`, `guest-steppers`, `key-card`, `door-hanger`, `breakfast-tray`, `concierge-bell`, `bed-merge`, `wakeup-call`, `pillow-menu`, `luggage-tag`, `timezone-slider`, `packing-weight`, `trip-budget`, `seat-map`, `postcard-flip`, `plug-adapter`, `trip-stops`, `suitcase-open`, `phrase-card`, `baggage-allowance`, `ticket-tear`, `size-finder`, `swatch-stock`, `outfit-mix`, `fit-silhouette`, `hanger-swing`, `cost-per-wear`, `color-season`, `pattern-mixer`, `shoe-size-convert`, `discount-tiers`, `hem-length`, `button-sew`, `shade-match`, `lip-swatch`, `skin-routine`, `skin-type-quiz`, `nail-polish`, `hair-length`, `spritz-mist`, `eyeshadow-palette`, `treatment-menu`, `refill-saving`, `pao-check`, `holo-swatch`, `face-zones`, `sample-box`, `scent-wheel`, `pace-calculator`, `scoreboard-flip`, `lap-timer`, `week-load`, `rep-counter`, `jersey-builder`, `formation-switch`, `grade-convert`, `tennis-score`, `one-rep-max`, `goal-shot`, `activity-calories`, `recovery-score`, `tournament-bracket`, `plank-timer`, `vinyl-spin`, `piano-keys`, `drum-pad`, `eq-sliders`, `tuner-needle`, `setlist-duration`, `waveform-scrub`, `metronome-pendulum`, `venue-zones`, `cassette-reels`, `staff-notes`, `scale-builder`, `volume-knob`, `mood-plot`, `step-sequencer`, `crossfader`, `fifths-circle`, `clapperboard`, `trailer-button`, `popcorn-pop`, `subtitle-size`, `aspect-ratio-switch`, `spoiler-reveal`, `genre-blend`, `watchlist-add`, `frame-step`, `dice-roll`, `health-bar`, `xp-level`, `memory-pairs`, `loot-chest`, `gamepad-buttons`, `pixel-avatar`, `combo-counter`, `prize-wheel`, `board-move`, `cooldown-icons`, `stamina-ring`, `quest-log`, `tic-tac-toe`, `chess-clock`, `stat-radar`, `coin-collect`, `save-slots`, `difficulty-select`, `quote-share`, `byline-card`, `edition-preview`, `read-later`, `reader-poll`, `reader-settings`, `mini-crossword`, `listen-article`, `book-spin`, `highlight-note`, `bookmark-ribbon`, `cover-maker`, `quiz-feedback`, `flashcard-flip`, `dictation-check`, `number-line`, `hint-ladder`, `raise-hand`, `match-pairs`, `letter-sound`, `word-builder`, `abacus`, `citation-format`, `sample-size`, `audio-guide`, `ticket-slot`, `palette-extract`, `guestbook-wall`, `kids-trail`, `arena-zones`, `attendee-badge`, `rsvp-toggle`, `session-feedback`, `applause-meter`, `photo-booth`, `qna-upvote`, `ticket-tiers`, `save-the-date`, `interest-match`, `volunteer-shifts`, `deadline-calc`, `consent-purposes`, `fee-compare`, `rights-request`, `clause-builder`, `notice-period`, `roi-calc`, `raci-matrix`, `stakeholder-map`, `sticky-cluster`, `priority-matrix`, `five-whys`, `interview-picker`, `kudos-wall`, `pulse-survey`, `shift-swap`, `timesheet-week`, `job-alerts`, `remote-days`, `glow-wake`, `tide-score`
- **Défilement (72) :** `scroll-expand`, `parallax`, `progress-bar`, `stack-cards`, `pin-horizontal`, `scroll-rotate`, `scale-on-scroll`, `fade-exit`, `hero-shrink`, `bg-shift`, `scroll-unveil`, `scroll-count`, `path-scroll`, `perspective-scroll`, `skew-scroll`, `split-columns`, `blur-exit`, `scatter-scroll`, `fill-scroll`, `circle-unveil`, `slat-scroll`, `scroll-typing`, `band-slide`, `cross-rows`, `fan-scroll`, `tunnel-scroll`, `depth-stack`, `plane-land`, `wheel-scroll`, `thread-line`, `dot-swell`, `aperture-text`, `hue-drift`, `bars-scrub`, `door-scroll`, `grid-breathe`, `flip-scrub`, `curtain-scrub`, `letters-scrub`, `reading-marker`, `chapter-ticker`, `frame-drift`, `wave-morph`, `orbit-scrub`, `stairs-scroll`, `wipe-scrub`, `card-recede`, `speed-lines`, `scroll-gauge`, `sticky-slideshow`, `scroll-clock`, `parallax-letters`, `tilted-band`, `grid-open-scroll`, `zoom-out-frame`, `wave-text-scroll`, `title-fade-pass`, `north-arrow`, `colonnade`, `arch-tunnel`, `stair-climb`, `louver-facade`, `skyline-rise`, `wheel-roll`, `chandelier-sway`, `sailboat-progress`, `credits-roll`, `dolly-zoom`, `silk-ribbon`, `depth-meter`, `chapter-pin`, `spark-path`
- **Transition (36) :** `page-wipe`, `bands`, `circle-expand`, `slash`, `pixel-wipe`, `shutter`, `curtain-close`, `fade-through`, `zoom-through`, `push-slide`, `arc-rise`, `glitch-cut`, `tile-flip`, `iris`, `title-card`, `view-morph`, `diagonal-tiles`, `spiral-tiles`, `clock-wipe`, `ink-drops`, `stair-bars`, `wave-cover`, `cross-blinds`, `fold-doors`, `shatter-tris`, `word-flash`, `text-cover`, `dots-cover`, `scan-cover`, `color-stack`, `x-cross`, `page-turn`, `ripple-rings`, `corner-sweep`, `zigzag-cover`, `mirror-split`
- **Image (59) :** `svg-draw`, `ken-burns`, `color-reveal`, `image-trail`, `hover-preview`, `slice-in`, `rgb-split`, `blob-mask`, `compare`, `glare`, `lens`, `photo-stack`, `liquid-hover`, `pixelate`, `flip-card`, `carousel-ring`, `drag-gallery`, `noise-reveal`, `ascii-image`, `dither-reveal`, `duotone-hover`, `mosaic-hover`, `wave-image`, `scan-reveal`, `strip-slider`, `tilt-focus`, `polaroid-drop`, `x-ray`, `hover-zoom-pan`, `hotspot-image`, `grid-dim-hover`, `film-scrub`, `vignette-focus`, `lightbox-flip`, `scratch-reveal`, `color-splash`, `bank-card-flip`, `panorama-drag`, `listing-photos`, `staging-toggle`, `section-cut`, `tracing-overlay`, `sketch-render`, `turntable-top`, `day-night-room`, `door-reveal`, `poster-parallax`, `fabric-weave`, `lookbook-split`, `mirror-fog`, `album-fan`, `focus-pull`, `color-grade`, `photo-credit`, `telescope-view`, `underdrawing-lens`, `zoom-detail`, `vase-turntable`, `coin-inspect`
- **Navigation (75) :** `burger-morph`, `menu-reveal`, `smart-header`, `tab-slider`, `dot-nav`, `top-ring`, `hover-pill`, `accordion`, `dropdown`, `scroll-spy`, `dots-morph`, `drawer`, `modal-zoom`, `header-shrink`, `focus-list`, `bento-expand`, `mega-index`, `pill-nav-morph`, `rail-progress-nav`, `command-dock`, `breadcrumb-fold`, `sticky-stack-nav`, `page-peek`, `horizontal-snap`, `split-hover-hero`, `masonry-flow`, `tab-underline-ink`, `mobile-tabbar-bump`, `toc-minimap`, `cursor-menu-ring`, `stacked-sections-tabs`, `carousel-3d-coverflow`, `skip-link-reveal`, `language-switch-flip`, `progress-steps-rail`, `drawer-push`, `back-to-top-progress`, `tag-filter-flip`, `sidebar-collapse`, `floor-finder`, `ask-pharmacist`, `map-price-pins`, `project-index`, `metro-line`, `network-lines`, `warehouse-slot`, `lot-trace`, `bom-tree`, `elevator-dial`, `itinerary-days`, `source-trail`, `trending-tags`, `shelf-browse`, `chapter-list`, `genre-filter`, `series-order`, `ebook-pages`, `skill-tree`, `author-affil`, `preprint-versions`, `gallery-wall`, `era-timeline`, `museum-map`, `access-icons`, `agenda-tracks`, `stand-finder`, `exhibit-list`, `faq-filter`, `article-outline`, `version-in-force`, `org-chart`, `decision-tree`, `value-chain`, `first-week`, `training-path`
- **Ambiance (86) :** `scanlines`, `dot-grid`, `grain`, `aurora`, `gradient-drift`, `grid-floor`, `starfield`, `constellation`, `wave-lines`, `vhs`, `crt`, `flashlight`, `bokeh`, `code-rain`, `blob-bg`, `halftone`, `orbit-rings`, `light-beams`, `water-ripple`, `glow-grid`, `flow-field`, `metaballs`, `voronoi-cells`, `contour-lines`, `game-of-life`, `ribbon-sine`, `particle-text`, `rain-glass`, `snow-fall`, `fireflies`, `matrix-dots-wave`, `sun-rays`, `plasma`, `equalizer-bg`, `kaleidoscope`, `lightning`, `sand-grain`, `mesh-gradient`, `tiles-flicker`, `spiral-galaxy`, `noise-terrain`, `bubble-rise`, `stipple-sun`, `wire-globe`, `heat-haze`, `radar-sweep`, `circuit-pulse`, `sea-layers`, `dust-motes`, `hex-glow`, `cloud-drift`, `star-warp`, `pendulum-wave`, `ecg-line`, `led-cross`, `facade-windows`, `concrete-grain`, `window-light`, `road-dashes`, `blind-spot`, `ferry-crossing`, `conveyor-belt`, `assembly-line`, `sort-gate`, `flock-gather`, `wheat-field`, `steam-rise`, `pool-card`, `plane-window`, `lighthouse-beam`, `train-window`, `runway-walk`, `foam-bubbles`, `cream-swirl`, `swim-lanes`, `stadium-wave`, `radial-spectrum`, `vu-meter`, `projector-beam`, `minimap-radar`, `molecule-spin`, `orbit-model`, `stained-glass`, `stage-lights`, `pearl-orb`, `depth-journey`
- **État (125) :** `shimmer`, `orbit-loader`, `loading-bar`, `typing-dots`, `check-draw`, `cross-draw`, `confetti`, `toast`, `progress-ring`, `badge-bump`, `heart-like`, `copy-morph`, `liquid-fill`, `float`, `live-dot`, `flip-clock`, `loading-quips`, `ai-orb`, `thinking-steps`, `agent-graph`, `voice-wave`, `citation-pop`, `confidence-meter`, `diff-reveal`, `context-chips`, `skeleton-morph`, `streaming-code`, `queue-position`, `error-glitch-shake`, `success-stamp`, `unlock-slide`, `upload-drop`, `offline-banner`, `battery-level`, `typing-indicator-name`, `save-pill`, `empty-state-float`, `multi-file-progress`, `notification-stack`, `prompt-suggestions`, `model-switcher`, `transaction-feed`, `price-tick-flash`, `secure-lock`, `due-date-bar`, `er-wait`, `device-check`, `next-dose`, `rx-ready`, `capsule-progress`, `pill-tumble`, `mortar-grind`, `pickup-code`, `tire-pressure`, `charger-status`, `next-departures`, `ride-timer`, `wheel-loader`, `traffic-light`, `live-bus`, `disruption-banner`, `delivery-window`, `fleet-dots`, `peak-clock`, `energy-flow`, `smart-meter`, `machine-wall`, `safety-days`, `print-layers`, `shift-wheel`, `vibration-monitor`, `moisture-grid`, `frost-alert`, `kitchen-ticket`, `pickup-board`, `opening-today`, `happy-countdown`, `chop-loader`, `neon-open`, `checkin-ready`, `sunset-bar`, `rooms-left`, `gate-countdown`, `world-clock`, `drop-countdown`, `thread-spool`, `stitch-progress`, `spf-reapply`, `nail-dry-timer`, `piste-status`, `warmup-sequence`, `ball-bounce`, `now-playing`, `timecode`, `achievement-toast`, `respawn-overlay`, `breaking-banner`, `live-blog`, `correction-notice`, `embargo-countdown`, `word-goal`, `manuscript-status`, `reading-challenge`, `library-due`, `release-date`, `homework-check`, `lesson-segments`, `lab-timer`, `sensor-stream`, `exhibit-dates`, `patron-goal`, `doors-open`, `wristband-scan`, `waitlist-position`, `shuttle-times`, `session-clash`, `livestream-badge`, `stage-clock`, `initial-pages`, `signature-status`, `hearing-countdown`, `okr-progress`, `meeting-cost`, `leave-balance`, `referral-reward`
<!-- effets:end -->

Tous respectent `prefers-reduced-motion`.

## Ajouter un effet

1. Écrire le CSS et le JavaScript dans un pack de `src/packs/` (`FX.register('nom', { … })`).
2. Décrire l'effet dans le fichier `.meta.js` du pack : intention, ressenti, paramètres, démo…
3. Lancer `npm run build` : `dist/`, les fiches `effects/`, le catalogue et les tableaux sont régénérés.

Le détail est dans [CONTRIBUTING.md](CONTRIBUTING.md).

**Règle d'originalité :** on peut s'inspirer d'un effet vu sur un site, mais on le **réécrit entièrement**. On ne copie jamais le code, les images ni les textes d'un autre site.

## Licence

MIT
