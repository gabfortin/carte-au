#!/usr/bin/env python3
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

CHECKS = {
    "data/arrondissements.json": [None],
    "data/feux-sonores.json": ["feuxSonores"],
    "data/logements-omhm.json": ["logements"],
    "data/places-handicapes.json": ["stationnements", "debarcaderes"],
    "data/stations-transport.json": ["stations"],
}
MIN_POUR_COMPARER = 20


def count(data, key):
    return len(data if key is None else data.get(key) or [])


def previous(path):
    try:
        out = subprocess.run(["git", "show", f"HEAD:{path}"], cwd=ROOT, capture_output=True, check=True)
        return json.loads(out.stdout)
    except (subprocess.CalledProcessError, json.JSONDecodeError):
        return None


def main(paths):
    errors = []
    for path in paths:
        try:
            data = json.loads((ROOT / path).read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as err:
            errors.append(f"{path} : illisible ({err})")
            continue
        old = previous(path)
        for key in CHECKS[path]:
            label = f"{path}" + (f" → {key}" if key else "")
            n = count(data, key)
            n_old = count(old, key) if old is not None else None
            print(f"{label} : {n} (avant : {n_old if n_old is not None else '—'})")
            if n == 0:
                errors.append(f"{label} : liste vide")
            elif n_old and n_old >= MIN_POUR_COMPARER and n < n_old / 2:
                errors.append(f"{label} : {n} éléments contre {n_old} avant (baisse de plus de moitié)")
    for e in errors:
        print(f"ÉCHEC : {e}", file=sys.stderr)
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:] or list(CHECKS)))
