# ASTRA MYTHOS — Image Replacement Map

Date: 2026-12-11

## Scope

The twelve constellation hero illustrations currently used by the website were AI-generated PNG files served from `/images/zodiac/`. They have been replaced with the matching historical/public reference artwork already supplied at the root of `public/`.

The replacement is made in one shared registry:

- `src/data/zodiacIllustrations.ts`

No image files were deleted, moved, or renamed. The original AI-generated images remain in `public/`.

## Public image inventory

- **Replacement artwork:** 11 original JPEG files at the root of `public/`, plus one simple cropped Taurus derivative (`/Taurus_Painting_cropped.jpeg`). These are the files now used by the constellation pages.
- **Previous AI illustration set:** 12 PNG files under `public/images/zodiac/` (for example `/images/zodiac/ASTRA_MYTHOS_01_Aries.png`). These remain on disk but are no longer referenced.
- **Duplicate AI illustration copies:** the same 12 AI subjects are also present under `public/ASTRA_MYTHOS_Illustrations_01-07/` and `public/ASTRA_MYTHOS_Illustrations_08_12/`. They remain on disk and are not referenced by the website.
- **Cropped derivative:** `public/Taurus_Painting_cropped.jpeg` (405 × 385). The original `public/Taurus_Painting.jpeg` remains unchanged.
- **Other public image:** `public/favicon.svg` (site icon, not an AI illustration).
- No CSS background image replacement was required. The star charts are generated from data/SVG and were not changed.
- No image references in normalized JSON data required replacement.

## Replacements

| Page / Subject | Previous AI image | Replacement image | Status |
|---|---|---|---|
| Aries | `/images/zodiac/ASTRA_MYTHOS_01_Aries.png` | `/Aries_Painting.jpeg` | Replaced and verified |
| Taurus | `/images/zodiac/ASTRA_MYTHOS_02_Taurus.png` | `/Taurus_Painting_cropped.jpeg` | Replaced and verified; safe bottom watermark crop |
| Gemini | `/images/zodiac/ASTRA_MYTHOS_03_Gemini.png` | `/Gemini_Painting.jpeg` | Replaced and verified |
| Cancer | `/images/zodiac/ASTRA_MYTHOS_04_Cancer.png` | `/Cancer_image.jpeg` | Replaced and verified |
| Leo | `/images/zodiac/ASTRA_MYTHOS_05_Leo.png` | `/Leo_image.jpeg` | Replaced and verified |
| Virgo | `/images/zodiac/ASTRA_MYTHOS_06_Virgo.png` | `/Virgo_Painting.jpeg` | Replaced and verified |
| Libra | `/images/zodiac/ASTRA_MYTHOS_07_Libra.png` | `/Libra_Painting.jpeg` | Replaced and verified |
| Scorpius | `/images/zodiac/ASTRA_MYTHOS_08_Scorpio.png` | `/Scorpion_Painting.jpeg` | Replaced and verified |
| Sagittarius | `/images/zodiac/ASTRA_MYTHOS_09_Sagittarius.png` | `/Sagittarius_Painting.jpeg` | Replaced and verified |
| Capricornus | `/images/zodiac/ASTRA_MYTHOS_10_Capricornus.png` | `/Capricorn_image.jpeg` | Replaced and verified |
| Aquarius | `/images/zodiac/ASTRA_MYTHOS_11_Aquarius.png` | `/Aquarius_image.jpeg` | Replaced and verified |
| Pisces | `/images/zodiac/ASTRA_MYTHOS_12_Pisces.png` | `/Pisces_Painting.jpeg` | Replaced and verified |

## Replacement image details

| Subject | Replacement | Format | Dimensions | Alt text |
|---|---|---|---|---|
| Aries | `/Aries_Painting.jpeg` | JPEG | 480 × 640 | Roman fresco of a figure riding the golden-fleeced ram across the sea. |
| Taurus | `/Taurus_Painting_cropped.jpeg` | JPEG | 405 × 385 | Greek black-figure vase painting of a bull with a draped figure. |
| Gemini | `/Gemini_Painting.jpeg` | JPEG | 713 × 429 | Classical painting of two horsemen with spears and hunting dogs. |
| Cancer | `/Cancer_image.jpeg` | JPEG | 374 × 534 | Historical star chart of Cancer, the crab. |
| Leo | `/Leo_image.jpeg` | JPEG | 536 × 270 | Greek vase painting of Heracles wrestling the Nemean Lion. |
| Virgo | `/Virgo_Painting.jpeg` | JPEG | 399 × 501 | Allegorical painting of a woman holding scales. |
| Libra | `/Libra_Painting.jpeg` | JPEG | 403 × 496 | Medieval manuscript illumination of a figure holding a balance. |
| Scorpius | `/Scorpion_Painting.jpeg` | JPEG | 300 × 313 | Illustration of Artemis and Orion with a scorpion. |
| Sagittarius | `/Sagittarius_Painting.jpeg` | JPEG | 300 × 337 | Medieval illustration of an archer-centaur drawing a bow. |
| Capricornus | `/Capricorn_image.jpeg` | JPEG | 662 × 463 | Historical star chart of Capricornus, the sea-goat. |
| Aquarius | `/Aquarius_image.jpeg` | JPEG | 554 × 554 | Vintage Aquarius illustration of a water-bearer. |
| Pisces | `/Pisces_Painting.jpeg` | JPEG | 553 × 553 | Medieval manuscript illumination of two fishes joined by a cord. |

## Unresolved matches

**None.** Every constellation had a clearly annotated public image at the root of `public/`.

The AI illustration files under `public/images/zodiac/` and the two duplicate illustration directories remain present but unused, pending an explicit deletion decision in a later task.

## Asset and licensing notes

- No public files were deleted or moved.
- Existing asset paths in source data were not changed; the hero-image registry is presentation-layer configuration.
- Source records, source IDs and licensing metadata were not modified.
- Reuse rights for the public artwork were **not** independently verified in this task. Some supplied images visibly carry source watermarks or publication credits. Using them here does not constitute a licence approval.
- The procedural star chart, logo, typography, and non-AI UI assets remain unchanged.
