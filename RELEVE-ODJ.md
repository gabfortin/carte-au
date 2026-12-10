# Relevé des ordres du jour : gains en accessibilité universelle

Relevé fait le 10 décembre 2026. Il cherche, dans les ordres du jour du conseil
d'arrondissement du Plateau-Mont-Royal, les commerces et les logements qui ont obtenu
une amélioration de l'accessibilité universelle, puis les intègre à la couche
Gains CCU.

## Résultat en bref

- **89 ordres du jour** lus, de février 2018 au 9 décembre 2026. Ce sont les PDF
  complets avec les pièces (`CA_Pmr_ODJ_LPP_ORDI_…`), soit 14 626 pages.
- **72 dossiers décisionnels (GDD)** d'urbanisme mentionnaient l'accessibilité
  autrement que par les formules toutes faites ; je les ai tous relus.
- **30 gains** retenus dans [`sources/gains-ccu-odj.csv`](sources/gains-ccu-odj.csv) :
  - **21 sur la carte** : 17 commerces et 4 immeubles de logements ;
  - 7 bâtiments institutionnels, gardés dans le CSV mais pas sur la carte ;
  - 2 cas à vérifier, gardés dans le CSV mais pas sur la carte.
- **Contrôle** : la recherche retrouve les 15 projets du classeur des logements
  adaptables. La méthode ne rate donc pas les projets de ce type.

La carte passe de 15 à 19 gains sous Logements, et de 0 (« à venir ») à 17 sous Commerces.

## Points à décider

1. **920, avenue Duluth Est (GDD 1258398003)** : le classeur indique 1 logement
   adaptable. La résolution du 5 mai 2025, qui modifie le projet CA22 25 0021, en
   exige 2 : « Deux (2) logements doivent répondent aux principes de logements
   adaptables (au lieu d'un) ». Je n'ai pas changé le classeur.
2. **Bâtiments institutionnels** : la demande portait sur les commerces et les
   logements, donc ils ne sont pas sur la carte. Il faut décider s'ils y vont, par
   exemple dans une 3e sous-couche :
   - l'édicule du métro Mont-Royal (2018) ;
   - l'école du 5030, rue Saint-Denis (2018) ;
   - le Bain Saint-Michel (2018) ;
   - l'aréna Saint-Louis (2019 et 2024) ;
   - le centre communautaire du 5896, avenue du Parc (2025) ;
   - le Centre culturel afro-canadien (2026).
3. **Deux cas à vérifier** (public ou privé ?) :
   - la Caserne 14 (4247, rue Saint-Dominique, 2019) : salles de répétition, sans
     occupant nommé ;
   - le 100, rue Bernard Ouest (décembre 2026) : centre de formation pour adultes.
4. **Projets pas encore adoptés** : les dossiers du 9 décembre 2026 sont des
   projets de résolution, avec une consultation le 12 janvier 2027. Ils peuvent
   encore changer :
   - 4090-4114, boulevard Saint-Laurent ;
   - 1095, rue Saint-Grégoire ;
   - 4918, rue Saint-Denis ;
   - 4376, avenue Papineau.
5. **Engagements et conditions** : la colonne `nature` du CSV les distingue. Une
   `condition` est une exigence de la résolution. Un `attendu` ou une
   `description du projet` décrit ce que le projet prévoit, sans l'exiger. C'est le
   cas de 5 gains :
   - 225, rue Sherbrooke Ouest ;
   - 175, avenue Laurier Ouest ;
   - 5157, avenue du Parc ;
   - le Livart ;
   - 4376, avenue Papineau.

   Le popup montre l'extrait tel quel, sans le dire autrement.

## Écartés, et pourquoi

- **Gain demandé mais pas obtenu** :
  - 2525, rue Rachel Est (2022) : le CCU demandait une rampe au sous-sol, remplacée
    par un monte-personne ;
  - GDD 1247894002 (avril 2024) : logement adaptable exigé par le CCU, jugé
    impossible par l'architecte.
- **Rampe impossible**, selon le dossier : 3653-3655, rue Drolet (2025) et
  4651-4657, rue Saint-André (2026).
- **Rampe déjà là** : 397, rue Saint-Joseph Ouest (2026).
- **Suivis de projets déjà au classeur** : approbations PIIA de projets déjà
  autorisés. Je ne les ai pas comptés en double :
  - 1248950001 (920 Duluth) ;
  - 1247510001 (4801 Saint-Denis) ;
  - 1258398005 (3412 Durocher).
- **Hors sujet** : placottoirs, promotions commerciales, règlements généraux,
  contrats, rampes pour vélos ou pour véhicules, et les formules de la grille
  « Montréal 2030 » (« engagements en inclusion, équité et accessibilité
  universelle »…), qui figurent dans presque chaque dossier.

## Limites

- **Séances extraordinaires** : pas cherchées. Les dossiers d'urbanisme passent
  presque toujours en séance ordinaire.
- **Procès-verbaux** : pas lus. Un dossier modifié en séance peut différer de
  l'ordre du jour.
- **Recherche par mots-clés** : adaptable, accessibilité universelle, accès
  universel, mobilité réduite, rampe, plain-pied, fauteuil roulant, sans obstacle,
  personnes handicapées, SCHL. Un gain décrit sans aucun de ces mots a pu passer
  inaperçu.
- **Mois sans ordre du jour trouvé** : octobre 2026. Les autres trous sont les mois
  habituels sans séance (janvier, août).
- **Pages illisibles** : 221 pages sur 14 626 (1,5 %) n'ont pas de texte lisible ;
  ce sont surtout des plans et des images.

## Comment c'est fait

1. **Trouver les ordres du jour.** Ils ne sont pas listés ; leur adresse suit un
   modèle : `ville.montreal.qc.ca/documents/Adi_Public/CA_Pmr/CA_Pmr_ODJ_LPP_ORDI_AAAA-MM-JJ_HHhMM_FR.pdf`.
   J'ai testé les lundis et les mardis de 2018 à 2026 à 16 h, 18 h, 18 h 30, 19 h et
   19 h 30, puis tous les jours de semaine des mois manquants.
2. **Lire et trier.** Texte des PDF extrait (pypdf), découpé par numéro de dossier
   (« Dossier # : »), puis recherche par mots-clés. J'ai écarté les phrases
   toutes faites et gardé les dossiers d'urbanisme : projets particuliers,
   dérogations, PIIA, usages conditionnels.
3. **Relire.** J'ai lu les 72 dossiers et retenu un gain par dossier. L'`extrait` est
   la phrase exacte de l'ordre du jour, de préférence la condition (« Que … »). La
   `seance` est la dernière séance où le dossier figure, et `lien_odj` mène à son
   ordre du jour.
4. **Intégrer.** `python3 scripts/import_gains_ccu_odj.py` géocode les adresses avec
   le jeu « Adresse ponctuelle » (les 21 sont trouvées exactement) et écrit
   `data/gains-ccu-odj.json`. Le champ `secteur` (`commerce` ou `logement`) choisit
   la sous-couche.

Les scripts de téléchargement et de tri sont restés sur le premier ordi ; la
méthode ci-dessus suffit pour refaire le relevé. Pour une nouvelle séance, il est
plus simple d'ajouter une ligne au CSV et de relancer l'import.

## Fichiers

- `sources/gains-ccu-odj.csv` : le relevé (30 lignes), suivi par git.
- `scripts/import_gains_ccu_odj.py` : l'import.
- `data/gains-ccu-odj.json` : les 21 gains affichés.
- `js/app.js` : les sous-couches lisent le nouveau fichier et utilisent `secteur` ;
  les textes du panneau ⓘ sont à jour.
- `DONNEES.md`, `README.md`, `sources/README.md`, `.gitignore` : documentation et
  exception pour le CSV.
