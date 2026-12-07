#!/usr/bin/env python3
import re
import unicodedata

ARRONDISSEMENT_SLUGS = {
    "ahuntsic-cartierville", "anjou", "cote-des-neiges-notre-dame-de-grace",
    "l-ile-bizard-sainte-genevieve", "lachine", "lasalle",
    "le-plateau-mont-royal", "le-sud-ouest", "mercier-hochelaga-maisonneuve",
    "montreal-nord", "outremont", "pierrefonds-roxboro",
    "riviere-des-prairies-pointe-aux-trembles", "rosemont-la-petite-patrie",
    "saint-laurent", "saint-leonard", "verdun", "ville-marie",
    "villeray-saint-michel-parc-extension",
}


def slug_arrondissement(nom):
    if not nom:
        return None
    nfkd = unicodedata.normalize("NFKD", nom)
    sans_accents = "".join(c for c in nfkd if not unicodedata.combining(c))
    slug = re.sub(r"[-–—'\s]+", "-", sans_accents.lower()).strip("-")
    return slug if slug in ARRONDISSEMENT_SLUGS else None
