# Repères dans le code

Le code (pages et scripts) n'a pas de commentaires : tout ce qui est servi se
lit dans le code source, et le dépôt est public (règle du 5 décembre 2026, voir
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
- `<div class="header-search" role="search">` : Recherche de commerces, remise le 10 décembre 2026 (masquée du 19 novembre au 10 décembre).
- `<button type="button" class="about-btn" id="about-btn" aria-label="À p` : Bouton « i » tout à droite, en dernier (MAP-DESIGN-SYSTEM.md, « Structure de la page »)

## `js/app.js`

- `const LEVEL_COLORS = {` : Pastille du niveau d'accessibilité, posée sur le coin des marqueurs de commerce.
- `function svgIcon(paths) {` : Pictogrammes blancs (trait) affichés dans les marqueurs et les pastilles des couches.
- `const DEFAULT_ARRONDISSEMENT = "le-plateau-mont-royal";` : Arrondissement par défaut d'un item, pour le filtre : les couches saisies à la main couvrent Le Plateau-Mont-Royal. Une couche avec getArrondissement (logements, stationnements payants, débarcadères, feux sonores, stations) lit plutôt le champ de chaque item, fourni par les imports pour tout Montréal. Voir itemArrondissement() et le filtre #arrondissement-filter.
- `const FEUX_SONORES_ARRONDISSEMENT_SLUG = {` : Correspondance entre la valeur brute du champ ARRONDISSEMENT du jeu « Feux sonores » de la Ville et les options (slugs) du filtre. Si un import futur fait apparaître une nouvelle valeur, l'ajouter ici (sinon ces items restent invisibles dès qu'un arrondissement précis est choisi, mais continuent d'apparaître sous « Tous »).
- `function esc(value) {` : Sécurité : une partie des données vient de soumissions publiques (issues GitHub, voir scripts/integrate_submission.py). Tout texte issu des données passe par esc() avant d'être inséré dans le HTML des popups, et tout lien par safeUrl().
- `function safeUrl(url) {` : Liens web (http/https) et chemins relatifs du site (images) seulement : jamais de « javascript: » ni de « data: ». Retourne "" si le lien est refusé.
- `function fieldHtml(label, html) {` : field() / bulletField() échappent leur contenu ; les variantes *Html() reçoivent du HTML construit par le code (liens, pastilles), jamais un texte des données brut.
- `function highlightHtml(n, adjectif, details) {` : Nombre mis en évidence en tête du popup (encadré avec le nombre en gros). `adjectif` est le terme de la source, au singulier (« adapté », « adaptable »).
- `function adaptesHighlight(a) {` : Nombre de logements adaptés (OMHM : champs produits par scripts/import_logements_omhm.py ; facultatifs dans data/logements.json).
- `function dateLongue(iso) {` : « 2024-12-02 » → « 2 décembre 2024 ». Toute autre forme (ex. « 2024-12 ») est rendue telle quelle.
- `function gainPopup(g) {` : Gains saisis à la main (data/gains-ccu.json) ou importés des projets dérogatoires (data/gains-ccu-logements-adaptables.json : logementsAdaptables, gdd et positionApproximative en plus, voir scripts/import_logements_adaptables.py).
- `const STATION_SOURCES = {` : Stations de métro et du REM : données GTFS reprises telles quelles (voir scripts/import_stations_transport.py).
- `const ficheMetro = fieldHtml("Métro", linkHtml(s.ficheMetro, "Fiche de` : Station du REM qui partage son nom avec une station de métro non accessible (ex : Édouard-Montpetit) : lien vers la fiche STM de la station de métro.
- `const LAYER_INFO = {` : Texte du panneau ⓘ de chaque catégorie : ce qu'elle montre, les données de chaque fiche et d'où elles viennent. Garder à jour avec le README.
- `files: ["data/logements.json", "data/logements-omhm.json"],` : Immeubles de l'OMHM avec unités adaptées + saisie manuelle (data/logements.json).
- `getItems: (data) => (data.toilettes || []).filter((t) => t.accessibili` : Les toilettes « non accessibles » restent dans data/toilettes.json (relevé complet) mais ne sont pas affichées sur la carte.
- `file: "data/stationnements.json",` : Zones de l'export Spectrum et saisie manuelle.
- `getItems: (data) => (data.stationnements || []).filter((s) => s.public),` : Places marquées `public: true` (liste de sources/stationnements.txt). Les autres zones du même fichier vont dans la couche `stationnements-residentiels` (`!s.public`), décochée au départ.
- `defaultVisible: false,` : décochée au départ : couche dense, la carte serait surchargée à l'ouverture
- `file: "data/places-handicapes.json",` : Places tarifées importées de l'Agence de mobilité durable.
- `defaultVisible: false,` : décochée au départ : couche dense, la carte serait surchargée à l'ouverture décochée au départ : couche dense, la carte serait surchargée à l'ouverture décochée au départ : couche dense, la carte serait surchargée à l'ouverture
- `file: "data/stations-transport.json",` : Import du GTFS de la STM : toutes les stations accessibles, y compris à Laval. Import du GTFS du REM (ARTM) : toutes les stations, y compris hors de Montréal.
- `{` : Gains CCU : un groupe, deux sous-couches réparties selon le type de gain. Logement = type « logements-adaptables » (dont tout l'import des projets dérogatoires, scripts/import_logements_adaptables.py) ; Commerce = tous les autres types (accès / rampe, stationnement, toilettes, autre).
- `const LAYER_GROUPS = {` : Regroupe visuellement dans la sidebar certaines catégories de LAYER_CONFIG (celles qui ont un champ "group" correspondant) sous un même en-tête, avec une case à cocher qui bascule les sous-catégories ensemble. Voir buildLayerToggles().
- `const DEFAULT_VIEW = { center: [45.5247742, -73.5855742], zoom: 14 };` : Vue de départ (Plateau-Mont-Royal), utilisée aussi pour « Tous les arrondissements ».
- `const SAFE_MARGIN = 12;` : Fond de carte : OpenFreeMap (Positron, ou Dark en mode sombre), posé par vendor/carte/carte.js
- `function visibleMapArea() {` : Zone de la carte réellement visible : sous l'en-tête flottant et, sur ordinateur, à droite du panneau latéral quand il est ouvert.
- `function keepPopupInView(popup) {` : Déplace la carte pour que la popup ouverte ne soit ni hors champ ni cachée sous l'en-tête ou le panneau. Si elle est trop grande, on garde son haut et sa gauche visibles.
- `let focusPopupOnOpen = false;` : Ouverte au clavier (ou depuis la recherche), la fiche reçoit le focus pour être lue par les lecteurs d'écran; à la fermeture, le focus revient sur le marqueur.
- `const size = config.size || 34;` : Goutte de 34px (comme Avant / Après) pivotée de -45° : la pointe se retrouve ~41px sous le coin haut. Les proportions (ancre, pointe) sont conservées au prorata pour les tailles réduites.
- `return L.divIcon({` : Décalage purement visuel (quelques px) quand un marqueur partage exactement les coordonnées d'un autre : la position géographique réelle (lat/lng) n'est jamais modifiée, seul le rendu de la goutte sur l'écran est déplacé. Voir computeMarkerOffsets().
- `let markerOffsets = new Map();` : Quand deux lieux de couches différentes partagent exactement les mêmes coordonnées (ex : la toilette d'un bâtiment municipal, à la même adresse que le bâtiment), leurs gouttes se superposent pile l'une sur l'autre. On les éloigne visuellement de quelques pixels en éventail autour du point réel, sans jamais toucher au lat/lng stocké : calculé une fois que toutes les couches sont chargées (voir plus bas).
- `const markersById = new Map();` : commerces only, pour le lien résultats de recherche <-> carte
- `function popupOptions() {` : Sur téléphone, la popup prend la largeur de l'écran moins les marges, et défile si elle est plus haute que l'espace sous l'en-tête.
- `autoPan: false,` : remplacé par keepPopupInView, qui tient compte de l'en-tête et du panneau
- `const markerLabel = markerName(config, item);` : Le marqueur est un bouton (Leaflet) sans texte : on lui donne un nom qui inclut la catégorie et le niveau d'accessibilité, sinon indiqué seulement par la couleur.
- `function renderLayerPaths(config, items) {` : Dessine le tracé réel de chaque sentier, en plus du marqueur posé à son point milieu par renderLayerMarkers (qui porte le popup et l'aria-label accessibles au clavier). Pas de marqueur pour les sentiers : le tracé lui-même porte le popup. On lui ajoute cependant tabindex + aria-label pour rester accessible au clavier (un <path> SVG n'est, contrairement à un marqueur, pas focusable ni annoncé par défaut).
- `function searchResultButtons() {` : Flèches haut/bas pour passer du champ aux résultats et d'un résultat à l'autre.
- `document.querySelector(".header-search").addEventListener("focusout", ` : Les résultats se ferment quand on tabule hors de la zone de recherche (le clic ailleurs est géré plus bas; relatedTarget est vide lors d'un clic dans Safari).
- `let searchWasEmpty = true;` : Au début d'une recherche, on désactive les autres couches pour ne garder que les commerces à l'écran, en notant celles qui étaient actives pour les resélectionner quand la recherche se termine (champ vidé).
- `function setCommercesUiVisible(visible) {` : La recherche ne concerne que les commerces : on la masque quand cette couche est désactivée.
- `function syncGroupCheckbox(groupKey) {` : La case d'un groupe est cochée si toutes ses sous-catégories le sont, décochée si aucune ne l'est, et indéterminée (tiret) si c'est mélangé.
- `const shouldCheck = e.target.checked;` : On fige l'état demandé avant la boucle : chaque sous-case déclenche syncGroupCheckbox(), qui modifie checkbox.checked (donc e.target.checked, le même élément) en cours de route — le relire à chaque itération ferait sauter
- `const layerInfoEl = document.getElementById("layer-info");` : Panneau ⓘ : non modal, il reçoit le focus à l'ouverture et le rend au bouton à la fermeture (Échap, ✕, clic ailleurs). Tab au-delà du panneau reprend dans la liste.
- `left = sidebarRight + gap;` : À droite du panneau latéral, aligné sur la catégorie.
- `left = btn.right - w;` : Pas la place (téléphone) : sous la catégorie, ou au-dessus si l'écran est trop court.
- `e.stopPropagation();` : ne pas fermer aussi le panneau latéral sur téléphone
- `const layersClearBtn = document.getElementById("layers-clear");` : Bascule entre « Tout désélectionner » (au moins une couche active) et « Tout sélectionner » (aucune couche active).
- `function syncSidebarState() {` : Panneau fermé : retiré de l'ordre de tabulation et des lecteurs d'écran (inert).
- `if (isMobile()) layerTogglesEl.querySelector("input")?.focus();` : Sur téléphone, le panneau recouvre la carte : on y place le focus.
- `document.querySelector('.skip-link[href="#sidebar"]').addEventListener` : Le lien d'évitement « Passer aux catégories » ouvre le panneau s'il est fermé.
- `const backgroundEls = [".skip-link", ".site-header", "#sidebar", "#map` : Pendant qu'une fenêtre modale (À propos, Suggestion) est ouverte, le reste de la page est inerte : le focus y reste, Échap ou un clic hors de la fenêtre la ferme.
- `const suggestionModal = setupModal({` : Le lien « Suggérer une fonctionnalité » vit dans le panneau À propos (voir index.html) plutôt que comme bouton séparé dans l'en-tête : on ferme donc le panneau À propos avant d'ouvrir la fenêtre de suggestion, pour ne jamais avoir deux fenêtres modales ouvertes en même temps; au retour, le focus va au bouton ⓘ, seul point d'entrée stable vers ce flux.
- `fetch("data/meta.json", { cache: "no-cache" })` : Date de la dernière mise à jour des données, dans la fenêtre À propos. data/meta.json est écrit par scripts/date_donnees.py (robot mensuel, intégration des soumissions, stamp_assets.py). Sans ce fichier, la phrase reste masquée plutôt que d'afficher une date inventée.
- `function suggestionMailtoUrl(texte, nom) {` : Formulaire de suggestion : purement client (pas de serveur), ouvre le client courriel du visiteur avec un mailto: pré-rempli plutôt que d'envoyer quoi que ce soit depuis la page. Le visiteur doit encore cliquer « Envoyer » dans son client.
- `const arrondissementSelect = document.getElementById("arrondissement-f` : Filtre d'arrondissement (en-tête, à gauche de la recherche) : narrows down which items are rendered, without re-fetching the data files. L'URL ?arrondissement=<slug> permet un lien direct vers une carte déjà filtrée; elle est tenue à jour (sans ajouter d'entrée à l'historique) quand on change le filtre.
- `let loadedLayers = [];` : Items tels que chargés depuis data/*.json, avant filtrage par arrondissement.
- `function updateLayerCount(config, total, visible, erreur) {` : Compteur d'une catégorie dans le panneau. Une catégorie dont les fichiers ne contiennent encore aucun item (ex. terrasses avant la première saisie) garde sa place dans le panneau avec un badge « à venir » plutôt qu'un 0, qui laisserait croire à une erreur. On regarde le total avant le filtre d'arrondissement : une couche du Plateau vide dans un autre arrondissement affiche bien 0.
- `let arrondissementBounds = {};` : Rectangles englobants des 19 arrondissements (data/arrondissements.json, généré par scripts/import_arrondissements.py) : la carte se cadre sur l'arrondissement choisi, au centre de la zone visible (sous l'en-tête, à droite du panneau latéral ouvert).
- `if (selectedArrondissement !== "tous") {` : Lien direct ?arrondissement=<slug> : cadrage dès le chargement, sans animation.
- `const SCENE_PICTOS = '<span class="p-rues"></span><span class="p-onde"` : On attend que toutes les couches soient chargées avant de poser les marqueurs, pour pouvoir détecter les lieux qui partagent exactement les mêmes coordonnées entre couches (ex : bâtiment municipal et sa toilette) et les décaler visuellement. Animation d'attente (base commune js/chargement.js, scène css/chargement-pictos.css) : un pictogramme s'allume à chaque couche reçue.

## Repris tels quels

Commentaires qui décrivent une structure de données, schémas en texte et code mis en commentaire : retirés des fichiers publiés, repris ici mot pour mot.

`js/app.js`, avant `const uiGroups = new Map();` :

```
groupKey -> { checkbox, checkboxes: [cases des sous-catégories], ul }
```

# Scripts, tests et automatisation

Ancien texte d'en-tête de chaque fichier, puis les repères rattachés à une fonction
ou à une ligne de code.

## `.github/workflows/mise-a-jour-donnees.yml`

- `on:` : Relance chaque mois les scripts d'import des données ouvertes (voir README, section « Mise à jour automatique ») et publie les fichiers qui ont changé. Chaque source est importée et validée séparément : une source en panne ne bloque pas les autres, mais fait échouer le workflow à la fin, après la publication des autres. Chaque exécution ouvre une issue « Mise à jour des données — AAAA-MM-JJ » (résultat par source + rappel de mettre à jour le CSV Spectrum à la main) : GitHub l'envoie par courriel aux personnes qui suivent le dépôt.
- `- cron: '0 12 1 * *'` : Le 1er du mois à 12:00 UTC = 7 h à Montréal en hiver, 8 h en été (le cron GitHub est toujours en UTC, il ne suit pas l'heure avancée)
- `workflow_dispatch: {}` : bouton « Run workflow » pour lancer à la main
- `PYTHONDONTWRITEBYTECODE: "1"` : pas de fichiers __pycache__ sur le runner
- `RAPPORT="$RUNNER_TEMP/rapport.md"` : Tableau des résultats, repris dans le résumé de l'exécution et dans l'issue
- `git checkout -- "$file" 2>/dev/null || rm -f "$file"` : Remettre le fichier publié ; un fichier jamais commité est supprimé.
- `python3 scripts/date_donnees.py` : Date affichée dans la fenêtre « À propos » de la carte

## `.gitignore`

- `sources/*` : Exports bruts (ex: CSV extraits de Spectrum) à intégrer manuellement dans data/*.json — jamais commités ni publiés tels quels, car tout le dépôt est servi publiquement par GitHub Pages. Voir sources/README.md.
- `__pycache__/` : Fichiers compilés de Python (régénérés à chaque exécution des scripts)

## `scripts/date_donnees.py`

```text
Inscrit la date de la dernière mise à jour des données dans data/meta.json.

La carte l'affiche dans la fenêtre « À propos » (« Données mises à jour le… »).
Un site statique ne connaît pas cette date tout seul, et GitHub Pages donne
la même date de modification à tous les fichiers à chaque mise en ligne : il
faut donc l'écrire.

Appelé :
- par le robot mensuel (.github/workflows/mise-a-jour-donnees.yml), quand un
  import a changé un fichier ;
- par l'intégration des soumissions (.github/workflows/integrer-soumission.yml),
  avant d'ouvrir la PR ;
- par scripts/stamp_assets.py (à lancer avant de commiter), quand data/ a
  des changements non commités, après une saisie ou un import à la main.

    python3 scripts/date_donnees.py              # date du jour (Montréal)
    python3 scripts/date_donnees.py 2026-11-05   # date précise
```

- `date.fromisoformat(jour)` : refuse une date mal formée
- `return datetime.now(ZoneInfo("America/Montreal")).date().isoformat()` : Les robots tournent en UTC : on prend la date de Montréal.

## `scripts/import_arrondissements.py`

```text
Calcule le rectangle englobant (et le centre) de chacun des 19 arrondissements
de Montréal, à partir du jeu de données ouvertes « Limites administratives de
l'agglomération de Montréal » (WGS 84), et l'écrit dans data/arrondissements.json.

Utilisé par js/app.js pour cadrer la carte sur l'arrondissement choisi dans le
filtre (ou passé dans l'URL : ?arrondissement=<slug>). On ne garde que les
rectangles (≈ 2 Ko) plutôt que les contours complets, pour ne pas alourdir la
page.

Source : https://donnees.montreal.ca/dataset/limites-administratives-agglomeration

Usage : python3 scripts/import_arrondissements.py
À relancer seulement si les limites des arrondissements changent.
```

- `req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"` : Le portail refuse les requêtes sans User-Agent de navigateur.
- `iter_points()` : Tous les sommets (lng, lat) d'un Polygon ou MultiPolygon.
- `slug = slug_arrondissement(props.get("NOM"))` : Seuls les arrondissements (pas les villes liées) ont un slug.
- `"bounds": [[round(b["s"], 5), round(b["w"], 5)], [round(b["n"], 5), ro` : Format Leaflet : [[sud, ouest], [nord, est]]

## `scripts/import_spectrum.py`

- `CATEGORIES_CONNUES = {` : Catégories de l'export Spectrum reconnues par ce script, et pour chacune le fichier de data/ visé, sa clé, la description à écrire et les champs fixes à ajouter (type sur-rue pour les stationnements). Ajouter une entrée à ce dict pour couvrir une nouvelle catégorie rencontrée dans un export.
- `req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"` : Le portail donnees.montreal.ca refuse les requêtes sans User-Agent de navigateur (redirige vers une URL signée Google Cloud Storage).
- `lire_export_spectrum()` : Lit un export CSV de Spectrum (';' , encodage variable selon l'export).
- `poteaux_par_id()` : {POTEAU_ID_POT: (lat, lng)} pour tous les poteaux de l'arrondissement.

## `scripts/import_feux_sonores.py`

```text
Importe le jeu de données ouvertes de Montréal "Feux de circulation -
Signaux sonores" et le convertit au format utilisé par
l'app (data/feux-sonores.json).

Source: https://donnees.montreal.ca/dataset/feux-malvoyants

Usage: python3 scripts/import_feux_sonores.py
```

- `req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"` : Le portail donnees.montreal.ca refuse les requêtes sans User-Agent de navigateur (redirige vers une URL signée Google Cloud Storage).

## `scripts/import_logements_adaptables.py`

```text
Importe la liste des projets immobiliers autorisés par le conseil
d'arrondissement du Plateau-Mont-Royal (projets dérogatoires) qui prévoient
des logements adaptables, et l'écrit au format de la couche « Gains CCU »
(data/gains-ccu-logements-adaptables.json, type "logements-adaptables").

Fichier distinct de data/gains-ccu.json, que remplissent les contributions
du public (scripts/integrate_submission.py) : relancer ce script ne touche
jamais à ces contributions.

Source : un classeur Excel tenu à la main à partir des ordres du jour et des
procès-verbaux du conseil d'arrondissement (une ligne par projet : adresse,
nombre de logements adaptables, note, numéro du dossier décisionnel GDD, lien
vers l'ordre du jour de la séance). Le classeur reste dans sources/ (non
publié) ; seuls les champs ci-dessous sont publiés.

Fidélité à la source :
- Le nombre de logements, la note et le numéro GDD sont repris tels quels.
  Une cellule vide reste vide (pas de calcul à partir d'un pourcentage).
- L'adresse affichée est celle du classeur, avec les seules corrections de
  ADRESSE_CORRECTIONS (trait d'union perdu au copier-coller du PDF, mot
  tronqué). L'adresse d'origine est gardée dans "adresseSource".
- La date de la séance est lue dans le nom du fichier de l'ordre du jour
  (…_ORDI_AAAA-MM-JJ_…).

Position : adresse cherchée dans le jeu de données ouvertes de la Ville
« Adresse ponctuelle » (CC BY 4.0) : même rue, même orientation (Est/Ouest) et
numéro civique compris dans la plage d'une adresse, dans les limites du
Plateau-Mont-Royal. Pour une adresse à plusieurs numéros ou bâtiments, on
cherche le premier (GEOCODE_REQUETES). Si le numéro n'existe pas dans le jeu
(lot vacant, bâtiment à construire), on prend le numéro existant le plus
proche du même côté de la rue, à 20 numéros au plus, et la fiche est marquée
"positionApproximative". Une adresse introuvable fait échouer
le script : ajouter alors sa position dans POSITIONS_MANUELLES. Le jeu (36 Mo)
est téléchargé dans sources/ (non publié) s'il n'y est pas déjà.

Usage :
    python3 scripts/import_logements_adaptables.py [sources/fichier.xlsx]
```

- `ADRESSE_CORRECTIONS = {` : Corrections d'adresse (affichage et géocodage). Clé : texte exact du classeur.
- `GEOCODE_REQUETES = {` : Adresse cherchée quand le texte compte plusieurs bâtiments ou numéros : on vise le premier. Clé : adresse corrigée.
- `POSITIONS_MANUELLES = {}` : Positions saisies à la main, si l'adresse est introuvable. Clé : adresse corrigée.
- `lire_xlsx()` : Première feuille du classeur → liste de dicts (en-têtes de la ligne 1). Bibliothèque standard seulement. Les liens hypertextes priment sur le texte de la cellule (le texte affiché peut être raccourci).
- `analyser_adresse()` : « 501-507, avenue Duluth Est » → (501, "avenue", "duluth", "E"). Le générique (rue, avenue…) est facultatif (ex. « 61 Rachel Ouest »).
- `nom = " ".join(reste)` : Le jeu de la Ville met « du », « de l' »… dans une colonne à part (LIEN).
- `geocoder()` : Position de l'adresse : la plage la plus étroite qui contient le numéro, du même côté de la rue (même parité). Si le numéro n'existe pas (ex. lot vacant, bâtiment à construire), le numéro existant le plus proche du même côté, à 20 numéros au plus : la position est alors marquée approximative. Retourne (lat, lng, texte de l'adresse trouvée, approximative) ou None.
- `logement = {` : Champs du format « Gains CCU » (README), plus logementsAdaptables, gdd, positionApproximative et adresseSource, propres à cet import.

## `scripts/import_logements_omhm.py`

```text
Importe, depuis le répertoire des habitations de l'Office municipal
d'habitation de Montréal (OMHM), les immeubles de Montréal qui comptent des
unités adaptées, et les écrit au format utilisé par l'app
(data/logements-omhm.json).

Les fiches de l'OMHM n'ont pas de coordonnées : on les prend dans le jeu de
données ouvertes de la Ville "Logements hors marché", par nom de projet (ce
jeu donne aussi l'arrondissement de chaque projet).

Les logements saisis à la main restent dans data/logements.json ; ce
fichier-ci est régénéré à chaque import.

Usage: python3 scripts/import_logements_omhm.py
```

- `req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"` : donnees.montreal.ca refuse les requêtes sans User-Agent de navigateur.
- `items = re.findall(r'<div class="field__item">(.*?)</div>', field_bloc` : Une fiche regroupe parfois plusieurs adresses séparées par des <br>.
- `project = normalize(re.sub(r"^Habitations\s+", "", building["name"]))` : "Habitations Drolet A et B" correspond au projet "Drolet A et B".
- `target = normalize(building["elevators"] or " ".join(building["address` : Les unités adaptées sont presque toujours dans la tour avec ascenseurs : on vise cette adresse si la fiche la donne, sinon la première adresse.
- `return re.sub(r"(\d+)cc", r"\1 ch.", unit.split(",")[0]).replace(" x "` : "7 x 1cc, unités adaptées" -> "7 × 1 ch."
- `notes = [` : Le nombre d'unités adaptées est un champ à part (mis en évidence dans le popup), plus une phrase des notes.

## `scripts/import_places_handicapes.py`

```text
Importe les places de stationnement et les débarcadères réservés aux
personnes handicapées de Montréal, depuis deux sources ouvertes, et les
écrit au format utilisé par l'app (data/places-handicapes.json) :

- Agence de mobilité durable (AMD) : places tarifées réservées (Places.csv,
  sGenre = HANDICAPÉ). Le fichier n'indique pas l'arrondissement : on le
  détermine en testant chacune des places contre les limites officielles de
  chacun des 19 arrondissements. Une place qui ne tombe dans aucun (ex :
  dans une ville liée comme Westmount) est ignorée.
- Ville de Montréal, "Signalisation (stationnement sur rue)" : panneaux
  "réservé handicapés" et "débarcadère réservé handicapés", un point par
  poteau, avec son arrondissement (NOM_ARROND). Un poteau à moins de
  DEDUP_METRES d'une place de l'AMD désigne la même place : son panneau est
  ajouté aux notes de la place de l'AMD.

Les places saisies à la main restent dans data/stationnements.json et
data/debarcaderes.json ; ce fichier-ci est régénéré à chaque import.

Usage: python3 scripts/import_places_handicapes.py
```

- `LIMITES_URL = (` : Version en latitude/longitude (la version "-nad83" est en coordonnées projetées).
- `EXCLUDED_TERMS = ("EXCEPT", "PASSAGE", "PRE-SIGNAL")` : Panneaux qui mentionnent les personnes handicapées sans réserver de place (ex. "PASSAGE D'HANDICAPES", "\P EXCEPTE HANDICAPES 10h-16h").
- `req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"` : Le portail donnees.montreal.ca refuse les requêtes sans User-Agent de navigateur (redirige vers une URL signée Google Cloud Storage).
- `fetch_arrondissement_polygons()` : {slug: polygones} pour chacun des 19 arrondissements (les villes liées, ex : Westmount, Mont-Royal, sont exclues : TYPE != "Arrondissement").
- `if row["nTarifHoraire"]:` : nTarifHoraire est vide pour certains types d'exploitation (ex : "Parcojour Payez-Partez"), où le tarif n'est pas un taux horaire fixe.
- `"address": f"Terrain {row['sNomRue']}, Montréal" if hors_rue else f"{r` : sNomRue est le nom seul, sans générique (ex. "Parc", "Mont-Royal").
- `return " ".join(description.replace("\\P", "P").split())` : "\P" désigne le pictogramme P (stationnement) sur le panneau.

## `scripts/import_stations_transport.py`

```text
Importe les stations de métro (STM) et du REM accessibles en fauteuil roulant,
depuis les GTFS officiels, et les écrit au format utilisé par l'app
(data/stations-transport.json).

Sources :
- STM : https://www.stm.info/sites/default/files/gtfs/gtfs_stm.zip
- REM : GTFS publié sur le catalogue de l'ARTM, jeu « Offres de service
  planifié du Réseau express métropolitain » (licence CC BY 4.0).

Les données sont reprises telles que publiées (voir REDACTION / « manipuler
le moins possible ») :
- une station est retenue si sa station mère (location_type=1) a
  wheelchair_boarding=1 ; toutes les villes sont gardées (ex : Brossard,
  Deux-Montagnes, Laval), avec un arrondissement seulement si la station est
  dans un des 19 arrondissements de Montréal ;
- nom : celui des quais (location_type=0), en casse normale (« Station
  Berri-UQAM »), plutôt que celui de la station mère, en majuscules chez la
  STM (« STATION BERRI-UQAM ») ;
- lignes : déduites de stop_times (lignes qui s'arrêtent à un quai de la
  station), avec l'accessibilité du quai de chaque ligne (wheelchair_boarding
  du quai) ;
- accès : noms des entrées (location_type=2) marquées accessibles, tels quels ;
- lien : stop_url des quais (fiche de la station), quand le GTFS en donne un.

Usage : python3 scripts/import_stations_transport.py
```

- `RAIL_ROUTE_TYPES = {"0", "1"}` : route_type GTFS : 0 = tramway / métro léger (REM), 1 = métro
- `routes_by_platform = {}` : Lignes qui s'arrêtent à chaque quai
- `continue` : station mère sans service ferroviaire dans ce GTFS
- `add_metro_non_accessible()` : Station du REM qui porte exactement le même nom qu'une station de métro non accessible (ex : Édouard-Montpetit) : ajoute à son popup les lignes de métro, avec l'accessibilité de leur quai telle que publiée par la STM, et le lien vers la fiche STM. Les stations de métro accessibles (ex : McGill) ont déjà leur propre marqueur.

## `scripts/integrate_submission.py`

```text
Intègre une soumission publique créée via un des gabarits d'issue GitHub
(« Ajouter un commerce accessible », « Ajouter un bâtiment municipal
accessible », « Ajouter un débarcadère accessible », « Ajouter un
stationnement accessible (gratuit) », ou « Mettre à jour un item
existant »). La catégorie et l'action (ajout ou mise à jour) sont
déterminées à partir des labels appliqués à l'issue par le gabarit.

Appelé par le workflow .github/workflows/integrer-soumission.yml quand le
label d'approbation `pret-a-publier` est ajouté sur une issue. Pas destiné
à un usage manuel.

Variables d'environnement attendues :
  ISSUE_BODY    corps markdown de l'issue (rendu des réponses au gabarit)
  ISSUE_NUMBER  numéro de l'issue
  ISSUE_LABELS  labels de l'issue, séparés par des virgules
  ERROR_FILE    chemin où écrire un message d'erreur lisible en cas d'échec
```

- `CATEGORIES_PAR_NOM = {"commerces", "batiments-municipaux", "toilettes"` : Catégories dont l'item est identifié par son champ "name" (plutôt que "description").
- `CATEGORIES_NOTES_SOUS_ACCESSIBILITY = {"commerces", "batiments-municip` : Catégories dont les notes libres sont sous accessibility.notes (plutôt qu'au niveau racine).
- `"Stationnement accessible (gratuit)": "stationnements",` : Anciens libellés du formulaire, pour les issues ouvertes avant novembre 2026
- `parse_issue_body()` : Découpe le corps markdown d'une issue-form en {libellé: valeur}.
- `url_https_ou_vide()` : Lien soumis par le public : uniquement une adresse https:// complète, sans espace ni guillemet (sinon l'intégration échoue avec un message clair). Le site échappe aussi les liens à l'affichage (safeUrl() dans js/app.js) : double garde.
- `extraire_images()` : Retourne une liste de (description, url) dans l'ordre d'apparition, à partir des images glissées-déposées (markdown) ou collées (HTML).
- `parser_trace()` : Convertit le texte du champ « Tracé du sentier » (une paire latitude,longitude par ligne) en liste de [lat, lng].
- `item.setdefault("accessibility", {}).setdefault("autre", []).append(no` : Les notes d'un bâtiment sont scindées en ascenseur/équipements/autre (voir ajouter_batiment) : une mise à jour s'ajoute à "autre" plutôt que d'écraser ce découpage.

## `scripts/montreal_arrondissements.py`

```text
Normalisation des noms d'arrondissement de Montréal vers les mêmes slugs que
le filtre de la carte (voir le <select id="arrondissement-filter"> de
index.html et itemArrondissement() dans js/app.js). Les jeux de données
ouvertes de la Ville n'utilisent pas tous exactement la même graphie (espaces
ou non autour des traits d'union, trait d'union simple vs demi-cadratin « – »)
: slug_arrondissement() les ramène à une forme canonique commune avant de
comparer, plutôt que de maintenir une table de correspondance par jeu de
données.

Utilisé par import_logements_omhm.py et import_places_handicapes.py pour
étiqueter chaque item importé avec son arrondissement, pour le filtre de la
carte.
```

- `ARRONDISSEMENT_SLUGS = {` : Les 19 arrondissements de Montréal (hors villes liées, ex : Westmount, Mont-Royal, qui ne sont pas couvertes par la carte).
- `slug_arrondissement()` : Normalise un nom d'arrondissement (ex : NOM_ARROND, arrondvill, ou NOM du jeu des limites administratives) vers son slug. Retourne None si le nom est vide ou ne correspond à aucun des 19 arrondissements (ex : une ville liée, absente de la carte).

## `scripts/valider_donnees.py`

```text
Vérifie les fichiers de données régénérés par les scripts d'import avant que
le robot mensuel (.github/workflows/mise-a-jour-donnees.yml) les publie.

Pour chaque fichier : le JSON se lit, chaque liste attendue est non vide, et
elle n'a pas perdu plus de la moitié de ses éléments par rapport à la version
commitée (HEAD). Une source qui renvoie une réponse tronquée ou vide ne doit
pas effacer les données de la carte.

Usage : python3 scripts/valider_donnees.py [fichier.json ...]
        (sans argument : tous les fichiers ci-dessous)
Code de sortie 1 si un fichier échoue.
```

- `CHECKS = {` : fichier → listes à contrôler (None : les clés de premier niveau elles-mêmes)
- `MIN_POUR_COMPARER = 20` : En dessous de ce nombre d'éléments, une baisse de moitié peut être réelle (ex : 5 débarcadères) : on vérifie seulement que la liste n'est pas vide.
- `return None` : fichier nouveau : rien à comparer
