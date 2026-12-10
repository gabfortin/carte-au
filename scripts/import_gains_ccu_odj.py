#!/usr/bin/env python3
"""
Intègre dans data/gains-ccu-odj.json les gains en accessibilité universelle
relevés dans les ordres du jour du conseil d'arrondissement du Plateau-Mont-Royal
(sources/gains-ccu-odj.csv), pour les commerces et les logements.

Seules les lignes dont la colonne « integrer » vaut « oui » sont intégrées.
Le texte de la colonne « extrait » est repris tel quel dans les notes.
Les adresses sont géocodées avec le jeu « Adresse ponctuelle » de la Ville,
comme les logements adaptables (scripts/import_logements_adaptables.py).

Usage :
  python3 scripts/import_gains_ccu_odj.py
  python3 scripts/import_gains_ccu_odj.py sources/autre-fichier.csv
"""
import csv
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from import_logements_adaptables import ARRONDISSEMENT, ROOT, charger_adresses, geocoder

SOURCE_PAR_DEFAUT = ROOT / "sources" / "gains-ccu-odj.csv"
OUTPUT_PATH = ROOT / "data" / "gains-ccu-odj.json"
TYPES = {"logements-adaptables", "acces-rampe", "stationnement", "toilettes", "autre"}
SECTEURS = {"commerce", "logement"}


def main(argv):
    source = Path(argv[0]) if argv else SOURCE_PAR_DEFAUT
    with source.open(encoding="utf-8") as f:
        lignes = [l for l in csv.DictReader(f) if l["integrer"].strip() == "oui"]
    index = charger_adresses()

    gains, erreurs = [], []
    for ligne in lignes:
        gdd = ligne["gdd"].strip()
        if ligne["type"] not in TYPES or ligne["secteur"] not in SECTEURS:
            erreurs.append(f"{gdd} : type ({ligne['type']!r}) ou secteur ({ligne['secteur']!r}) inconnu")
            continue
        trouve = geocoder(index, ligne["adresse_geocodage"])
        if not trouve:
            erreurs.append(f"{gdd} : « {ligne['adresse_geocodage']} » introuvable dans « Adresse ponctuelle » (Plateau)")
            continue
        lat, lng, texte, approximative = trouve
        print(f"{gdd} {ligne['adresse']} → {texte}{' (approximative)' if approximative else ''}")
        nombre = ligne["logements_adaptables"].strip()
        gain = {
            "id": f"odj-{gdd}",
            "description": ligne["description"],
            "type": ligne["type"],
            "secteur": ligne["secteur"],
            "address": ligne["adresse"],
            "lat": lat,
            "lng": lng,
            "arrondissement": ARRONDISSEMENT,
            "date": ligne["seance"],
            "logementsAdaptables": int(nombre) if re.fullmatch(r"\d+", nombre) else None,
            "notes": ligne["extrait"],
            "gdd": gdd,
            "source": {"name": "Ordre du jour du conseil d'arrondissement (PDF)", "url": ligne["lien_odj"]},
        }
        if approximative:
            gain["positionApproximative"] = True
        gains.append(gain)

    ids = [g["id"] for g in gains]
    doublons = sorted({i for i in ids if ids.count(i) > 1})
    if doublons:
        erreurs.append(f"dossiers en double : {doublons}")
    for e in erreurs:
        print(f"ÉCHEC : {e}", file=sys.stderr)
    if erreurs:
        return 1

    sortie = {
        "source": "Ordres du jour du conseil d'arrondissement du Plateau-Mont-Royal (2018 à 2026), dossiers d'urbanisme relus à la main",
        "gains": gains,
    }
    OUTPUT_PATH.write_text(json.dumps(sortie, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"{len(gains)} gains → {OUTPUT_PATH.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
