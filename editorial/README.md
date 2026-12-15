# ASTRA MYTHOS — Editorial Directory

**Status:** Documentation and drafts for review. Nothing in this directory is approved production copy.

This directory organizes the project's editorial standards, constellation drafting materials, and content audits. It is deliberately separate from the application source and from the normalized production datasets. No draft text here is imported into the website.

## Contents

### `editorial-style-guide.md`

The editorial style guide is the governing standard for all future ASTRA MYTHOS editorial work. It is intended to define voice, terminology, citation practice, bilingual equivalence, and the boundaries between evidence and interpretation.

**MISSING SOURCE:** At the time this directory was organized, `ASTRA_MYTHOS_Editorial_Style_Guide.md` was not present in the project root or anywhere else in the project. No substitute, summary, or invented style guide has been created. The file must be supplied and copied here before it can govern a revision pass.

### `constellation-editorial-drafts/`

Contains the bilingual constellation drafting materials:

- `ASTRA_MYTHOS_12_Constellation_Editorial_Drafts.md` — the combined editorial edition.
- Twelve individual files: `aries.md`, `taurus.md`, `gemini.md`, `cancer.md`, `leo.md`, `virgo.md`, `libra.md`, `scorpius.md`, `sagittarius.md`, `capricornus.md`, `aquarius.md`, and `pisces.md`.

These are **proposals, not approved production copy**. They are retained for editorial review and must not be imported into the website or treated as source records without explicit approval.

The individual files were available in the existing extracted bundle at `ASTRA_MYTHOS_12_Constellation_Editorial_Drafts/constellations/`. The optional ZIP archive was not present. The combined Markdown file was present both at the project root and inside that bundle; the root copy was archived here.

### `audits/`

Contains project-wide content and consistency audits. The current file is:

- `phase-4b-content-audit.md` — the read-only Phase 4B audit of the twelve production constellation detail pages, including exact source wording, source traceability, and editorial flags.

## Editorial boundaries

The following rules apply to future editorial work in this directory:

- The Style Guide, once supplied, governs all revisions. This README is not a substitute for it.
- Unsupported claims must be omitted rather than presented as fact.
- Do not invent Chinese proper names for stars. A star name remains in English unless a reliable Chinese form has been verified and approved.
- Do not invent character relationships or speculative relationship edges.
- Keep English and Simplified Chinese factually equivalent; do not add content to one language that is absent from the other without review.
- Keep ancient source versions and competing identifications separate.
- Distinguish ancient-source claims from later reception and from modern editorial interpretation.
- Keep the canonical constellation IDs and filenames: `scorpius` (not `scorpio`), `capricornus` (distinct from the astrological sign term `Capricorn`), and the twelve IDs listed above.
- Draft material here must not be imported into production pages until it has passed source-level and bilingual review and its review status has been deliberately changed through the project's approved process.

## Provenance and integrity

- Original root materials were not deleted or moved.
- The combined draft and twelve individual drafts were copied without content rewriting.
- The Phase 4B audit was copied from `docs/content-audit/phase-4b-content-audit.md`.
- No React component, CSS file, route, application logic, normalized dataset, production translation, illustration asset, or review status was changed by this organization task.
- All copied Markdown files are retained as UTF-8.
