#!/usr/bin/env python3
import json
import sys
from datetime import date, datetime
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parent.parent
META = ROOT / "data" / "meta.json"


def ecrire(jour: str) -> None:
    date.fromisoformat(jour)
    META.write_text(json.dumps({"donneesMisesAJour": jour}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"data/meta.json : données mises à jour le {jour}")


def aujourdhui() -> str:
    return datetime.now(ZoneInfo("America/Montreal")).date().isoformat()


if __name__ == "__main__":
    ecrire(sys.argv[1] if len(sys.argv) > 1 else aujourdhui())
