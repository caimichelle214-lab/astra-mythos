#!/usr/bin/env python3
"""Validate the Phase 3D mythology archive/graph inputs."""

from __future__ import annotations

import json
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CHARACTERS = ROOT / "data" / "normalized" / "characters.json"
RELATIONS = ROOT / "data" / "normalized" / "relations.json"
SOURCES = ROOT / "data" / "normalized" / "sources.json"
CONSTELLATIONS = ROOT / "data" / "normalized" / "constellations.json"

EXPECTED_TYPES = {
    "parentOf", "siblingOf", "sent", "carried", "rescued", "abducted",
    "transformed", "pursued", "killed", "fought", "bit", "catasterized",
    "nursed", "gaveHorses", "wrestled", "patronized", "identifiedWith",
    "cupbearerOf", "requestedCatasterism", "persecuted", "gave", "aided", "offended", "seized",
}


def main() -> int:
    errors: list[str] = []
    characters_doc = json.loads(CHARACTERS.read_text(encoding="utf-8"))
    relations_doc = json.loads(RELATIONS.read_text(encoding="utf-8"))
    sources_doc = json.loads(SOURCES.read_text(encoding="utf-8"))
    constellations_doc = json.loads(CONSTELLATIONS.read_text(encoding="utf-8"))

    characters = characters_doc["characters"]
    relations = relations_doc["relations"]
    sources = sources_doc["sources"]
    constellations = constellations_doc["constellations"]

    character_ids = {character["id"] for character in characters}
    constellation_ids = {profile["id"] for profile in constellations}
    source_ids = {source["id"] for source in sources}
    relation_type_ids = set(relations_doc["relationTypes"])

    if len(character_ids) != len(characters):
        errors.append("duplicate character id")
    if len({relation["id"] for relation in relations}) != len(relations):
        errors.append("duplicate relation id")
    if len(characters) != characters_doc["counts"]["characters"]:
        errors.append("character count does not match document")
    if len(relations) != relations_doc["counts"]["relations"]:
        errors.append("relation count does not match document")

    for character in characters:
        for field in ("names", "epithet", "summary"):
            text = character[field]
            if not text.get("en") or not text.get("zh-Hans"):
                errors.append(f"{character['id']}: incomplete bilingual {field}")
        for constellation_id in character["constellationIds"]:
            if constellation_id not in constellation_ids:
                errors.append(f"{character['id']}: unknown constellation {constellation_id}")
        for source_id in character["sourceRefs"]:
            if source_id not in source_ids:
                errors.append(f"{character['id']}: unknown source {source_id}")

    for relation in relations:
        if relation["from"] not in character_ids or relation["to"] not in character_ids:
            errors.append(f"{relation['id']}: endpoint is not a character")
        if relation["type"] not in relation_type_ids or relation["type"] not in EXPECTED_TYPES:
            errors.append(f"{relation['id']}: unexpected relation type {relation['type']}")
        if not relation["label"].get("en") or not relation["label"].get("zh-Hans"):
            errors.append(f"{relation['id']}: incomplete bilingual label")
        for source_id in relation["sourceRefs"]:
            if source_id not in source_ids:
                errors.append(f"{relation['id']}: unknown source {source_id}")

    degrees = Counter()
    for relation in relations:
        degrees[relation["from"]] += 1
        degrees[relation["to"]] += 1
    isolated = [character_id for character_id in character_ids if degrees[character_id] == 0]

    if errors:
        print("MYTHOLOGY VALIDATION FAILED")
        for error in errors:
            print(f"  ERROR: {error}")
        return 1

    print("MYTHOLOGY VALIDATION PASSED")
    print(f"  characters: {len(characters)}")
    print(f"  relations: {len(relations)}")
    print(f"  character types: {dict(sorted(Counter(c['type'] for c in characters).items()))}")
    print(f"  relation types: {len(relation_type_ids)}")
    print(f"  characters without edges (kept in archive): {len(isolated)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
