#!/usr/bin/env python3
"""Validate the Phase 3C editorial layer against the normalized archive."""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EDITORIAL = ROOT / "data" / "editorial" / "constellation_details.json"
SOURCES = ROOT / "data" / "normalized" / "sources.json"
CONSTELLATIONS = ROOT / "data" / "normalized" / "constellations.json"
CHARACTERS = ROOT / "data" / "normalized" / "characters.json"
RELATIONS = ROOT / "data" / "normalized" / "relations.json"

EXPECTED_IDS = [
    "aries", "taurus", "gemini", "cancer", "leo", "virgo",
    "libra", "scorpius", "sagittarius", "capricornus", "aquarius", "pisces",
]

EXPECTED_HYGINUS = {
    "aries": "hyginus-astr-2.20",
    "taurus": "hyginus-astr-2.21",
    "gemini": "hyginus-astr-2.22",
    "cancer": "hyginus-astr-2.23",
    "leo": "hyginus-astr-2.24",
    "virgo": "hyginus-astr-2.25",
    "libra": "hyginus-astr-2.26",
    "scorpius": "hyginus-astr-2.26",
    "sagittarius": "hyginus-astr-2.27",
    "capricornus": "hyginus-astr-2.28",
    "aquarius": "hyginus-astr-2.29",
    "pisces": "hyginus-astr-2.30",
}


def fail(message: str, errors: list[str]) -> None:
    errors.append(message)


def main() -> int:
    errors: list[str] = []
    editorial = json.loads(EDITORIAL.read_text(encoding="utf-8"))
    sources = json.loads(SOURCES.read_text(encoding="utf-8"))
    constellations = json.loads(CONSTELLATIONS.read_text(encoding="utf-8"))
    characters = json.loads(CHARACTERS.read_text(encoding="utf-8"))
    relations = json.loads(RELATIONS.read_text(encoding="utf-8"))

    source_ids = {source["id"] for source in sources["sources"]}
    profiles = {profile["id"]: profile for profile in constellations["constellations"]}
    character_ids = {character["id"] for character in characters["characters"]}

    if set(editorial["constellations"]) != set(EXPECTED_IDS):
        fail("editorial: entries must exactly match the twelve zodiac ids", errors)
    if len(editorial["referenceEditions"]) != 2:
        fail("editorial: expected two local reference editions", errors)

    for edition in editorial["referenceEditions"]:
        for key in ("id", "author", "title", "editor", "localPath", "rights", "notes"):
            if key not in edition:
                fail(f"reference edition {edition.get('id')}: missing {key}", errors)
        local = ROOT / edition["localPath"]
        if not local.exists():
            fail(f"reference edition {edition['id']}: local path missing: {edition['localPath']}", errors)
        notes = edition["notes"]
        if set(notes) != {"en", "zh-Hans"} or not all(notes.values()):
            fail(f"reference edition {edition['id']}: notes must be bilingual", errors)

    for cid in EXPECTED_IDS:
        entry = editorial["constellations"].get(cid)
        if not entry:
            fail(f"{cid}: missing editorial entry", errors)
            continue
        for field in ("overview", "narrative", "astronomyOverview", "culturalLegacy"):
            text = entry.get(field)
            if not isinstance(text, dict) or set(text) != {"en", "zh-Hans"}:
                fail(f"{cid}.{field}: must be a bilingual object", errors)
                continue
            if not text["en"] or not text["zh-Hans"]:
                fail(f"{cid}.{field}: empty text", errors)
            if not re.search(r"[\u4e00-\u9fff]", text["zh-Hans"]):
                fail(f"{cid}.{field}: Chinese text contains no CJK characters", errors)
        if not entry.get("sourceRefs"):
            fail(f"{cid}: missing sourceRefs", errors)
        for ref in entry.get("sourceRefs", []):
            if ref not in source_ids:
                fail(f"{cid}: unknown sourceRef {ref}", errors)
        if EXPECTED_HYGINUS[cid] not in entry.get("sourceRefs", []):
            fail(f"{cid}: expected {EXPECTED_HYGINUS[cid]} in sourceRefs", errors)
        if entry.get("reviewStatus") != "revised-unreviewed":
            fail(f"{cid}: reviewStatus must be revised-unreviewed", errors)
        if entry.get("translationStatus") != "revised":
            fail(f"{cid}: translationStatus must be revised", errors)
        for field in ("overviewSourceRefs", "narrativeSourceRefs", "legacySourceRefs"):
            refs = entry.get(field, [])
            if not refs:
                fail(f"{cid}: {field} is empty", errors)
            for ref in refs:
                if ref not in source_ids:
                    fail(f"{cid}: unknown {field} {ref}", errors)

    # Cross-check characters and relationships referenced by the profiles.
    for cid, profile in profiles.items():
        myth_character_ids = set(profile["mythology"]["characterIds"])
        if not myth_character_ids <= character_ids:
            fail(f"{cid}: unknown character id in profile", errors)
        for star in profile["astronomy"]["stars"]:
            if star["hip"] <= 0:
                fail(f"{cid}: invalid HIP", errors)
        for line in profile["astronomy"]["stickFigure"]["lines"]:
            if len(line) < 2:
                fail(f"{cid}: line has fewer than two vertices", errors)
        for relation in relations["relations"]:
            if relation["constellationIds"] and cid in relation["constellationIds"]:
                if relation["from"] not in character_ids or relation["to"] not in character_ids:
                    fail(f"{cid}: relation references unknown character", errors)

    if errors:
        print("EDITORIAL VALIDATION FAILED")
        for error in errors:
            print(f"  ERROR: {error}")
        return 1

    print("EDITORIAL VALIDATION PASSED")
    print(f"  constellations: {len(editorial['constellations'])}")
    print(f"  reference editions: {len(editorial['referenceEditions'])}")
    print(f"  source refs resolved: {sum(len(e['sourceRefs']) for e in editorial['constellations'].values())}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
