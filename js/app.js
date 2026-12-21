const LEVEL_LABELS = {
  accessible: "Accessible",
  partiellement: "Partiellement accessible",
  "non-accessible": "Non accessible",
  inconnu: "Inconnu",
};

const LEVEL_COLORS = {
  accessible: "#2563eb",
  partiellement: "#f59e0b",
  "non-accessible": "#e11d48",
  inconnu: "#64748b",
};

function svgIcon(paths) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

const ICONS = {
  commerce: svgIcon('<path d="M5 8h14l-1.2 12H6.2L5 8Z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>'),
  logement: svgIcon('<path d="M3.5 11 12 4l8.5 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>'),
  stationnement: svgIcon('<path d="M8 20V4h5.5a4.5 4.5 0 0 1 0 9H8"/>'),
  stationnementPayant: svgIcon('<path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>'),
  debarcadere: svgIcon('<circle cx="11" cy="4" r="1.8" fill="#fff" stroke="none"/><path d="M11 7.5v6h5l2.5 5"/><path d="M11 10h4.5"/><path d="M8 11a5.5 5.5 0 1 0 7.5 6.5"/>'),
  batiment: svgIcon('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 20h14"/><path d="M6.5 11v6M10 11v6M14 11v6M17.5 11v6"/>'),
  feu: svgIcon('<path d="M4 9.5h3l5-4v13l-5-4H4z" fill="#fff"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>'),
  toilette: svgIcon('<path d="M8 3h8v4H8z"/><path d="M6 9a6 6 0 0 1 12 0c0 4-1.5 11-1.5 11h-9S6 13 6 9Z"/>'),
  gainCcu: svgIcon('<path d="M5 12.5l4.5 5L19 6"/>'),
  terrasse: svgIcon('<path d="M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9Z"/><path d="M12 12v8"/><path d="M9 20h6"/>'),
  sentier: svgIcon('<path d="M4 19c3-1 2-5 5-6s2 4 5 2 2-5 5-5"/>'),
  metro: svgIcon('<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14"/><path d="M8 21l2-4M16 21l-2-4"/><circle cx="9" cy="14" r=".6" fill="#fff"/><circle cx="15" cy="14" r=".6" fill="#fff"/>'),
  rem: svgIcon('<path d="M7 3h10l2 10H5L7 3Z"/><path d="M5 13v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3"/><path d="M8 21l2-4M16 21l-2-4"/><path d="M12 3v10"/>'),
};

const CATEGORY_LABELS = {
  cafe: "Café",
  bar: "Bar",
  restaurant: "Restaurant",
  commerce: "Commerce",
  friperie: "Friperie",
  sante: "Santé",
  culture: "Culture",
  autre: "Autre",
};

const ENTREE_LABELS = {
  "plain-pied": "Plain-pied",
  rampe: "Rampe",
  marche: "Marche(s)",
  inconnu: "Inconnu",
};

const LOGEMENT_TYPE_LABELS = {
  locatif: "Locatif",
  condo: "Condo",
  residence: "Résidence",
  hlm: "HLM (OMHM)",
};

const STATIONNEMENT_TYPE_LABELS = {
  "sur-rue": "Sur rue",
  "hors-rue": "Hors rue",
};

const BATIMENT_CATEGORY_LABELS = {
  piscine: "Piscine",
  bibliotheque: "Bibliothèque",
  parc: "Parc",
  arena: "Aréna",
  "centre-sportif": "Centre sportif",
  autre: "Autre",
};

const TOILETTE_CATEGORY_LABELS = {
  parc: "Parc",
  bibliotheque: "Bibliothèque",
  "centre-communautaire": "Centre communautaire",
  commerce: "Commerce",
  "edifice-municipal": "Édifice municipal",
  piscine: "Piscine",
  arena: "Aréna",
  "centre-sportif": "Centre sportif",
  autre: "Autre",
};

const GAIN_TYPE_LABELS = {
  "logements-adaptables": "Logements adaptables",
  "acces-rampe": "Accès / rampe",
  stationnement: "Stationnement",
  toilettes: "Toilettes",
  autre: "Autre",
};

const DEFAULT_ARRONDISSEMENT = "le-plateau-mont-royal";

const FEUX_SONORES_ARRONDISSEMENT_SLUG = {
  "Plateau Mont-Royal": "le-plateau-mont-royal",
  "Côte-des-Neiges - Notre-Dame-de-Grâce": "cote-des-neiges-notre-dame-de-grace",
  "Ville-Marie": "ville-marie",
  "Rosemont - Petite-Patrie": "rosemont-la-petite-patrie",
  "Villeray - Saint-Michel - Parc-Extension": "villeray-saint-michel-parc-extension",
  "Ahuntsic - Cartierville": "ahuntsic-cartierville",
  "Mercier - Hochelaga - Maisonneuve": "mercier-hochelaga-maisonneuve",
  "Sud-Ouest": "le-sud-ouest",
  "Montréal-Nord": "montreal-nord",
  "Rivières-des-Prairies - Pointe-aux-Trembles": "riviere-des-prairies-pointe-aux-trembles",
  "Saint-Léonard": "saint-leonard",
  Anjou: "anjou",
  "Saint-Laurent": "saint-laurent",
  Verdun: "verdun",
  Lachine: "lachine",
  Outremont: "outremont",
  LaSalle: "lasalle",
  "Pierrefonds - Roxboro": "pierrefonds-roxboro",
};

function itemArrondissement(config, item) {
  return config.getArrondissement ? config.getArrondissement(item) : DEFAULT_ARRONDISSEMENT;
}

function levelClass(level) {
  return LEVEL_LABELS[level] ? level : "inconnu";
}

const BOOL_STRING_LABELS = {
  "non-verifie": "Non vérifié lors de la visite",
};

function boolLabel(value) {
  if (value === true) return "Oui";
  if (value === false) return "Non";
  if (typeof value === "string" && value) return BOOL_STRING_LABELS[value] || value;
  return null;
}

const NEW_TAB = `<span class="sr-only"> (s'ouvre dans un nouvel onglet)</span>`;

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

function safeUrl(url) {
  if (typeof url !== "string" || !url.trim()) return "";
  const u = url.trim();
  if (/^https?:\/\//i.test(u)) return esc(u);
  if (!/^[a-z][a-z0-9+.-]*:/i.test(u) && !u.startsWith("//")) return esc(u);
  return "";
}

function fieldHtml(label, html) {
  if (html === undefined || html === null || html === "") return "";
  return `<div class="popup-field"><span class="popup-field-label">${label}</span>${html}</div>`;
}

function field(label, value) {
  if (value === undefined || value === null || value === "") return "";
  return fieldHtml(label, esc(value));
}

function bulletFieldHtml(label, items) {
  if (!items?.length) return "";
  return `<div class="popup-field"><span class="popup-field-label">${label}</span><ul class="popup-bullets">${items.map((item) => `<li>${item}</li>`).join("")}</ul></div>`;
}

function bulletField(label, items) {
  return bulletFieldHtml(label, (items || []).map(esc));
}

function linkHtml(url, text) {
  const href = safeUrl(url);
  return href ? `<a href="${href}" target="_blank" rel="noopener">${esc(text)}${NEW_TAB}</a>` : "";
}

function sourceField(source) {
  return fieldHtml("Source", linkHtml(source?.url, source?.name || "Voir la fiche"));
}

function reviewBlock(text, reviewer, url) {
  if (!text) return "";
  const link = linkHtml(url, "Voir l'avis sur Google Maps");
  const reviewerLabel = reviewer === "Promo-Accès"
    ? `<a class="review-source-link" href="https://promo-acces.com" target="_blank" rel="noopener">Promo-Accès${NEW_TAB}</a>`
    : esc(reviewer);
  return `<div class="review">"${esc(text)}"${reviewer ? ` — ${reviewerLabel}` : ""}${link ? ` ${link}` : ""}</div>`;
}

function imagesGallery(images) {
  const figures = (images || []).filter((img) => safeUrl(img.image)).map(
    (img) => `
      <figure class="popup-image">
        <img src="${safeUrl(img.image)}" alt="${esc(img.description)}" loading="lazy">
        ${img.description ? `<figcaption>${esc(img.description)}</figcaption>` : ""}
      </figure>
    `
  ).join("");
  return figures ? `<div class="popup-images">${figures}</div>` : "";
}

function toiletteSection(toilette) {
  if (!toilette) return "";
  const level = levelClass(toilette.level);
  return `
    <div class="popup-subsection">
      <div class="popup-subsection-header">
        <span class="popup-subsection-title">Toilette</span>
        <span class="badge ${level}">${LEVEL_LABELS[level]}</span>
      </div>
      <p class="popup-subsection-notes">${esc(toilette.notes)}</p>
    </div>
  `;
}

function commercePopup(c) {
  const level = levelClass(c.accessibility?.level);
  const a = c.accessibility || {};
  return `
    <div class="popup-content">
      <h3>${esc(c.name)}</h3>
      <div class="popup-address">${esc(c.address)}</div>
      <span class="badge ${level}">${LEVEL_LABELS[level]}</span>
      ${field("Catégorie", CATEGORY_LABELS[c.category] || c.category)}
      ${field("Entrée", ENTREE_LABELS[a.entree] || a.entree)}
      ${field("Porte automatique", boolLabel(a.porteAutomatique))}
      ${field("Animaux d'assistance", boolLabel(a.animauxAssistance))}
      ${field("Mains courantes", boolLabel(a.mainsCourantes))}
      ${field("Étages", a.etages)}
      ${field("Ascenseur / monte-charge", boolLabel(a.ascenseur))}
      ${field("Salle d'essayage accessible", boolLabel(a.salleEssayage))}
      ${field("Mobilier amovible", boolLabel(a.mobilierAmovible))}
      ${field("Terrasse accessible", boolLabel(a.terrasseAccessible))}
      ${field("Terminal de paiement", a.terminalPaiement)}
      ${field("Menu numérique", boolLabel(a.menuNumerique))}
      ${field("Assistance auditive", boolLabel(a.assistanceAuditive))}
      ${field("Toilettes accessibles", boolLabel(a.toilettes))}
      ${field("Stationnement", boolLabel(a.stationnement))}
      ${bulletField("Autres caractéristiques", a.caracteristiques)}
      ${field("Notes", a.notes)}
      ${reviewBlock(c.source?.reviewText, c.source?.reviewer, null)}
      ${imagesGallery(c.images)}
    </div>
  `;
}

function terrassePopup(t) {
  const level = levelClass(t.accessibility?.level);
  const a = t.accessibility || {};
  return `
    <div class="popup-content">
      <h3>${esc(t.name)}</h3>
      <div class="popup-address">${esc(t.address)}</div>
      <span class="badge ${level}">${LEVEL_LABELS[level]}</span>
      ${field("Notes", a.notes)}
      ${sourceField(t.source)}
      ${reviewBlock(t.source?.reviewText, t.source?.reviewer, t.source?.reviewUrl)}
      ${imagesGallery(t.images)}
    </div>
  `;
}

function highlightHtml(n, adjectif, details) {
  if (!Number.isFinite(n) || n <= 0) return "";
  const s = n > 1 ? "s" : "";
  return `
    <div class="popup-highlight">
      <span class="popup-highlight-number">${esc(n)}</span>
      <span class="popup-highlight-text">
        <strong>logement${s} ${adjectif}${s}</strong>
        ${details ? `<span>${details}</span>` : ""}
      </span>
    </div>
  `;
}

function adaptesHighlight(a) {
  const details = [
    Number.isFinite(a.totalLogements) ? `sur ${a.totalLogements} logements` : "",
    a.repartitionAdaptees?.length ? esc(a.repartitionAdaptees.join(", ")) : "",
  ].filter(Boolean).join(" · ");
  return highlightHtml(a.unitesAdaptees, "adapté", details);
}

function dateLongue(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || "")) return iso || null;
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("fr-CA", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

function logementPopup(l) {
  const level = levelClass(l.accessibility?.level);
  const a = l.accessibility || {};
  return `
    <div class="popup-content">
      <h3>${esc(l.name)}</h3>
      <div class="popup-address">${esc(l.address)}</div>
      <span class="badge ${level}">${LEVEL_LABELS[level]}</span>
      ${adaptesHighlight(a)}
      ${field("Type", LOGEMENT_TYPE_LABELS[l.type] || l.type)}
      ${field("Entrée", ENTREE_LABELS[a.entree] || a.entree)}
      ${field("Ascenseur", boolLabel(a.ascenseur))}
      ${field("Notes", a.notes)}
      ${sourceField(l.source)}
      ${reviewBlock(l.source?.reviewText, l.source?.reviewer, l.source?.reviewUrl)}
    </div>
  `;
}

function stationnementPopup(s) {
  return `
    <div class="popup-content">
      <h3>${esc(s.description)}</h3>
      ${s.address ? `<div class="popup-address">${esc(s.address)}</div>` : ""}
      ${field("Type", STATIONNEMENT_TYPE_LABELS[s.type] || s.type)}
      ${field("Notes", s.notes)}
      ${streetViewField(s.lat, s.lng)}
      ${sourceField(s.source)}
      ${reviewBlock(s.source?.reviewText, s.source?.reviewer, s.source?.reviewUrl)}
      ${imagesGallery(s.images)}
    </div>
  `;
}

function debarcaderePopup(d) {
  return `
    <div class="popup-content">
      <h3>${esc(d.description)}</h3>
      ${d.address ? `<div class="popup-address">${esc(d.address)}</div>` : ""}
      ${field("Notes", d.notes)}
      ${streetViewField(d.lat, d.lng)}
      ${sourceField(d.source)}
      ${reviewBlock(d.source?.reviewText, d.source?.reviewer, d.source?.reviewUrl)}
      ${imagesGallery(d.images)}
    </div>
  `;
}

function streetViewField(lat, lng) {
  if (lat == null || lng == null) return "";
  const url = `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${lat},${lng}`;
  return fieldHtml("Street View", linkHtml(url, "Voir sur Google Maps"));
}

function batimentPopup(e) {
  const level = levelClass(e.accessibility?.level);
  const a = e.accessibility || {};
  return `
    <div class="popup-content">
      <h3>${esc(e.name)}</h3>
      <div class="popup-address">${esc(e.address)}</div>
      <span class="badge ${level}">${LEVEL_LABELS[level]}</span>
      ${field("Catégorie", BATIMENT_CATEGORY_LABELS[e.category] || e.category)}
      ${field("Ascenseur", a.ascenseur)}
      ${bulletField("Équipements", a.equipements)}
      ${bulletField("Autre", a.autre)}
      ${sourceField(e.source)}
      ${reviewBlock(e.source?.reviewText, e.source?.reviewer, e.source?.reviewUrl)}
      ${toiletteSection(e.toilette)}
      ${imagesGallery(e.images)}
    </div>
  `;
}

function toilettePopup(t) {
  const level = levelClass(t.accessibility?.level);
  const a = t.accessibility || {};
  return `
    <div class="popup-content">
      <h3>${esc(t.name)}</h3>
      <div class="popup-address">${esc(t.address)}</div>
      <span class="badge ${level}">${LEVEL_LABELS[level]}</span>
      ${field("Catégorie", TOILETTE_CATEGORY_LABELS[t.category] || t.category)}
      ${field("Horaire", t.horaire)}
      ${field("Notes", a.notes)}
      ${sourceField(t.source)}
      ${reviewBlock(t.source?.reviewText, t.source?.reviewer, t.source?.reviewUrl)}
      ${imagesGallery(t.images)}
    </div>
  `;
}

const SENTIER_LARGEUR_LABELS = {
  large: "Large",
  mince: "Mince",
};

function sentierPopup(s) {
  return `
    <div class="popup-content">
      <h3>${esc(s.name)}</h3>
      ${s.park ? `<div class="popup-address">${esc(s.park)}</div>` : ""}
      ${field("Largeur", SENTIER_LARGEUR_LABELS[s.largeur] || s.largeur)}
      ${field("Longueur", typeof s.longueur === "number" ? `${s.longueur} m` : null)}
      ${field("Notes", s.notes)}
      ${sourceField(s.source)}
      ${imagesGallery(s.images)}
    </div>
  `;
}

function gainLogement(g) {
  return g.secteur ? g.secteur === "logement" : g.type === "logements-adaptables";
}

function gainPopup(g) {
  const notes = g.notes ? esc(g.notes).replace(/\n/g, "<br>") : "";
  const position = g.positionApproximative ? "Approximative : numéro civique absent du registre des adresses de la Ville, marqueur placé au numéro voisin" : null;
  return `
    <div class="popup-content">
      <h3>${esc(g.description)}</h3>
      ${g.address ? `<div class="popup-address">${esc(g.address)}</div>` : ""}
      ${highlightHtml(g.logementsAdaptables, "adaptable", "prévus au projet")}
      ${field("Type de gain", GAIN_TYPE_LABELS[g.type] || g.type)}
      ${field(g.gdd ? "Séance du conseil" : "Date", dateLongue(g.date))}
      ${field("Dossier décisionnel (GDD)", g.gdd)}
      ${fieldHtml("Notes", notes)}
      ${field("Position", position)}
      ${sourceField(g.source)}
      ${imagesGallery(g.images)}
    </div>
  `;
}

const STATION_SOURCES = {
  Métro: { name: "STM", url: "https://www.stm.info/a-propos/documents-donnees/donnees-ouvertes" },
  REM: { name: "REM (données de l'ARTM)", url: "https://donnees.artm.quebec/catalogue/dataset/offres-de-service-planifie-du-reseau-express-metropolitain" },
};

function stationPopup(s) {
  const lignes = (s.lignes || []).map((l) => {
    const dot = /^#[0-9a-f]{6}$/i.test(l.couleur || "") ? `<span class="popup-line-dot" style="background:${l.couleur}"></span>` : "";
    const quai = l.quaiAccessible ? "" : ` <strong class="popup-warning">· quai non accessible</strong>`;
    return `${dot}${esc(l.nom)}${quai}`;
  });
  const fiche = fieldHtml("Fiche", linkHtml(s.url, `Fiche de la station (${s.reseau === "Métro" ? "STM" : "REM"})`));
  const ficheMetro = fieldHtml("Métro", linkHtml(s.ficheMetro, "Fiche de la station de métro (STM)"));
  return `
    <div class="popup-content">
      <h3>${esc(s.name)}</h3>
      <div class="popup-address">${s.reseau === "Métro" ? "Métro de Montréal (STM)" : "Réseau express métropolitain (REM)"}</div>
      <span class="badge accessible">${LEVEL_LABELS.accessible}</span>
      ${bulletFieldHtml("Lignes", lignes)}
      ${bulletField("Accès accessibles", s.accesAccessibles)}
      ${fiche}
      ${ficheMetro}
      ${sourceField(STATION_SOURCES[s.reseau])}
      ${s.ficheMetro ? sourceField(STATION_SOURCES["Métro"]) : ""}
    </div>
  `;
}

function feuSonorePopup(f) {
  return `
    <div class="popup-content">
      <h3>${esc(f.intersection)}</h3>
      ${field("Arrondissement", f.arrondissement)}
      ${field("Type", f.statut)}
    </div>
  `;
}

function externalLink(url, text) {
  return `<a href="${url}" target="_blank" rel="noopener">${text}${NEW_TAB}</a>`;
}

const ISSUE_URL = "https://github.com/gabfortin/carte-au/issues/new?template=";

const LAYER_INFO = {
  commerces: {
    about: "Commerces, cafés, restaurants, bars et lieux culturels dont l'accessibilité a été évaluée lors d'une visite sur place.",
    data: [
      "Niveau d'accessibilité, indiqué par la pastille de couleur du marqueur",
      "Entrée (plain-pied, rampe ou marches), porte automatique, ascenseur, mains courantes",
      "Toilettes, terrasse, salle d'essayage, terminal de paiement, menu numérique, assistance auditive",
      "Extrait de l'avis et photos, lorsque disponibles",
    ],
    process: `Chaque fiche reprend un avis d'accessibilité de Promo-Accès, mandaté par l'arrondissement du Plateau-Mont-Royal pour visiter les commerces de la rue Saint-Denis, du boulevard Saint-Laurent et de l'avenue du Mont-Royal. Le texte de l'avis est repris tel quel, avec la cote et les caractéristiques notées lors de la visite. Quelques avis viennent de ${externalLink("https://www.google.com/maps/contrib/100918280676331873494", "Promo-Accès sur Google Maps")}. Un point que l'avis ne mentionne pas est laissé vide.`,
    template: "ajouter-commerce.yml",
  },
  terrasses: {
    about: "Terrasses commerciales dont l'accessibilité a été inspectée.",
    data: [
      "Niveau d'accessibilité, indiqué par la pastille de couleur du marqueur",
      "Notes d'inspection (accès, largeur de passage, mobilier)",
      "Photos, lorsque disponibles",
    ],
    process: "Saisie à la main à partir des inspections de terrasses de l'arrondissement.",
    template: "ajouter-terrasse.yml",
  },
  logements: {
    about: "Immeubles de l'Office municipal d'habitation de Montréal (OMHM) qui comptent des logements adaptés aux personnes à mobilité réduite.",
    data: [
      "Nombre d'unités adaptées et nombre total de logements",
      "Taille des logements, clientèle visée, ascenseur",
      "Conditions d'admissibilité, pour les HLM",
    ],
    process: `Les HLM proviennent du ${externalLink("https://www.omhm.qc.ca/fr/habitations", "répertoire des habitations de l'OMHM")}, qui indique les unités adaptées ; leur position et leur arrondissement viennent du jeu « ${externalLink("https://donnees.montreal.ca/dataset/logements-sociaux", "Logements hors marché")} » de la Ville. Le jeu couvre tout Montréal. L'import est automatisé et d'autres logements peuvent être ajoutés à la main. Aucun registre des logements accessibles du marché privé n'existe : la liste n'est pas complète.`,
  },
  "batiments-municipaux": {
    about: "Piscines, arénas, bibliothèques, centres sportifs et autres bâtiments de la Ville et de l'arrondissement.",
    data: [
      "Niveau d'accessibilité, indiqué par la pastille de couleur du marqueur",
      "Ascenseur, équipements adaptés (ex : lève-personne, lugiglace) et autres aménagements (rampe, entrée accessible, stationnement, toilettes)",
      "Section distincte sur la toilette, lorsque l'information vient d'une autre source",
      "Lien vers la fiche du lieu",
    ],
    process: `Saisie à la main à partir des fiches des lieux sur ${externalLink("https://montreal.ca/lieux", "montreal.ca")}.`,
    template: "ajouter-batiment-municipal.yml",
  },
  toilettes: {
    about: "Toilettes accessibles au public dans les parcs, bibliothèques, piscines, édifices municipaux et commerces.",
    data: [
      "Niveau d'accessibilité, indiqué par la pastille de couleur du marqueur",
      "Aménagements observés : entrée, seuils, barres d'appui, table à langer",
      "Horaire ou fermeture saisonnière",
    ],
    process: "Saisie à la main à partir d'observations faites sur place. Les notes décrivent l'état au moment de la visite (par exemple, un ascenseur en panne). Les toilettes relevées comme non accessibles ne sont pas affichées.",
    template: "ajouter-toilette.yml",
  },
  "sentiers-deneiges": {
    about: "Sentiers de parc que l'arrondissement déneige en hiver, pour permettre les déplacements à pied ou en fauteuil roulant.",
    data: [
      "Tracé du sentier déneigé",
      "Parc concerné et notes (largeur, pente, zones à surveiller)",
      "Photos, lorsque disponibles",
    ],
    process: "Saisie à la main à partir des parcours de déneigement communiqués par l'arrondissement.",
    template: "ajouter-sentier-deneige.yml",
  },
  stationnements: {
    about: "Places de stationnement gratuites réservées aux détenteurs d'une vignette pour personnes handicapées, accessibles au public, sur rue ou hors rue.",
    data: ["Emplacement et type (sur rue ou hors rue)", "Horaire de la réservation", "Lien Street View pour voir l'aménagement sur place", "Notes et photos, lorsque disponibles"],
    process: `Zones de stationnement mobilité réduite relevées par l'arrondissement du Plateau (11 septembre 2026), placées sur la carte grâce aux poteaux du jeu ${externalLink("https://donnees.montreal.ca/dataset/stationnement-sur-rue-signalisation-courant", "Signalisation (stationnement sur rue)")} de la Ville, et saisie à la main. Les autres zones relevées sont dans la catégorie des stationnements résidentiels. Les places réservées gratuites des autres arrondissements ne figurent dans aucun jeu de données ouvertes.`,
    template: "ajouter-stationnement.yml",
  },
  "stationnements-residentiels": {
    about: "Places de stationnement gratuites réservées aux détenteurs d'une vignette pour personnes handicapées, près de résidences.",
    data: ["Emplacement", "Horaire de la réservation", "Lien Street View pour voir l'aménagement sur place"],
    process: `Zones de stationnement mobilité réduite relevées par l'arrondissement du Plateau (11 septembre 2026), placées sur la carte grâce aux poteaux du jeu ${externalLink("https://donnees.montreal.ca/dataset/stationnement-sur-rue-signalisation-courant", "Signalisation (stationnement sur rue)")} de la Ville, sauf les places accessibles au public, qui ont leur propre catégorie.`,
  },
  "stationnements-payants": {
    about: "Places tarifées réservées aux détenteurs d'une vignette pour personnes handicapées.",
    data: ["Emplacement", "Tarif horaire", "Panneau de signalisation associé, s'il y a lieu"],
    process: `Import automatisé des ${externalLink("https://www.agencemobilitedurable.ca/fr/informations/donnees-ouvertes/description-des-donnees-disponibles", "données ouvertes de l'Agence de mobilité durable")} (licence CC-BY 4.0). Le jeu couvre tout Montréal. Un panneau « réservé handicapés » de la Ville à moins de 15 m d'une place y est jumelé.`,
  },
  debarcaderes: {
    about: "Zones d'arrêt réservées pour faire monter ou descendre une personne handicapée.",
    data: ["Emplacement et description", "Lien Street View pour voir l'aménagement sur place"],
    process: `Saisie à la main pour le Plateau, complétée par les panneaux « débarcadère réservé handicapés » du jeu ${externalLink("https://donnees.montreal.ca/dataset/stationnement-sur-rue-signalisation-courant", "Signalisation (stationnement sur rue)")} de la Ville, importés automatiquement pour tout Montréal.`,
    template: "ajouter-debarcadere.yml",
  },
  "feux-sonores": {
    about: "Intersections dont les feux pour piétons émettent un signal sonore, pour les personnes ayant une déficience visuelle.",
    data: ["Intersection et arrondissement", "Type d'installation (permanente ou temporaire)"],
    process: `Import automatisé des ${externalLink("https://donnees.montreal.ca/dataset/feux-malvoyants", "données ouvertes de la Ville de Montréal")}. Le jeu couvre toute la ville : les feux des arrondissements voisins sont aussi affichés.`,
  },
  "stations-metro": {
    about: "Stations de métro de la STM accessibles en fauteuil roulant (ascenseurs de la rue jusqu'aux quais), selon les données officielles de la STM.",
    data: ["Lignes desservies, et quai de chaque ligne s'il n'est pas accessible", "Entrées accessibles", "Lien vers la fiche de la station sur stm.info, qui donne l'état des ascenseurs"],
    process: `Import automatisé du ${externalLink("https://www.stm.info/a-propos/documents-donnees/donnees-ouvertes", "GTFS de la STM")} : stations, quais et entrées dont le champ « wheelchair_boarding » vaut 1 (accessible). Les noms sont ceux publiés par la STM. Toutes les stations accessibles sont affichées, y compris à Laval. Un ascenseur peut être en panne : vérifier la fiche de la station avant de partir.`,
  },
  "stations-rem": {
    about: "Stations du Réseau express métropolitain (REM) accessibles en fauteuil roulant, selon les données officielles du REM.",
    data: ["Antennes desservies", "Entrées accessibles"],
    process: `Import automatisé du ${externalLink("https://donnees.artm.quebec/catalogue/dataset/offres-de-service-planifie-du-reseau-express-metropolitain", "GTFS du REM")} publié par l'ARTM (licence CC BY 4.0) : stations et entrées dont le champ « wheelchair_boarding » vaut 1 (accessible). Toutes les stations sont affichées, y compris hors de Montréal (Brossard, Deux-Montagnes, etc.).`,
  },
  "gains-ccu-logement": {
    about: "Logements adaptables obtenus lors de l'étude de projets immobiliers par le comité consultatif d'urbanisme (CCU) et le conseil d'arrondissement. Un logement adaptable est conçu pour pouvoir être modifié facilement selon les besoins d'une personne à mobilité réduite.",
    data: [
      "Nombre de logements adaptables prévus, lorsqu'il est chiffré",
      "Note sur l'exigence (pourcentage, normes visées), telle que rédigée",
      "Date de la séance du conseil et numéro du dossier décisionnel (GDD)",
      "Lien vers l'ordre du jour de la séance",
    ],
    process: `Basé sur les séances du conseil d'arrondissement du Plateau-Mont-Royal de 2018 à 2026 : ordres du jour et procès-verbaux relus à la main ; le nombre et la note sont repris tels quels. Outre les logements adaptables, on y trouve d'autres gains pour des immeubles de logements (places de stationnement réservées, logement accessible). Ce sont des engagements : un projet peut ne pas être encore construit. Seuls les projets dérogatoires passent par le CCU et le conseil : la liste n'est pas complète. Position : jeu « ${externalLink("https://donnees.montreal.ca/dataset/adresses-ponctuelles", "Adresse ponctuelle")} » de la Ville (licence CC BY 4.0). Le nom de cette catégorie est provisoire.`,
    template: "ajouter-gain-ccu.yml",
  },
  "gains-ccu-commerce": {
    about: "Autres améliorations de l'accessibilité obtenues lors de l'étude de projets par le comité consultatif d'urbanisme (CCU) de l'arrondissement, par exemple une rampe d'accès ou des toilettes accessibles.",
    data: ["Description et type de gain", "Projet ou adresse concernés, date de la séance du conseil et numéro du dossier décisionnel (GDD)", "Extrait de l'ordre du jour, tel que rédigé (condition imposée au projet ou engagement)", "Lien vers l'ordre du jour de la séance"],
    process: "Basé sur les séances du conseil d'arrondissement du Plateau-Mont-Royal de 2018 à 2026 : dossiers d'urbanisme des ordres du jour relus à la main, puis saisie au fil des séances. Ce sont des conditions et des engagements : un projet peut ne pas être encore réalisé, et un projet de décembre 2026 peut encore changer avant son adoption. Seuls les projets dérogatoires passent par le conseil : la liste n'est pas complète. Le nom de cette catégorie est provisoire.",
    template: "ajouter-gain-ccu.yml",
  },

};

function layerInfoHtml(config) {
  const info = LAYER_INFO[config.key];
  const contribute = info.template
    ? `<p class="layer-info-contribute">Vous connaissez un lieu à ajouter ? ${externalLink(ISSUE_URL + info.template, "Proposer un ajout sur GitHub")} (compte requis).</p>`
    : "";
  return `
    <h3 id="layer-info-title">${config.label}</h3>
    <p>${info.about}</p>
    <h4>Données affichées</h4>
    <ul>${info.data.map((d) => `<li>${d}</li>`).join("")}</ul>
    <h4>Provenance et traitement</h4>
    <p>${info.process}</p>
    ${contribute}
  `;
}

const LAYER_CONFIG = [
  {
    key: "commerces",
    label: "Commerces Promo-Accès",
    group: "commerce",
    files: ["data/commerces.json", "data/commerces-promo-acces.json"],
    defaultVisible: true,
    color: ["#7dd3fc", "#0284c7"],
    icon: ICONS.commerce,
    getItems: (data) => data.commerces || [],
    getBadge: (item) => LEVEL_COLORS[levelClass(item.accessibility?.level)],
    getPopup: commercePopup,
  },
  {
    key: "terrasses",
    label: "Terrasses inspectées",
    group: "commerce",
    file: "data/terrasses.json",
    defaultVisible: true,
    color: ["#2dd4bf", "#0f766e"],
    icon: ICONS.terrasse,
    getItems: (data) => data.terrasses || [],
    getBadge: (item) => LEVEL_COLORS[levelClass(item.accessibility?.level)],
    getPopup: terrassePopup,
  },
  {
    key: "logements",
    label: "Logements OMHM",
    group: "logement",
    files: ["data/logements.json", "data/logements-omhm.json"],
    defaultVisible: true,
    color: ["#4ade80", "#15803d"],
    icon: ICONS.logement,
    getItems: (data) => data.logements || [],
    getArrondissement: (item) => item.arrondissement || DEFAULT_ARRONDISSEMENT,
    getPopup: logementPopup,
  },
  {
    key: "batiments-municipaux",
    label: "Bâtiments municipaux",
    file: "data/batiments-municipaux.json",
    defaultVisible: true,
    color: ["#c084fc", "#7016b0"],
    icon: ICONS.batiment,
    getItems: (data) => data.batiments || [],
    getBadge: (item) => LEVEL_COLORS[levelClass(item.accessibility?.level)],
    getPopup: batimentPopup,
  },
  {
    key: "toilettes",
    label: "Toilettes",
    file: "data/toilettes.json",
    defaultVisible: true,
    color: ["#a1a1aa", "#52525b"],
    icon: ICONS.toilette,
    getItems: (data) => (data.toilettes || []).filter((t) => t.accessibility?.level !== "non-accessible"),
    getBadge: (item) => LEVEL_COLORS[levelClass(item.accessibility?.level)],
    getPopup: toilettePopup,
  },
  {
    key: "sentiers-deneiges",
    label: "Sentiers déneigés",
    type: "line",
    file: "data/sentiers-deneiges.json",
    defaultVisible: true,
    color: ["#cbd5e1", "#334155"],
    icon: ICONS.sentier,
    getItems: (data) => data.sentiers || [],
    getPopup: sentierPopup,
  },
  {
    key: "stationnements",
    label: "Stationnements accessibles gratuits",
    group: "stationnement",
    file: "data/stationnements.json",
    defaultVisible: true,
    color: ["#3b82f6", "#1e3a8a"],
    icon: ICONS.stationnement,
    size: 28,
    getItems: (data) => (data.stationnements || []).filter((s) => s.public),
    getPopup: stationnementPopup,
  },
  {
    key: "stationnements-residentiels",
    label: "Stationnements accessibles gratuits résidentiels",
    group: "stationnement",
    file: "data/stationnements.json",
    defaultVisible: false,
    color: ["#3b82f6", "#1e3a8a"],
    icon: ICONS.stationnement,
    size: 28,
    getItems: (data) => (data.stationnements || []).filter((s) => !s.public),
    getPopup: stationnementPopup,
  },
  {
    key: "stationnements-payants",
    label: "Stationnements payants",
    group: "stationnement",
    file: "data/places-handicapes.json",
    defaultVisible: false,
    color: ["#3b82f6", "#1e3a8a"],
    icon: ICONS.stationnementPayant,
    size: 28,
    getItems: (data) => data.stationnements || [],
    getArrondissement: (item) => item.arrondissement || DEFAULT_ARRONDISSEMENT,
    getPopup: stationnementPopup,
  },
  {
    key: "debarcaderes",
    label: "Débarcadères",
    group: "stationnement",
    files: ["data/debarcaderes.json", "data/places-handicapes.json"],
    defaultVisible: false,
    color: ["#3b82f6", "#1e3a8a"],
    getArrondissement: (item) => item.arrondissement || DEFAULT_ARRONDISSEMENT,
    icon: ICONS.debarcadere,
    size: 28,
    getItems: (data) => data.debarcaderes || [],
    getPopup: debarcaderePopup,
  },
  {
    key: "feux-sonores",
    label: "Feux sonores",
    file: "data/feux-sonores.json",
    defaultVisible: false,
    color: ["#f87171", "#b91c1c"],
    icon: ICONS.feu,
    getItems: (data) => data.feuxSonores || [],
    getPopup: feuSonorePopup,
    getArrondissement: (item) => FEUX_SONORES_ARRONDISSEMENT_SLUG[item.arrondissement] || null,
    compact: true,
  },
  {
    key: "stations-metro",
    label: "Métro",
    group: "stations",
    file: "data/stations-transport.json",
    defaultVisible: true,
    color: ["#a5b4fc", "#4338ca"],
    icon: ICONS.metro,
    getItems: (data) => (data.stations || []).filter((s) => s.reseau === "Métro"),
    getArrondissement: (item) => item.arrondissement || null,
    getPopup: stationPopup,
  },
  {
    key: "stations-rem",
    label: "REM",
    group: "stations",
    file: "data/stations-transport.json",
    defaultVisible: true,
    color: ["#a5b4fc", "#4338ca"],
    icon: ICONS.rem,
    getItems: (data) => (data.stations || []).filter((s) => s.reseau === "REM"),
    getArrondissement: (item) => item.arrondissement || null,
    getPopup: stationPopup,
  },
  {
    key: "gains-ccu-logement",
    label: "Logements",
    group: "gains-ccu",
    files: ["data/gains-ccu.json", "data/gains-ccu-logements-adaptables.json", "data/gains-ccu-odj.json"],
    defaultVisible: true,
    color: ["#fbbf24", "#b45309"],
    icon: ICONS.logement,
    getItems: (data) => (data.gains || []).filter(gainLogement),
    getPopup: gainPopup,
  },
  {
    key: "gains-ccu-commerce",
    label: "Commerces",
    group: "gains-ccu",
    files: ["data/gains-ccu.json", "data/gains-ccu-odj.json"],
    defaultVisible: true,
    color: ["#fb923c", "#c2410c"],
    icon: ICONS.commerce,
    getItems: (data) => (data.gains || []).filter((g) => !gainLogement(g)),
    getPopup: gainPopup,
  },
];

const LAYER_GROUPS = {
  commerce: {
    label: "Commerces",
    color: ["#7dd3fc", "#0284c7"],
    icon: ICONS.commerce,
  },
  logement: {
    label: "Logements",
    color: ["#4ade80", "#15803d"],
    icon: ICONS.logement,
  },
  stationnement: {
    label: "Stationnements",
    color: ["#3b82f6", "#1e3a8a"],
    icon: ICONS.stationnement,
  },
  stations: {
    label: "Stations de métro et REM",
    color: ["#a5b4fc", "#4338ca"],
    icon: ICONS.metro,
  },
  "gains-ccu": {
    label: "Gains CCU",
    color: ["#fbbf24", "#b45309"],
    icon: ICONS.gainCcu,
  },
};

const DEFAULT_VIEW = { center: [45.5247742, -73.5855742], zoom: 14 };
const map = L.map("map", { zoomControl: false, attributionControl: false }).setView(DEFAULT_VIEW.center, DEFAULT_VIEW.zoom);

L.control.zoom({ position: "bottomright", zoomInTitle: "Zoom avant", zoomOutTitle: "Zoom arrière" }).addTo(map);
L.control.attribution({ position: "bottomright" }).addTo(map);

const SAFE_MARGIN = 12;

function headerBottom() {
  return document.querySelector(".site-header").getBoundingClientRect().bottom;
}

function visibleMapArea() {
  const sidebarRight = !isMobile() && isSidebarOpen() ? document.getElementById("sidebar").getBoundingClientRect().right : 0;
  return {
    top: headerBottom() + SAFE_MARGIN,
    left: sidebarRight + SAFE_MARGIN,
    right: window.innerWidth - SAFE_MARGIN,
    bottom: window.innerHeight - SAFE_MARGIN,
  };
}

function keepPopupInView(popup) {
  const rect = popup.getElement().getBoundingClientRect();
  const area = visibleMapArea();
  let dx = 0;
  let dy = 0;
  if (rect.right > area.right) dx = rect.right - area.right;
  if (rect.left - dx < area.left) dx = rect.left - area.left;
  if (rect.bottom > area.bottom) dy = rect.bottom - area.bottom;
  if (rect.top - dy < area.top) dy = rect.top - area.top;
  if (dx || dy) map.panBy([dx, dy]);
}

let focusPopupOnOpen = false;

map.on("popupopen", (e) => {
  const el = e.popup.getElement();
  const closeBtn = el.querySelector(".leaflet-popup-close-button");
  closeBtn?.setAttribute("aria-label", "Fermer la fiche");
  const content = el.querySelector(".popup-content");
  content?.setAttribute("tabindex", "-1");
  el.setAttribute("role", "dialog");
  const title = content?.querySelector("h3");
  if (title) {
    title.id ||= `popup-title-${L.stamp(e.popup)}`;
    el.setAttribute("aria-labelledby", title.id);
  }
  const markerEl = e.popup._source?.getElement?.();
  if (focusPopupOnOpen || (markerEl && markerEl === document.activeElement)) content?.focus({ preventScroll: true });
  focusPopupOnOpen = false;
  requestAnimationFrame(() => keepPopupInView(e.popup));
});

map.on("popupclose", (e) => {
  const markerEl = e.popup._source?.getElement?.();
  const active = document.activeElement;
  const focusWasInPopup = !active || active === document.body || e.popup.getElement()?.contains(active);
  if (markerEl && focusWasInPopup) markerEl.focus({ preventScroll: true });
});

function markerIcon(config, badgeColor, offset) {
  const [light, dark] = config.color;
  const style = `--pin-light:${light};--pin-dark:${dark}`;
  const badge = badgeColor ? `<span class="pin-badge" style="background:${badgeColor}"></span>` : "";
  const [dx, dy] = offset || [0, 0];
  if (config.compact) {
    return L.divIcon({
      className: "",
      html: `<div class="pin-marker dot-marker" style="width:18px;height:18px"><div class="pin" style="${style}">${config.icon}</div></div>`,
      iconSize: [18, 18],
      iconAnchor: [9 - dx, 9 - dy],
      popupAnchor: [dx, -9 + dy],
    });
  }
  const size = config.size || 34;
  const sizeClass = size !== 34 ? " pin-marker-sm" : "";
  const anchorX = size / 2;
  const anchorY = Math.round((size * 41) / 34);
  const popupY = -Math.round((size * 39) / 34);
  return L.divIcon({
    className: "",
    html: `<div class="pin-marker${sizeClass}" style="width:${size}px;height:${size}px"><div class="pin" style="${style}">${config.icon}</div>${badge}</div>`,
    iconSize: [size, size],
    iconAnchor: [anchorX - dx, anchorY - dy],
    popupAnchor: [dx, popupY + dy],
  });
}

let markerOffsets = new Map();
const MARKER_OFFSET_RADIUS = 9;

function computeMarkerOffsets(layerResults) {
  const groups = new Map();
  layerResults.forEach(({ config, items }) => {
    items.forEach((item) => {
      if (typeof item.lat !== "number" || typeof item.lng !== "number") return;
      const coordKey = `${item.lat.toFixed(6)},${item.lng.toFixed(6)}`;
      const markerKey = `${config.key}:${item.id}`;
      const list = groups.get(coordKey) || [];
      list.push(markerKey);
      groups.set(coordKey, list);
    });
  });

  const offsets = new Map();
  groups.forEach((markerKeys) => {
    if (markerKeys.length < 2) return;
    markerKeys.sort();
    markerKeys.forEach((markerKey, i) => {
      const angle = (2 * Math.PI * i) / markerKeys.length;
      offsets.set(markerKey, [
        Math.round(Math.cos(angle) * MARKER_OFFSET_RADIUS),
        Math.round(Math.sin(angle) * MARKER_OFFSET_RADIUS),
      ]);
    });
  });
  return offsets;
}

const layerGroups = new Map(LAYER_CONFIG.map((c) => [c.key, L.layerGroup()]));
const markersById = new Map();
let allCommerces = [];

const searchInput = document.getElementById("search");
const searchResultsEl = document.getElementById("search-results");
const layerTogglesEl = document.getElementById("layer-toggles");

function popupOptions() {
  const width = window.innerWidth - 2 * SAFE_MARGIN;
  return {
    maxWidth: Math.min(420, width),
    minWidth: Math.min(340, width),
    maxHeight: window.innerHeight - headerBottom() - 4 * SAFE_MARGIN,
    autoPan: false,
  };
}

function renderLayerMarkers(config, items) {
  const group = layerGroups.get(config.key);
  group.clearLayers();
  if (config.key === "commerces") markersById.clear();

  items.forEach((item) => {
    if (typeof item.lat !== "number" || typeof item.lng !== "number") return;
    const badgeColor = config.getBadge?.(item);
    const offset = markerOffsets.get(`${config.key}:${item.id}`);
    const marker = L.marker([item.lat, item.lng], { icon: markerIcon(config, badgeColor, offset) }).bindPopup(config.getPopup(item), popupOptions());
    const markerLabel = markerName(config, item);
    marker.on("add", () => marker.getElement()?.setAttribute("aria-label", markerLabel));
    marker.addTo(group);
    if (config.key === "commerces") markersById.set(item.id, marker);
  });
}

function markerName(config, item) {
  const name = item.name || item.description || item.intersection || "Lieu";
  const parts = [name, config.label];
  if (config.getBadge) parts.push(LEVEL_LABELS[levelClass(item.accessibility?.level)]);
  return parts.join(" — ");
}

function renderLayerPaths(config, items) {
  const group = layerGroups.get(config.key);
  group.clearLayers();
  items.forEach((item) => {
    if (!item.coordinates?.length) return;
    const polyline = L.polyline(item.coordinates, {
      color: config.color[1],
      weight: 5,
      opacity: 0.85,
      lineCap: "round",
    }).bindPopup(config.getPopup(item), popupOptions());
    const label = markerName(config, item);
    polyline.on("add", () => {
      const el = polyline.getElement();
      if (!el) return;
      el.setAttribute("tabindex", "0");
      el.setAttribute("role", "button");
      el.setAttribute("aria-label", label);
      el.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        polyline.openPopup();
      });
    });
    polyline.addTo(group);
  });
}

const MAX_SEARCH_RESULTS = 100;

const searchStatusEl = document.getElementById("search-status");

function selectCommerce(c) {
  hideSearchResults();
  searchInput.value = c.name;
  map.setView([c.lat, c.lng], 17, { animate: false });
  const marker = markersById.get(c.id);
  if (marker) {
    focusPopupOnOpen = true;
    marker.openPopup();
  }
}

function renderSearchResults(commerces) {
  searchResultsEl.innerHTML = "";

  if (!commerces.length) {
    searchResultsEl.innerHTML = `<li class="search-empty">Aucun commerce trouvé.</li>`;
    searchStatusEl.textContent = "Aucun commerce trouvé.";
    return;
  }

  const shown = commerces.slice(0, MAX_SEARCH_RESULTS);
  searchStatusEl.textContent =
    commerces.length === 1
      ? "1 commerce trouvé. Utilisez la flèche du bas pour parcourir les résultats."
      : `${commerces.length} commerces trouvés${commerces.length > shown.length ? `, ${shown.length} affichés` : ""}. Utilisez la flèche du bas pour parcourir les résultats.`;

  shown.forEach((c) => {
    const level = levelClass(c.accessibility?.level);
    const li = document.createElement("li");
    li.innerHTML = `
      <button type="button">
        <span class="name">${esc(c.name)}</span>
        <span class="address">${esc(c.address)}</span>
        <span class="badge ${level}">${LEVEL_LABELS[level]}</span>
      </button>
    `;
    li.querySelector("button").addEventListener("click", () => selectCommerce(c));
    searchResultsEl.appendChild(li);
  });
}

function searchResultButtons() {
  return [...searchResultsEl.querySelectorAll("button")];
}

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown" && !searchResultsEl.hidden) {
    e.preventDefault();
    searchResultButtons()[0]?.focus();
  }
});

searchResultsEl.addEventListener("keydown", (e) => {
  const buttons = searchResultButtons();
  const index = buttons.indexOf(document.activeElement);
  if (index === -1) return;
  if (e.key === "ArrowDown") {
    e.preventDefault();
    buttons[Math.min(index + 1, buttons.length - 1)].focus();
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    (index === 0 ? searchInput : buttons[index - 1]).focus();
  } else if (e.key === "Escape") {
    hideSearchResults();
    searchInput.focus();
  }
});

document.querySelector(".header-search").addEventListener("focusout", (e) => {
  if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) hideSearchResults();
});

function showSearchResults() {
  searchResultsEl.hidden = false;
}

function hideSearchResults() {
  searchResultsEl.hidden = true;
}

function normaliserRecherche(texte) {
  return (texte || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[-'’]/g, " ").replace(/\s+/g, " ").trim();
}

function applySearch() {
  const query = searchInput.value.trim().toLowerCase();
  const cle = normaliserRecherche(query);

  const filtered = allCommerces.filter((c) => {
    const categoryLabel = CATEGORY_LABELS[c.category] || c.category || "";
    return (
      !cle ||
      normaliserRecherche(c.name).includes(cle) ||
      normaliserRecherche(c.address).includes(cle) ||
      normaliserRecherche(categoryLabel).includes(cle)
    );
  });

  renderLayerMarkers(LAYER_CONFIG[0], filtered);

  if (query) {
    renderSearchResults(filtered);
    showSearchResults();
  } else {
    hideSearchResults();
    searchStatusEl.textContent = "";
  }
}

searchInput.addEventListener("input", applySearch);
searchInput.addEventListener("focus", () => {
  if (searchInput.value.trim()) showSearchResults();
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".header-search")) hideSearchResults();
});

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !searchResultsEl.hidden) {
    e.preventDefault();
    hideSearchResults();
  }
});

let searchWasEmpty = true;
let layersBeforeSearch = [];
searchInput.addEventListener("input", () => {
  const isEmpty = !searchInput.value.trim();

  if (searchWasEmpty && !isEmpty) {
    layersBeforeSearch = [...layerTogglesEl.querySelectorAll("input[data-layer]")]
      .filter((input) => input.dataset.layer !== "commerces" && input.checked)
      .map((input) => input.dataset.layer);
    layerTogglesEl.querySelectorAll("input[data-layer]").forEach((input) => {
      if (input.dataset.layer === "commerces" || !input.checked) return;
      input.checked = false;
      input.dispatchEvent(new Event("change", { bubbles: true }));
    });
  } else if (!searchWasEmpty && isEmpty) {
    layerTogglesEl.querySelectorAll("input[data-layer]").forEach((input) => {
      if (input.dataset.layer === "commerces") return;
      const shouldBeChecked = layersBeforeSearch.includes(input.dataset.layer);
      if (input.checked === shouldBeChecked) return;
      input.checked = shouldBeChecked;
      input.dispatchEvent(new Event("change", { bubbles: true }));
    });
  }

  searchWasEmpty = isEmpty;
});

function setCommercesUiVisible(visible) {
  document.documentElement.classList.toggle("commerces-hidden", !visible);
}

const uiGroups = new Map();

function syncGroupCheckbox(groupKey) {
  const uiGroup = uiGroups.get(groupKey);
  if (!uiGroup) return;
  const checkedCount = uiGroup.checkboxes.filter((input) => input.checked).length;
  uiGroup.checkbox.checked = checkedCount === uiGroup.checkboxes.length;
  uiGroup.checkbox.indeterminate = checkedCount > 0 && checkedCount < uiGroup.checkboxes.length;
}

function buildLayerGroupHeader(groupKey) {
  const meta = LAYER_GROUPS[groupKey];
  const [light, dark] = meta.color;
  const subgroupId = `layer-subgroup-${groupKey}`;
  const li = document.createElement("li");
  li.className = "layer-group";
  li.innerHTML = `
    <div class="layer-group-row">
      <label>
        <input type="checkbox" data-group="${groupKey}" />
        <span class="swatch" style="background:linear-gradient(140deg, ${light}, ${dark})">${meta.icon}</span>
        <span class="layer-label">${meta.label}</span>
      </label>
      <button type="button" class="layer-group-collapse collapsed" aria-expanded="false" aria-controls="${subgroupId}" aria-label="Sous-catégories de ${meta.label}">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
          <path d="M7 10l5 5 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
    </div>
    <ul class="layer-subgroup" id="${subgroupId}" hidden></ul>
  `;
  const checkbox = li.querySelector("input");
  const ul = li.querySelector(".layer-subgroup");
  const collapseBtn = li.querySelector(".layer-group-collapse");
  const uiGroup = { checkbox, checkboxes: [], ul };
  checkbox.addEventListener("change", (e) => {
    const shouldCheck = e.target.checked;
    uiGroup.checkboxes.forEach((input) => {
      if (input.checked === shouldCheck) return;
      input.checked = shouldCheck;
      input.dispatchEvent(new Event("change", { bubbles: true }));
    });
    checkbox.checked = shouldCheck;
    checkbox.indeterminate = false;
  });
  collapseBtn.addEventListener("click", () => {
    const collapsed = ul.hidden;
    ul.hidden = !collapsed;
    collapseBtn.setAttribute("aria-expanded", String(collapsed));
    collapseBtn.classList.toggle("collapsed", !collapsed);
  });
  uiGroups.set(groupKey, uiGroup);
  layerTogglesEl.appendChild(li);
  return uiGroup;
}

function buildLayerToggles() {
  LAYER_CONFIG.forEach((config) => {
    const group = layerGroups.get(config.key);
    if (config.defaultVisible) group.addTo(map);

    const li = document.createElement("li");
    const [light, dark] = config.color;
    li.innerHTML = `
      <label>
        <input type="checkbox" data-layer="${config.key}" ${config.defaultVisible ? "checked" : ""} />
        <span class="swatch" style="background:linear-gradient(140deg, ${light}, ${dark})">${config.icon}</span>
        <span class="layer-label">${config.label}</span>
        <span class="layer-count is-loading"><span id="layer-count-${config.key}"></span><span class="sr-only">chargement…</span></span>
      </label>
      <button type="button" class="layer-info-btn" data-layer-info="${config.key}" aria-label="Information sur la catégorie ${config.label}" aria-haspopup="dialog" aria-expanded="false" aria-controls="layer-info">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" stroke-width="1.6"/>
          <circle cx="12" cy="7.8" r="1.2" fill="currentColor"/>
          <path d="M12 11v5.8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </button>
    `;
    const checkbox = li.querySelector("input");
    li.querySelector(".layer-info-btn").addEventListener("click", (e) => toggleLayerInfo(config, e.currentTarget));
    checkbox.addEventListener("change", (e) => {
      if (e.target.checked) {
        group.addTo(map);
      } else {
        map.removeLayer(group);
      }
      if (config.key === "commerces") setCommercesUiVisible(e.target.checked);
      if (config.group) syncGroupCheckbox(config.group);
    });
    if (config.key === "commerces") setCommercesUiVisible(config.defaultVisible);

    if (config.group) {
      const uiGroup = uiGroups.get(config.group) || buildLayerGroupHeader(config.group);
      uiGroup.checkboxes.push(checkbox);
      uiGroup.ul.appendChild(li);
      syncGroupCheckbox(config.group);
    } else {
      layerTogglesEl.appendChild(li);
    }
  });
}

const layerInfoEl = document.getElementById("layer-info");
const layerInfoBody = document.getElementById("layer-info-body");
const layerInfoClose = document.getElementById("layer-info-close");
let layerInfoTrigger = null;

function positionLayerInfo() {
  if (!layerInfoTrigger) return;
  const gap = 12;
  const btn = layerInfoTrigger.getBoundingClientRect();
  const sidebarRight = document.getElementById("sidebar").getBoundingClientRect().right;
  const { offsetWidth: w, offsetHeight: h } = layerInfoEl;
  let left;
  let top;
  if (sidebarRight + gap + w <= window.innerWidth - gap) {
    left = sidebarRight + gap;
    top = btn.top - 14;
  } else {
    left = btn.right - w;
    top = btn.bottom + 6 + h <= window.innerHeight - gap ? btn.bottom + 6 : btn.top - 6 - h;
  }
  layerInfoEl.style.left = `${Math.max(gap, Math.min(left, window.innerWidth - w - gap))}px`;
  layerInfoEl.style.top = `${Math.max(gap, Math.min(top, window.innerHeight - h - gap))}px`;
}

function openLayerInfo(config, trigger) {
  if (layerInfoTrigger) layerInfoTrigger.setAttribute("aria-expanded", "false");
  layerInfoTrigger = trigger;
  layerInfoBody.innerHTML = layerInfoHtml(config);
  layerInfoClose.setAttribute("aria-label", `Fermer l'information sur ${config.label}`);
  layerInfoEl.hidden = false;
  trigger.setAttribute("aria-expanded", "true");
  positionLayerInfo();
  layerInfoEl.scrollTop = 0;
  layerInfoEl.focus();
}

function closeLayerInfo({ restoreFocus = true } = {}) {
  if (!layerInfoTrigger) return;
  const trigger = layerInfoTrigger;
  layerInfoTrigger = null;
  layerInfoEl.hidden = true;
  trigger.setAttribute("aria-expanded", "false");
  if (restoreFocus) trigger.focus();
}

function toggleLayerInfo(config, trigger) {
  if (layerInfoTrigger === trigger) closeLayerInfo();
  else openLayerInfo(config, trigger);
}

layerInfoClose.addEventListener("click", () => closeLayerInfo());

layerInfoEl.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    e.stopPropagation();
    closeLayerInfo();
    return;
  }
  if (e.key !== "Tab") return;
  const focusables = [...layerInfoEl.querySelectorAll("button, a[href]")];
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey && (document.activeElement === first || document.activeElement === layerInfoEl)) {
    e.preventDefault();
    closeLayerInfo();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    const controls = [...document.getElementById("sidebar").querySelectorAll("input, button:not(.sidebar-close)")];
    const next = controls[controls.indexOf(layerInfoTrigger) + 1];
    closeLayerInfo({ restoreFocus: !next });
    next?.focus();
  }
});

document.addEventListener("click", (e) => {
  if (layerInfoTrigger && !layerInfoEl.contains(e.target) && !e.target.closest(".layer-info-btn")) {
    closeLayerInfo({ restoreFocus: false });
  }
});

window.addEventListener("resize", positionLayerInfo);
document.getElementById("sidebar").addEventListener("scroll", positionLayerInfo);

buildLayerToggles();

const layersClearBtn = document.getElementById("layers-clear");

function anyLayerChecked() {
  return layerTogglesEl.querySelector("input[data-layer]:checked") !== null;
}

function updateLayersClearLabel() {
  layersClearBtn.textContent = anyLayerChecked() ? "Tout désélectionner" : "Tout sélectionner";
}

layersClearBtn.addEventListener("click", () => {
  const check = !anyLayerChecked();
  layerTogglesEl.querySelectorAll("input[data-layer]").forEach((input) => {
    if (input.checked === check) return;
    input.checked = check;
    input.dispatchEvent(new Event("change"));
  });
  updateLayersClearLabel();
});

layerTogglesEl.addEventListener("change", updateLayersClearLabel);
updateLayersClearLabel();

const sidebarEl = document.getElementById("sidebar");
const sidebarScrim = document.getElementById("sidebar-scrim");
const sidebarToggle = document.getElementById("sidebar-toggle");

function isMobile() {
  return window.matchMedia("(max-width: 760px)").matches;
}

function isSidebarOpen() {
  return isMobile() ? sidebarEl.classList.contains("open") : !document.body.classList.contains("sidebar-collapsed");
}

function syncSidebarState() {
  const open = isSidebarOpen();
  sidebarEl.inert = !open;
  sidebarToggle.setAttribute("aria-expanded", String(open));
}

function openSidebar() {
  if (isMobile()) {
    sidebarEl.classList.add("open");
    sidebarScrim.classList.add("open");
  } else {
    document.body.classList.remove("sidebar-collapsed");
  }
  syncSidebarState();
  if (isMobile()) layerTogglesEl.querySelector("input")?.focus();
}

function closeSidebar() {
  const hadFocus = sidebarEl.contains(document.activeElement) || layerInfoEl.contains(document.activeElement);
  closeLayerInfo({ restoreFocus: false });
  if (isMobile()) {
    sidebarEl.classList.remove("open");
    sidebarScrim.classList.remove("open");
  } else {
    document.body.classList.add("sidebar-collapsed");
  }
  syncSidebarState();
  if (hadFocus) sidebarToggle.focus();
}

sidebarToggle.addEventListener("click", () => (isSidebarOpen() ? closeSidebar() : openSidebar()));
document.getElementById("sidebar-close").addEventListener("click", closeSidebar);
sidebarScrim.addEventListener("click", closeSidebar);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && isMobile() && isSidebarOpen()) closeSidebar();
});
window.matchMedia("(max-width: 760px)").addEventListener("change", syncSidebarState);
syncSidebarState();

document.querySelector('.skip-link[href="#sidebar"]').addEventListener("click", (e) => {
  e.preventDefault();
  if (!isSidebarOpen()) openSidebar();
  layerTogglesEl.querySelector("input")?.focus();
});

const backgroundEls = [".skip-link", ".site-header", "#sidebar", "#map"].flatMap((sel) => [...document.querySelectorAll(sel)]);

function setupModal({ overlay, closeBtn, openTrigger, focusReturnTo, onOpen }) {
  function open() {
    closeLayerInfo({ restoreFocus: false });
    overlay.classList.add("open");
    overlay.inert = false;
    backgroundEls.forEach((el) => (el.inert = true));
    closeBtn.focus();
    onOpen?.();
  }
  function close() {
    overlay.classList.remove("open");
    overlay.inert = true;
    backgroundEls.forEach((el) => (el.inert = false));
    syncSidebarState();
    focusReturnTo.focus();
  }
  openTrigger?.addEventListener("click", open);
  closeBtn.addEventListener("click", close);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("open")) close();
  });
  return { open, close };
}

const aboutBtn = document.getElementById("about-btn");

const aboutModal = setupModal({
  overlay: document.getElementById("about-overlay"),
  closeBtn: document.getElementById("about-modal-close"),
  openTrigger: aboutBtn,
  focusReturnTo: aboutBtn,
});

const suggestionModal = setupModal({
  overlay: document.getElementById("suggestion-overlay"),
  closeBtn: document.getElementById("suggestion-modal-close"),
  focusReturnTo: aboutBtn,
  onOpen: () => document.getElementById("suggestion-text").focus(),
});

document.getElementById("about-suggest-link").addEventListener("click", () => {
  aboutModal.close();
  suggestionModal.open();
});

fetch("data/meta.json", { cache: "no-cache" })
  .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
  .then(({ donneesMisesAJour }) => {
    const [a, m, j] = String(donneesMisesAJour).split("-").map(Number);
    const jour = new Date(a, m - 1, j);
    if (!a || Number.isNaN(jour.getTime())) return;
    const time = document.getElementById("donnees-maj-date");
    time.dateTime = donneesMisesAJour;
    time.textContent = jour.toLocaleDateString("fr-CA", { day: "numeric", month: "long", year: "numeric" });
    document.getElementById("donnees-maj").hidden = false;
  })
  .catch(() => {});

function suggestionMailtoUrl(texte, nom) {
  const corps = nom ? `${texte}\n\n— ${nom}` : texte;
  const sujet = "Suggestion - Montréal Accessible";
  return `mailto:info@gabfortin.com?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`;
}

document.getElementById("suggestion-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const texte = document.getElementById("suggestion-text").value.trim();
  const nom = document.getElementById("suggestion-name").value.trim();
  location.href = suggestionMailtoUrl(texte, nom);
});

const arrondissementSelect = document.getElementById("arrondissement-filter");
const validArrondissements = new Set(Array.from(arrondissementSelect.options, (o) => o.value));

function arrondissementFromUrl() {
  const slug = new URLSearchParams(location.search).get("arrondissement");
  return slug && validArrondissements.has(slug) ? slug : "tous";
}

let selectedArrondissement = arrondissementFromUrl();
arrondissementSelect.value = selectedArrondissement;

let loadedLayers = [];

function visibleItems(config, items) {
  if (selectedArrondissement === "tous") return items;
  return items.filter((item) => itemArrondissement(config, item) === selectedArrondissement);
}

function updateLayerCount(config, total, visible, erreur) {
  const countEl = document.getElementById(`layer-count-${config.key}`);
  const badge = countEl.parentElement;
  const srEl = badge.querySelector(".sr-only");
  const aVenir = !erreur && total === 0;
  badge.classList.remove("is-loading");
  badge.classList.toggle("is-upcoming", aVenir);
  if (aVenir) {
    countEl.textContent = "à venir";
    srEl.textContent = " : aucun lieu pour l'instant";
  } else {
    countEl.textContent = erreur ? "–" : visible;
    srEl.textContent = " lieux";
  }
}

function renderAllLayers() {
  const filtered = loadedLayers.map(({ config, items, erreur }) => ({ config, items: visibleItems(config, items), total: items.length, erreur }));
  markerOffsets = computeMarkerOffsets(filtered);
  filtered.forEach(({ config, items, total, erreur }) => {
    updateLayerCount(config, total, items.length, erreur);
    if (config.key === "commerces") allCommerces = items;
    if (config.type === "line") renderLayerPaths(config, items);
    else renderLayerMarkers(config, items);
  });
}

let arrondissementBounds = {};
const arrondissementBoundsReady = fetch("data/arrondissements.json")
  .then((res) => res.json())
  .then((data) => { arrondissementBounds = data; })
  .catch((err) => console.error("Erreur de chargement (data/arrondissements.json):", err));

function frameArrondissement(slug, animate) {
  if (slug === "tous") {
    map.setView(DEFAULT_VIEW.center, DEFAULT_VIEW.zoom, { animate });
    return;
  }
  const arr = arrondissementBounds[slug];
  if (!arr) return;
  const area = visibleMapArea();
  map.fitBounds(arr.bounds, {
    paddingTopLeft: [area.left, area.top],
    paddingBottomRight: [window.innerWidth - area.right, window.innerHeight - area.bottom],
    maxZoom: 16,
    animate,
  });
}

if (selectedArrondissement !== "tous") {
  arrondissementBoundsReady.then(() => frameArrondissement(selectedArrondissement, false));
}

arrondissementSelect.addEventListener("change", () => {
  selectedArrondissement = arrondissementSelect.value;
  const url = new URL(location.href);
  if (selectedArrondissement === "tous") url.searchParams.delete("arrondissement");
  else url.searchParams.set("arrondissement", selectedArrondissement);
  history.replaceState(null, "", url);
  renderAllLayers();
  frameArrondissement(selectedArrondissement, true);
});

const SCENE_PICTOS = '<span class="p-rues"></span><span class="p-onde"></span><span class="p-onde p-onde-2"></span>' +
  '<span class="p-onde p-onde-3"></span><span class="p-feu">🔊</span><span class="p-picto p-1"><b>♿</b></span>' +
  '<span class="p-picto p-2"><b>WC</b></span><span class="p-picto p-3"><b>P</b></span><span class="p-picto p-4"><b>M</b></span>' +
  '<span class="p-picto p-5"><b>♿</b></span><span class="p-picto p-6"><b>🏛</b></span>';
const attenteCouches = window.Chargement && Chargement.creer({
  scene: SCENE_PICTOS, classe: "ch-pictos", mode: "flottant", progres: true,
  titre: "Chargement des couches…", detail: "Commerces, logements, stationnements, toilettes, transport",
});
let couchesRecues = 0;
Promise.all(
  LAYER_CONFIG.map((config) => {
    const files = config.files || [config.file];
    return Promise.all(files.map((file) => fetch(file).then((res) => res.json())))
      .then((datasets) => ({ config, items: datasets.flatMap((data) => config.getItems(data)) }))
      .catch((err) => {
        console.error(`Erreur de chargement (${files.join(", ")}):`, err);
        return { config, items: [], erreur: true };
      })
      .then((result) => {
        updateLayerCount(config, result.items.length, visibleItems(config, result.items).length, result.erreur);
        return result;
      })
      .finally(() => { if (attenteCouches) attenteCouches.progres(++couchesRecues / LAYER_CONFIG.length); });
  })
).then((layerResults) => {
  loadedLayers = layerResults;
  renderAllLayers();
  if (attenteCouches) attenteCouches.fermer();
});
