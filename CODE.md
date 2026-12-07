# Repères dans le code

Le code publié (HTML, CSS, JS, SVG) n'a pas de commentaires : tout ce qui est
servi se lit dans le code source (règle du 5 décembre 2026, voir
`~/Developer/CLAUDE.md`). Les explications qui étaient en commentaires sont
ici, par fichier ; chacune est rattachée à la ligne de code qu'elle précédait
(entre accents graves). Les fichiers communs sont expliqués dans
`outils/communs/CODE.md`.

## `confidentialite.html`

- `@media (prefers-color-scheme: dark) {` : Mode sombre : valeurs du dashboard verre (voir css/style.css)

## `css/chargement-pictos.css`

- `.p-rues {` : Scène d’attente « accessibilité » (base : css/chargement.css, modèle outils/communs/) Sur un plan de rues qui défile, un feu sonore émet des ondes ; les pictogrammes des couches apparaissent un à un, à mesure que chaque couche arrive (vraie progression, --ch-p).
- `.ch-pictos { --ch-rgb: 37, 99, 235; --ch-clair: #93c5fd; }` : Couleur de marque de la carte (bleu)

## `css/style.css`

- `.site-header .about-btn { margin-left: -12px; }` : Mode sombre (MAP-DESIGN-SYSTEM.md, section « Mode sombre ») : jetons ajoutés au standard pour qu Inter Poppins Inter arrondissement, à 8 px de lui (MAP-DESIGN-SYSTEM.md ; même groupe à droite que les autres sites).
- `#layer-toggles li.layer-group {` : En-tête d à côté (contrairement aux autres <li>).
- `.layer-group-collapse {` : Bouton chevron qui replie/déplie la liste des sous-catégories, sans toucher à leur visibilité sur la carte (seule la case à cocher fait ça).
- `.layer-info-btn {` : Bouton ⓘ discret à droite de chaque catégorie (cible de 28px, WCAG 2.5.8).
- `.layer-info {` : Petit panneau d une catégorie, positionné en JS à côté du bouton.
- `#layer-toggles input:not(:checked) ~ .layer-label,` : Catégorie sans aucun item pour l opacité pour garder un contraste suffisant (WCAG AA).
- `#layer-toggles input:indeterminate ~ .layer-label,` : La case d estomper comme si tout était désactivé.
- `color: var(--ink-900) !important;` : Leaflet impose #333, illisible en sombre
- `.popup-line-dot {` : Stations de métro et REM : pastille de la couleur de ligne (GTFS route_color), et avertissement quand le quai d est pas accessible.
- `.popup-highlight {` : Nombre de logements adaptés, isolé en tête du popup des logements.
- `.about-person-ligne { display: flex; align-items: center; gap: 8px; }` : Bouton « Don » à côté de chaque élu (lien propre à chacun, dans index.html)
- `@media (max-width: 480px) {` : « Supporter » ne tient pas à côté du texte de l écran, span.sr-only).
- `.brand { flex: 1 1 0; }` : Sans la recherche, l ellipse au besoin) pour garder le bouton ⓘ sur la même ligne.
- `@media (max-width: 360px) {` : Très petits écrans (iPhone SE 1re génération, 320 px) : le titre tient en entier.

## `index.html`

- `<link rel="stylesheet" href="vendor/carte/maplibre-gl.css" />` : Composant de carte commun (API de Leaflet dessinée par MapLibre, fond OpenFreeMap), hébergé dans le dépôt
- `<div class="header-search" role="search" hidden>` : Recherche de commerces retirée pour l'instant (Gabriel, 19 novembre 2026). Le code reste en place (js/app.js) : enlever « hidden » pour la remettre.
- `<button type="button" class="about-btn" id="about-btn" aria-label="À p` : Bouton « i » tout à droite, en dernier (MAP-DESIGN-SYSTEM.md, « Structure de la page »)

## `js/app.js`

- `const LEVEL_COLORS = {` : Pastille du niveau d'accessibilité, posée sur le coin des marqueurs de commerce.
- `function svgIcon(paths) {` : Pictogrammes blancs (trait) affichés dans les marqueurs et les pastilles des couches.
- `const DEFAULT_ARRONDISSEMENT = "le-plateau-mont-royal";` : Arrondissement par défaut d'un item, pour le filtre : les couches saisies à la main
- `const DEFAULT_ARRONDISSEMENT = "le-plateau-mont-royal";` : couvrent Le Plateau-Mont-Royal. Une couche avec getArrondissement (logements,
- `const DEFAULT_ARRONDISSEMENT = "le-plateau-mont-royal";` : stationnements payants, débarcadères, feux sonores, stations) lit plutôt le champ
- `const DEFAULT_ARRONDISSEMENT = "le-plateau-mont-royal";` : de chaque item, fourni par les imports pour tout Montréal.
- `const DEFAULT_ARRONDISSEMENT = "le-plateau-mont-royal";` : Voir itemArrondissement() et le filtre #arrondissement-filter.
- `const FEUX_SONORES_ARRONDISSEMENT_SLUG = {` : Correspondance entre la valeur brute du champ ARRONDISSEMENT du jeu « Feux sonores »
- `const FEUX_SONORES_ARRONDISSEMENT_SLUG = {` : de la Ville et les options (slugs) du filtre. Si un import futur fait apparaître une
- `const FEUX_SONORES_ARRONDISSEMENT_SLUG = {` : nouvelle valeur, l'ajouter ici (sinon ces items restent invisibles dès qu'un
- `const FEUX_SONORES_ARRONDISSEMENT_SLUG = {` : arrondissement précis est choisi, mais continuent d'apparaître sous « Tous »).
- `function esc(value) {` : Sécurité : une partie des données vient de soumissions publiques (issues GitHub,
- `function esc(value) {` : voir scripts/integrate_submission.py). Tout texte issu des données passe par
- `function esc(value) {` : esc() avant d'être inséré dans le HTML des popups, et tout lien par safeUrl().
- `function safeUrl(url) {` : Liens web (http/https) et chemins relatifs du site (images) seulement :
- `function safeUrl(url) {` : jamais de « javascript: » ni de « data: ». Retourne "" si le lien est refusé.
- `function fieldHtml(label, html) {` : field() / bulletField() échappent leur contenu ; les variantes *Html() reçoivent
- `function fieldHtml(label, html) {` : du HTML construit par le code (liens, pastilles), jamais un texte des données brut.
- `function highlightHtml(n, adjectif, details) {` : Nombre mis en évidence en tête du popup (encadré avec le nombre en gros).
- `function highlightHtml(n, adjectif, details) {` : `adjectif` est le terme de la source, au singulier (« adapté », « adaptable »).
- `function adaptesHighlight(a) {` : Nombre de logements adaptés (OMHM : champs produits par
- `function adaptesHighlight(a) {` : scripts/import_logements_omhm.py ; facultatifs dans data/logements.json).
- `function dateLongue(iso) {` : « 2024-12-02 » → « 2 décembre 2024 ». Toute autre forme (ex. « 2024-12 ») est rendue telle quelle.
- `function gainPopup(g) {` : Gains saisis à la main (data/gains-ccu.json) ou importés des projets dérogatoires
- `function gainPopup(g) {` : (data/gains-ccu-logements-adaptables.json : logementsAdaptables, gdd et
- `function gainPopup(g) {` : positionApproximative en plus, voir scripts/import_logements_adaptables.py).
- `const STATION_SOURCES = {` : Stations de métro et du REM : données GTFS reprises telles quelles
- `const STATION_SOURCES = {` : (voir scripts/import_stations_transport.py).
- `const ficheMetro = fieldHtml("Métro", linkHtml(s.ficheMetro, "Fiche de` : Station du REM qui partage son nom avec une station de métro non accessible
- `const ficheMetro = fieldHtml("Métro", linkHtml(s.ficheMetro, "Fiche de` : (ex : Édouard-Montpetit) : lien vers la fiche STM de la station de métro.
- `const LAYER_INFO = {` : Texte du panneau ⓘ de chaque catégorie : ce qu'elle montre, les données de
- `const LAYER_INFO = {` : chaque fiche et d'où elles viennent. Garder à jour avec le README.
- `files: ["data/logements.json", "data/logements-omhm.json"],` : Immeubles de l'OMHM avec unités adaptées + saisie manuelle (data/logements.json).
- `getItems: (data) => (data.toilettes || []).filter((t) => t.accessibili` : Les toilettes « non accessibles » restent dans data/toilettes.json (relevé complet)
- `getItems: (data) => (data.toilettes || []).filter((t) => t.accessibili` : mais ne sont pas affichées sur la carte.
- `file: "data/stationnements.json",` : Saisie manuelle uniquement.
- `defaultVisible: false,` : décochée au départ : couche dense, la carte serait surchargée à l'ouverture
- `file: "data/places-handicapes.json",` : Places tarifées importées de l'Agence de mobilité durable.
- `defaultVisible: false,` : décochée au départ : couche dense, la carte serait surchargée à l'ouverture
- `defaultVisible: false,` : décochée au départ : couche dense, la carte serait surchargée à l'ouverture
- `defaultVisible: false,` : décochée au départ : couche dense, la carte serait surchargée à l'ouverture
- `file: "data/stations-transport.json",` : Import du GTFS de la STM : toutes les stations accessibles, y compris à Laval.
- `file: "data/stations-transport.json",` : Import du GTFS du REM (ARTM) : toutes les stations, y compris hors de Montréal.
- `{` : Gains CCU : un groupe, deux sous-couches réparties selon le type de gain.
- `{` : Logement = type « logements-adaptables » (dont tout l'import des projets
- `{` : dérogatoires, scripts/import_logements_adaptables.py) ; Commerce = tous les
- `{` : autres types (accès / rampe, stationnement, toilettes, autre).
- `const LAYER_GROUPS = {` : Regroupe visuellement dans la sidebar certaines catégories de LAYER_CONFIG (celles
- `const LAYER_GROUPS = {` : qui ont un champ "group" correspondant) sous un même en-tête, avec une case à
- `const LAYER_GROUPS = {` : cocher qui bascule les sous-catégories ensemble. Voir buildLayerToggles().
- `const DEFAULT_VIEW = { center: [45.5247742, -73.5855742], zoom: 14 };` : Vue de départ (Plateau-Mont-Royal), utilisée aussi pour « Tous les arrondissements ».
- `const SAFE_MARGIN = 12;` : Fond de carte : OpenFreeMap (Positron, ou Dark en mode sombre), posé par vendor/carte/carte.js
- `function visibleMapArea() {` : Zone de la carte réellement visible : sous l'en-tête flottant et, sur ordinateur,
- `function visibleMapArea() {` : à droite du panneau latéral quand il est ouvert.
- `function keepPopupInView(popup) {` : Déplace la carte pour que la popup ouverte ne soit ni hors champ ni cachée sous
- `function keepPopupInView(popup) {` : l'en-tête ou le panneau. Si elle est trop grande, on garde son haut et sa gauche visibles.
- `let focusPopupOnOpen = false;` : Ouverte au clavier (ou depuis la recherche), la fiche reçoit le focus pour être lue par
- `let focusPopupOnOpen = false;` : les lecteurs d'écran; à la fermeture, le focus revient sur le marqueur.
- `const size = config.size || 34;` : Goutte de 34px (comme Avant / Après) pivotée de -45° : la pointe se retrouve ~41px sous le coin haut.
- `const size = config.size || 34;` : Les proportions (ancre, pointe) sont conservées au prorata pour les tailles réduites.
- `return L.divIcon({` : Décalage purement visuel (quelques px) quand un marqueur partage exactement les
- `return L.divIcon({` : coordonnées d'un autre : la position géographique réelle (lat/lng) n'est jamais
- `return L.divIcon({` : modifiée, seul le rendu de la goutte sur l'écran est déplacé. Voir computeMarkerOffsets().
- `let markerOffsets = new Map();` : Quand deux lieux de couches différentes partagent exactement les mêmes coordonnées
- `let markerOffsets = new Map();` : (ex : la toilette d'un bâtiment municipal, à la même adresse que le bâtiment), leurs
- `let markerOffsets = new Map();` : gouttes se superposent pile l'une sur l'autre. On les éloigne visuellement de
- `let markerOffsets = new Map();` : quelques pixels en éventail autour du point réel, sans jamais toucher au lat/lng
- `let markerOffsets = new Map();` : stocké : calculé une fois que toutes les couches sont chargées (voir plus bas).
- `const markersById = new Map();` : commerces only, pour le lien résultats de recherche <-> carte
- `function popupOptions() {` : Sur téléphone, la popup prend la largeur de l'écran moins les marges, et défile
- `function popupOptions() {` : si elle est plus haute que l'espace sous l'en-tête.
- `autoPan: false,` : remplacé par keepPopupInView, qui tient compte de l'en-tête et du panneau
- `const markerLabel = markerName(config, item);` : Le marqueur est un bouton (Leaflet) sans texte : on lui donne un nom qui inclut
- `const markerLabel = markerName(config, item);` : la catégorie et le niveau d'accessibilité, sinon indiqué seulement par la couleur.
- `function renderLayerPaths(config, items) {` : Dessine le tracé réel de chaque sentier, en plus du marqueur posé à son point milieu
- `function renderLayerPaths(config, items) {` : par renderLayerMarkers (qui porte le popup et l'aria-label accessibles au clavier).
- `function renderLayerPaths(config, items) {` : Pas de marqueur pour les sentiers : le tracé lui-même porte le popup. On lui ajoute
- `function renderLayerPaths(config, items) {` : cependant tabindex + aria-label pour rester accessible au clavier (un <path> SVG
- `function renderLayerPaths(config, items) {` : n'est, contrairement à un marqueur, pas focusable ni annoncé par défaut).
- `function searchResultButtons() {` : Flèches haut/bas pour passer du champ aux résultats et d'un résultat à l'autre.
- `document.querySelector(".header-search").addEventListener("focusout", ` : Les résultats se ferment quand on tabule hors de la zone de recherche (le clic
- `document.querySelector(".header-search").addEventListener("focusout", ` : ailleurs est géré plus bas; relatedTarget est vide lors d'un clic dans Safari).
- `let searchWasEmpty = true;` : Au début d'une recherche, on désactive les autres couches pour ne garder que
- `let searchWasEmpty = true;` : les commerces à l'écran, en notant celles qui étaient actives pour les
- `let searchWasEmpty = true;` : resélectionner quand la recherche se termine (champ vidé).
- `function setCommercesUiVisible(visible) {` : La recherche ne concerne que les commerces : on la masque quand cette couche est désactivée.
- `function syncGroupCheckbox(groupKey) {` : La case d'un groupe est cochée si toutes ses sous-catégories le sont, décochée si
- `function syncGroupCheckbox(groupKey) {` : aucune ne l'est, et indéterminée (tiret) si c'est mélangé.
- `const shouldCheck = e.target.checked;` : On fige l'état demandé avant la boucle : chaque sous-case déclenche
- `const shouldCheck = e.target.checked;` : syncGroupCheckbox(), qui modifie checkbox.checked (donc e.target.checked, le
- `const shouldCheck = e.target.checked;` : même élément) en cours de route — le relire à chaque itération ferait sauter
- `const layerInfoEl = document.getElementById("layer-info");` : Panneau ⓘ : non modal, il reçoit le focus à l'ouverture et le rend au bouton à la
- `const layerInfoEl = document.getElementById("layer-info");` : fermeture (Échap, ✕, clic ailleurs). Tab au-delà du panneau reprend dans la liste.
- `left = sidebarRight + gap;` : À droite du panneau latéral, aligné sur la catégorie.
- `left = btn.right - w;` : Pas la place (téléphone) : sous la catégorie, ou au-dessus si l'écran est trop court.
- `e.stopPropagation();` : ne pas fermer aussi le panneau latéral sur téléphone
- `const layersClearBtn = document.getElementById("layers-clear");` : Bascule entre « Tout désélectionner » (au moins une couche active) et
- `const layersClearBtn = document.getElementById("layers-clear");` : « Tout sélectionner » (aucune couche active).
- `function syncSidebarState() {` : Panneau fermé : retiré de l'ordre de tabulation et des lecteurs d'écran (inert).
- `if (isMobile()) layerTogglesEl.querySelector("input")?.focus();` : Sur téléphone, le panneau recouvre la carte : on y place le focus.
- `document.querySelector('.skip-link[href="#sidebar"]').addEventListener` : Le lien d'évitement « Passer aux catégories » ouvre le panneau s'il est fermé.
- `const backgroundEls = [".skip-link", ".site-header", "#sidebar", "#map` : Pendant qu'une fenêtre modale (À propos, Suggestion) est ouverte, le reste de la
- `const backgroundEls = [".skip-link", ".site-header", "#sidebar", "#map` : page est inerte : le focus y reste, Échap ou un clic hors de la fenêtre la ferme.
- `const suggestionModal = setupModal({` : Le lien « Suggérer une fonctionnalité » vit dans le panneau À propos (voir
- `const suggestionModal = setupModal({` : index.html) plutôt que comme bouton séparé dans l'en-tête : on ferme donc le
- `const suggestionModal = setupModal({` : panneau À propos avant d'ouvrir la fenêtre de suggestion, pour ne jamais avoir
- `const suggestionModal = setupModal({` : deux fenêtres modales ouvertes en même temps; au retour, le focus va au bouton
- `const suggestionModal = setupModal({` : ⓘ, seul point d'entrée stable vers ce flux.
- `fetch("data/meta.json", { cache: "no-cache" })` : Date de la dernière mise à jour des données, dans la fenêtre À propos.
- `fetch("data/meta.json", { cache: "no-cache" })` : data/meta.json est écrit par scripts/date_donnees.py (robot mensuel,
- `fetch("data/meta.json", { cache: "no-cache" })` : intégration des soumissions, stamp_assets.py). Sans ce fichier, la phrase
- `fetch("data/meta.json", { cache: "no-cache" })` : reste masquée plutôt que d'afficher une date inventée.
- `function suggestionMailtoUrl(texte, nom) {` : Formulaire de suggestion : purement client (pas de serveur), ouvre le client
- `function suggestionMailtoUrl(texte, nom) {` : courriel du visiteur avec un mailto: pré-rempli plutôt que d'envoyer quoi que ce
- `function suggestionMailtoUrl(texte, nom) {` : soit depuis la page. Le visiteur doit encore cliquer « Envoyer » dans son client.
- `const arrondissementSelect = document.getElementById("arrondissement-f` : Filtre d'arrondissement (en-tête, à gauche de la recherche) : narrows down which
- `const arrondissementSelect = document.getElementById("arrondissement-f` : items are rendered, without re-fetching the data files. L'URL ?arrondissement=<slug>
- `const arrondissementSelect = document.getElementById("arrondissement-f` : permet un lien direct vers une carte déjà filtrée; elle est tenue à jour (sans
- `const arrondissementSelect = document.getElementById("arrondissement-f` : ajouter d'entrée à l'historique) quand on change le filtre.
- `let loadedLayers = [];` : Items tels que chargés depuis data/*.json, avant filtrage par arrondissement.
- `function updateLayerCount(config, total, visible, erreur) {` : Compteur d'une catégorie dans le panneau. Une catégorie dont les fichiers ne
- `function updateLayerCount(config, total, visible, erreur) {` : contiennent encore aucun item (ex. terrasses avant la première saisie) garde sa
- `function updateLayerCount(config, total, visible, erreur) {` : place dans le panneau avec un badge « à venir » plutôt qu'un 0, qui laisserait
- `function updateLayerCount(config, total, visible, erreur) {` : croire à une erreur. On regarde le total avant le filtre d'arrondissement : une
- `function updateLayerCount(config, total, visible, erreur) {` : couche du Plateau vide dans un autre arrondissement affiche bien 0.
- `let arrondissementBounds = {};` : Rectangles englobants des 19 arrondissements (data/arrondissements.json, généré par
- `let arrondissementBounds = {};` : scripts/import_arrondissements.py) : la carte se cadre sur l'arrondissement choisi,
- `let arrondissementBounds = {};` : au centre de la zone visible (sous l'en-tête, à droite du panneau latéral ouvert).
- `if (selectedArrondissement !== "tous") {` : Lien direct ?arrondissement=<slug> : cadrage dès le chargement, sans animation.
- `const SCENE_PICTOS = '<span class="p-rues"></span><span class="p-onde"` : On attend que toutes les couches soient chargées avant de poser les marqueurs, pour
- `const SCENE_PICTOS = '<span class="p-rues"></span><span class="p-onde"` : pouvoir détecter les lieux qui partagent exactement les mêmes coordonnées entre
- `const SCENE_PICTOS = '<span class="p-rues"></span><span class="p-onde"` : couches (ex : bâtiment municipal et sa toilette) et les décaler visuellement.
- `const SCENE_PICTOS = '<span class="p-rues"></span><span class="p-onde"` : Animation d'attente (base commune js/chargement.js, scène css/chargement-pictos.css) :
- `const SCENE_PICTOS = '<span class="p-rues"></span><span class="p-onde"` : un pictogramme s'allume à chaque couche reçue.

## Repris tels quels

Commentaires qui décrivent une structure de données, schémas en texte et code mis en commentaire : retirés des fichiers publiés, repris ici mot pour mot.

`js/app.js`, avant `const uiGroups = new Map();` :

```
groupKey -> { checkbox, checkboxes: [cases des sous-catégories], ul }
```
