#!/usr/bin/env python3
"""Build the normalized ASTRA MYTHOS data archive from the immutable raw files.

Usage:
    python3 scripts/build_normalized.py

The script reads, but never writes, data/hyg_v44.csv and
data/constellation_lines_iau.dat.  It writes only data/normalized/*.json and
data/manifest.json.  It uses HIP as the star join key, applies the documented
HIP 55203 -> HD 98231 fallback, preserves the neighbouring-constellation flag,
and marks all Chinese content as draft.
"""

from __future__ import annotations

import csv
import hashlib
import json
import math
import re
import sys
from collections import defaultdict
from copy import deepcopy
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parents[1]
RAW_HYG = ROOT / "data" / "hyg_v44.csv"
RAW_LINES = ROOT / "data" / "constellation_lines_iau.dat"
OUT_DIR = ROOT / "data" / "normalized"
SCHEMA_DIR = ROOT / "data" / "schema"

sys.path.insert(0, str(ROOT / "scripts"))
from content_mythology import MYTHOLOGY  # noqa: E402
from content_characters import CHARACTERS, RELATIONS  # noqa: E402
from content_sources import SOURCES, RELATION_TYPES  # noqa: E402

NOW = datetime.now(ZoneInfo("Asia/Shanghai")).replace(microsecond=0).isoformat()
ACCESSED = "2026-11-20"

EXPECTED_HYG_COLUMNS = [
    "id", "hip", "hd", "hr", "gl", "bf", "proper", "ra", "dec", "dist",
    "pmra", "pmdec", "rv", "mag", "absmag", "spect", "ci", "x", "y", "z",
    "vx", "vy", "vz", "rarad", "decrad", "pmrarad", "pmdecrad", "bayer",
    "flam", "con", "comp", "comp_primary", "base", "lum", "var", "var_min",
    "var_max",
]

ZODIAC = [
    {"id": "aries", "section": "Aries", "abbr": "Ari", "order": 1, "zh": "白羊座", "en": "The Ram", "genitive": "Arietis"},
    {"id": "taurus", "section": "Taurus", "abbr": "Tau", "order": 2, "zh": "金牛座", "en": "The Bull", "genitive": "Tauri"},
    {"id": "gemini", "section": "Gemini", "abbr": "Gem", "order": 3, "zh": "双子座", "en": "The Twins", "genitive": "Geminorum"},
    {"id": "cancer", "section": "Cancer", "abbr": "Cnc", "order": 4, "zh": "巨蟹座", "en": "The Crab", "genitive": "Cancri"},
    {"id": "leo", "section": "Leo", "abbr": "Leo", "order": 5, "zh": "狮子座", "en": "The Lion", "genitive": "Leonis"},
    {"id": "virgo", "section": "Virgo", "abbr": "Vir", "order": 6, "zh": "处女座", "en": "The Virgin", "genitive": "Virginis"},
    {"id": "libra", "section": "Libra", "abbr": "Lib", "order": 7, "zh": "天秤座", "en": "The Scales", "genitive": "Librae"},
    {"id": "scorpius", "section": "Scorpius", "abbr": "Sco", "order": 8, "zh": "天蝎座", "en": "The Scorpion", "genitive": "Scorpii"},
    {"id": "sagittarius", "section": "Sagittarius", "abbr": "Sgr", "order": 9, "zh": "射手座（人马座）", "en": "The Archer", "genitive": "Sagittarii"},
    {"id": "capricornus", "section": "Capricornus", "abbr": "Cap", "order": 10, "zh": "摩羯座", "en": "The Sea Goat", "genitive": "Capricorni"},
    {"id": "aquarius", "section": "Aquarius", "abbr": "Aqr", "order": 11, "zh": "水瓶座", "en": "The Water Bearer", "genitive": "Aquarii"},
    {"id": "pisces", "section": "Pisces", "abbr": "Psc", "order": 12, "zh": "双鱼座", "en": "The Fishes", "genitive": "Piscium"},
]

ZODIAC_BY_SECTION = {z["section"]: z for z in ZODIAC}
ZODIAC_BY_ID = {z["id"]: z for z in ZODIAC}
ZODIAC_BY_ABBR = {z["abbr"]: z for z in ZODIAC}

# Canonical normalisation of the 89 section headers in the line file.
# SerpensA and SerpensB are two parts of the single IAU constellation Serpens.
SECTION_TO_ABBR = {
    "Andromeda": "And", "Antlia": "Ant", "Apus": "Aps", "Aquarius": "Aqr",
    "Aquila": "Aql", "Ara": "Ara", "Aries": "Ari", "Auriga": "Aur",
    "Bootes": "Boo", "Caelum": "Cae", "Camelopardalis": "Cam",
    "Cancer": "Cnc", "CanesVenatici": "CVn", "CanisMajor": "CMa",
    "CanisMinor": "CMi", "Capricornus": "Cap", "Carina": "Car",
    "Cassiopeia": "Cas", "Centaurus": "Cen", "Cepheus": "Cep",
    "Cetus": "Cet", "Chamaeleon": "Cha", "Circinus": "Cir",
    "Columba": "Col", "ComaBerenices": "Com", "CoronaAustralis": "CrA",
    "CoronaBorealis": "CrB", "Corvus": "Crv", "Crater": "Crt",
    "Crux": "Cru", "Cygnus": "Cyg", "Delphinus": "Del", "Dorado": "Dor",
    "Draco": "Dra", "Equuleus": "Equ", "Eridanus": "Eri",
    "Fornax": "For", "Gemini": "Gem", "Grus": "Gru", "Hercules": "Her",
    "Horologium": "Hor", "Hydra": "Hya", "Hydrus": "Hyi", "Indus": "Ind",
    "Lacerta": "Lac", "Leo": "Leo", "LeoMinor": "LMi", "Lepus": "Lep",
    "Libra": "Lib", "Lupus": "Lup", "Lynx": "Lyn", "Lyra": "Lyr",
    "Mensa": "Men", "Microscopium": "Mic", "Monoceros": "Mon",
    "Musca": "Mus", "Norma": "Nor", "Octans": "Oct", "Ophiuchus": "Oph",
    "Orion": "Ori", "Pavo": "Pav", "Pegasus": "Peg", "Perseus": "Per",
    "Phoenix": "Phe", "Pictor": "Pic", "Pisces": "Psc",
    "PiscisAustrinus": "PsA", "Puppis": "Pup", "Pyxis": "Pyx",
    "Reticulum": "Ret", "Sagitta": "Sge", "Sagittarius": "Sgr",
    "Scorpius": "Sco", "Sculptor": "Scl", "Scutum": "Sct",
    "SerpensA": "Ser", "SerpensB": "Ser", "Sextans": "Sex",
    "Taurus": "Tau", "Telescopium": "Tel", "Triangulum": "Tri",
    "TriangulumAustrale": "TrA", "Tucana": "Tuc", "UrsaMajor": "UMa",
    "UrsaMinor": "UMi", "Vela": "Vel", "Virgo": "Vir", "Volans": "Vol",
    "Vulpecula": "Vul",
}

# The only documented HIP gap used by the IAU stick figures.  HYG v4.4
# deliberately deleted HIP 55203 because it was not associated with a valid
# data set; the two components of Xi UMa remain under HD 98231 / HD 98230.
HIP_ALIASES = {
    55203: {
        "hip": 55203,
        "matchField": "hd",
        "matchValue": "98231",
        "hygId": 118742,
        "reason": "HYG v4.4 deleted HIP 55203 (Xi UMa) because it was not associated with a valid data set; HD 98231 is the primary component (comp=1).",
        "sourceRefs": ["hyg-v44-version-info"],
        "isZodiac": False,
        "appliesTo": "Ursa Major (not part of the 12-profile zodiac set)",
    }
}


def sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def opt_int(value: str):
    return int(value) if value not in ("", None) else None


def opt_float(value: str):
    return float(value) if value not in ("", None) else None


def normalize_bf(value: str) -> str:
    return re.sub(r"\s+", " ", value).strip()


def load_hyg():
    with RAW_HYG.open("r", encoding="utf-8", newline="") as f:
        reader = csv.DictReader(f)
        if reader.fieldnames != EXPECTED_HYG_COLUMNS:
            raise SystemExit(
                "Unexpected HYG columns.\nExpected: {}\nFound: {}".format(
                    EXPECTED_HYG_COLUMNS, reader.fieldnames
                )
            )
        rows = list(reader)
    if len(rows) != 119_614:
        raise SystemExit(f"Unexpected HYG record count: {len(rows)}")
    by_hip = {r["hip"]: r for r in rows if r["hip"]}
    by_hd = defaultdict(list)
    for r in rows:
        if r["hd"]:
            by_hd[r["hd"]].append(r)
    if len(by_hip) != 117_951:
        raise SystemExit(f"Unexpected unique HIP count: {len(by_hip)}")
    return rows, by_hip, by_hd


def parse_lines():
    sections = []
    current = None
    for lineno, raw_line in enumerate(RAW_LINES.read_text(encoding="utf-8").splitlines(), 1):
        line = raw_line.strip()
        if line.startswith("* "):
            name = line[2:].strip()
            if name not in SECTION_TO_ABBR:
                raise SystemExit(f"Unmapped section name: {name!r} at line {lineno}")
            current = {"section": name, "abbr": SECTION_TO_ABBR[name], "records": []}
            sections.append(current)
        elif line.startswith("["):
            if current is None:
                raise SystemExit(f"Record before first section at line {lineno}")
            tokens = json.loads(line)
            hips = []
            flags = []
            for token in tokens:
                is_neighbour = token.endswith("*")
                hips.append(int(token[:-1] if is_neighbour else token))
                flags.append(is_neighbour)
            current["records"].append(
                {"raw": tokens, "hips": hips, "neighbouring": flags, "line": lineno}
            )
    if len(sections) != 89:
        raise SystemExit(f"Unexpected section count: {len(sections)}")
    if sum(len(s["records"]) for s in sections) != 163:
        raise SystemExit("Unexpected polyline count")
    return sections


def resolve_hip(hip: int, by_hip, by_hd):
    """Return (HYG row, alias record or None)."""
    row = by_hip.get(str(hip))
    if row is not None:
        return row, None
    alias = HIP_ALIASES.get(hip)
    if alias is None:
        return None, None
    candidates = by_hd.get(alias["matchValue"], [])
    primary = [r for r in candidates if r["comp"] == "1"] or candidates
    if len(primary) != 1:
        raise SystemExit(f"Ambiguous fallback for HIP {hip}: {len(primary)} candidates")
    return primary[0], alias


def star_record(row, constellation_ids, is_vertex: bool, role: str):
    hip = int(row["hip"])
    dist = float(row["dist"])
    dist_status = "missing-or-dubious" if dist >= 100000 else "reported"
    rv = float(row["rv"])
    rv_status = "unknown-or-default" if rv == 0.0 else "reported"
    bf = normalize_bf(row["bf"])
    proper = row["proper"].strip()
    name = proper or bf or f"HIP {hip}"
    name_source = "proper" if proper else ("designation" if bf else "hip")
    return {
        "hip": hip,
        "hygId": int(row["id"]),
        "hd": opt_int(row["hd"]),
        "hr": opt_int(row["hr"]),
        "gl": row["gl"] or None,
        "name": {"en": name, "zh-Hans": None},
        "nameStatus": "zh-Hans-pending",
        "nameSource": name_source,
        "designation": bf or None,
        "bayer": row["bayer"] or None,
        "flamsteed": row["flam"] or None,
        "magnitude": float(row["mag"]),
        "absoluteMagnitude": float(row["absmag"]),
        "spectralType": row["spect"] or None,
        "colorIndex": opt_float(row["ci"]),
        "distancePc": dist if dist < 100000 else None,
        "distanceStatus": dist_status,
        "raHours": float(row["ra"]),
        "decDeg": float(row["dec"]),
        "radialVelocityKmS": rv if rv != 0.0 else None,
        "radialVelocityStatus": rv_status,
        "luminositySolar": opt_float(row["lum"]),
        "hygConstellation": row["con"] or None,
        "comp": int(row["comp"]),
        "isStickFigureVertex": is_vertex,
        "role": role,
        "constellationIds": constellation_ids,
        "sourceRefs": ["hyg-v44"],
    }


def spherical_center(points):
    """Return (center_ra_hours, center_dec_deg, radius_deg) for (ra_deg, dec_deg) points."""
    vectors = []
    for ra_deg, dec_deg in points:
        ra = math.radians(ra_deg)
        dec = math.radians(dec_deg)
        vectors.append(
            (math.cos(dec) * math.cos(ra), math.cos(dec) * math.sin(ra), math.sin(dec))
        )
    sx = sum(v[0] for v in vectors)
    sy = sum(v[1] for v in vectors)
    sz = sum(v[2] for v in vectors)
    norm = math.sqrt(sx * sx + sy * sy + sz * sz)
    if norm == 0:
        raise SystemExit("Cannot compute spherical center: zero vector")
    cx, cy, cz = sx / norm, sy / norm, sz / norm
    center_ra = math.degrees(math.atan2(cy, cx)) % 360.0
    center_dec = math.degrees(math.asin(max(-1.0, min(1.0, cz))))

    def angle(a, b):
        dot = max(-1.0, min(1.0, sum(x * y for x, y in zip(a, b))))
        return math.degrees(math.acos(dot))

    center_vec = (cx, cy, cz)
    radius = max(angle(center_vec, v) for v in vectors)
    ra_values = [p[0] for p in points]
    ra_wrap = (max(ra_values) - min(ra_values)) > 180.0
    return round(center_ra / 15.0, 4), round(center_dec, 3), round(radius, 2), ra_wrap


def build_profiles(rows, by_hip, by_hd, sections):
    section_by_name = {s["section"]: s for s in sections}
    profiles = []
    vertex_of = defaultdict(list)
    profile_vertices = {}
    for z in sorted(ZODIAC, key=lambda item: item["order"]):
        section = section_by_name.get(z["section"])
        if section is None:
            raise SystemExit(f"Missing section for {z['id']}")
        records = section["records"]
        lines = [rec["hips"] for rec in records]
        neighbouring = []
        vertices = []
        seen = set()
        for rec in records:
            for hip, is_neighbour in zip(rec["hips"], rec["neighbouring"]):
                if is_neighbour:
                    neighbouring.append(hip)
                if hip not in seen:
                    seen.add(hip)
                    vertices.append(hip)
        if not lines:
            raise SystemExit(f"{z['id']} has no lines")
        if any(len(line) < 2 for line in lines):
            raise SystemExit(f"{z['id']} contains a line with fewer than two vertices")

        star_rows = []
        fallback_matches = []
        for hip in vertices:
            row, alias = resolve_hip(hip, by_hip, by_hd)
            if row is None:
                raise SystemExit(f"{z['id']}: unmatched HIP {hip} and no alias")
            star_rows.append(row)
            if alias is not None:
                fallback_matches.append(alias)
                vertex_of[hip].append(z["id"])
            else:
                vertex_of[hip].append(z["id"])

        region_rows = [r for r in rows if r["con"] == z["abbr"]]
        if not region_rows:
            raise SystemExit(f"{z['id']}: no HYG rows with con={z['abbr']}")
        brightest = min(region_rows, key=lambda r: float(r["mag"]))
        brightest_hip = int(brightest["hip"])

        star_records = []
        for row in star_rows:
            hip = int(row["hip"])
            role = "brightest" if hip == brightest_hip else "vertex"
            star_records.append(star_record(row, [z["id"]], True, role))
        star_records.sort(key=lambda item: (item["magnitude"], item["hip"]))

        points = [
            (float(row["ra"]) * 15.0, float(row["dec"]))
            for row in star_rows
        ]
        center_ra, center_dec, radius, ra_wrap = spherical_center(points)

        myth = deepcopy(MYTHOLOGY[z["id"]])
        myth["translationStatus"] = "draft"

        sentinel = [
            int(row["hip"])
            for row in star_rows
            if float(row["dist"]) >= 100000
        ]

        profile = {
            "id": z["id"],
            "slug": z["id"],
            "route": f"/constellations/{z['id']}",
            "constellationType": "zodiac",
            "traditionalZodiacOrder": z["order"],
            "iau": {
                "name": z["section"],
                "genitive": z["genitive"],
                "abbreviation": z["abbr"],
                "englishName": z["en"],
                "nameZh": z["zh"],
            },
            "astronomy": {
                "region": {
                    "boundarySourceId": None,
                    "boundaryGeometry": None,
                    "areaSqDeg": None,
                    "starCountHyg": len(region_rows),
                    "starsBrighterThan6": sum(
                        1 for r in region_rows if float(r["mag"]) < 6.0
                    ),
                    "brightestStarHip": brightest_hip,
                },
                "map": {
                    "epoch": "J2000.0",
                    "centerRaHours": center_ra,
                    "centerDecDeg": center_dec,
                    "radiusDeg": radius,
                    "raWrap": ra_wrap,
                    "derivedFrom": "stickFigureVertices",
                },
                "stickFigure": {
                    "sourceId": "dcf21-iau-lines",
                    "sourceRefs": ["dcf21-iau-lines"],
                    "licenseIds": ["GPL-3.0", "CC-BY-4.0"],
                    "epoch": "J2000.0",
                    "lines": lines,
                    "vertexCount": len(vertices),
                    "segmentCount": sum(len(line) - 1 for line in lines),
                    "neighbouringConstellationVertices": sorted(set(neighbouring)),
                },
                "stars": star_records,
            },
            "mythology": myth,
            "assets": [],
            "dataQuality": {
                "unmatchedHip": [],
                "fallbackMatches": fallback_matches,
                "sentinelDistances": sentinel,
                "notes": [],
            },
            "review": {
                "status": "draft",
                "astronomy": "verified-against-hyg-v4.4",
                "stickFigure": "verified-against-dcf21-iau",
                "mythology": "draft",
                "translation": "draft",
                "images": "missing",
            },
        }
        profiles.append(profile)
        profile_vertices[z["id"]] = set(vertices)

    return profiles, vertex_of, profile_vertices


def build_stars(rows, profiles, vertex_of):
    zodiac_abbrs = {z["abbr"] for z in ZODIAC}
    vertex_hips = {star["hip"] for p in profiles for star in p["astronomy"]["stars"]}
    bright_rows = [
        r
        for r in rows
        if r["hip"]
        and r["con"] in zodiac_abbrs
        and r["comp"] == "1"
        and float(r["mag"]) <= 6.0
    ]
    by_hip = {r["hip"]: r for r in rows if r["hip"]}
    # The union guarantees that every stick-figure vertex is available even if
    # a deliberately faint vertex were fainter than the bright-star cut.
    all_hips = sorted({int(r["hip"]) for r in bright_rows} | vertex_hips)
    stars = []
    for hip in all_hips:
        row = by_hip.get(str(hip))
        if row is None:
            raise SystemExit(f"stars.json: HIP {hip} not found in HYG")
        constellation_ids = sorted(set(vertex_of.get(hip, [])))
        is_vertex = bool(constellation_ids)
        mag = float(row["mag"])
        if is_vertex and mag <= 6.0:
            role = "zodiac-vertex+bright-star"
        elif is_vertex:
            role = "zodiac-vertex"
        else:
            role = "bright-star"
        stars.append(star_record(row, constellation_ids, is_vertex, role))

    zodiac_vertex_count = sum(1 for s in stars if s["isStickFigureVertex"])
    bright_count = sum(1 for s in stars if s["magnitude"] <= 6.0)
    return {
        "schemaVersion": "1.0.0",
        "generatedAt": NOW,
        "coordinateFrame": {
            "epoch": "J2000.0",
            "equinox": "J2000.0",
            "raUnit": "hour",
            "decUnit": "degree",
            "notes": "RA is stored in hours in HYG and in this file; convert to degrees only at render time.",
        },
        "selection": {
            "criteria": "All unique zodiac stick-figure vertices, plus HYG primary stars (comp=1) with mag <= 6.0 in the twelve zodiac constellations.",
            "zodiacConstellations": [z["id"] for z in sorted(ZODIAC, key=lambda item: item["order"])],
            "brightStarCutoffMagnitude": 6.0,
            "excluded": ["Sol (HYG id 0)", "non-primary components (comp != 1) for the bright-star background"],
        },
        "counts": {
            "stars": len(stars),
            "zodiacVertexCount": zodiac_vertex_count,
            "backgroundStarCount": len(stars) - zodiac_vertex_count,
            "brightStarCount": bright_count,
            "zodiacConstellationCount": len(ZODIAC),
        },
        "stars": stars,
    }


def build_characters(profiles):
    constellation_by_character = defaultdict(set)
    for profile in profiles:
        for character_id in profile["mythology"]["characterIds"]:
            constellation_by_character[character_id].add(profile["id"])
    characters = []
    for item in sorted(CHARACTERS, key=lambda c: c["id"]):
        char = deepcopy(item)
        char["constellationIds"] = sorted(constellation_by_character.get(item["id"], []))
        char["reviewStatus"] = "draft"
        char["translationStatus"] = "draft"
        characters.append(char)
    return {
        "schemaVersion": "1.0.0",
        "generatedAt": NOW,
        "translationStatus": "draft",
        "translationNote": "All zh-Hans text is machine-generated draft content and has not been human-reviewed.",
        "counts": {"characters": len(characters)},
        "characters": characters,
    }


def build_relations(profiles):
    character_ids = {c["id"] for c in CHARACTERS}
    constellation_ids_by_character = defaultdict(set)
    for profile in profiles:
        for character_id in profile["mythology"]["characterIds"]:
            constellation_ids_by_character[character_id].add(profile["id"])

    relations = []
    for item in sorted(RELATIONS, key=lambda r: r["id"]):
        rel = deepcopy(item)
        if rel["from"] not in character_ids:
            raise SystemExit(f"Relation {rel['id']} has unknown from={rel['from']}")
        if rel["to"] not in character_ids:
            raise SystemExit(f"Relation {rel['id']} has unknown to={rel['to']}")
        if rel["type"] not in RELATION_TYPES:
            raise SystemExit(f"Relation {rel['id']} has unknown type={rel['type']}")
        shared = sorted(
            constellation_ids_by_character[rel["from"]]
            & constellation_ids_by_character[rel["to"]]
        )
        rel["constellationIds"] = shared
        rel["reviewStatus"] = "draft"
        rel["translationStatus"] = "draft"
        relations.append(rel)
    return {
        "schemaVersion": "1.0.0",
        "generatedAt": NOW,
        "translationStatus": "draft",
        "relationTypes": RELATION_TYPES,
        "counts": {"relations": len(relations)},
        "relations": relations,
    }


def build_sources():
    sources = sorted(deepcopy(SOURCES), key=lambda s: s["id"])
    return {
        "schemaVersion": "1.0.0",
        "generatedAt": NOW,
        "counts": {"sources": len(sources)},
        "sources": sources,
    }


def build_assets():
    return {
        "schemaVersion": "1.0.0",
        "generatedAt": NOW,
        "policy": {
            "requiresCredit": True,
            "acceptedLicenses": ["CC0-1.0", "CC-BY-4.0", "CC-BY-SA-4.0", "PD", "licensed"],
            "prohibited": [
                "unlicensed third-party images",
                "images presented as historical artefacts without evidence",
            ],
            "notes": {
                "en": "No third-party images are included in this phase. Future assets must record creator, source URL, licence, licence URL, access date, modifications, and alt text.",
                "zh-Hans": "本阶段不包含任何第三方图片。未来添加素材时，必须记录创作者、来源网址、许可协议、许可网址、访问日期、修改说明与替代文本。",
            },
        },
        "assets": [],
    }


def _neighbouring_audit(sections, by_hip):
    """Summarize the five *-flagged occurrences without losing the flag."""
    counts = defaultdict(int)
    for section in sections:
        for rec in section["records"]:
            for hip, flag in zip(rec["hips"], rec["neighbouring"]):
                if flag:
                    counts[(section["section"], hip)] += 1
    entries = []
    for (section_name, hip), occurrences in sorted(counts.items()):
        row = by_hip.get(str(hip))
        entries.append(
            {
                "section": section_name,
                "hip": hip,
                "hygId": int(row["id"]) if row else None,
                "hygConstellation": (row["con"] or None) if row else None,
                "properName": (row["proper"] or None) if row else None,
                "occurrences": occurrences,
            }
        )
    return entries


def build_constellations(profiles, sections, by_hip):
    return {
        "schemaVersion": "1.0.0",
        "generatedAt": NOW,
        "locales": ["en", "zh-Hans"],
        "defaultLocale": "en",
        "translationStatus": "draft",
        "translationNote": "All zh-Hans text is machine-generated draft content and has not been human-reviewed.",
        "academicNotice": {
            "en": "An IAU constellation is an officially defined region of the sky. A stick figure is a cultural visualization, not an official boundary. Astrology is not astronomy.",
            "zh-Hans": "国际天文学联合会（IAU）星座是官方划定的天区；连线图形是文化性视觉表达，并非官方边界。占星术不是天文学。",
        },
        "academicNoticeSourceRefs": ["iau-constellations", "nasa-space-place"],
        "zodiacNotice": {
            "en": "In Western tropical astrology, the twelve zodiac signs are 30-degree sectors of ecliptic longitude. They are not identical to the twelve traditional zodiac constellations. The Sun's apparent path also crosses Ophiuchus, which is not a zodiac sign.",
            "zh-Hans": "在西方回归黄道占星学中，黄道十二宫是按黄经每30度划分的区间，并不等同于传统黄道十二星座。太阳视运动路径还经过蛇夫座，但蛇夫座不属于黄道十二宫。",
        },
        "zodiacNoticeSourceRefs": ["in-the-sky-ecliptic", "iau-constellations"],
        "ophiuchusNote": {
            "status": "educational-note-only",
            "en": "Ophiuchus is one of the constellations crossed by the Sun's apparent path, but it is not one of the twelve traditional zodiac signs and is not included as a thirteenth zodiac profile here.",
            "zh-Hans": "蛇夫座是太阳视运动路径经过的星座之一，但它不属于传统黄道十二宫，本项目也不把它作为第十三个黄道星座档案收录。",
            "sourceRefs": ["in-the-sky-ecliptic", "iau-constellations"],
        },
        "fallbackAliases": [HIP_ALIASES[55203]],
        "lineFileAudit": {
            "sections": len(sections),
            "polylines": sum(len(s["records"]) for s in sections),
            "segments": sum(
                len(rec["hips"]) - 1 for s in sections for rec in s["records"]
            ),
            "uniqueHip": len(
                {
                    hip
                    for s in sections
                    for rec in s["records"]
                    for hip in rec["hips"]
                }
            ),
            "asteriskOccurrences": sum(
                1
                for s in sections
                for rec in s["records"]
                for flag in rec["neighbouring"]
                if flag
            ),
            "neighbouringConstellationVertices": _neighbouring_audit(sections, by_hip),
            "serpensMapping": [
                {"section": s["section"], "abbreviation": s["abbr"]}
                for s in sections
                if s["abbr"] == "Ser"
            ],
            "noFigureSections": [s["section"] for s in sections if not s["records"]],
        },
        "counts": {
            "constellations": len(profiles),
            "zodiacVertices": sum(p["astronomy"]["stickFigure"]["vertexCount"] for p in profiles),
            "zodiacSegments": sum(p["astronomy"]["stickFigure"]["segmentCount"] for p in profiles),
        },
        "constellations": profiles,
    }


def write_json(path: Path, payload: dict):
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2, allow_nan=False)
        f.write("\n")
    print(f"wrote {path.relative_to(ROOT)}")


def main():
    rows, by_hip, by_hd = load_hyg()
    sections = parse_lines()
    profiles, vertex_of, profile_vertices = build_profiles(rows, by_hip, by_hd, sections)
    stars = build_stars(rows, profiles, vertex_of)
    characters = build_characters(profiles)
    relations = build_relations(profiles)
    sources = build_sources()
    assets = build_assets()
    constellations = build_constellations(profiles, sections, by_hip)

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    files = {
        "constellations.json": constellations,
        "stars.json": stars,
        "characters.json": characters,
        "relations.json": relations,
        "sources.json": sources,
        "assets.json": assets,
    }
    for name, payload in files.items():
        write_json(OUT_DIR / name, payload)

    # Checks used by the build itself; validate_normalized.py repeats these and
    # adds cross-file and raw-data integrity checks.
    all_zodiac_hips = set()
    all_segments = 0
    for p in profiles:
        for line in p["astronomy"]["stickFigure"]["lines"]:
            all_segments += len(line) - 1
            all_zodiac_hips.update(line)
    if len(all_zodiac_hips) != 142:
        raise SystemExit(f"Expected 142 unique zodiac HIPs, got {len(all_zodiac_hips)}")
    if all_segments != 144:
        raise SystemExit(f"Expected 144 zodiac segments, got {all_segments}")

    normalized_files = {}
    record_counts = {
        "constellations.json": len(profiles),
        "stars.json": len(stars["stars"]),
        "characters.json": len(characters["characters"]),
        "relations.json": len(relations["relations"]),
        "sources.json": len(sources["sources"]),
        "assets.json": len(assets["assets"]),
    }
    for name in files:
        path = OUT_DIR / name
        normalized_files[name] = {
            "path": str(path.relative_to(ROOT)),
            "sha256": sha256(path),
            "records": record_counts[name],
        }

    manifest = {
        "schemaVersion": "1.0.0",
        "project": "ASTRA MYTHOS",
        "phase": "phase-2-data-normalization",
        "generatedAt": NOW,
        "status": "normalized-data-ready-for-review",
        "rawDatasets": {
            "hyg": {
                "path": str(RAW_HYG.relative_to(ROOT)),
                "bytes": RAW_HYG.stat().st_size,
                "sha256": sha256(RAW_HYG),
                "records": len(rows),
                "columns": len(EXPECTED_HYG_COLUMNS),
                "licenseId": "CC-BY-SA-4.0",
                "immutable": True,
            },
            "stickFigures": {
                "path": str(RAW_LINES.relative_to(ROOT)),
                "bytes": RAW_LINES.stat().st_size,
                "sha256": sha256(RAW_LINES),
                "sections": len(sections),
                "polylines": sum(len(s["records"]) for s in sections),
                "segments": sum(
                    len(rec["hips"]) - 1 for s in sections for rec in s["records"]
                ),
                "uniqueHip": len(
                    {
                        hip
                        for s in sections
                        for rec in s["records"]
                        for hip in rec["hips"]
                    }
                ),
                "licenseId": "GPL-3.0",
                "underlyingLicenseId": "CC-BY-4.0",
                "immutable": True,
            },
        },
        "normalizedFiles": normalized_files,
        "licenses": {
            "CC-BY-SA-4.0": {
                "name": "Creative Commons Attribution-ShareAlike 4.0 International",
                "url": "https://creativecommons.org/licenses/by-sa/4.0/",
            },
            "GPL-3.0": {
                "name": "GNU General Public License v3.0",
                "url": "https://www.gnu.org/licenses/gpl-3.0.html",
            },
            "CC-BY-4.0": {
                "name": "Creative Commons Attribution 4.0 International",
                "url": "https://creativecommons.org/licenses/by/4.0/",
            },
        },
        "aliases": [HIP_ALIASES[55203]],
        "normalizationRules": [
            "Use HIP as the primary star join key; never use HYG's internal id.",
            "Strip a trailing * from a HIP token for matching, and preserve isInNeighbouringConstellation via neighbouringConstellationVertices.",
            "Apply the explicit HIP 55203 -> HD 98231 fallback where the HIP is absent from HYG.",
            "Normalize section names to canonical IAU abbreviations; SerpensA and SerpensB both map to Ser.",
            "Filter comp == '1' for primary star labels and the bright-star background.",
            "Treat HYG distances >= 100000 pc as missing/dubious and store distancePc as null.",
            "Store radialVelocityKmS as null and radialVelocityStatus as unknown-or-default when HYG rv is 0.0.",
            "Exclude Sol (HYG id 0) from stars.json and the visual star map.",
            "Keep RA in hours in the data; convert to degrees only at render time.",
            "Preserve J2000.0 coordinate/equinox metadata.",
        ],
        "knownLimitations": [
            "Official IAU boundary geometry is not included in this phase.",
            "No third-party images are included; assets.json is intentionally empty.",
            "All Chinese text is machine-generated draft content and has not been human-reviewed.",
            "The licensing relationship between the GPLv3 line file and the underlying CC BY 4.0 IAU figures still requires legal review.",
            "SIMBAD was unavailable during the audit; HIP 55203 was verified from HYG documentation rather than an independent SIMBAD query.",
        ],
        "sourceRegistry": "data/normalized/sources.json",
        "schema": "data/schema/constellation.schema.json",
        "validation": {
            "script": "scripts/validate_normalized.py",
            "command": "python3 scripts/validate_normalized.py",
            "status": "not-run",
        },
    }
    write_json(ROOT / "data" / "manifest.json", manifest)

    print("\nSummary")
    print(f"  constellations: {len(profiles)}")
    print(f"  unique zodiac HIPs: {len(all_zodiac_hips)}")
    print(f"  zodiac segments: {all_segments}")
    print(f"  stars.json records: {len(stars['stars'])}")
    print(f"  characters: {len(characters['characters'])}")
    print(f"  relations: {len(relations['relations'])}")
    print(f"  sources: {len(sources['sources'])}")
    print("  raw files were not modified")


if __name__ == "__main__":
    main()
