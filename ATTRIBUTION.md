# ATTRIBUTION AND LICENSING NOTICE

**Project:** ASTRA MYTHOS
**Phase:** data normalization and knowledge-archive preparation
**Status:** **NOT CLEARED FOR PUBLICATION.** The licensing implications of the
constellation-line data have not yet been legally reviewed.

This file preserves the attribution and licence information for the datasets
used in this phase. It does not replace the original licence texts. The raw
datasets in `data/` are unchanged.

---

## 1. HYG Database v4.4

- **Dataset:** HYG Database v4.4
- **Project:** HYG Database project (astronexus)
- **Source:** <https://codeberg.org/astronexus/hyg>
- **Licence:** **Creative Commons Attribution-ShareAlike 4.0 International**
  (CC BY-SA 4.0)
- **Licence URL:** <https://creativecommons.org/licenses/by-sa/4.0/>
- **Local raw file:** `data/hyg_v44.csv`
- **SHA-256:** `ea0e1699a1e7d48daa197b5fe567fcf447420e367f37619862ee1d6f077599cd`
- **Records:** 119,614
- **Columns:** 37

**Attribution text for the website:**

> Star data: HYG Database v4.4, HYG Database project (astronexus),
> <https://codeberg.org/astronexus/hyg>, licensed under CC BY-SA 4.0.

**Changes made in this phase:** the HYG catalogue was filtered and normalized
into `data/normalized/stars.json` and the twelve constellation profiles. No
values in the raw CSV were altered. Derived fields such as
`distanceStatus`, `radialVelocityStatus`, `isStickFigureVertex`, and
`constellationIds` were added; sentinel distances and zero radial velocities
were converted to nulls as documented in `data/README.md`.

HYG combines data from Hipparcos, the Yale Bright Star Catalogue, and the
Gliese catalogues. HYG's CC BY-SA 4.0 licence covers the HYG compilation; it
does not automatically relicense upstream catalogues. The project should also
credit the upstream sources when the website's credits page is written.

**Share-alike note:** if a substantial adapted extraction of HYG is
redistributed, the adapted database should be shared under CC BY-SA 4.0, with
changes indicated. This is a legal-review item, not a final legal opinion.

---

## 2. Constellation stick figures (`constellation_lines_iau.dat`)

- **Dataset:** IAU constellation stick figures, transcribed by Dominic Ford
- **Author:** Dominic Ford
- **Source:** <https://github.com/dcf21/constellation-stick-figures>
- **Local raw file:** `data/constellation_lines_iau.dat`
- **SHA-256:** `e7b9b064c967a53913ef1862626aa3385094cf6b6784e98ba67558af763193fc`
- **Licence stated in the file header and repository README:** **GNU General
  Public License v3.0** (GPLv3)
- **Licence URL:** <https://www.gnu.org/licenses/gpl-3.0.html>
- **Underlying figures:** the dcf21 README states that the modern IAU stick
  figures were created by Alan MacRobert et al. and are released under
  **CC BY 4.0**.
- **CC BY 4.0 URL:** <https://creativecommons.org/licenses/by/4.0/>

The original header remains in the raw file. Its relevant notice reads
(excerpt):

> Copyright 2015-2025 Dominic Ford
>
> This data is free software: you can redistribute it and/or modify it under
> the terms of the GNU General Public License as published by the Free Software
> Foundation, either version 3 of the License, or (at your option) any later
> version.

**Attribution text for the website:**

> Constellation stick figures: IAU constellation patterns by Alan MacRobert
> et al. (CC BY 4.0), transcribed by Dominic Ford in
> `constellation-stick-figures` (GPLv3),
> <https://github.com/dcf21/constellation-stick-figures>.

**Licensing concern:** the file is distributed under GPLv3, while the README
also states that the underlying IAU figures are CC BY 4.0. This project
treats both as applicable until legal review resolves the relationship. Do not
remove the GPLv3 header, the Dominic Ford copyright notice, or the IAU/MacRobert
credit.

**Changes made in this phase:** the raw file was parsed; a trailing `*` was
stripped for HIP matching while the neighbouring-constellation flag was
preserved; section names were normalized to IAU abbreviations; only the twelve
zodiac figures were exported. The raw file was not modified.

---

## 3. IAU constellation definitions and charts

- **Source:** International Astronomical Union, “The Constellations”
- **URL:** <https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx>
- **Used for:** official constellation definitions, IAU abbreviations, the
  distinction between constellation regions and stick figures, and the
  definition of the zodiac/ecliptic issue.
- **Rights:** text copyright IAU unless otherwise stated. The IAU states that
  its constellation charts/images are released under **CC BY 4.0**, with
  individual image credits. The page's header Orion photograph is credited to
  **john ko on Unsplash** and is not covered by the CC BY 4.0 chart statement.
- **Images used in this phase:** none.

No IAU chart or image is included in this archive. If IAU charts are used later,
credit Sky & Telescope (Roger Sinnott, Rick Fienberg) and Alan MacRobert as
specified by the IAU page, and check the credit for each image.

---

## 4. NASA Space Place

- **Source:** NASA Space Place, “What Are Constellations?”
- **URL:** <https://spaceplace.nasa.gov/constellations/en/>
- **Used for:** the public-facing distinction between astronomy and astrology.
- **Rights:** NASA media guidelines and the NASA Space Place image-use policy
  apply. Individual images carry credits such as NASA/JPL-Caltech; some
  components may be third-party material.
- **Images used in this phase:** none.

NASA does not endorse this project. Do not imply endorsement.

---

## 5. Theoi Project and Hyginus

### 5.1 Theoi Star Myths

- **Source:** Aaron J. Atsma, *Star Myths*, Theoi Project
- **URL:** <https://www.theoi.com/greek-mythology/star-myths.html>
- **Used for:** a secondary finding aid and a cross-check for alternative
  traditions and Hyginus book/chapter references.
- **Rights:** site copyright 2000–2017 Aaron J. Atsma. No Theoi prose or images
  are copied into this archive.

### 5.2 Hyginus, *De Astronomia* (Latin)

- **Source:** Latin text at The Latin Library
- **URL:** <https://www.thelatinlibrary.com/hyginus/hyginus2.shtml>
- **Used for:** the primary textual basis for the twelve zodiac myth summaries.
- **Rights:** the classical Latin text is in the public domain. No explicit
  site licence was verified for the HTML edition. Cite the edition; consult a
  critical edition for variant readings.

### 5.3 Mary Grant translation

- **Source:** Mary Grant, *Hyginus, Astronomica* (English translation, 1960),
  hosted by Theoi
- **URL:** <https://www.theoi.com/Text/HyginusAstronomica.html>
- **Status:** modern translation; assume copyright. **Not copied into this
  archive.** The Theoi page used for this project covers *Astronomica* 2.1–17;
  the zodiac chapters 2.20–30 were read in Latin.
- **Used for:** general translation reference only, not as a source for the
  zodiac summaries.

The English and Chinese myth summaries in `data/normalized/constellations.json`
are original editorial prose written for this project. They are not
translations of Grant or Theoi. Short factual references are cited through the
`sourceRefs` fields.

---

## 6. Supplementary reference: In-The-Sky.org

- **Source:** Dominic Ford, “Ecliptic,” In-The-Sky.org
- **URL:** <https://in-the-sky.org/article.php?term=ecliptic>
- **Used for:** the Ophiuchus educational note and the distinction between
  zodiac signs and IAU constellation regions.
- **Rights:** site copyright Dominic Ford 2011–2026. No prose is copied. This
  is a supplementary source, not one of the project's core sources.

---

## 7. SIMBAD and Stellarium

- **SIMBAD:** <https://simbad.cfa.harvard.edu/simbad/> — unavailable during the
  audit (timeout and an HTTP 404 from the CDS mirror). No SIMBAD data is
  included. If used later, cite SIMBAD/CDS and check its terms.
- **Stellarium:** <https://stellarium.org/> — application code is GPLv2
  (`COPYING`); sky-culture data and assets may have separate licences. No
  Stellarium code or assets are included.

---

## 8. Images and visual assets

**No third-party images are included in this phase.**

`data/normalized/assets.json` is intentionally empty, but its policy is ready
for future additions. Every future asset must record:

- creator / rights holder;
- source URL;
- licence and licence URL;
- access date;
- modifications;
- alt text in English and Simplified Chinese.

Do not use an image merely because it appears on a source page. Check the
individual credit and licence.

---

## 9. Chinese-language status

All Simplified Chinese text in this archive is **machine-generated draft
content**. It has **not** been human-reviewed. Do not describe it as reviewed,
official, or authoritative. `translationStatus` and `review.translation` are set
to `draft` throughout the data.

---

## 10. Publication gate

Do **not** publish or redistribute this project until:

1. the GPLv3 / CC BY 4.0 relationship for the constellation-line data has been
   reviewed;
2. the HYG CC BY-SA 4.0 attribution and share-alike obligations have been
   reviewed for the intended deployment;
3. the Chinese translations have been reviewed by a competent human editor;
4. any future images have documented licences and credits;
5. the website's credits page reproduces the attribution texts above.

This notice is a project record, not legal advice.
