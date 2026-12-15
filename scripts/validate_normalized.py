#!/usr/bin/env python3
"""Validate the normalized ASTRA MYTHOS archive.

Usage:
    python3 scripts/validate_normalized.py

The script is intentionally dependency-free (Python standard library only).  It
checks JSON validity, non-finite values, bilingual structure, cross-file
references, the 12/142/144 zodiac invariants, raw-file integrity, and the
documented normalization rules.  On success it records a validation result in
data/manifest.json.
"""

from __future__ import annotations

import csv
import hashlib
import json
import math
import re
import sys
from collections import defaultdict
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "data" / "normalized"
MANIFEST = ROOT / "data" / "manifest.json"
SCHEMA = ROOT / "data" / "schema" / "constellation.schema.json"
RAW_HYG = ROOT / "data" / "hyg_v44.csv"
RAW_LINES = ROOT / "data" / "constellation_lines_iau.dat"
NOW = datetime.now(ZoneInfo("Asia/Shanghai")).replace(microsecond=0).isoformat()

EXPECTED_IDS = [
    "aries", "taurus", "gemini", "cancer", "leo", "virgo",
    "libra", "scorpius", "sagittarius", "capricornus", "aquarius", "pisces",
]
EXPECTED_ABBRS = ["Ari", "Tau", "Gem", "Cnc", "Leo", "Vir", "Lib", "Sco", "Sgr", "Cap", "Aqr", "Psc"]
EXPECTED_SECTION = {
    "aries": "Aries", "taurus": "Taurus", "gemini": "Gemini", "cancer": "Cancer",
    "leo": "Leo", "virgo": "Virgo", "libra": "Libra", "scorpius": "Scorpius",
    "sagittarius": "Sagittarius", "capricornus": "Capricornus", "aquarius": "Aquarius",
    "pisces": "Pisces",
}
EXPECTED_COUNTS = {
    "constellations": 12,
    "stars": 992,
    "zodiacVertices": 142,
    "zodiacSegments": 144,
    "characters": 48,
    "relations": 56,
    "sources": 24,
    "assets": 0,
}
CHARACTER_TYPES = {"deity", "deity_nymph", "hero", "heroine", "creature", "group", "personification", "mortal", "nymph", "centaur", "monster", "historical", "mythological_figure"}
VERIFICATION_STATES = {"primary-source", "secondary-source", "mixed"}
CONFIDENCE = {"high", "medium", "low"}

errors: list[str] = []
warnings: list[str] = []
checks = 0


def fail(message: str):
    errors.append(message)


def warn(message: str):
    warnings.append(message)


def load_json(path: Path, label: str):
    global checks
    checks += 1
    try:
        with path.open("r", encoding="utf-8") as f:
            return json.load(f, parse_constant=lambda value: (_ for _ in ()).throw(ValueError(f"non-finite JSON constant {value!r}")))
    except Exception as exc:  # noqa: BLE001 - report the exact file and error
        fail(f"{label}: invalid JSON: {exc}")
        return None


def sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def check_finite(value, path: str):
    global checks
    checks += 1
    if isinstance(value, float):
        if not math.isfinite(value):
            fail(f"{path}: non-finite float {value!r}")
    elif isinstance(value, dict):
        for key, child in value.items():
            check_finite(child, f"{path}.{key}")
    elif isinstance(value, list):
        for index, child in enumerate(value):
            check_finite(child, f"{path}[{index}]")


def check_bilingual(value, path: str):
    global checks
    checks += 1
    if isinstance(value, dict):
        has_en = "en" in value
        has_zh = "zh-Hans" in value
        if has_en != has_zh:
            fail(f"{path}: bilingual object must contain both 'en' and 'zh-Hans'")
        if has_en and has_zh:
            en = value["en"]
            zh = value["zh-Hans"]
            if isinstance(en, list) and isinstance(zh, list):
                if len(en) != len(zh):
                    fail(f"{path}: bilingual arrays have different lengths")
                if any(not isinstance(item, str) or not item.strip() for item in en + zh):
                    fail(f"{path}: bilingual arrays must not contain empty strings")
            elif isinstance(en, str) or en is None:
                if not (isinstance(zh, str) or zh is None):
                    fail(f"{path}: zh-Hans must be a string or null")
                if isinstance(en, str) and not en.strip():
                    fail(f"{path}: empty English text")
                if isinstance(zh, str) and not zh.strip():
                    fail(f"{path}: empty Chinese text")
            else:
                fail(f"{path}: unsupported bilingual value type {type(en).__name__}")
        for key, child in value.items():
            check_bilingual(child, f"{path}.{key}")
    elif isinstance(value, list):
        for index, child in enumerate(value):
            check_bilingual(child, f"{path}[{index}]")


def check_required(obj, required, path: str):
    global checks
    checks += 1
    if not isinstance(obj, dict):
        fail(f"{path}: expected object")
        return
    for key in required:
        if key not in obj:
            fail(f"{path}: missing required key {key!r}")


def parse_raw_lines():
    sections = []
    current = None
    for lineno, raw in enumerate(RAW_LINES.read_text(encoding="utf-8").splitlines(), 1):
        line = raw.strip()
        if line.startswith("* "):
            current = {"section": line[2:].strip(), "records": [], "asterisks": 0}
            sections.append(current)
        elif line.startswith("["):
            if current is None:
                fail(f"raw lines: record before section at line {lineno}")
                continue
            tokens = json.loads(line)
            hips = []
            flags = []
            for token in tokens:
                flag = token.endswith("*")
                hips.append(int(token[:-1] if flag else token))
                flags.append(flag)
                if flag:
                    current["asterisks"] += 1
            current["records"].append({"hips": hips, "flags": flags})
    return sections


def main():
    global checks
    constellations = load_json(OUT / "constellations.json", "constellations.json")
    stars_doc = load_json(OUT / "stars.json", "stars.json")
    characters_doc = load_json(OUT / "characters.json", "characters.json")
    relations_doc = load_json(OUT / "relations.json", "relations.json")
    sources_doc = load_json(OUT / "sources.json", "sources.json")
    assets_doc = load_json(OUT / "assets.json", "assets.json")
    manifest = load_json(MANIFEST, "manifest.json")
    schema = load_json(SCHEMA, "constellation.schema.json")

    if None in (constellations, stars_doc, characters_doc, relations_doc, sources_doc, assets_doc, manifest, schema):
        report()
        return

    check_finite(constellations, "constellations")
    check_finite(stars_doc, "stars")
    check_finite(characters_doc, "characters")
    check_finite(relations_doc, "relations")
    check_finite(sources_doc, "sources")
    check_finite(assets_doc, "assets")
    check_finite(manifest, "manifest")

    check_bilingual(constellations, "constellations")
    check_bilingual(characters_doc, "characters")
    check_bilingual(stars_doc, "stars")
    check_bilingual(relations_doc, "relations")
    check_bilingual(assets_doc, "assets")

    # --- Sources ---------------------------------------------------------
    source_list = sources_doc.get("sources", [])
    source_ids = set()
    for index, source in enumerate(source_list):
        path = f"sources.sources[{index}]"
        check_required(
            source,
            ["id", "type", "author", "title", "language", "url", "accessed", "rights", "verificationStatus", "usedFor"],
            path,
        )
        sid = source.get("id")
        if not sid:
            fail(f"{path}: empty source id")
            continue
        if sid in source_ids:
            fail(f"{path}: duplicate source id {sid!r}")
        source_ids.add(sid)
    if len(source_list) != EXPECTED_COUNTS["sources"]:
        fail(f"sources: expected {EXPECTED_COUNTS['sources']} sources, found {len(source_list)}")

    used_sources = set()

    def require_sources(refs, path):
        if not isinstance(refs, list) or not refs:
            fail(f"{path}: sourceRefs must be a non-empty array")
            return
        for ref in refs:
            if not isinstance(ref, str):
                fail(f"{path}: sourceRef {ref!r} is not a string")
            elif ref not in source_ids:
                fail(f"{path}: unknown sourceRef {ref!r}")
            else:
                used_sources.add(ref)

    # --- Constellations -------------------------------------------------
    check_required(
        constellations,
        [
            "schemaVersion", "generatedAt", "locales", "defaultLocale",
            "translationStatus", "academicNotice", "academicNoticeSourceRefs",
            "zodiacNotice", "zodiacNoticeSourceRefs", "ophiuchusNote",
            "fallbackAliases", "lineFileAudit", "counts", "constellations",
        ],
        "constellations",
    )
    if constellations.get("locales") != ["en", "zh-Hans"]:
        fail("constellations: locales must be ['en', 'zh-Hans']")
    if constellations.get("translationStatus") != "draft":
        fail("constellations: top-level translationStatus must be 'draft'")
    if constellations.get("defaultLocale") != "en":
        fail("constellations: defaultLocale must be 'en'")
    require_sources(constellations.get("academicNoticeSourceRefs"), "constellations.academicNoticeSourceRefs")
    require_sources(constellations.get("zodiacNoticeSourceRefs"), "constellations.zodiacNoticeSourceRefs")

    ophi = constellations.get("ophiuchusNote", {})
    check_required(ophi, ["status", "en", "zh-Hans", "sourceRefs"], "constellations.ophiuchusNote")
    if ophi.get("status") != "educational-note-only":
        fail("constellations.ophiuchusNote: status must be educational-note-only")
    require_sources(ophi.get("sourceRefs"), "constellations.ophiuchusNote")

    aliases = constellations.get("fallbackAliases", [])
    if len(aliases) != 1:
        fail("constellations.fallbackAliases: expected exactly one alias")
    else:
        alias = aliases[0]
        if alias.get("hip") != 55203 or alias.get("matchField") != "hd" or alias.get("matchValue") != "98231":
            fail("constellations.fallbackAliases: HIP 55203 -> HD 98231 alias is malformed")
        if alias.get("hygId") != 118742:
            fail("constellations.fallbackAliases: expected HYG id 118742 for HD 98231")
        require_sources(alias.get("sourceRefs"), "constellations.fallbackAliases[0]")

    line_audit = constellations.get("lineFileAudit", {})
    check_required(
        line_audit,
        ["sections", "polylines", "segments", "uniqueHip", "asteriskOccurrences", "neighbouringConstellationVertices", "serpensMapping", "noFigureSections"],
        "constellations.lineFileAudit",
    )
    if line_audit.get("sections") != 89:
        fail("constellations.lineFileAudit.sections must be 89")
    if line_audit.get("polylines") != 163:
        fail("constellations.lineFileAudit.polylines must be 163")
    if line_audit.get("segments") != 750:
        fail("constellations.lineFileAudit.segments must be 750")
    if line_audit.get("uniqueHip") != 742:
        fail("constellations.lineFileAudit.uniqueHip must be 742")
    if line_audit.get("asteriskOccurrences") != 5:
        fail("constellations.lineFileAudit.asteriskOccurrences must be 5")
    neighbour_entries = line_audit.get("neighbouringConstellationVertices", [])
    if len(neighbour_entries) != 4:
        fail("lineFileAudit: expected four unique neighbouring-constellation vertices")
    if sum(e.get("occurrences", 0) for e in neighbour_entries) != 5:
        fail("lineFileAudit: neighbouring-constellation occurrences must sum to 5")
    if {e.get("hip") for e in neighbour_entries} != {677, 39429, 84012, 88048}:
        fail("lineFileAudit: unexpected neighbouring-constellation HIP set")
    if line_audit.get("serpensMapping") != [
        {"section": "SerpensA", "abbreviation": "Ser"},
        {"section": "SerpensB", "abbreviation": "Ser"},
    ]:
        fail("lineFileAudit: SerpensA/SerpensB must both map to Ser")
    if sorted(line_audit.get("noFigureSections", [])) != ["Mensa", "Microscopium"]:
        fail("lineFileAudit: expected Mensa and Microscopium as no-figure sections")

    profiles = constellations.get("constellations", [])
    if len(profiles) != EXPECTED_COUNTS["constellations"]:
        fail(f"constellations: expected 12 profiles, found {len(profiles)}")
    profile_ids = [p.get("id") for p in profiles]
    if profile_ids != EXPECTED_IDS:
        fail(f"constellations: ids/order mismatch: {profile_ids}")
    counts = constellations.get("counts", {})
    if counts.get("constellations") != 12:
        fail("constellations.counts.constellations must be 12")
    if counts.get("zodiacVertices") != 142:
        fail("constellations.counts.zodiacVertices must be 142")
    if counts.get("zodiacSegments") != 144:
        fail("constellations.counts.zodiacSegments must be 144")

    # --- Stars index -----------------------------------------------------
    check_required(stars_doc, ["schemaVersion", "generatedAt", "coordinateFrame", "selection", "counts", "stars"], "stars")
    star_list = stars_doc.get("stars", [])
    star_by_hip = {}
    hyg_ids = set()
    for index, star in enumerate(star_list):
        path = f"stars.stars[{index}]"
        check_required(
            star,
            [
                "hip", "hygId", "hd", "hr", "gl", "name", "nameStatus", "nameSource",
                "designation", "bayer", "flamsteed", "magnitude", "absoluteMagnitude",
                "spectralType", "colorIndex", "distancePc", "distanceStatus", "raHours",
                "decDeg", "radialVelocityKmS", "radialVelocityStatus", "luminositySolar",
                "hygConstellation", "comp", "isStickFigureVertex", "role",
                "constellationIds", "sourceRefs",
            ],
            path,
        )
        hip = star.get("hip")
        if not isinstance(hip, int) or hip <= 0:
            fail(f"{path}: invalid HIP {hip!r}")
            continue
        if hip in star_by_hip:
            fail(f"{path}: duplicate HIP {hip}")
        star_by_hip[hip] = star
        if star.get("hygId") in hyg_ids:
            fail(f"{path}: duplicate HYG id {star.get('hygId')}")
        hyg_ids.add(star.get("hygId"))
        if star.get("comp") != 1:
            fail(f"{path}: HIP {hip} is not a primary component (comp != 1)")
        if star.get("distanceStatus") == "missing-or-dubious" and star.get("distancePc") is not None:
            fail(f"{path}: sentinel distance must have distancePc=null")
        if star.get("distanceStatus") == "reported" and star.get("distancePc") is None:
            fail(f"{path}: reported distance must not be null")
        if star.get("radialVelocityStatus") == "unknown-or-default" and star.get("radialVelocityKmS") is not None:
            fail(f"{path}: unknown/default radial velocity must be null")
        if star.get("radialVelocityStatus") == "reported" and star.get("radialVelocityKmS") is None:
            fail(f"{path}: reported radial velocity must not be null")
        if not (0 <= star.get("raHours", -1) <= 24):
            fail(f"{path}: raHours out of range")
        if not (-90 <= star.get("decDeg", -91) <= 90):
            fail(f"{path}: decDeg out of range")
        require_sources(star.get("sourceRefs"), f"{path}.sourceRefs")
        for cid in star.get("constellationIds", []):
            if cid not in EXPECTED_IDS:
                fail(f"{path}: unknown constellationId {cid!r}")

    if len(star_list) != EXPECTED_COUNTS["stars"]:
        fail(f"stars: expected {EXPECTED_COUNTS['stars']} records, found {len(star_list)}")
    if stars_doc.get("counts", {}).get("stars") != len(star_list):
        fail("stars.counts.stars does not match the array length")
    if stars_doc.get("counts", {}).get("zodiacVertexCount") != 142:
        fail("stars.counts.zodiacVertexCount must be 142")
    if stars_doc.get("counts", {}).get("backgroundStarCount") != 850:
        fail("stars.counts.backgroundStarCount must be 850")

    # --- Characters ------------------------------------------------------
    character_list = characters_doc.get("characters", [])
    character_by_id = {}
    for index, char in enumerate(character_list):
        path = f"characters.characters[{index}]"
        check_required(
            char,
            ["id", "type", "names", "epithet", "summary", "constellationIds", "sourceRefs", "verificationStatus", "reviewStatus", "translationStatus"],
            path,
        )
        cid = char.get("id")
        if not cid or cid in character_by_id:
            fail(f"{path}: missing or duplicate character id {cid!r}")
            continue
        character_by_id[cid] = char
        if char.get("type") not in CHARACTER_TYPES:
            fail(f"{path}: unknown character type {char.get('type')!r}")
        if char.get("verificationStatus") not in VERIFICATION_STATES:
            fail(f"{path}: unknown verificationStatus {char.get('verificationStatus')!r}")
        if char.get("reviewStatus") != "draft":
            fail(f"{path}: reviewStatus must be draft")
        if char.get("translationStatus") != "draft":
            fail(f"{path}: translationStatus must be draft")
        if not char.get("constellationIds"):
            fail(f"{path}: character must be linked to at least one constellation")
        for constellation_id in char.get("constellationIds", []):
            if constellation_id not in EXPECTED_IDS:
                fail(f"{path}: unknown constellationId {constellation_id!r}")
        require_sources(char.get("sourceRefs"), f"{path}.sourceRefs")
        for field in ("names", "epithet", "summary"):
            obj = char.get(field)
            if not isinstance(obj, dict) or "en" not in obj or "zh-Hans" not in obj:
                fail(f"{path}.{field}: must be a bilingual object")
    if len(character_list) != EXPECTED_COUNTS["characters"]:
        fail(f"characters: expected {EXPECTED_COUNTS['characters']}, found {len(character_list)}")

    # --- Relations -------------------------------------------------------
    relation_list = relations_doc.get("relations", [])
    relation_types = relations_doc.get("relationTypes", {})
    relation_ids = set()
    relation_keys = set()
    for index, rel in enumerate(relation_list):
        path = f"relations.relations[{index}]"
        check_required(
            rel,
            ["id", "from", "to", "type", "directed", "label", "sourceRefs", "confidence", "verificationStatus", "constellationIds", "reviewStatus", "translationStatus"],
            path,
        )
        rid = rel.get("id")
        if not rid or rid in relation_ids:
            fail(f"{path}: missing or duplicate relation id {rid!r}")
            continue
        relation_ids.add(rid)
        if rel.get("from") not in character_by_id:
            fail(f"{path}: unknown from character {rel.get('from')!r}")
        if rel.get("to") not in character_by_id:
            fail(f"{path}: unknown to character {rel.get('to')!r}")
        if rel.get("type") not in relation_types:
            fail(f"{path}: unknown relation type {rel.get('type')!r}")
        if not isinstance(rel.get("directed"), bool):
            fail(f"{path}: directed must be boolean")
        if rel.get("confidence") not in CONFIDENCE:
            fail(f"{path}: unknown confidence {rel.get('confidence')!r}")
        if rel.get("verificationStatus") not in VERIFICATION_STATES:
            fail(f"{path}: unknown verificationStatus {rel.get('verificationStatus')!r}")
        if rel.get("reviewStatus") != "draft":
            fail(f"{path}: reviewStatus must be draft")
        if rel.get("translationStatus") != "draft":
            fail(f"{path}: translationStatus must be draft")
        label = rel.get("label")
        if not isinstance(label, dict) or "en" not in label or "zh-Hans" not in label:
            fail(f"{path}.label: must be a bilingual object")
        require_sources(rel.get("sourceRefs"), f"{path}.sourceRefs")
        key = (rel.get("from"), rel.get("to"), rel.get("type"), (rel.get("label") or {}).get("en"))
        if key in relation_keys:
            fail(f"{path}: duplicate relation edge {key!r}")
        relation_keys.add(key)
        for constellation_id in rel.get("constellationIds", []):
            if constellation_id not in EXPECTED_IDS:
                fail(f"{path}: unknown constellationId {constellation_id!r}")
    if len(relation_list) != EXPECTED_COUNTS["relations"]:
        fail(f"relations: expected {EXPECTED_COUNTS['relations']}, found {len(relation_list)}")

    # --- Per-constellation checks ---------------------------------------
    all_zodiac_hips = set()
    all_segments = 0
    for index, profile in enumerate(profiles):
        path = f"constellations.constellations[{index}]"
        pid = profile.get("id")
        if pid not in EXPECTED_IDS:
            fail(f"{path}: unknown id {pid!r}")
            continue
        if profile.get("slug") != pid:
            fail(f"{path}: slug must equal id")
        if profile.get("route") != f"/constellations/{pid}":
            fail(f"{path}: route mismatch")
        if profile.get("constellationType") != "zodiac":
            fail(f"{path}: constellationType must be zodiac")
        if profile.get("traditionalZodiacOrder") != EXPECTED_IDS.index(pid) + 1:
            fail(f"{path}: traditionalZodiacOrder mismatch")
        iau = profile.get("iau", {})
        if iau.get("abbreviation") != EXPECTED_ABBRS[EXPECTED_IDS.index(pid)]:
            fail(f"{path}: IAU abbreviation mismatch")
        if iau.get("name") != EXPECTED_SECTION[pid]:
            fail(f"{path}: IAU name mismatch")
        if not iau.get("nameZh"):
            fail(f"{path}: missing Chinese constellation name")

        astronomy = profile.get("astronomy", {})
        stick = astronomy.get("stickFigure", {})
        lines = stick.get("lines", [])
        if not isinstance(lines, list) or not lines:
            fail(f"{path}: stickFigure.lines must be a non-empty array")
            continue
        line_hips = []
        segments = 0
        for line_index, line in enumerate(lines):
            if not isinstance(line, list) or len(line) < 2:
                fail(f"{path}.lines[{line_index}]: must have at least two HIPs")
                continue
            if any(not isinstance(h, int) or h <= 0 for h in line):
                fail(f"{path}.lines[{line_index}]: non-integer HIP")
            for a, b in zip(line, line[1:]):
                if a == b:
                    fail(f"{path}.lines[{line_index}]: zero-length segment at HIP {a}")
                segments += 1
            line_hips.extend(line)
        unique_line_hips = set(line_hips)
        all_zodiac_hips.update(unique_line_hips)
        all_segments += segments
        if stick.get("segmentCount") != segments:
            fail(f"{path}: segmentCount {stick.get('segmentCount')} != actual {segments}")
        if stick.get("vertexCount") != len(unique_line_hips):
            fail(f"{path}: vertexCount {stick.get('vertexCount')} != actual {len(unique_line_hips)}")
        require_sources(stick.get("sourceRefs"), f"{path}.stickFigure.sourceRefs")
        if stick.get("neighbouringConstellationVertices"):
            fail(f"{path}: zodiac profiles should not contain neighbouring-constellation vertices")

        star_hips = set()
        for star in astronomy.get("stars", []):
            hip = star.get("hip")
            star_hips.add(hip)
            if hip not in star_by_hip:
                fail(f"{path}: star HIP {hip} missing from stars.json")
                continue
            index_star = star_by_hip[hip]
            if index_star.get("isStickFigureVertex") is not True:
                fail(f"{path}: HIP {hip} is not flagged as a zodiac vertex in stars.json")
            if star.get("constellationIds") != [pid]:
                fail(f"{path}: star HIP {hip} constellationIds should be [{pid!r}]")
            if star.get("distanceStatus") == "missing-or-dubious" and star.get("distancePc") is not None:
                fail(f"{path}: star HIP {hip} sentinel distance not null")
        if star_hips != unique_line_hips:
            fail(f"{path}: star list does not match stick-figure vertices")

        sentinel = sorted(
            star.get("hip") for star in astronomy.get("stars", [])
            if star.get("distanceStatus") == "missing-or-dubious"
        )
        if profile.get("dataQuality", {}).get("sentinelDistances") != sentinel:
            fail(f"{path}: sentinelDistances do not match star list")

        myth = profile.get("mythology", {})
        if not myth.get("sourceRefs"):
            fail(f"{path}.mythology: missing sourceRefs")
        require_sources(myth.get("sourceRefs"), f"{path}.mythology.sourceRefs")
        variants = myth.get("variants", [])
        if not variants:
            fail(f"{path}.mythology: at least one variant is required")
        variant_ids = set()
        for v_index, variant in enumerate(variants):
            vpath = f"{path}.mythology.variants[{v_index}]"
            if not variant.get("id"):
                fail(f"{vpath}: missing id")
            elif variant.get("id") in variant_ids:
                fail(f"{vpath}: duplicate variant id {variant.get('id')!r}")
            else:
                variant_ids.add(variant.get("id"))
            require_sources(variant.get("sourceRefs"), f"{vpath}.sourceRefs")
            if variant.get("verificationStatus") not in VERIFICATION_STATES:
                fail(f"{vpath}: unknown verificationStatus")
            for field in ("label", "tradition", "summary"):
                obj = variant.get(field)
                if not isinstance(obj, dict) or "en" not in obj or "zh-Hans" not in obj:
                    fail(f"{vpath}.{field}: must be bilingual")
        char_ids = myth.get("characterIds", [])
        if not char_ids:
            fail(f"{path}: mythology.characterIds is empty")
        if len(char_ids) != len(set(char_ids)):
            fail(f"{path}: duplicate characterIds")
        for cid in char_ids:
            if cid not in character_by_id:
                fail(f"{path}: unknown character id {cid!r}")
        for uncertainty in myth.get("uncertainties", []):
            if not isinstance(uncertainty, dict) or "en" not in uncertainty or "zh-Hans" not in uncertainty:
                fail(f"{path}: uncertainty must be bilingual")
        if myth.get("translationStatus") != "draft":
            fail(f"{path}: mythology.translationStatus must be draft")

        review = profile.get("review", {})
        if review.get("status") != "draft":
            fail(f"{path}: review.status must be draft")
        if not str(review.get("astronomy", "")).startswith("verified"):
            fail(f"{path}: review.astronomy must be marked verified")
        if not str(review.get("stickFigure", "")).startswith("verified"):
            fail(f"{path}: review.stickFigure must be marked verified")
        if review.get("mythology") != "draft":
            fail(f"{path}: review.mythology must be draft")
        if review.get("translation") != "draft":
            fail(f"{path}: review.translation must be draft")
        if review.get("images") != "missing":
            fail(f"{path}: review.images must be missing")

        if profile.get("assets") != []:
            fail(f"{path}: assets must be empty in this phase")

    if len(all_zodiac_hips) != EXPECTED_COUNTS["zodiacVertices"]:
        fail(f"zodiac: expected 142 unique HIPs, found {len(all_zodiac_hips)}")
    if all_segments != EXPECTED_COUNTS["zodiacSegments"]:
        fail(f"zodiac: expected 144 segments, found {all_segments}")
    missing_from_stars = all_zodiac_hips - set(star_by_hip)
    if missing_from_stars:
        fail(f"zodiac HIPs missing from stars.json: {sorted(missing_from_stars)}")

    # --- Character/constellation consistency ----------------------------
    for cid, char in character_by_id.items():
        expected = {
            p["id"] for p in profiles if cid in p.get("mythology", {}).get("characterIds", [])
        }
        if set(char.get("constellationIds", [])) != expected:
            fail(f"characters.{cid}: constellationIds mismatch; expected {sorted(expected)}")

    # --- Relation/constellation consistency -----------------------------
    char_constellations = {
        cid: set(char.get("constellationIds", []))
        for cid, char in character_by_id.items()
    }
    for rel in relation_list:
        expected = sorted(
            char_constellations.get(rel.get("from"), set())
            & char_constellations.get(rel.get("to"), set())
        )
        if sorted(rel.get("constellationIds", [])) != expected:
            fail(f"relations.{rel.get('id')}: constellationIds mismatch; expected {expected}")

    # --- Assets ----------------------------------------------------------
    check_required(assets_doc, ["schemaVersion", "generatedAt", "policy", "assets"], "assets")
    if assets_doc.get("assets") != []:
        fail("assets: expected an empty array in this phase")
    if assets_doc.get("policy", {}).get("requiresCredit") is not True:
        fail("assets.policy.requiresCredit must be true")

    # --- Raw file integrity ---------------------------------------------
    raw_sections = parse_raw_lines()
    if len(raw_sections) != 89:
        fail(f"raw lines: expected 89 sections, found {len(raw_sections)}")
    raw_polylines = sum(len(s["records"]) for s in raw_sections)
    raw_segments = sum(len(r["hips"]) - 1 for s in raw_sections for r in s["records"])
    raw_asterisks = sum(s["asterisks"] for s in raw_sections)
    raw_unique_hips = {
        hip for s in raw_sections for r in s["records"] for hip in r["hips"]
    }
    if raw_polylines != 163:
        fail(f"raw lines: expected 163 polylines, found {raw_polylines}")
    if raw_segments != 750:
        fail(f"raw lines: expected 750 segments, found {raw_segments}")
    if raw_asterisks != 5:
        fail(f"raw lines: expected 5 asterisk occurrences, found {raw_asterisks}")
    if len(raw_unique_hips) != 742:
        fail(f"raw lines: expected 742 unique HIPs, found {len(raw_unique_hips)}")

    raw_section_by_name = {s["section"]: s for s in raw_sections}
    for pid in EXPECTED_IDS:
        section = raw_section_by_name.get(EXPECTED_SECTION[pid])
        if section is None:
            fail(f"raw lines: missing section {EXPECTED_SECTION[pid]}")
            continue
        expected_lines = [r["hips"] for r in section["records"]]
        profile = next(p for p in profiles if p.get("id") == pid)
        if profile["astronomy"]["stickFigure"]["lines"] != expected_lines:
            fail(f"{pid}: stickFigure lines do not match the raw .dat file")

    # HIP 55203 must be present once in the raw line file and must have an alias.
    occurrences = sum(
        1 for s in raw_sections for r in s["records"] for hip in r["hips"] if hip == 55203
    )
    if occurrences != 1:
        fail(f"raw lines: expected HIP 55203 once, found {occurrences}")
    if not any(a.get("hip") == 55203 for a in aliases):
        fail("constellations: missing HIP 55203 alias")

    with RAW_HYG.open("r", encoding="utf-8", newline="") as f:
        hyg_rows = list(csv.DictReader(f))
    if len(hyg_rows) != 119_614:
        fail(f"raw HYG: expected 119,614 records, found {len(hyg_rows)}")
    hyg_by_hip = {r["hip"]: r for r in hyg_rows if r["hip"]}
    if len(hyg_by_hip) != 117_951:
        fail(f"raw HYG: expected 117,951 unique HIPs, found {len(hyg_by_hip)}")
    if len(set(hyg_by_hip)) != len(hyg_by_hip):
        fail("raw HYG: duplicate HIP values")

    for star in star_list:
        hip = str(star["hip"])
        row = hyg_by_hip.get(hip)
        if row is None:
            fail(f"stars: HIP {hip} not present in raw HYG")
            continue
        if star["hygId"] != int(row["id"]):
            fail(f"stars: HIP {hip} hygId mismatch")
        if abs(star["magnitude"] - float(row["mag"])) > 1e-9:
            fail(f"stars: HIP {hip} magnitude mismatch")
        if abs(star["raHours"] - float(row["ra"])) > 1e-9:
            fail(f"stars: HIP {hip} RA mismatch")
        if abs(star["decDeg"] - float(row["dec"])) > 1e-9:
            fail(f"stars: HIP {hip} Dec mismatch")
        expected_dist = float(row["dist"]) if float(row["dist"]) < 100000 else None
        if star["distancePc"] != expected_dist:
            fail(f"stars: HIP {hip} distance mismatch")
        expected_rv = float(row["rv"]) if float(row["rv"]) != 0.0 else None
        if star["radialVelocityKmS"] != expected_rv:
            fail(f"stars: HIP {hip} radial velocity mismatch")
        if star["hygConstellation"] != (row["con"] or None):
            fail(f"stars: HIP {hip} constellation label mismatch")
        if star["comp"] != int(row["comp"]):
            fail(f"stars: HIP {hip} comp mismatch")

    # --- Manifest hashes -------------------------------------------------
    manifest_hyg = manifest.get("rawDatasets", {}).get("hyg", {})
    manifest_lines = manifest.get("rawDatasets", {}).get("stickFigures", {})
    if manifest_hyg.get("sha256") != sha256(RAW_HYG):
        fail("manifest: HYG raw hash does not match the file")
    if manifest_lines.get("sha256") != sha256(RAW_LINES):
        fail("manifest: line-file raw hash does not match the file")
    for filename, entry in manifest.get("normalizedFiles", {}).items():
        path = ROOT / entry["path"]
        if not path.exists():
            fail(f"manifest: normalized file missing: {path}")
            continue
        if sha256(path) != entry["sha256"]:
            fail(f"manifest: hash mismatch for {path}")

    # --- Schema file -----------------------------------------------------
    if schema.get("$schema") != "https://json-schema.org/draft/2020-12/schema":
        fail("schema: unexpected $schema")
    if "$defs" not in schema:
        fail("schema: missing $defs")
    if "constellation" not in schema.get("$defs", {}):
        fail("schema: missing $defs.constellation")

    # --- Warnings for unused sources ------------------------------------
    unused = sorted(source_ids - used_sources)
    if unused:
        warnings.append(f"Sources not referenced by the normalized content: {unused}")
    if len(used_sources) != len(source_ids):
        warnings.append(f"Used {len(used_sources)} of {len(source_ids)} sources")

    report()


def report():
    global checks
    if errors:
        print("VALIDATION FAILED")
        for error in errors:
            print(f"  ERROR: {error}")
        for warning in warnings:
            print(f"  WARNING: {warning}")
        print(f"\nChecks performed: {checks}")
        print(f"Errors: {len(errors)}")
        sys.exit(1)

    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    manifest["validation"] = {
        "script": "scripts/validate_normalized.py",
        "command": "python3 scripts/validate_normalized.py",
        "status": "passed",
        "lastRun": NOW,
        "checksPerformed": checks,
        "errors": 0,
    }
    with MANIFEST.open("w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2, allow_nan=False)
        f.write("\n")

    print("VALIDATION PASSED")
    print(f"  checks performed: {checks}")
    print(f"  constellations: {EXPECTED_COUNTS['constellations']}")
    print(f"  unique zodiac HIPs: {EXPECTED_COUNTS['zodiacVertices']}")
    print(f"  zodiac segments: {EXPECTED_COUNTS['zodiacSegments']}")
    print(f"  stars: {EXPECTED_COUNTS['stars']}")
    print(f"  characters: {EXPECTED_COUNTS['characters']}")
    print(f"  relations: {EXPECTED_COUNTS['relations']}")
    print(f"  sources: {EXPECTED_COUNTS['sources']}")
    print(f"  assets: {EXPECTED_COUNTS['assets']}")
    if warnings:
        print("  warnings:")
        for warning in warnings:
            print(f"    - {warning}")


if __name__ == "__main__":
    main()
