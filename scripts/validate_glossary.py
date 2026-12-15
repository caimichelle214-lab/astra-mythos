#!/usr/bin/env python3
"""Validate the shared Phase 3E bilingual glossary against normalized IDs."""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
GLOSSARY = ROOT / "data" / "editorial" / "glossary.json"
CHARACTERS = ROOT / "data" / "normalized" / "characters.json"
CONSTELLATIONS = ROOT / "data" / "normalized" / "constellations.json"


def main() -> int:
    glossary = json.loads(GLOSSARY.read_text(encoding="utf-8"))
    characters = json.loads(CHARACTERS.read_text(encoding="utf-8"))["characters"]
    constellations = json.loads(CONSTELLATIONS.read_text(encoding="utf-8"))["constellations"]
    errors: list[str] = []

    char_by_id = {item["id"]: item for item in characters}
    const_by_id = {item["id"]: item for item in constellations}
    glossary_chars = {item["id"]: item for item in glossary["characters"]}
    glossary_consts = {item["id"]: item for item in glossary["constellations"]}

    if set(glossary_chars) != set(char_by_id):
        errors.append("glossary character IDs do not exactly match characters.json")
    if set(glossary_consts) != set(const_by_id):
        errors.append("glossary constellation IDs do not exactly match constellations.json")

    for cid, character in char_by_id.items():
        entry = glossary_chars.get(cid)
        if not entry:
            continue
        if entry["en"] != character["names"]["en"]:
            errors.append(f"{cid}: glossary English name differs from character record")
        if entry["zh"] != character["names"]["zh-Hans"]:
            errors.append(f"{cid}: glossary Chinese name differs from character record")
        if not entry.get("notes", {}).get("en") or not entry.get("notes", {}).get("zh-Hans"):
            errors.append(f"{cid}: glossary notes are not bilingual")

    for cid, profile in const_by_id.items():
        entry = glossary_consts.get(cid)
        if not entry:
            continue
        if entry["en"] != profile["iau"]["name"]:
            errors.append(f"{cid}: glossary English name differs from IAU name")
        if entry["zh"] != profile["iau"]["nameZh"]:
            errors.append(f"{cid}: glossary Chinese name differs from IAU nameZh")
        if entry.get("latin") != profile["iau"]["name"]:
            errors.append(f"{cid}: glossary Latin name differs from IAU name")

    for term in glossary["terms"]:
        if not term.get("en") or not term.get("zh"):
            errors.append("glossary term lacks an English or Chinese form")
        if not term.get("notes", {}).get("en") or not term.get("notes", {}).get("zh-Hans"):
            errors.append(f"glossary term {term.get('en')}: notes are not bilingual")

    if errors:
        print("GLOSSARY VALIDATION FAILED")
        for error in errors:
            print(f"  ERROR: {error}")
        return 1

    print("GLOSSARY VALIDATION PASSED")
    print(f"  constellations: {len(glossary_consts)}")
    print(f"  characters: {len(glossary_chars)}")
    print(f"  terms: {len(glossary['terms'])}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
