# ASTRA MYTHOS — Static Star Chart Mapping

Date: 2026-12-15

## Source document search

No document named `静态星图` and no folder named `总文档` was found inside the project or in the searched local folders (`Desktop`, `Documents`, `Downloads`, `Volumes`, `/tmp`, `/Users/Shared`).

The project already contains twelve individual static constellation JPEGs under:

- `public/静态星图/`

These are the available extracted images. They were inspected visually and matched to the twelve constellations. No screenshots of document pages were used. No source document or source image was modified.

## Project static-chart directory

The twelve source JPEGs were copied without recompression or content changes to:

- `public/images/constellation-charts/`

The originals remain in `public/静态星图/`.

## Mapping

| Constellation | Source image retained in `public/静态星图/` | Project image used | Dimensions |
|---|---|---|---|
| Aries | `Aries.jpeg` | `/images/constellation-charts/aries.jpeg` | 570 × 461 |
| Taurus | `Taurus.jpeg` | `/images/constellation-charts/taurus.jpeg` | 497 × 402 |
| Gemini | `Gemini.jpeg` | `/images/constellation-charts/gemini.jpeg` | 519 × 385 |
| Cancer | `cancer.jpeg` | `/images/constellation-charts/cancer.jpeg` | 569 × 456 |
| Leo | `leo.jpeg` | `/images/constellation-charts/leo.jpeg` | 554 × 554 |
| Virgo | `virgo.jpeg` | `/images/constellation-charts/virgo.jpeg` | 569 × 456 |
| Libra | `libra.jpeg` | `/images/constellation-charts/libra.jpeg` | 374 × 280 |
| Scorpius | `scorpius.jpeg` | `/images/constellation-charts/scorpius.jpeg` | 663 × 461 |
| Sagittarius | `sagittarius.jpeg` | `/images/constellation-charts/sagittarius.jpeg` | 591 × 519 |
| Capricornus | `Capricorn.jpeg` | `/images/constellation-charts/capricornus.jpeg` | 319 × 240 |
| Aquarius | `Aquarius.jpeg` | `/images/constellation-charts/aquarius.jpeg` | 250 × 202 |
| Pisces | `pisces.jpeg` | `/images/constellation-charts/pisces.jpeg` | 494 × 404 |

## Taurus replacement

The Taurus source chart was replaced in `public/静态星图/Taurus.jpeg` with the newer 497 × 402 version. The project copy at `public/images/constellation-charts/taurus.jpeg` was refreshed from that source file and matches it byte-for-byte. The other eleven static charts were not changed.

## Scorpius replacement

The Scorpius source chart was replaced in `public/静态星图/scorpius.jpeg` with the newer 663 × 461 version. The project copy at `public/images/constellation-charts/scorpius.jpeg` was refreshed from that source file and matches it byte-for-byte. The other eleven static charts were not changed.

## Sagittarius replacement

The Sagittarius source chart in `public/静态星图/sagittarius.jpeg` was updated to the newer 591 × 519 version. The project copy at `public/images/constellation-charts/sagittarius.jpeg` was refreshed from that source file and matches it byte-for-byte. The other eleven static charts were not changed.

## Capricornus replacement

The Capricornus source chart in `public/静态星图/Capricorn.jpeg` was updated to the newer 319 × 240 version. The project copy at `public/images/constellation-charts/capricornus.jpeg` was refreshed from that source file and matches it byte-for-byte. The other eleven static charts were not changed.

## Unresolved source-document issue

The original document could not be located or inspected. The twelve individual JPEGs were already present in the project and all twelve were identified confidently by filename and visual subject. No image was guessed, generated, or substituted.

## Layout integration

- Left column: existing interactive `ConstellationChart`.
- Right column: `StaticConstellationChart`.
- Shared registry: `src/data/staticStarCharts.ts`.
- Shared component: `src/components/detail/StaticConstellationChart.tsx`.
- Shared CSS: `src/styles/detail.css`.
- Existing chart facts were moved below the two-chart grid to preserve them without creating a third competing column.
