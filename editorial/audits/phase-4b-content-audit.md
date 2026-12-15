# ASTRA MYTHOS — Phase 4B Content Audit

> **Read-only audit artifact.** This document was generated from the existing production content. No production JSON, Markdown, TypeScript, image, or component file was edited. The quoted English and Chinese text below is reproduced from the source records rather than rewritten.

**Audit date:** 2026-12-10  
**Scope:** twelve traditional zodiac constellation detail pages at `/constellations/:id`  
**Production content inspected:** `data/normalized/constellations.json`, `data/editorial/constellation_details.json`, `data/normalized/characters.json`, `data/normalized/relations.json`, `data/normalized/sources.json`, `data/normalized/stars.json`, `data/editorial/glossary.json`, `data/normalized/assets.json`, `src/pages/ConstellationPage.tsx`, `src/components/detail/ConstellationChart.tsx`, `src/data/loaders.ts`, `src/i18n/LanguageContext.tsx`, `src/i18n/detail.ts`, `src/data/zodiacIllustrations.ts`.

## 0. Audit status legend

- **MISSING** — the field or translation is absent.
- **INCOMPLETE TRANSLATION** — a translation exists but is explicitly draft, partial, or known to omit information.
- **REQUIRES REVIEW** — the field exists but its provenance, meaning, or source relationship is unclear.
- **Section-level association** — a source is attached to a whole section, not to an individual sentence or claim.

## 1. Project Content Architecture

### 1.1 Source files and record ownership

| File | Role | Record count / structure |
|---|---|---|
| `data/normalized/constellations.json` | Canonical twelve profiles: identity, astronomy, stick figure, normalized myth summary, character IDs, source refs, data quality, review flags | 12 profiles |
| `data/editorial/constellation_details.json` | Phase 3E editorial prose: overview, astronomy overview, narrative, cultural legacy; section refs and statuses | 12 entries |
| `data/normalized/characters.json` | Global character profiles, bilingual names/epithets/summaries, source refs, constellation associations | 43 characters |
| `data/normalized/relations.json` | Global character relationships, bilingual labels, source refs, constellation associations | 47 relations |
| `data/normalized/sources.json` | Global source register with author, title, version, locator, URL, access date, rights, verification status, `usedFor` | 24 sources |
| `data/normalized/stars.json` | 992-star HYG-derived catalogue used by the map/chart | 992 stars |
| `data/editorial/glossary.json` | Shared bilingual constellation/character/term glossary | 12 constellations, 43 characters, 12 terms |
| `data/normalized/assets.json` | Asset policy and registry | `assets: []` (empty) |
| `data/manifest.json` | Provenance, hashes, counts, validation status | Normalized-data manifest |
| `src/data/loaders.ts` | Loads the JSON modules; `loadDetailData()` joins constellations, stars, characters, relations, sources, and editorial prose | — |
| `src/pages/ConstellationPage.tsx` | Detail-page renderer; resolves `:id` against `slug`/`id`, then joins editorial prose, related characters, relations, and sources | — |
| `src/components/detail/ConstellationChart.tsx` | Focused chart; reads HYG positions, stick-figure HIP lines, labels, tooltips | — |
| `src/data/zodiacIllustrations.ts` | Constellation ID → illustration path/alt mapping | 12 |
| `src/i18n/detail.ts` | Shared detail-page labels, captions, method notes, status badges | 106 copy keys |
| `src/i18n/LanguageContext.tsx` | `en` / `zh-Hans` state and `pickBilingual` fallback | — |

### 1.2 Canonical IDs, routes, and naming

| Order | ID | Slug | Route | IAU name | Chinese name | English epithet |
|---:|---|---|---|---|---|---|
| 1 | `aries` | `aries` | `/constellations/aries` | Aries | 白羊座 | The Ram |
| 2 | `taurus` | `taurus` | `/constellations/taurus` | Taurus | 金牛座 | The Bull |
| 3 | `gemini` | `gemini` | `/constellations/gemini` | Gemini | 双子座 | The Twins |
| 4 | `cancer` | `cancer` | `/constellations/cancer` | Cancer | 巨蟹座 | The Crab |
| 5 | `leo` | `leo` | `/constellations/leo` | Leo | 狮子座 | The Lion |
| 6 | `virgo` | `virgo` | `/constellations/virgo` | Virgo | 处女座 | The Virgin |
| 7 | `libra` | `libra` | `/constellations/libra` | Libra | 天秤座 | The Scales |
| 8 | `scorpius` | `scorpius` | `/constellations/scorpius` | Scorpius | 天蝎座 | The Scorpion |
| 9 | `sagittarius` | `sagittarius` | `/constellations/sagittarius` | Sagittarius | 射手座（人马座） | The Archer |
| 10 | `capricornus` | `capricornus` | `/constellations/capricornus` | Capricornus | 摩羯座 | The Sea Goat |
| 11 | `aquarius` | `aquarius` | `/constellations/aquarius` | Aquarius | 水瓶座 | The Water Bearer |
| 12 | `pisces` | `pisces` | `/constellations/pisces` | Pisces | 双鱼座 | The Fishes |

Naming differences are preserved as data:

- `scorpius` is the canonical ID/route/IAU name. The supplied illustration archive/file is named `..._08_Scorpio.png`; this audit does not rename it.
- `capricornus` is the canonical ID/route/IAU name. The source illustration file is named `..._10_Capricorn.png`; the integrated copy is `..._10_Capricornus.png`.
- The IAU Chinese form for Sagittarius is `射手座（人马座）`; the English IAU name is Sagittarius.
- Virgo is IAU “The Virgin”; the narrative also uses “Maiden”.

### 1.3 Retrieval path

1. React Router sends `/constellations/:id` to `ConstellationPage`.
2. `loadDetailData()` loads `constellations.json`, `stars.json`, `characters.json`, `relations.json`, `sources.json`, and `constellation_details.json` in parallel.
3. The page resolves the profile with `item.slug === id || item.id === id`.
4. Editorial prose is looked up by `data.editorial.constellations[profile.id]`.
5. `relatedCharacters` = characters whose `constellationIds` includes `profile.id`; `relatedRelations` = relations whose `constellationIds` includes `profile.id`.
6. Source groups are built from profile mythology refs, editorial refs, stick-figure refs, star refs, and `iau-constellations`.
7. `ConstellationChart` receives the profile and the global 992-star array; it projects HYG RA/Dec positions and uses stick-figure HIP polylines.
8. English is selected from `en`; Chinese uses `zh-Hans` and falls back to English when a bilingual field is null (`pickBilingual`).

### 1.4 Shared top-level notices (not all rendered on every detail page)

**Academic notice — English**
> An IAU constellation is an officially defined region of the sky. A stick figure is a cultural visualization, not an official boundary. Astrology is not astronomy.

**Academic notice — zh-Hans**
> 国际天文学联合会（IAU）星座是官方划定的天区；连线图形是文化性视觉表达，并非官方边界。占星术不是天文学。

Source refs: `iau-constellations`, `nasa-space-place`

**Zodiac notice — English**
> In Western tropical astrology, the twelve zodiac signs are 30-degree sectors of ecliptic longitude. They are not identical to the twelve traditional zodiac constellations. The Sun's apparent path also crosses Ophiuchus, which is not a zodiac sign.

**Zodiac notice — zh-Hans**
> 在西方回归黄道占星学中，黄道十二宫是按黄经每30度划分的区间，并不等同于传统黄道十二星座。太阳视运动路径还经过蛇夫座，但蛇夫座不属于黄道十二宫。

Source refs: `in-the-sky-ecliptic`, `iau-constellations`

**Ophiuchus note — status `educational-note-only`**

English:
> Ophiuchus is one of the constellations crossed by the Sun's apparent path, but it is not one of the twelve traditional zodiac signs and is not included as a thirteenth zodiac profile here.

zh-Hans:
> 蛇夫座是太阳视运动路径经过的星座之一，但它不属于传统黄道十二宫，本项目也不把它作为第十三个黄道星座档案收录。

Source refs: `in-the-sky-ecliptic`, `iau-constellations`

**Top-level translation note:**
> All zh-Hans text is machine-generated draft content and has not been human-reviewed.

**Editorial-layer translation note:**
> English overview, narrative and legacy prose have been editorially revised. Chinese overview, narrative and legacy prose have been rewritten independently and are marked revised-unreviewed. Existing character and variant Chinese remains archive draft content and is not certified as peer-reviewed.

**Reference editions shown on every detail page**


- `aratus-phaenomena-kidd` — Aratus, *Phaenomena*, ed. Douglas Kidd (Cambridge University Press, 1997); 608 pp.; ISBN 0 521 58230 X; `bibliographic-metadata-verified`. Local path: `references/Aratus Phaenomena (Douglas Kidd (editor, translator etc.) (z-library.sk, 1lib.sk, z-lib.sk).pdf`. Rights: Modern critical edition, translation and commentary; copyright Cambridge University Press. Not reproduced or quoted in the site. Notes EN: Title page and copyright page of the local PDF verify the editor, publisher, year, series and ISBN. The edition is used for bibliographic orientation and line locators; no substantial passage is reproduced. Notes zh-Hans: 本地 PDF 的题名页与版权页核验了编者、出版者、年份、丛书与 ISBN。该版本仅用于书目定位与诗行编号，不复制实质段落。
- `hyginus-astr-vire-1992` — Hyginus, *De astronomia*, ed. Ghislaine Viré (B. G. Teubner, Stuttgart/Leipzig, 1992); 236 pp.; ISBN 3-519-01438-6; `bibliographic-metadata-verified`. Local path: `references/De astronomia ed. Ghislaine Viré. Stugardiae et Lipsiae Teubner, 1992. BT ( etc.) (z-library.sk, 1lib.sk, z-lib.sk).pdf`. Rights: Modern critical edition; copyright B. G. Teubner. Not reproduced or quoted in the site. Notes EN: Title page and CIP page of the local PDF verify the editor, publisher, year, series and ISBN. Chapter page ranges were checked against the printed page numbers; no substantial passage is reproduced. Notes zh-Hans: 本地 PDF 的题名页与 CIP 页核验了编者、出版者、年份、丛书与 ISBN。各章页码区间已与纸本页码核对；不复制实质段落。
### 1.5 Shared detail-page copy

These labels, captions, method notes, and status strings are rendered across all twelve pages from `src/i18n/detail.ts`. They are listed once rather than repeated in every constellation; the list includes every key in `DETAIL_COPY`.

| Key | English | Simplified Chinese |
|---|---|---|
| `chapter` | Chapter | 章节 |
| `home` | Home | 首页 |
| `loadError` | The constellation chapter could not be loaded. | 无法载入星座章节。 |
| `retry` | Retry | 重试 |
| `notFoundTitle` | Chapter not found | 未找到章节 |
| `notFoundBody` | There is no complete zodiac profile at this address. The archive contains the twelve traditional zodiac constellations. | 此地址没有完整的黄道星座档案。本档案包含十二个传统黄道星座。 |
| `verificationLocalMetadata` | Local file metadata only | 仅本地文件元数据 |
| `verificationBibliographic` | Bibliographic metadata verified | 书目信息已核验 |
| `overview` | Overview | 概览 |
| `latinName` | Latin name | 拉丁名 |
| `genitive` | Genitive | 属格 |
| `iauAbbreviation` | IAU abbreviation | IAU 缩写 |
| `zodiacOrder` | Zodiac order | 黄道次序 |
| `englishName` | English name | 英文名 |
| `chineseName` | Chinese name | 中文名 |
| `glyph` | Glyph | 符号 |
| `introduction` | Introduction | 导言 |
| `chart` | Star chart | 星图 |
| `chartTitle` | A focused star chart | 聚焦星图 |
| `chartDescription` | Actual HYG J2000 positions and the archive’s stick-figure segments for this constellation. | 使用 HYG 的 J2000 实际位置与本档案中的该星座连线。 |
| `chartLegendStar` | Star size is based on apparent magnitude | 星点大小依据视星等 |
| `chartLegendLine` | Gold lines are traditional stick figures, not IAU boundaries | 金色连线为传统图形，并非 IAU 边界 |
| `chartLegendEpoch` | Coordinates: J2000.0 · HYG v4.4 | 坐标：J2000.0 · HYG v4.4 |
| `chartNoConnections` | No drawable stick-figure connections were available for this profile. | 该档案没有可绘制的连线。 |
| `chartZoomIn` | Zoom in | 放大 |
| `chartZoomOut` | Zoom out | 缩小 |
| `chartReset` | Reset view | 重置视图 |
| `chartControls` | Star chart view controls | 星图视图控制 |
| `chartPanHint` | Drag or two-finger scroll to pan · Pinch to zoom | 拖动或双指滚动平移 · 捏合缩放 |
| `astronomy` | Astronomy | 天文学 |
| `astronomyOverview` | A closer look | 近观 |
| `location` | Location | 位置 |
| `rightAscension` | Right ascension | 赤经 |
| `declination` | Declination | 赤纬 |
| `coordinateFrame` | Coordinate frame | 坐标历元 |
| `area` | Apparent area | 视面积 |
| `notIncluded` | Not included in the current archive | 当前档案未收录 |
| `stickFigureSpan` | Stick-figure span | 连线角跨度 |
| `hygStars` | HYG stars | HYG 恒星 |
| `brightStars` | Brighter than mag 6 | 亮于 6 等 |
| `brightest` | Brightest star | 最亮恒星 |
| `vertices` | Stick-figure vertices | 连线顶点 |
| `segments` | Stick-figure segments | 连线线段 |
| `starTable` | Principal stick-figure stars | 主要连线恒星 |
| `star` | Star | 恒星 |
| `designation` | Designation | 星表编号 |
| `magnitude` | Magnitude | 视星等 |
| `spectralType` | Spectral type | 光谱型 |
| `distance` | Distance | 距离 |
| `distanceUnknown` | Unknown / dubious | 未知/存疑 |
| `deepSky` | Notable deep-sky objects | 值得注意的深空天体 |
| `noneCurated` | No curated deep-sky objects in this phase. The field is intentionally not filled with unverified examples. | 本阶段尚未整理深空天体；此处不以未核验的例子填充。 |
| `visibility` | Seasonal visibility | 季节可见性 |
| `visibilityNote` | Not yet curated. Visibility depends on the observer’s latitude and the date; the archive does not make a seasonal claim without a verified source. | 尚未整理。可见性取决于观测者纬度与日期；没有可靠来源时，本档案不作季节性断言。 |
| `mythology` | Mythology | 神话 |
| `narrative` | Narrative | 叙事 |
| `variants` | Variants and interpretations | 异说与解释 |
| `uncertainties` | Uncertainties and gaps | 不确定性与空白 |
| `storyLink` | Story and constellation | 故事与星座 |
| `storyLinkNote` | The constellation is a cultural memorial. Its gold lines are a modern visualization of a traditional pattern, not an ancient drawing or an official IAU boundary. | 星座是文化记忆的载体。金色连线是对传统图形的现代可视化，并非古代原图，也不是官方 IAU 边界。 |
| `evidencePrimary` | Primary-source tradition | 原始文献传统 |
| `evidenceSecondary` | Secondary summary | 二手综述 |
| `evidenceMixed` | Mixed / interpretive | 混合/解释性 |
| `evidenceLabel` | Evidence | 证据 |
| `culturalLegacy` | Cultural legacy | 文化传承 |
| `legacyTitle` | From myth to memory | 从神话到记忆 |
| `publisherNotVerified` | Publisher not verified | 出版者未核验 |
| `legacyDraft` | Editorial synthesis · draft | 编辑综合 · 草稿 |
| `legacyRevised` | Editorial synthesis · revised | 编辑综合 · 修订稿 |
| `relatedCharacters` | Related characters | 相关人物 |
| `relationships` | Relationships in this constellation | 本星座中的关系 |
| `noRelations` | No character-to-character relationships are recorded for this constellation in the archive. | 本档案暂未记录该星座中人物与人物之间的关系。 |
| `sources` | Sources and further reading | 来源与延伸阅读 |
| `primarySources` | Ancient primary sources | 古代原始文献 |
| `secondarySources` | Modern references | 现代参考资料 |
| `dataSources` | Data and catalogues | 数据与星表 |
| `referenceEditions` | Reference editions in the research folder | 研究目录中的参考版本 |
| `localEdition` | Local edition; not publicly linked | 本地版本；不提供公开链接 |
| `backToMap` | Back to Zodiac Map | 返回黄道星图 |
| `previous` | Previous constellation | 上一星座 |
| `next` | Next constellation | 下一星座 |
| `onThisPage` | On this page | 本页目录 |
| `draftTranslation` | Chinese draft | 中文草稿 |
| `revisedTranslation` | Chinese revision · pending review | 中文修订稿 · 待审 |
| `archiveDraft` | Archive Chinese draft | 档案中文草稿 |
| `overviewSources` | Overview sources | 概览来源 |
| `narrativeSources` | Narrative sources | 叙事来源 |
| `legacySources` | Legacy sources | 文化传承来源 |
| `variantSources` | Variant sources | 异说来源 |
| `sectionSources` | Section sources | 本节来源 |
| `reviewDraft` | The overview, narrative and cultural-legacy prose have been editorially revised; Chinese in those sections is a revision pending specialist review. Variant and character Chinese remains archive draft. Astronomy and stick-figure data are verified against the Phase 2 archive. | 概览、叙事与文化传承已经过编辑修订；这些部分的中文仍为待专家审阅的修订稿。异说与人物部分的中文仍属档案草稿。天文与连线数据已依据第二阶段档案核验。 |
| `dataNote` | Star data: HYG v4.4 (CC BY-SA 4.0). Stick figures: dcf21/IAU patterns (GPLv3; underlying IAU figures CC BY 4.0). The gold figures are not official IAU boundaries. | 恒星数据：HYG v4.4（CC BY-SA 4.0）。连线：dcf21/IAU 图形（GPLv3；底层 IAU 图形 CC BY 4.0）。金色图形并非官方 IAU 边界。 |
| `sourceTypePrimary` | Primary source | 原始文献 |
| `sourceTypeSecondary` | Secondary reference | 二手参考 |
| `sourceTypeDataset` | Dataset | 数据集 |
| `sourceTypeReference` | Reference | 参考资料 |
| `sourceTypeTranslation` | Translation | 译本 |
| `sourceTypeDatasetDocumentation` | Dataset documentation | 数据集说明 |
| `accessed` | Accessed | 访问日期 |
| `notAccessed` | Not accessed | 未访问 |
| `chartAlt` | Star chart of | 星图： |
| `charactersCount` | characters | 位人物 |
| `variantsCount` | variants | 种异说 |
| `sourceCount` | sources | 条来源 |
| `starNamePending` | Chinese name pending | 中文名待审 |
| `breadcrumb` | Breadcrumb | 面包屑 |

### 1.6 Character-type, evidence, and source-type labels

These are additional shared labels rendered outside `DETAIL_COPY`:

| Type key | English | Simplified Chinese |
|---|---|---|
| `deity` | Deity | 神祇 |
| `hero` | Hero | 英雄 |
| `heroine` | Heroine | 女性英雄 |
| `creature` | Creature | 生物 |
| `group` | Group | 群体 |
| `personification` | Personification | 拟人化形象 |
| `mortal` | Mortal | 凡人 |
| `nymph` | Nymph | 宁芙 |
| `centaur` | Centaur | 半人马 |
| `monster` | Monster | 怪物 |
| `primary-source` | Primary-source tradition | 原始文献传统 |
| `secondary-source` | Secondary summary | 二手综述 |
| `mixed` | Mixed / interpretive | 混合/解释性 |


## 2. Overview of All Twelve Constellations

| Constellation | Chinese | Route / ID | English content | Chinese content | Source completeness | Main editorial issues |
|---|---|---|---|---|---|---|
| Aries | 白羊座 | `/constellations/aries` / `aries` | Complete editorial prose; all 4 prose fields | Complete editorial prose; star names MISSING; character/variant Chinese draft | Partial: 6 page sources; astronomy overview has no dedicated refs | Narrative adds a temple detail in Chinese; Ammon variants and Leon secondary; astronomy source mapping. |
| Taurus | 金牛座 | `/constellations/taurus` / `taurus` | Complete editorial prose; all 4 prose fields | Complete editorial prose; star names MISSING; character/variant Chinese draft | Partial: 6 page sources; astronomy overview has no dedicated refs | Four competing Europa/Io/Hyades/Pleiades strands; secondary Theoi; repeated star facts. |
| Gemini | 双子座 | `/constellations/gemini` / `gemini` | Complete editorial prose; all 4 prose fields | Complete editorial prose; star names MISSING; character/variant Chinese draft | Partial: 5 page sources; astronomy overview has no dedicated refs | Polydeuces/Pollux naming inconsistency; alternative twin pairs; secondary parentage. |
| Cancer | 巨蟹座 | `/constellations/cancer` / `cancer` | Complete editorial prose; all 4 prose fields | Complete editorial prose; star names MISSING; character/variant Chinese draft | Partial: 5 page sources; astronomy overview has no dedicated refs | Aselli terminology and two incompatible etiologies; Hera/marsh agency needs checking. |
| Leo | 狮子座 | `/constellations/leo` / `leo` | Complete editorial prose; all 4 prose fields | Complete editorial prose; star names MISSING; character/variant Chinese draft | Partial: 5 page sources; astronomy overview has no dedicated refs | Zeus vs Hera catasterism conflict; Theoi secondary relation; repeated first-labour material. |
| Virgo | 处女座 | `/constellations/virgo` / `virgo` | Complete editorial prose; all 4 prose fields | Complete editorial prose; star names MISSING; character/variant Chinese draft | Partial: 7 page sources; astronomy overview has no dedicated refs | Five identifications and Astraea/Demeter terminology; Aratus/Hyginus source attribution. |
| Libra | 天秤座 | `/constellations/libra` / `libra` | Complete editorial prose; all 4 prose fields | Complete editorial prose; star names MISSING; character/variant Chinese draft | Partial: 6 page sources; astronomy overview has no dedicated refs | Scales vs claws; secondary-only scale variants; no character relations recorded. |
| Scorpius | 天蝎座 | `/constellations/scorpius` / `scorpius` | Complete editorial prose; all 4 prose fields | Complete editorial prose; star names MISSING; character/variant Chinese draft | Partial: 6 page sources; astronomy overview has no dedicated refs | Orion/Gaia/Artemis synthesis; Scorpius vs Scorpio asset naming; cross-page Libra overlap. |
| Sagittarius | 射手座（人马座） | `/constellations/sagittarius` / `sagittarius` | Complete editorial prose; all 4 prose fields | Complete editorial prose; star names MISSING; character/variant Chinese draft | Partial: 5 page sources; astronomy overview has no dedicated refs | Crotus vs Chiron; Centaur terminology; missing distance for Polis. |
| Capricornus | 摩羯座 | `/constellations/capricornus` / `capricornus` | Complete editorial prose; all 4 prose fields | Complete editorial prose; star names MISSING; character/variant Chinese draft | Partial: 5 page sources; astronomy overview has no dedicated refs | Aegipan vs Pan unresolved; Amalthea outside chapter; secondary source reliance. |
| Aquarius | 水瓶座 | `/constellations/aquarius` / `aquarius` | Complete editorial prose; all 4 prose fields | Complete editorial prose; star names MISSING; character/variant Chinese draft | Partial: 5 page sources; astronomy overview has no dedicated refs | Three competing identities; source-level verification; character/relation Chinese draft. |
| Pisces | 双鱼座 | `/constellations/pisces` / `pisces` | Complete editorial prose; all 4 prose fields | Complete editorial prose; star names MISSING; character/variant Chinese draft | Partial: 6 page sources; astronomy overview has no dedicated refs | Eratosthenes alternative incomplete; Aphrodite/Eros/fish taboo source review. |

**Global completeness notes**

- All twelve editorial entries contain `overview`, `astronomyOverview`, `narrative`, and `culturalLegacy` in both `en` and `zh-Hans`. No editorial prose section is missing.
- **No English editorial prose section is missing.** **No Chinese editorial prose section is missing.** The gaps are concentrated in star names, asset metadata, and uncertified draft records.
- Every one of the star records in the detail star tables has `name.zh-Hans: null` and `nameStatus: zh-Hans-pending`; the Chinese page falls back to English star names. This is **MISSING**, not a translation to be invented in this phase.
- All 43 character records have English and Chinese names/epithets/summaries, but their `reviewStatus` and `translationStatus` are `draft`.
- All 47 relation records have English and Chinese labels, but their `reviewStatus` and `translationStatus` are `draft`.
- All twelve profiles have `review.images: missing` and `assets: []`, although the project now has twelve illustrations. This audit records the mismatch but does not alter it.
- The top-level `translationNote` says Chinese is machine-generated draft; the editorial-layer note says the overview/narrative/legacy Chinese was rewritten independently and is revised-unreviewed. These are different layers and should be reconciled in the review.
- 18 source IDs are used by detail-page source sets; six register entries are not page-linked: `hyg-v44-version-info`, `in-the-sky-ecliptic`, `nasa-space-place`, `simbad`, `stellarium`, `theoi-hyginus-grant`. Two of these (`in-the-sky-ecliptic`, `nasa-space-place`) support top-level notices rather than a detail-page section.

## 3. Individual Constellation Content

## 3.1 Aries — 白羊座 (`/constellations/aries`)

### 3.1.1 Overview and page identity

- **Canonical ID:** `aries`
- **Slug:** `aries`
- **Route:** `/constellations/aries`
- **Traditional zodiac order:** 1
- **Type:** `zodiac`
- **IAU name:** Aries (白羊座)
- **Genitive:** Arietis
- **Abbreviation:** Ari
- **English epithet:** The Ram
- **Page header chip values:** order 01; abbreviation Ari; 988 HYG stars; 3 segments
- **Profile review status:** status `draft`, astronomy `verified-against-hyg-v4.4`, stick figure `verified-against-dcf21-iau`, mythology `draft`, translation `draft`, images `missing`
- **Editorial review status:** `revised-unreviewed`
- **Editorial translation status:** `revised`
- **Normalized mythology translation status:** `draft`


**Page heading / subtitle context**

- English primary name: Aries
- Chinese primary name: 白羊座
- English epithet / subtitle: The Ram
- Latin name / genitive / abbreviation: Aries / Arietis / Ari
- Overview badge: `revised-unreviewed`; translation badge: `revised`

**Overview — English original**

> Aries is the Ram, a compact northern zodiac constellation between Pisces and Taurus. Its name and golden-fleece imagery point to the ram of Phrixus and Helle, while the constellation itself is an IAU sky region.

**Overview — Simplified Chinese original**

> 白羊座是位于北天的黄道星座，夹在双鱼座与金牛座之间，图形紧凑。它的名称与金羊毛意象来自背负佛里克索斯和赫勒的公羊；星座本身则是 IAU 划定的天区。

**Overview source refs:** `iau-constellations`, `hyginus-astr-2.20`

### 3.1.2 Astronomy

**Editorial astronomy overview — English original**

> Aries is a compact northern zodiac constellation. Its four-vertex stick figure runs from 41 Arietis through Hamal, Sheratan and Mesarthim; Hamal is the brightest star at magnitude 2.01. HYG lists 988 stars in the constellation region, of which 56 are brighter than magnitude 6.

**Editorial astronomy overview — Simplified Chinese original**

> 白羊座是位于北天的紧凑黄道星座。其四顶点连线依次经过 41 Arietis、Hamal、Sheratan 与 Mesarthim；最亮星 Hamal 的视星等为 2.01。HYG 在该星座天区内收录 988 颗恒星，其中 56 颗亮于 6 等。

**Rendered page facts and numerical data**

- HYG star count: 988 (56 brighter than magnitude 6)
- Brightest star HIP: 9884
- Brightest star record: Hamal / magnitude 2.01
- Stick-figure vertices: 4; segments: 3
- Map centre: RA 2.1798 h; Dec 22.806°; epoch J2000.0; derived from `stickFigureVertices`; RA wrap `False`
- Stick-figure span: 19.9° (radius 9.93°)
- Apparent area: `None` — page would display `Not included in the current archive`
- Boundary source/geometry: `None` / `None`
- Region data quality: `{"unmatchedHip": [], "fallbackMatches": [], "sentinelDistances": [], "notes": []}`
- Stick-figure source: `dcf21-iau-lines`; licence IDs: GPL-3.0, CC-BY-4.0; epoch: J2000.0
- Stick-figure polylines (HIP): `[[13209, 9884, 8903, 8832]]`
- Neighbouring-constellation vertices: `[]`

**Star table — all 4 records**

| Name (EN) | Name (zh-Hans) | Designation | HIP | Mag | Spectral | Distance (pc) | RA (h) | Dec (°) | Vertex / role | Source refs | Name status |
|---|---|---|---:|---:|---|---:|---:|---:|---|---|---|
| Hamal | MISSING | 13Alp Ari | 9884 | 2.01 | K2III | 20.1776 | 2.119555 | 23.462423 | vertex / brightest | `hyg-v44` | zh-Hans-pending |
| Sheratan | MISSING | 6Bet Ari | 8903 | 2.64 | A5V... | 17.9856 | 1.910668 | 20.808035 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Bharani | MISSING | 41 Ari | 13209 | 3.61 | B8Vn | 50.7872 | 2.833063 | 27.260507 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Mesarthim | MISSING | 5Gam2Ari | 8832 | 3.88 | A1p Si | 50.3018 | 1.892170 | 19.293852 | vertex / vertex | `hyg-v44` | zh-Hans-pending |

**Page-level astronomy method and limitation copy**

> Location is the centre of the stick-figure vertices, not the centre of an official IAU boundary.
>
> Notable deep-sky objects: No curated deep-sky objects in this phase. The field is intentionally not filled with unverified examples.
>
> Seasonal visibility: Not yet curated. Visibility depends on the observer’s latitude and the date; the archive does not make a seasonal claim without a verified source.

### 3.1.3 Mythology

**Editorial narrative — English original**

> Phrixus and Helle were the children of Athamas and Nephele. When their stepmother Ino threatened them, Nephele sent the golden-fleeced ram; it carried the children over the Hellespont, but Helle fell and drowned, giving her name to the sea. Phrixus reached Colchis, where he sacrificed the ram and dedicated its fleece.
>
> Hyginus uses the figure to explain the Egyptian ram of Ammon and preserves rationalizing alternatives attributed to Hermippus and Leon; Apollodorus gives the flight and Helle’s fall without the Ammon material. The constellation commemorates the ram of the flight, while the later recovery of the fleece belongs to the Argonautic cycle rather than to the catasterism itself.

**Editorial narrative — Simplified Chinese original**

> 佛里克索斯与赫勒是阿塔玛斯和涅斐勒的子女。继母伊诺加害他们时，涅斐勒派来长着金羊毛的公羊；公羊驮着兄妹飞越赫勒斯滂，赫勒中途坠海，海峡因此得名。佛里克索斯抵达科尔基斯，献祭公羊，并把羊毛献给当地神庙。
>
> 许癸努斯借这头公羊解释埃及的阿蒙之羊，并记录赫米普斯、莱昂等理性化异说；阿波罗多洛斯则只叙述逃亡与赫勒坠海，没有阿蒙情节。星座纪念的是逃亡中的公羊；后来夺取金羊毛的阿尔戈英雄故事属于另一叙事传统，并不是升天故事本身。

**Narrative source refs:** `hyginus-astr-2.20`, `apollodorus-bibliotheca`, `theoi-star-myths`

**Normalized archive myth summary — English original**

> Aries is the ram with the golden fleece. In Hyginus's account, Nephele (the Cloud) rescued Phrixus and his sister Helle, set them on the ram, and sent them across the Hellespont. Helle fell into the sea; Phrixus reached Colchis, sacrificed the ram, and placed its fleece in a temple. The ram was then placed among the stars.

**Normalized archive myth summary — Simplified Chinese original**

> 白羊座是长着金羊毛的公羊。许癸努斯记载，涅斐勒（云）救出佛里克索斯与妹妹赫勒，把他们扶上公羊，送他们渡过赫勒斯滂海峡。赫勒坠海；佛里克索斯抵达科尔基斯，献祭公羊并把羊毛挂在神庙中。公羊后来被置于群星之间。

**Myth summary source refs:** `hyginus-astr-2.20`, `apollodorus-bibliotheca`, `theoi-star-myths`

**Keywords EN:** golden fleece · Phrixus · Helle · Nephele · Colchis
**Keywords zh-Hans:** 金羊毛 · 佛里克索斯 · 赫勒 · 涅斐勒 · 科尔基斯
**Character IDs recorded in mythology:** `chrysomallus`, `nephele`, `phrixus`, `helle`
**Mythology translation status:** `draft`

**Variants and interpretations — 3 entries**

##### The ram of the golden fleece / 金羊毛公羊

- **Variant ID:** `aries-chrysomallus`
- **Tradition EN:** Hesiod, Pherecydes and Eratosthenes via Hyginus
- **Tradition zh-Hans:** 赫西俄德、斐瑞居德斯与厄拉托斯忒尼斯（经许癸努斯）
- **Summary EN:** The ram carries Phrixus and Helle across the Hellespont; Helle falls, and Phrixus reaches Colchis, where the fleece is dedicated. Hyginus cites Hesiod, Pherecydes and Eratosthenes for the golden fleece.
- **Summary zh-Hans:** 公羊背负佛里克索斯与赫勒渡过赫勒斯滂海峡；赫勒坠海，佛里克索斯抵达科尔基斯，金羊毛被献入神庙。许癸努斯为此说引用了赫西俄德、斐瑞居德斯与厄拉托斯忒尼斯。
- **Source refs:** `hyginus-astr-2.20`, `apollodorus-bibliotheca`
- **Verification:** `primary-source`

##### The ram of Ammon (Hermippus) / 阿蒙之羊（赫米普斯）

- **Variant ID:** `aries-ammon-hermippus`
- **Tradition EN:** Hermippus via Hyginus
- **Tradition zh-Hans:** 赫米普斯（经许癸努斯）
- **Summary EN:** Hyginus also reports Hermippus's story that a ram led Dionysus's thirsty army to water in Africa; the place became the sanctuary of Zeus Ammon, and the ram was placed among the stars.
- **Summary zh-Hans:** 许癸努斯还记载赫米普斯的说法：一头公羊把狄俄尼索斯干渴的军队引到非洲的水源；该地后来成为宙斯·阿蒙的圣地，公羊也被置于群星之间。
- **Source refs:** `hyginus-astr-2.20`
- **Verification:** `primary-source`

##### The ram of Ammon (Leon) / 阿蒙之羊（莱昂）

- **Variant ID:** `aries-ammon-leon`
- **Tradition EN:** Leon via Hyginus, as summarized by Theoi
- **Tradition zh-Hans:** 莱昂（经许癸努斯，据 Theoi 转述）
- **Summary EN:** A further tradition, attributed to Leon, makes the ram a memorial of Hammon, who first herded flocks. Theoi's summary preserves this variant; the Latin chapter available to this project does not preserve its full wording.
- **Summary zh-Hans:** 另一说归于莱昂，认为公羊是对最早牧羊者哈蒙的纪念。Theoi 的综述保留了这一异说；本项目所据的拉丁文本未保留其完整表述。
- **Source refs:** `hyginus-astr-2.20`, `theoi-star-myths`
- **Verification:** `secondary-source`

**Uncertainties and gaps**

- **EN:** The Latin chapter calls Nephele 'Nubes' (Cloud) and calls Helle Phrixus's sister; the explicit mother relationship is supplied by the secondary summary rather than stated in the surviving Latin wording.
- **zh-Hans:** 拉丁文本称涅斐勒为“Nubes”（云），并称赫勒为佛里克索斯的妹妹；明确的母子关系来自二手综述，而非现存拉丁文本的明文。

### 3.1.4 Cultural Legacy

**Editorial cultural legacy — English original**

> The ram with the golden fleece entered later Greek narrative as the object of the Argonautic quest. The constellation and the zodiac sign Aries are different kinds of inheritance: the first is an IAU sky region, the second a 30-degree ecliptic sector in Western tropical astrology. The archive keeps that distinction visible rather than treating the sign as an astronomical boundary.

**Editorial cultural legacy — Simplified Chinese original**

> 金羊毛公羊后来成为希腊叙事中阿尔戈英雄远征的目标。白羊座与白羊宫是两种不同的继承：前者是 IAU 划定的天区，后者是西方回归黄道占星学中按黄经 30 度划分的区间。本档案保留这一区别，不把占星宫位当作天文边界。

**Legacy source refs:** `iau-constellations`, `hyginus-astr-2.20`, `theoi-star-myths`

### 3.1.5 Related Characters

**Characters associated in the page filter (`constellationIds` includes `aries`): 4**

#### Chrysomallus (克律索马罗斯)

- **ID:** `chrysomallus`
- **Type:** `creature`
- **Epithet EN:** The Golden-Fleeced Ram
- **Epithet zh-Hans:** 金羊毛公羊
- **Summary EN:** The ram with the golden fleece who carried Phrixus and Helle and was placed among the stars as Aries.
- **Summary zh-Hans:** 长着金羊毛的公羊，曾背负佛里克索斯与赫勒，后来升为白羊座。
- **Constellation IDs:** `aries`
- **Source refs:** `hyginus-astr-2.20`, `theoi-star-myths`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Helle (赫勒)

- **ID:** `helle`
- **Type:** `heroine`
- **Epithet EN:** The Fallen Maiden
- **Epithet zh-Hans:** 坠海的少女
- **Summary EN:** Sister of Phrixus; she fell from the ram into the Hellespont, which was named after her.
- **Summary zh-Hans:** 佛里克索斯之妹；她从公羊背上坠入赫勒斯滂海峡，海峡因她得名。
- **Constellation IDs:** `aries`
- **Source refs:** `hyginus-astr-2.20`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Nephele (涅斐勒)

- **ID:** `nephele`
- **Type:** `personification`
- **Epithet EN:** The Cloud
- **Epithet zh-Hans:** 云
- **Summary EN:** Cloud figure who rescued Phrixus and Helle and set them on the golden-fleeced ram.
- **Summary zh-Hans:** 云的形象；她救出佛里克索斯与赫勒，并把他们扶上金羊毛公羊。
- **Constellation IDs:** `aries`
- **Source refs:** `hyginus-astr-2.20`, `theoi-star-myths`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Phrixus (佛里克索斯)

- **ID:** `phrixus`
- **Type:** `hero`
- **Epithet EN:** The Ram-Borne
- **Epithet zh-Hans:** 乘羊者
- **Summary EN:** Son of Nephele who was carried by the golden-fleeced ram to Colchis, where he dedicated the fleece.
- **Summary zh-Hans:** 涅斐勒之子；被金羊毛公羊带到科尔基斯，并在那里献纳金羊毛。
- **Constellation IDs:** `aries`
- **Source refs:** `hyginus-astr-2.20`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

**Relationships associated with `aries`: 6**

- **Chrysomallus → Helle** — `rel-chrysomallus-carried-helle`
  - Label EN: carried Helle until she fell
  - Label zh-Hans: 背负赫勒，直到她坠海
  - Type: `carried`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.20`

- **Chrysomallus → Phrixus** — `rel-chrysomallus-carried-phrixus`
  - Label EN: carried Phrixus across the Hellespont
  - Label zh-Hans: 背负佛里克索斯渡过赫勒斯滂
  - Type: `carried`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.20`

- **Nephele → Helle** — `rel-nephele-parent-helle`
  - Label EN: mother of Helle
  - Label zh-Hans: 赫勒的母亲
  - Type: `parentOf`; directed: `True`; confidence: `high`
  - Verification: `secondary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.20`, `theoi-star-myths`

- **Nephele → Phrixus** — `rel-nephele-parent-phrixus`
  - Label EN: mother of Phrixus
  - Label zh-Hans: 佛里克索斯的母亲
  - Type: `parentOf`; directed: `True`; confidence: `high`
  - Verification: `secondary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.20`, `theoi-star-myths`

- **Nephele → Chrysomallus** — `rel-nephele-sent-chrysomallus`
  - Label EN: sent the ram to rescue the children
  - Label zh-Hans: 派公羊去救孩子们
  - Type: `sent`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.20`

- **Phrixus ↔ Helle** — `rel-phrixus-sibling-helle`
  - Label EN: brother and sister
  - Label zh-Hans: 兄妹
  - Type: `siblingOf`; directed: `False`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.20`


### 3.1.6 Sources and Further Reading

The page source list is the union of `mythology.sourceRefs`, editorial `sourceRefs`, stick-figure refs, every star’s `sourceRefs`, and `iau-constellations`. This yields **6 sources**.

| ID | Type | Author | Title | URL | Verification |
|---|---|---|---|---|---|
| `apollodorus-bibliotheca` | `primary` | Apollodorus | Bibliotheca | https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0548.tlg001.perseus-eng2/section:1.9.1/ | `primary-source-retrieved` |
| `dcf21-iau-lines` | `dataset` | Dominic Ford | Constellation stick figures (IAU set) | https://github.com/dcf21/constellation-stick-figures | `dataset-verified-hash` |
| `hyg-v44` | `dataset` | HYG Database project (astronexus) | HYG Database v4.4 | https://codeberg.org/astronexus/hyg | `dataset-verified-hash` |
| `hyginus-astr-2.20` | `primary` | Hyginus | De Astronomia | https://www.thelatinlibrary.com/hyginus/hyginus2.shtml | `primary-source-retrieved` |
| `iau-constellations` | `reference` | International Astronomical Union | The Constellations | https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx | `reference-retrieved` |
| `theoi-star-myths` | `secondary` | Aaron J. Atsma | Star Myths | https://www.theoi.com/greek-mythology/star-myths.html | `secondary-source-retrieved` |

**Section-to-reference associations recorded in the data**

| Section | Explicit refs |
|---|---|
| Overview | `iau-constellations`, `hyginus-astr-2.20` |
| Astronomy overview | **MISSING / REQUIRES REVIEW** — no dedicated ref field |
| Narrative | `hyginus-astr-2.20`, `apollodorus-bibliotheca`, `theoi-star-myths` |
| Cultural legacy | `iau-constellations`, `hyginus-astr-2.20`, `theoi-star-myths` |
| Mythology summary | `hyginus-astr-2.20`, `apollodorus-bibliotheca`, `theoi-star-myths` |
| Star chart / catalogue | `hyg-v44` |
| Stick figure | `dcf21-iau-lines` |
| Variants | `aries-chrysomallus`: `hyginus-astr-2.20`, `apollodorus-bibliotheca`; `aries-ammon-hermippus`: `hyginus-astr-2.20`; `aries-ammon-leon`: `hyginus-astr-2.20`, `theoi-star-myths` |
| Characters | `chrysomallus`: `hyginus-astr-2.20`, `theoi-star-myths`; `helle`: `hyginus-astr-2.20`; `nephele`: `hyginus-astr-2.20`, `theoi-star-myths`; `phrixus`: `hyginus-astr-2.20` |
| Relations | `rel-chrysomallus-carried-helle`: `hyginus-astr-2.20`; `rel-chrysomallus-carried-phrixus`: `hyginus-astr-2.20`; `rel-nephele-parent-helle`: `hyginus-astr-2.20`, `theoi-star-myths`; `rel-nephele-parent-phrixus`: `hyginus-astr-2.20`, `theoi-star-myths`; `rel-nephele-sent-chrysomallus`: `hyginus-astr-2.20`; `rel-phrixus-sibling-helle`: `hyginus-astr-2.20` |

**Reference editions shown on every detail page**

- `aratus-phaenomena-kidd` — Aratus, *Phaenomena*, ed. Douglas Kidd (Cambridge University Press, 1997); 608 pp.; ISBN 0 521 58230 X; status `bibliographic-metadata-verified`. Local path: `references/Aratus Phaenomena (Douglas Kidd (editor, translator etc.) (z-library.sk, 1lib.sk, z-lib.sk).pdf`. Rights: Modern critical edition, translation and commentary; copyright Cambridge University Press. Not reproduced or quoted in the site.
- `hyginus-astr-vire-1992` — Hyginus, *De astronomia*, ed. Ghislaine Viré (B. G. Teubner, Stuttgart/Leipzig, 1992); 236 pp.; ISBN 3-519-01438-6; status `bibliographic-metadata-verified`. Local path: `references/De astronomia ed. Ghislaine Viré. Stugardiae et Lipsiae Teubner, 1992. BT ( etc.) (z-library.sk, 1lib.sk, z-lib.sk).pdf`. Rights: Modern critical edition; copyright B. G. Teubner. Not reproduced or quoted in the site.

**Sources present but not explicitly tied to a sentence or claim:** section-level and variant-level refs above are the only structural associations. The source register’s `usedFor` fields are broad topic labels; they are not sentence-level evidence maps.

### 3.1.7 Editorial Review Checklist

#### A. Content structure
- All seven rendered detail-page sections are present: Overview, Star chart, Astronomy, Mythology, Cultural legacy, Related characters, and Sources (six requested content categories plus the separate focused Star chart).
- The editorial JSON contains all four prose fields in both languages (`overview`, `astronomyOverview`, `narrative`, `culturalLegacy`).
- Star inventory: 4 rows; 4 vertices; 3 segments. Character associations: 4; relations: 6; variants: 3.
- **MISSING:** All star proper-name Chinese fields are `null` (`nameStatus: zh-Hans-pending`). The page falls back to English names.
- **INCOMPLETE TRANSLATION:** Chinese star names are absent; this is not a completed Chinese localization. Character, relation and variant Chinese are present but remain archive draft.
- **REQUIRES REVIEW:** the `astronomyOverview` prose has no dedicated source-ref field; the page relies on the generic editorial `sourceRefs` and data records.
- **REQUIRES REVIEW:** `review.images` is `missing` and `assets` is `[]` despite the project illustration integration; this audit does not change those records.
#### B. Repetition
- Overview, narrative and cultural legacy all restate the Phrixus–Helle–golden-fleece sequence; the variants repeat the same flight in three separate entries.
- The astronomy overview repeats the overview’s "compact northern" framing and the same star-count/brightest-star facts later shown in the astronomy facts and star table.
#### C. English writing
- "Rationalizing alternatives" and "catasterism" are specialist terms that may need a plain-language check, not a correction.
- The source-summary designation "Theoi" appears without full title in several places; terminology consistency should be reviewed across the archive.
#### D. Chinese translation
- The Chinese narrative adds "献给当地神庙" ("dedicated to the local temple") where the English says only "dedicated its fleece"; this is a potential meaning change.
- The astronomy section leaves Hamal, Sheratan, Mesarthim and 41 Arietis in English inside Chinese prose.
- Theoi and the Latin title conventions are left untranslated/partly untranslated.
#### E. Research accuracy and source status
- The Ammon/Hermippus/Leon alternatives and the explicit statement that the Latin chapter does not preserve Leon’s full wording need source review.
- The Chinese temple addition is not supported by the exact English editorial sentence and needs reconciliation with the source wording.
- Section-level refs present: overview `iau-constellations`, `hyginus-astr-2.20`; narrative `hyginus-astr-2.20`, `apollodorus-bibliotheca`, `theoi-star-myths`; legacy `iau-constellations`, `hyginus-astr-2.20`, `theoi-star-myths`.
- Variants marked `secondary-source`: `aries-ammon-leon`.
- Character records: 4; all have bilingual names/epithets/summaries and source refs, but reviewStatus/translationStatus are archive draft. Relations: 6; all have source refs, but reviewStatus/translationStatus are draft.


---

## 3.2 Taurus — 金牛座 (`/constellations/taurus`)

### 3.2.1 Overview and page identity

- **Canonical ID:** `taurus`
- **Slug:** `taurus`
- **Route:** `/constellations/taurus`
- **Traditional zodiac order:** 2
- **Type:** `zodiac`
- **IAU name:** Taurus (金牛座)
- **Genitive:** Tauri
- **Abbreviation:** Tau
- **English epithet:** The Bull
- **Page header chip values:** order 02; abbreviation Tau; 2281 HYG stars; 11 segments
- **Profile review status:** status `draft`, astronomy `verified-against-hyg-v4.4`, stick figure `verified-against-dcf21-iau`, mythology `draft`, translation `draft`, images `missing`
- **Editorial review status:** `revised-unreviewed`
- **Editorial translation status:** `revised`
- **Normalized mythology translation status:** `draft`


**Page heading / subtitle context**

- English primary name: Taurus
- Chinese primary name: 金牛座
- English epithet / subtitle: The Bull
- Latin name / genitive / abbreviation: Taurus / Tauri / Tau
- Overview badge: `revised-unreviewed`; translation badge: `revised`

**Overview — English original**

> Taurus is the Bull, a large northern zodiac constellation whose face contains the Hyades and whose tail reaches the Pleiades. Greek tradition connects it with Zeus and Europa, and also with Io, but the constellation is the IAU region.

**Overview — Simplified Chinese original**

> 金牛座是位于北天的大型黄道星座，牛脸处有毕星团，牛尾延伸到昴星团。希腊传统把它与宙斯和欧罗巴联系起来，也有伊俄一说；星座本身是 IAU 天区。

**Overview source refs:** `iau-constellations`, `hyginus-astr-2.21`

### 3.2.2 Astronomy

**Editorial astronomy overview — English original**

> Taurus is a large northern zodiac constellation whose figure includes the Hyades in the bull's face and the Pleiades at its tail. Aldebaran (magnitude 0.87) is the brightest star. HYG lists 2,281 stars in the region, 142 brighter than magnitude 6.

**Editorial astronomy overview — Simplified Chinese original**

> 金牛座是位于北天的大型黄道星座，其图形包含牛脸处的毕星团与牛尾处的昴星团。最亮星 Aldebaran 的视星等为 0.87。HYG 在该天区收录 2,281 颗恒星，其中 142 颗亮于 6 等。

**Rendered page facts and numerical data**

- HYG star count: 2281 (142 brighter than magnitude 6)
- Brightest star HIP: 21421
- Brightest star record: Aldebaran / magnitude 0.87
- Stick-figure vertices: 13; segments: 11
- Map centre: RA 4.3322 h; Dec 15.215°; epoch J2000.0; derived from `stickFigureVertices`; RA wrap `False`
- Stick-figure span: 40.7° (radius 20.36°)
- Apparent area: `None` — page would display `Not included in the current archive`
- Boundary source/geometry: `None` / `None`
- Region data quality: `{"unmatchedHip": [], "fallbackMatches": [], "sentinelDistances": [], "notes": []}`
- Stick-figure source: `dcf21-iau-lines`; licence IDs: GPL-3.0, CC-BY-4.0; epoch: J2000.0
- Stick-figure polylines (HIP): `[[18907, 16083, 18724, 20205, 20894, 21421, 26451], [20205, 20455, 20889, 21881, 25428], [15900, 16852]]`
- Neighbouring-constellation vertices: `[]`

**Star table — all 13 records**

| Name (EN) | Name (zh-Hans) | Designation | HIP | Mag | Spectral | Distance (pc) | RA (h) | Dec (°) | Vertex / role | Source refs | Name status |
|---|---|---|---:|---:|---|---:|---:|---:|---|---|---|
| Aldebaran | MISSING | 87Alp Tau | 21421 | 0.87 | K5III | 20.4332 | 4.598677 | 16.509301 | vertex / brightest | `hyg-v44` | zh-Hans-pending |
| Elnath | MISSING | 112Bet Tau | 25428 | 1.65 | B7III | 41.0509 | 5.438198 | 28.607450 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Tianguan | MISSING | 123Zet Tau | 26451 | 2.97 | B4IIIp | 136.4256 | 5.627413 | 21.142549 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Chamukuy | MISSING | 78The2Tau | 20894 | 3.40 | A7III | 46.1042 | 4.477705 | 15.870883 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Bibing | MISSING | 35Lam Tau | 18724 | 3.41 | B3V + A | 148.368 | 4.011338 | 12.490347 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Ain | MISSING | 74Eps Tau | 20889 | 3.53 | K0III | 44.964 | 4.476943 | 19.180431 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 1Omi Tau | MISSING | 1Omi Tau | 15900 | 3.61 | G8III | 89.2061 | 3.413554 | 9.028870 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Prima Hyadum | MISSING | 54Gam Tau | 20205 | 3.65 | G8III | 49.5295 | 4.329889 | 15.627642 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 2Xi Tau | MISSING | 2Xi Tau | 16083 | 3.73 | B9Vn | 64.1026 | 3.452820 | 9.732680 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Secunda Hyadum | MISSING | 61Del1Tau | 20455 | 3.77 | G8III | 47.7099 | 4.382247 | 17.542514 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 38Nu Tau | MISSING | 38Nu Tau | 18907 | 3.91 | A1V | 35.8551 | 4.052606 | 5.989305 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Gaja | MISSING | 94Tau Tau | 21881 | 4.27 | B3V | 122.1001 | 4.704084 | 22.956926 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 10 Tau | MISSING | 10 Tau | 16852 | 4.29 | F9V | 13.9626 | 3.614551 | 0.401662 | vertex / vertex | `hyg-v44` | zh-Hans-pending |

**Page-level astronomy method and limitation copy**

> Location is the centre of the stick-figure vertices, not the centre of an official IAU boundary.
>
> Notable deep-sky objects: No curated deep-sky objects in this phase. The field is intentionally not filled with unverified examples.
>
> Seasonal visibility: Not yet curated. Visibility depends on the observer’s latitude and the date; the archive does not make a seasonal claim without a verified source.

### 3.2.3 Mythology

**Editorial narrative — English original**

> The bull is best known as Zeus’s disguise when he carried Europa from Phoenicia to Crete. Hyginus also reports a competing identification with Io, transformed into a cow and shown only in front; the two traditions explain the same animal differently. The Hyades in the bull’s face are called the nurses of Dionysus, while the Pleiades at its tail have their own story of Orion’s pursuit.
>
> These star groups are not simply episodes in one biography. Ovid’s account of Europa concentrates on the god’s deceptive gentleness and the sea crossing, while Hyginus preserves the alternative Io reading and the catasterism of the nurses. The constellation therefore gathers several independent aetiologies around a single visible figure.

**Editorial narrative — Simplified Chinese original**

> 这头公牛最著名的身份，是宙斯带走欧罗巴时的化身：他从腓尼基渡海，把欧罗巴带到克里特。许癸努斯还记录了一种竞争性的解释，认为公牛是变形为牛的伊俄，只露出前身；两种说法对同一形象给出了不同的来历。牛脸处的毕星团被称为狄俄尼索斯的乳母，牛尾的昴星团则有俄里翁追逐她们的独立故事。
>
> 这些星团并不是同一部传记中的连续情节。奥维德写欧罗巴时，着重表现宙斯伪装下的温柔与渡海；许癸努斯则保留了伊俄异说和乳母升天的版本。于是，一个可见的星座汇聚了数条彼此独立的成因叙事。

**Narrative source refs:** `hyginus-astr-2.21`, `ovid-metamorphoses`, `theoi-star-myths`

**Normalized archive myth summary — English original**

> Taurus is the bull. Hyginus reports the view that it commemorates Zeus carrying Europa safely to Crete; another view identifies it with Io after her transformation into a cow, with only the forepart visible as a bull. The Hyades, the stars in the bull's face, are called nurses of Dionysus; the Pleiades are placed at the bull's tail, and Orion's pursuit of them belongs to their catasterism story.

**Normalized archive myth summary — Simplified Chinese original**

> 金牛座是公牛。许癸努斯记载，一种说法认为它纪念宙斯化作公牛把欧罗巴安全带到克里特；另一种说法认为它是伊俄变形为牛后的形象，只有前部像公牛。毕星团（许阿得斯姊妹）位于牛脸，被称为狄俄尼索斯的乳母；昴星团（普勒阿得斯姊妹）位于牛尾，俄里翁追逐她们的故事也与升天有关。

**Myth summary source refs:** `hyginus-astr-2.21`, `ovid-metamorphoses`, `theoi-star-myths`

**Keywords EN:** Europa · Io · Hyades · Pleiades · Orion
**Keywords zh-Hans:** 欧罗巴 · 伊俄 · 毕星团 · 昴星团 · 俄里翁
**Character IDs recorded in mythology:** `zeus`, `europa`, `io`, `hyades`, `pleiades`, `orion`, `dionysus`
**Mythology translation status:** `draft`

**Variants and interpretations — 4 entries**

##### The bull of Europa / 欧罗巴之牛

- **Variant ID:** `taurus-europa`
- **Tradition EN:** Euripides via Hyginus
- **Tradition zh-Hans:** 欧里庇得斯（经许癸努斯）
- **Summary EN:** Zeus took the form of a bull and carried Europa safely to Crete; the constellation commemorates that journey.
- **Summary zh-Hans:** 宙斯化作公牛，把欧罗巴安全带到克里特；星座纪念这次旅程。
- **Source refs:** `hyginus-astr-2.21`, `ovid-metamorphoses`
- **Verification:** `primary-source`

##### Io as the cow / 伊俄化牛

- **Variant ID:** `taurus-io`
- **Tradition EN:** Hyginus
- **Tradition zh-Hans:** 许癸努斯
- **Summary EN:** Another identification takes the bull to be Io after she was changed into a cow; only the forepart of the figure appears bull-like, while the rest is faint.
- **Summary zh-Hans:** 另一种说法认为公牛是伊俄变形为牛后的形象；图形只有前部像公牛，其余部分较暗。
- **Source refs:** `hyginus-astr-2.21`, `theoi-star-myths`
- **Verification:** `primary-source`

##### The Hyades, nurses of Dionysus / 毕星团：狄俄尼索斯的乳母

- **Variant ID:** `taurus-hyades`
- **Tradition EN:** Pherecydes via Hyginus
- **Tradition zh-Hans:** 斐瑞居德斯（经许癸努斯）
- **Summary EN:** The Hyades are the stars in the bull's face. Pherecydes calls them the seven nurses of Dionysus; Hyginus reports that Zeus rewarded them with a place among the stars.
- **Summary zh-Hans:** 毕星团是牛脸上的星群。斐瑞居德斯称她们为狄俄尼索斯的七位乳母；许癸努斯记载宙斯赏赐她们升上星空。
- **Source refs:** `hyginus-astr-2.21`
- **Verification:** `primary-source`

##### The Pleiades and Orion / 昴星团与俄里翁

- **Variant ID:** `taurus-pleiades`
- **Tradition EN:** Musaeus and others via Hyginus
- **Tradition zh-Hans:** 穆赛俄斯等（经许癸努斯）
- **Summary EN:** The Pleiades are placed at the bull's tail. Hyginus reports their pursuit by Orion and Zeus's rescue of them by placing them among the stars; the faintest sister is explained by her marriage to a mortal.
- **Summary zh-Hans:** 昴星团位于牛尾。许癸努斯记载俄里翁追逐她们，宙斯把她们置于群星以相救；其中最暗的一颗被解释为嫁给了凡人。
- **Source refs:** `hyginus-astr-2.21`
- **Verification:** `primary-source`

**Uncertainties and gaps**

- **EN:** Hyginus preserves several competing identifications of the bull. The chapter does not reduce them to a single authoritative version.
- **zh-Hans:** 许癸努斯保留了关于公牛身份的多种竞争性说法，本章并未把它们归结为唯一权威版本。

### 3.2.4 Cultural Legacy

**Editorial cultural legacy — English original**

> The Hyades and Pleiades were seasonal markers in Greek poetry and agricultural calendars, while the bull itself carried several competing identifications. The archive treats those seasonal readings as cultural reception, not as a single astronomical definition, and keeps the star clusters distinct from the stick-figure outline.

**Editorial cultural legacy — Simplified Chinese original**

> 毕星团与昴星团在希腊诗歌和农业历法中具有季节标记意义，而公牛本身又有多种彼此竞争的身份说法。本档案把这些季节性解读视为文化接受，而非唯一的现代天文学定义，并把星团与连线轮廓区分开来。

**Legacy source refs:** `iau-constellations`, `hyginus-astr-2.21`, `theoi-star-myths`

### 3.2.5 Related Characters

**Characters associated in the page filter (`constellationIds` includes `taurus`): 7**

#### Dionysus (狄俄尼索斯)

- **ID:** `dionysus`
- **Type:** `deity`
- **Epithet EN:** The Twice-Born
- **Epithet zh-Hans:** 双重诞生者
- **Summary EN:** God of wine; the Hyades are called his nurses, and the Aselli are the donkeys that carried him through a marsh.
- **Summary zh-Hans:** 酒神；毕星团被称为他的乳母，阿塞利则是驮他穿过沼泽的两头驴。
- **Constellation IDs:** `cancer`, `taurus`
- **Source refs:** `hyginus-astr-2.21`, `hyginus-astr-2.23`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Europa (欧罗巴)

- **ID:** `europa`
- **Type:** `heroine`
- **Epithet EN:** The Phoenician Princess
- **Epithet zh-Hans:** 腓尼基公主
- **Summary EN:** Phoenician princess carried to Crete by Zeus in the form of a bull; one tradition identifies the bull with Taurus.
- **Summary zh-Hans:** 腓尼基公主；宙斯化作公牛把她带到克里特；一种传统把公牛认作金牛座。
- **Constellation IDs:** `taurus`
- **Source refs:** `hyginus-astr-2.21`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Hyades (许阿得斯姊妹（毕星团）)

- **ID:** `hyades`
- **Type:** `group`
- **Epithet EN:** The Rainy Ones
- **Epithet zh-Hans:** 多雨者
- **Summary EN:** Group of nymphs called the nurses of Dionysus; their stars form the face of Taurus.
- **Summary zh-Hans:** 被称为狄俄尼索斯乳母的宁芙群体；她们的星星构成金牛座的牛脸。
- **Constellation IDs:** `taurus`
- **Source refs:** `hyginus-astr-2.21`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Io (伊俄)

- **ID:** `io`
- **Type:** `heroine`
- **Epithet EN:** The Heifer
- **Epithet zh-Hans:** 小母牛
- **Summary EN:** Argive princess transformed into a cow; one tradition identifies the bull of Taurus with her.
- **Summary zh-Hans:** 阿尔戈斯公主，被变形为牛；一种传统把金牛座与她的形象联系起来。
- **Constellation IDs:** `taurus`
- **Source refs:** `hyginus-astr-2.21`, `theoi-star-myths`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Orion (俄里翁)

- **ID:** `orion`
- **Type:** `hero`
- **Epithet EN:** The Hunter
- **Epithet zh-Hans:** 猎人
- **Summary EN:** Hunter and giant who pursued the Pleiades and was killed by the scorpion sent by Gaia; both were placed among the stars.
- **Summary zh-Hans:** 猎人与巨人；他追逐普勒阿得斯姊妹，后被盖亚派出的蝎子杀死；两者都被置于群星。
- **Constellation IDs:** `scorpius`, `taurus`
- **Source refs:** `hyginus-astr-2.21`, `hyginus-astr-2.26`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Pleiades (普勒阿得斯姊妹（昴星团）)

- **ID:** `pleiades`
- **Type:** `group`
- **Epithet EN:** The Seven Sisters
- **Epithet zh-Hans:** 七姊妹
- **Summary EN:** Group of sisters pursued by Orion and placed among the stars by Zeus; they form the tail of Taurus.
- **Summary zh-Hans:** 被俄里翁追逐的姊妹群体；宙斯把她们置于群星，构成金牛座的牛尾。
- **Constellation IDs:** `taurus`
- **Source refs:** `hyginus-astr-2.21`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Zeus (宙斯)

- **ID:** `zeus`
- **Type:** `deity`
- **Epithet EN:** King of the Gods
- **Epithet zh-Hans:** 众神之王
- **Summary EN:** King of the gods; he catasterizes several figures and carries off Europa and Ganymede in the myths of Taurus and Aquarius.
- **Summary zh-Hans:** 众神之王；在金牛座与水瓶座神话中，他把欧罗巴与伽倪墨得斯带走，并让多个形象升上星空。
- **Constellation IDs:** `aquarius`, `capricornus`, `gemini`, `leo`, `sagittarius`, `scorpius`, `taurus`, `virgo`
- **Source refs:** `hyginus-astr-2.20`, `hyginus-astr-2.21`, `hyginus-astr-2.22`, `hyginus-astr-2.24`, `hyginus-astr-2.25`, `hyginus-astr-2.26`, `hyginus-astr-2.27`, `hyginus-astr-2.28`, `hyginus-astr-2.29`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

**Relationships associated with `taurus`: 7**

- **Hyades → Dionysus** — `rel-hyades-nurse-dionysus`
  - Label EN: nursed Dionysus
  - Label zh-Hans: 抚养狄俄尼索斯
  - Type: `nursed`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.21`

- **Orion → Pleiades** — `rel-orion-pursue-pleiades`
  - Label EN: pursued the Pleiades for seven years
  - Label zh-Hans: 追逐普勒阿得斯姊妹七年
  - Type: `pursued`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.21`

- **Zeus → Europa** — `rel-zeus-abduct-europa`
  - Label EN: carried Europa to Crete in bull form
  - Label zh-Hans: 化作公牛把欧罗巴带到克里特
  - Type: `abducted`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.21`

- **Zeus → Hyades** — `rel-zeus-catasterize-hyades`
  - Label EN: placed the Hyades among the stars
  - Label zh-Hans: 把毕星团置于群星
  - Type: `catasterized`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.21`

- **Zeus → Orion** — `rel-zeus-catasterize-orion`
  - Label EN: placed Orion among the stars
  - Label zh-Hans: 把俄里翁置于群星
  - Type: `catasterized`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.26`

- **Zeus → Pleiades** — `rel-zeus-catasterize-pleiades`
  - Label EN: placed the Pleiades among the stars
  - Label zh-Hans: 把昴星团置于群星
  - Type: `catasterized`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.21`

- **Zeus → Io** — `rel-zeus-transform-io`
  - Label EN: changed Io into a cow
  - Label zh-Hans: 把伊俄变成牛
  - Type: `transformed`; directed: `True`; confidence: `medium`
  - Verification: `secondary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.21`, `theoi-star-myths`


### 3.2.6 Sources and Further Reading

The page source list is the union of `mythology.sourceRefs`, editorial `sourceRefs`, stick-figure refs, every star’s `sourceRefs`, and `iau-constellations`. This yields **6 sources**.

| ID | Type | Author | Title | URL | Verification |
|---|---|---|---|---|---|
| `dcf21-iau-lines` | `dataset` | Dominic Ford | Constellation stick figures (IAU set) | https://github.com/dcf21/constellation-stick-figures | `dataset-verified-hash` |
| `hyg-v44` | `dataset` | HYG Database project (astronexus) | HYG Database v4.4 | https://codeberg.org/astronexus/hyg | `dataset-verified-hash` |
| `hyginus-astr-2.21` | `primary` | Hyginus | De Astronomia | https://www.thelatinlibrary.com/hyginus/hyginus2.shtml | `primary-source-retrieved` |
| `iau-constellations` | `reference` | International Astronomical Union | The Constellations | https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx | `reference-retrieved` |
| `ovid-metamorphoses` | `primary` | Ovid | Metamorphoses | https://ovid.lib.virginia.edu/trans/Metamorph.htm | `primary-source-retrieved` |
| `theoi-star-myths` | `secondary` | Aaron J. Atsma | Star Myths | https://www.theoi.com/greek-mythology/star-myths.html | `secondary-source-retrieved` |

**Section-to-reference associations recorded in the data**

| Section | Explicit refs |
|---|---|
| Overview | `iau-constellations`, `hyginus-astr-2.21` |
| Astronomy overview | **MISSING / REQUIRES REVIEW** — no dedicated ref field |
| Narrative | `hyginus-astr-2.21`, `ovid-metamorphoses`, `theoi-star-myths` |
| Cultural legacy | `iau-constellations`, `hyginus-astr-2.21`, `theoi-star-myths` |
| Mythology summary | `hyginus-astr-2.21`, `ovid-metamorphoses`, `theoi-star-myths` |
| Star chart / catalogue | `hyg-v44` |
| Stick figure | `dcf21-iau-lines` |
| Variants | `taurus-europa`: `hyginus-astr-2.21`, `ovid-metamorphoses`; `taurus-io`: `hyginus-astr-2.21`, `theoi-star-myths`; `taurus-hyades`: `hyginus-astr-2.21`; `taurus-pleiades`: `hyginus-astr-2.21` |
| Characters | `dionysus`: `hyginus-astr-2.21`, `hyginus-astr-2.23`; `europa`: `hyginus-astr-2.21`; `hyades`: `hyginus-astr-2.21`; `io`: `hyginus-astr-2.21`, `theoi-star-myths`; `orion`: `hyginus-astr-2.21`, `hyginus-astr-2.26`; `pleiades`: `hyginus-astr-2.21`; `zeus`: `hyginus-astr-2.20`, `hyginus-astr-2.21`, `hyginus-astr-2.22`, `hyginus-astr-2.24`, `hyginus-astr-2.25`, `hyginus-astr-2.26`, `hyginus-astr-2.27`, `hyginus-astr-2.28`, `hyginus-astr-2.29` |
| Relations | `rel-hyades-nurse-dionysus`: `hyginus-astr-2.21`; `rel-orion-pursue-pleiades`: `hyginus-astr-2.21`; `rel-zeus-abduct-europa`: `hyginus-astr-2.21`; `rel-zeus-catasterize-hyades`: `hyginus-astr-2.21`; `rel-zeus-catasterize-orion`: `hyginus-astr-2.26`; `rel-zeus-catasterize-pleiades`: `hyginus-astr-2.21`; `rel-zeus-transform-io`: `hyginus-astr-2.21`, `theoi-star-myths` |

**Reference editions shown on every detail page**

- `aratus-phaenomena-kidd` — Aratus, *Phaenomena*, ed. Douglas Kidd (Cambridge University Press, 1997); 608 pp.; ISBN 0 521 58230 X; status `bibliographic-metadata-verified`. Local path: `references/Aratus Phaenomena (Douglas Kidd (editor, translator etc.) (z-library.sk, 1lib.sk, z-lib.sk).pdf`. Rights: Modern critical edition, translation and commentary; copyright Cambridge University Press. Not reproduced or quoted in the site.
- `hyginus-astr-vire-1992` — Hyginus, *De astronomia*, ed. Ghislaine Viré (B. G. Teubner, Stuttgart/Leipzig, 1992); 236 pp.; ISBN 3-519-01438-6; status `bibliographic-metadata-verified`. Local path: `references/De astronomia ed. Ghislaine Viré. Stugardiae et Lipsiae Teubner, 1992. BT ( etc.) (z-library.sk, 1lib.sk, z-lib.sk).pdf`. Rights: Modern critical edition; copyright B. G. Teubner. Not reproduced or quoted in the site.

**Sources present but not explicitly tied to a sentence or claim:** section-level and variant-level refs above are the only structural associations. The source register’s `usedFor` fields are broad topic labels; they are not sentence-level evidence maps.

### 3.2.7 Editorial Review Checklist

#### A. Content structure
- All seven rendered detail-page sections are present: Overview, Star chart, Astronomy, Mythology, Cultural legacy, Related characters, and Sources (six requested content categories plus the separate focused Star chart).
- The editorial JSON contains all four prose fields in both languages (`overview`, `astronomyOverview`, `narrative`, `culturalLegacy`).
- Star inventory: 13 rows; 13 vertices; 11 segments. Character associations: 7; relations: 7; variants: 4.
- **MISSING:** All star proper-name Chinese fields are `null` (`nameStatus: zh-Hans-pending`). The page falls back to English names.
- **INCOMPLETE TRANSLATION:** Chinese star names are absent; this is not a completed Chinese localization. Character, relation and variant Chinese are present but remain archive draft.
- **REQUIRES REVIEW:** the `astronomyOverview` prose has no dedicated source-ref field; the page relies on the generic editorial `sourceRefs` and data records.
- **REQUIRES REVIEW:** `review.images` is `missing` and `assets` is `[]` despite the project illustration integration; this audit does not change those records.
#### B. Repetition
- The Europa/Io identifications and the Hyades/Pleiades material are repeated in overview, narrative, legacy and four variants.
- Star-count and brightest-star facts recur in the astronomy overview and the astronomy fact list.
#### C. English writing
- The chapter moves between "bull", "cow", and "forepart visible as a bull"; the narrative logic is dense but should be checked for clarity.
- Hyginus’s competing identifications are presented in several sections; the editorial distinction between variant tradition and main narrative should be checked.
#### D. Chinese translation
- The Chinese astronomy overview leaves Aldebaran in English; the same pattern affects the star table names.
- Hyades/Pleiades translations are consistent as 毕星团/昴星团, but the alternative transliteration 许阿得斯/普勒阿得斯 appears in the normalized summary.
- The Chinese variants preserve "Theoi" and source-title language without a translation convention.
#### E. Research accuracy and source status
- Ovid is a primary source only for Europa; the Io and Hyades/Pleiades claims rest on Hyginus and secondary summaries and need source-by-source checking.
- The Pleiades "faintest sister married a mortal" detail should be verified against the cited Hyginus wording.
- Section-level refs present: overview `iau-constellations`, `hyginus-astr-2.21`; narrative `hyginus-astr-2.21`, `ovid-metamorphoses`, `theoi-star-myths`; legacy `iau-constellations`, `hyginus-astr-2.21`, `theoi-star-myths`.
- Variants marked `secondary-source`: none.
- Character records: 7; all have bilingual names/epithets/summaries and source refs, but reviewStatus/translationStatus are archive draft. Relations: 7; all have source refs, but reviewStatus/translationStatus are draft.


---

## 3.3 Gemini — 双子座 (`/constellations/gemini`)

### 3.3.1 Overview and page identity

- **Canonical ID:** `gemini`
- **Slug:** `gemini`
- **Route:** `/constellations/gemini`
- **Traditional zodiac order:** 3
- **Type:** `zodiac`
- **IAU name:** Gemini (双子座)
- **Genitive:** Geminorum
- **Abbreviation:** Gem
- **English epithet:** The Twins
- **Page header chip values:** order 03; abbreviation Gem; 1470 HYG stars; 16 segments
- **Profile review status:** status `draft`, astronomy `verified-against-hyg-v4.4`, stick figure `verified-against-dcf21-iau`, mythology `draft`, translation `draft`, images `missing`
- **Editorial review status:** `revised-unreviewed`
- **Editorial translation status:** `revised`
- **Normalized mythology translation status:** `draft`


**Page heading / subtitle context**

- English primary name: Gemini
- Chinese primary name: 双子座
- English epithet / subtitle: The Twins
- Latin name / genitive / abbreviation: Gemini / Geminorum / Gem
- Overview badge: `revised-unreviewed`; translation badge: `revised`

**Overview — English original**

> Gemini is the Twins, a northern zodiac constellation marked by the bright pair Castor and Pollux. Its name refers to the Dioscuri, though ancient sources also preserve other pairs.

**Overview — Simplified Chinese original**

> 双子座是位于北天的黄道星座，以卡斯托耳与波吕丢刻斯这对亮星著称。名称指向狄俄斯库里兄弟，但古代文献也保留了其他“双子”组合。

**Overview source refs:** `iau-constellations`, `hyginus-astr-2.22`

### 3.3.2 Astronomy

**Editorial astronomy overview — English original**

> Gemini is a northern zodiac constellation whose stick figure links the bright pair Castor and Pollux. Pollux (magnitude 1.16) is slightly brighter than Castor. HYG lists 1,470 stars in the region, 73 brighter than magnitude 6.

**Editorial astronomy overview — Simplified Chinese original**

> 双子座是位于北天的黄道星座，其连线连接明亮的 Castor 与 Pollux。Pollux 的视星等为 1.16，略亮于 Castor。HYG 在该天区收录 1,470 颗恒星，其中 73 颗亮于 6 等。

**Rendered page facts and numerical data**

- HYG star count: 1470 (73 brighter than magnitude 6)
- Brightest star HIP: 37826
- Brightest star record: Pollux / magnitude 1.16
- Stick-figure vertices: 17; segments: 16
- Map centre: RA 7.0019 h; Dec 24.035°; epoch J2000.0; derived from `stickFigureVertices`; RA wrap `False`
- Stick-figure span: 25.7° (radius 12.84°)
- Apparent area: `None` — page would display `Not included in the current archive`
- Boundary source/geometry: `None` / `None`
- Region data quality: `{"unmatchedHip": [], "fallbackMatches": [], "sentinelDistances": [], "notes": []}`
- Stick-figure source: `dcf21-iau-lines`; licence IDs: GPL-3.0, CC-BY-4.0; epoch: J2000.0
- Stick-figure polylines (HIP): `[[37826, 36962, 37740], [36850, 34693, 33018], [28734, 29655, 30343, 32246], [32362, 35350, 35550], [31681, 34088, 35550, 36962, 36046, 34693, 32246, 30883]]`
- Neighbouring-constellation vertices: `[]`

**Star table — all 17 records**

| Name (EN) | Name (zh-Hans) | Designation | HIP | Mag | Spectral | Distance (pc) | RA (h) | Dec (°) | Vertex / role | Source refs | Name status |
|---|---|---|---:|---:|---|---:|---:|---:|---|---|---|
| Pollux | MISSING | 78Bet Gem | 37826 | 1.16 | K0IIIvar | 10.3584 | 7.755277 | 28.026199 | vertex / brightest | `hyg-v44` | zh-Hans-pending |
| Castor | MISSING | 66Alp Gem | 36850 | 1.58 | A2Vm | 15.5958 | 7.576634 | 31.888276 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Alhena | MISSING | 24Gam Gem | 31681 | 1.93 | A0IV | 33.5121 | 6.628528 | 16.399252 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Tejat | MISSING | 13Mu Gem | 30343 | 2.87 | M3IIIvar | 71.0227 | 6.382673 | 22.513586 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Mebsuta | MISSING | 27Eps Gem | 32246 | 3.06 | A3mA6-A9 | 259.0674 | 6.732202 | 25.131124 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Propus | MISSING | 7Eta Gem | 29655 | 3.31 | M3III | 117.9245 | 6.247961 | 22.506799 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Alzirr | MISSING | 31Xi Gem | 32362 | 3.35 | F5IV | 17.9986 | 6.754824 | 12.895591 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Wasat | MISSING | 55Del Gem | 35550 | 3.50 | F0IV... | 18.5391 | 7.335383 | 21.982320 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 77Kap Gem | MISSING | 77Kap Gem | 37740 | 3.57 | G8III | 43.3463 | 7.740793 | 24.397993 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 54Lam Gem | MISSING | 54Lam Gem | 35350 | 3.58 | A3V... | 30.931 | 7.301550 | 16.540383 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 34The Gem | MISSING | 34The Gem | 33018 | 3.60 | A3III | 57.971 | 6.879816 | 33.961254 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 60Iot Gem | MISSING | 60Iot Gem | 36046 | 3.78 | G9III+... | 36.9004 | 7.428779 | 27.798080 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Mekbuda | MISSING | 43Zet Gem | 34088 | 4.01 | G3Ibv SB | 421.9409 | 7.068481 | 20.570297 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 69Ups Gem | MISSING | 69Ups Gem | 36962 | 4.06 | K5III | 83.0565 | 7.598708 | 26.895741 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 18Nu Gem | MISSING | 18Nu Gem | 30883 | 4.13 | B6III | 166.9449 | 6.482719 | 20.212133 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 1 Gem | MISSING | 1 Gem | 28734 | 4.16 | G7III | 47.5511 | 6.068671 | 23.263341 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 46Tau Gem | MISSING | 46Tau Gem | 34693 | 4.41 | K2III | 98.4252 | 7.185659 | 30.245163 | vertex / vertex | `hyg-v44` | zh-Hans-pending |

**Page-level astronomy method and limitation copy**

> Location is the centre of the stick-figure vertices, not the centre of an official IAU boundary.
>
> Notable deep-sky objects: No curated deep-sky objects in this phase. The field is intentionally not filled with unverified examples.
>
> Seasonal visibility: Not yet curated. Visibility depends on the observer’s latitude and the date; the archive does not make a seasonal claim without a verified source.

### 3.3.3 Mythology

**Editorial narrative — English original**

> Castor and Polydeuces are the Dioscuri, twin brothers whose parentage varies in the sources: Castor is usually mortal, while Polydeuces is immortal. When Castor died, Polydeuces asked to share his immortality, and the pair were placed together in the sky. Their mutual devotion, rather than a single adventure, is the core of the catasterism.
>
> Hyginus emphasizes Zeus’s honor and Poseidon’s gifts of horses and help for sailors; he also lists Heracles/Apollo and Triptolemus/Iasion as alternative pairs. The twins’ role as protectors at sea belongs to the wider Dioscuri cult, and the sky preserves both the pair and the disagreement over who they were.

**Editorial narrative — Simplified Chinese original**

> 卡斯托耳与波吕丢刻斯是狄俄斯库里兄弟。古代材料对他们的父亲说法不一：卡斯托耳通常是凡人，波吕丢刻斯则是不朽者。卡斯托耳死后，波吕丢刻斯请求分享自己的不朽，兄弟俩因此一同被置于天空。升天故事的核心是两人之间的情谊，而不是某一次冒险。
>
> 许癸努斯强调宙斯给予的荣誉，以及波塞冬赐予的马匹和救助海员的能力；他还列出赫拉克勒斯与阿波罗、特里普托勒摩斯与伊阿西翁等异说。双子作为海上保护者的角色属于更广泛的狄俄斯库里崇拜；星空既保存了这对兄弟，也保存了关于他们究竟是谁的分歧。

**Narrative source refs:** `hyginus-astr-2.22`, `theoi-star-myths`

**Normalized archive myth summary — English original**

> Gemini is the pair Castor and Pollux, the Dioscuri, celebrated for their mutual devotion. Hyginus says Zeus placed them among the stars, while Poseidon gave them horses and the power to aid sailors. Other traditions identify the twins as Heracles and Apollo, or as Triptolemus and Iasion. Castor was mortal and died; Pollux shared his immortality with him, so the two alternate in the sky.

**Normalized archive myth summary — Simplified Chinese original**

> 双子座是卡斯托耳与波吕丢刻斯这对狄俄斯库里兄弟，以手足之情著称。许癸努斯说宙斯把他们置于群星之间，波塞冬赐予他们马匹和救助海员的能力。另有传统认为这对双子是赫拉克勒斯与阿波罗，或特里普托勒摩斯与伊阿西翁。卡斯托耳是凡人并死去；波吕丢刻斯与他分享不朽，因此两人轮流在天上显现。

**Myth summary source refs:** `hyginus-astr-2.22`, `theoi-star-myths`

**Keywords EN:** Dioscuri · Castor · Pollux · immortality · sailors
**Keywords zh-Hans:** 狄俄斯库里 · 卡斯托耳 · 波吕丢刻斯 · 不朽 · 海员
**Character IDs recorded in mythology:** `castor`, `polydeuces`, `zeus`, `poseidon`, `herakles`, `apollo`
**Mythology translation status:** `draft`

**Variants and interpretations — 3 entries**

##### Castor and Pollux / 卡斯托耳与波吕丢刻斯

- **Variant ID:** `gemini-dioscuri`
- **Tradition EN:** Homer and the common tradition via Hyginus
- **Tradition zh-Hans:** 荷马与通行传统（经许癸努斯）
- **Summary EN:** The Dioscuri are honored for their friendship: they never quarrelled over precedence and acted only with common counsel. Zeus placed them among the stars; Poseidon gave them horses and the power to save the shipwrecked. Castor died, and Pollux shared half his life with him.
- **Summary zh-Hans:** 狄俄斯库里兄弟因友爱而受尊崇：他们从不争夺首位，凡事共同商议。宙斯把他们置于群星；波塞冬赐予他们马匹和救助遇难者的能力。卡斯托耳死去，波吕丢刻斯与他分享自己一半的生命。
- **Source refs:** `hyginus-astr-2.22`
- **Verification:** `primary-source`

##### Heracles and Apollo / 赫拉克勒斯与阿波罗

- **Variant ID:** `gemini-herakles-apollo`
- **Tradition EN:** Alternative tradition reported by Hyginus
- **Tradition zh-Hans:** 许癸努斯记载的异说
- **Summary EN:** Some identified the twins as Heracles and Apollo; Theoi's summary connects this with their contest over the Delphic tripod.
- **Summary zh-Hans:** 有人把这对双子认作赫拉克勒斯与阿波罗；Theoi 的综述把这一说法与两人争夺德尔斐三脚架的故事联系起来。
- **Source refs:** `hyginus-astr-2.22`, `theoi-star-myths`
- **Verification:** `secondary-source`

##### Triptolemus and Iasion / 特里普托勒摩斯与伊阿西翁

- **Variant ID:** `gemini-triptolemus-iasion`
- **Tradition EN:** Alternative tradition reported by Hyginus
- **Tradition zh-Hans:** 许癸努斯记载的异说
- **Summary EN:** A further tradition makes the twins Triptolemus and Iasion, both said to have been beloved by Demeter and translated to the stars.
- **Summary zh-Hans:** 另一说认为双子是特里普托勒摩斯与伊阿西翁；两人都被说成得墨忒耳所爱，并被带到星空。
- **Source refs:** `hyginus-astr-2.22`
- **Verification:** `primary-source`

**Uncertainties and gaps**

- **EN:** Hyginus's chapter focuses on the Dioscuri's mutual devotion and catasterism; it does not narrate their parentage. The parentage of Castor and Pollux is supplied by the wider tradition and marked accordingly in the relationship data.
- **zh-Hans:** 许癸努斯本章着重于狄俄斯库里兄弟的友爱与升天，并未叙述他们的出身。卡斯托耳与波吕丢刻斯的父母关系来自更广泛的神话传统，并在关系数据中作了标记。

### 3.3.4 Cultural Legacy

**Editorial cultural legacy — English original**

> The Dioscuri were invoked as protectors of sailors, and the two brightest stars carry their names. The constellation's later identity as the Twins is a reminder that one star pattern can support several genealogies: Hyginus also records Heracles and Apollo, or Triptolemus and Iasion.

**Editorial cultural legacy — Simplified Chinese original**

> 狄俄斯库里兄弟被海员奉为保护者，两颗最亮的星也以他们命名。双子座后来被认作“双子”，提醒我们同一星图可以承载多种谱系：许癸努斯还记录了赫拉克勒斯与阿波罗，或特里普托勒摩斯与伊阿西翁的说法。

**Legacy source refs:** `iau-constellations`, `hyginus-astr-2.22`, `theoi-star-myths`

### 3.3.5 Related Characters

**Characters associated in the page filter (`constellationIds` includes `gemini`): 6**

#### Apollo (阿波罗)

- **ID:** `apollo`
- **Type:** `deity`
- **Epithet EN:** The Far-Shooter
- **Epithet zh-Hans:** 远射之神
- **Summary EN:** Olympian god; in one alternative tradition he is paired with Heracles as the figure of Gemini.
- **Summary zh-Hans:** 奥林匹斯神；在一种异说中，他与赫拉克勒斯一同被认作双子座的形象。
- **Constellation IDs:** `gemini`
- **Source refs:** `hyginus-astr-2.22`, `theoi-star-myths`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Castor (卡斯托耳)

- **ID:** `castor`
- **Type:** `hero`
- **Epithet EN:** Horse-Tamer
- **Epithet zh-Hans:** 驯马者
- **Summary EN:** One of the Dioscuri and the mortal brother of Pollux; the two were placed together among the stars.
- **Summary zh-Hans:** 狄俄斯库里兄弟之一，波吕丢刻斯的凡人兄弟；两人一同被置于群星。
- **Constellation IDs:** `gemini`
- **Source refs:** `hyginus-astr-2.22`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Heracles (赫拉克勒斯)

- **ID:** `herakles`
- **Type:** `hero`
- **Epithet EN:** The Strongest of Men
- **Epithet zh-Hans:** 最强之人
- **Summary EN:** Hero who killed the Nemean Lion and fought the Hydra; he also appears in Gemini's alternative tradition and in the Aselli story's background.
- **Summary zh-Hans:** 杀死涅墨亚狮子并与九头蛇搏斗的英雄；他也出现在双子座的异说以及阿塞利故事的背景中。
- **Constellation IDs:** `cancer`, `gemini`, `leo`
- **Source refs:** `hyginus-astr-2.22`, `hyginus-astr-2.23`, `hyginus-astr-2.24`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Polydeuces (波吕丢刻斯)

- **ID:** `polydeuces`
- **Type:** `hero`
- **Epithet EN:** The Boxer
- **Epithet zh-Hans:** 拳手
- **Summary EN:** One of the Dioscuri and the immortal brother of Castor; he shared his immortality so the twins could alternate in the sky.
- **Summary zh-Hans:** 狄俄斯库里兄弟之一，卡斯托耳的不朽兄弟；他分享自己的不朽，使兄弟俩能在天上轮流显现。
- **Constellation IDs:** `gemini`
- **Source refs:** `hyginus-astr-2.22`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Poseidon (波塞冬)

- **ID:** `poseidon`
- **Type:** `deity`
- **Epithet EN:** Earth-Shaker
- **Epithet zh-Hans:** 撼地者
- **Summary EN:** Sea god who gave the Dioscuri horses and the power to save sailors.
- **Summary zh-Hans:** 海神；他赐予狄俄斯库里兄弟马匹和救助海员的能力。
- **Constellation IDs:** `gemini`
- **Source refs:** `hyginus-astr-2.22`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Zeus (宙斯)

- **ID:** `zeus`
- **Type:** `deity`
- **Epithet EN:** King of the Gods
- **Epithet zh-Hans:** 众神之王
- **Summary EN:** King of the gods; he catasterizes several figures and carries off Europa and Ganymede in the myths of Taurus and Aquarius.
- **Summary zh-Hans:** 众神之王；在金牛座与水瓶座神话中，他把欧罗巴与伽倪墨得斯带走，并让多个形象升上星空。
- **Constellation IDs:** `aquarius`, `capricornus`, `gemini`, `leo`, `sagittarius`, `scorpius`, `taurus`, `virgo`
- **Source refs:** `hyginus-astr-2.20`, `hyginus-astr-2.21`, `hyginus-astr-2.22`, `hyginus-astr-2.24`, `hyginus-astr-2.25`, `hyginus-astr-2.26`, `hyginus-astr-2.27`, `hyginus-astr-2.28`, `hyginus-astr-2.29`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

**Relationships associated with `gemini`: 6**

- **Castor ↔ Polydeuces** — `rel-castor-sibling-polydeuces`
  - Label EN: twin brothers, the Dioscuri
  - Label zh-Hans: 孪生兄弟，狄俄斯库里
  - Type: `siblingOf`; directed: `False`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.22`

- **Heracles ↔ Apollo** — `rel-herakles-wrestle-apollo`
  - Label EN: wrestled with Apollo
  - Label zh-Hans: 与阿波罗摔跤
  - Type: `wrestled`; directed: `False`; confidence: `medium`
  - Verification: `secondary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.22`, `theoi-star-myths`

- **Poseidon → Castor** — `rel-poseidon-give-horses-castor`
  - Label EN: gave Castor horses
  - Label zh-Hans: 赐予卡斯托耳马匹
  - Type: `gaveHorses`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.22`

- **Poseidon → Polydeuces** — `rel-poseidon-give-horses-polydeuces`
  - Label EN: gave Polydeuces horses
  - Label zh-Hans: 赐予波吕丢刻斯马匹
  - Type: `gaveHorses`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.22`

- **Zeus → Castor** — `rel-zeus-parent-castor`
  - Label EN: father of Castor
  - Label zh-Hans: 卡斯托耳的父亲
  - Type: `parentOf`; directed: `True`; confidence: `high`
  - Verification: `secondary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.22`, `theoi-star-myths`

- **Zeus → Polydeuces** — `rel-zeus-parent-polydeuces`
  - Label EN: father of Polydeuces
  - Label zh-Hans: 波吕丢刻斯的父亲
  - Type: `parentOf`; directed: `True`; confidence: `high`
  - Verification: `secondary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.22`, `theoi-star-myths`


### 3.3.6 Sources and Further Reading

The page source list is the union of `mythology.sourceRefs`, editorial `sourceRefs`, stick-figure refs, every star’s `sourceRefs`, and `iau-constellations`. This yields **5 sources**.

| ID | Type | Author | Title | URL | Verification |
|---|---|---|---|---|---|
| `dcf21-iau-lines` | `dataset` | Dominic Ford | Constellation stick figures (IAU set) | https://github.com/dcf21/constellation-stick-figures | `dataset-verified-hash` |
| `hyg-v44` | `dataset` | HYG Database project (astronexus) | HYG Database v4.4 | https://codeberg.org/astronexus/hyg | `dataset-verified-hash` |
| `hyginus-astr-2.22` | `primary` | Hyginus | De Astronomia | https://www.thelatinlibrary.com/hyginus/hyginus2.shtml | `primary-source-retrieved` |
| `iau-constellations` | `reference` | International Astronomical Union | The Constellations | https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx | `reference-retrieved` |
| `theoi-star-myths` | `secondary` | Aaron J. Atsma | Star Myths | https://www.theoi.com/greek-mythology/star-myths.html | `secondary-source-retrieved` |

**Section-to-reference associations recorded in the data**

| Section | Explicit refs |
|---|---|
| Overview | `iau-constellations`, `hyginus-astr-2.22` |
| Astronomy overview | **MISSING / REQUIRES REVIEW** — no dedicated ref field |
| Narrative | `hyginus-astr-2.22`, `theoi-star-myths` |
| Cultural legacy | `iau-constellations`, `hyginus-astr-2.22`, `theoi-star-myths` |
| Mythology summary | `hyginus-astr-2.22`, `theoi-star-myths` |
| Star chart / catalogue | `hyg-v44` |
| Stick figure | `dcf21-iau-lines` |
| Variants | `gemini-dioscuri`: `hyginus-astr-2.22`; `gemini-herakles-apollo`: `hyginus-astr-2.22`, `theoi-star-myths`; `gemini-triptolemus-iasion`: `hyginus-astr-2.22` |
| Characters | `apollo`: `hyginus-astr-2.22`, `theoi-star-myths`; `castor`: `hyginus-astr-2.22`; `herakles`: `hyginus-astr-2.22`, `hyginus-astr-2.23`, `hyginus-astr-2.24`; `polydeuces`: `hyginus-astr-2.22`; `poseidon`: `hyginus-astr-2.22`; `zeus`: `hyginus-astr-2.20`, `hyginus-astr-2.21`, `hyginus-astr-2.22`, `hyginus-astr-2.24`, `hyginus-astr-2.25`, `hyginus-astr-2.26`, `hyginus-astr-2.27`, `hyginus-astr-2.28`, `hyginus-astr-2.29` |
| Relations | `rel-castor-sibling-polydeuces`: `hyginus-astr-2.22`; `rel-herakles-wrestle-apollo`: `hyginus-astr-2.22`, `theoi-star-myths`; `rel-poseidon-give-horses-castor`: `hyginus-astr-2.22`; `rel-poseidon-give-horses-polydeuces`: `hyginus-astr-2.22`; `rel-zeus-parent-castor`: `hyginus-astr-2.22`, `theoi-star-myths`; `rel-zeus-parent-polydeuces`: `hyginus-astr-2.22`, `theoi-star-myths` |

**Reference editions shown on every detail page**

- `aratus-phaenomena-kidd` — Aratus, *Phaenomena*, ed. Douglas Kidd (Cambridge University Press, 1997); 608 pp.; ISBN 0 521 58230 X; status `bibliographic-metadata-verified`. Local path: `references/Aratus Phaenomena (Douglas Kidd (editor, translator etc.) (z-library.sk, 1lib.sk, z-lib.sk).pdf`. Rights: Modern critical edition, translation and commentary; copyright Cambridge University Press. Not reproduced or quoted in the site.
- `hyginus-astr-vire-1992` — Hyginus, *De astronomia*, ed. Ghislaine Viré (B. G. Teubner, Stuttgart/Leipzig, 1992); 236 pp.; ISBN 3-519-01438-6; status `bibliographic-metadata-verified`. Local path: `references/De astronomia ed. Ghislaine Viré. Stugardiae et Lipsiae Teubner, 1992. BT ( etc.) (z-library.sk, 1lib.sk, z-lib.sk).pdf`. Rights: Modern critical edition; copyright B. G. Teubner. Not reproduced or quoted in the site.

**Sources present but not explicitly tied to a sentence or claim:** section-level and variant-level refs above are the only structural associations. The source register’s `usedFor` fields are broad topic labels; they are not sentence-level evidence maps.

### 3.3.7 Editorial Review Checklist

#### A. Content structure
- All seven rendered detail-page sections are present: Overview, Star chart, Astronomy, Mythology, Cultural legacy, Related characters, and Sources (six requested content categories plus the separate focused Star chart).
- The editorial JSON contains all four prose fields in both languages (`overview`, `astronomyOverview`, `narrative`, `culturalLegacy`).
- Star inventory: 17 rows; 17 vertices; 16 segments. Character associations: 6; relations: 6; variants: 3.
- **MISSING:** All star proper-name Chinese fields are `null` (`nameStatus: zh-Hans-pending`). The page falls back to English names.
- **INCOMPLETE TRANSLATION:** Chinese star names are absent; this is not a completed Chinese localization. Character, relation and variant Chinese are present but remain archive draft.
- **REQUIRES REVIEW:** the `astronomyOverview` prose has no dedicated source-ref field; the page relies on the generic editorial `sourceRefs` and data records.
- **REQUIRES REVIEW:** `review.images` is `missing` and `assets` is `[]` despite the project illustration integration; this audit does not change those records.
#### B. Repetition
- The mutual-devotion catasterism, Castor’s mortality and Polydeuces’ shared immortality are repeated across overview, narrative, legacy and summary.
- The alternative Heracles/Apollo and Triptolemus/Iasion pairs recur in narrative, summary, legacy and variants.
#### C. English writing
- The archive uses "Polydeuces" in the narrative and "Pollux" in the overview, summary and star name; this is a name-variant consistency issue.
- "Heracles/Apollo" and "Triptolemus/Iasion" use slash constructions that may be ambiguous about whether they are pairs or alternatives.
#### D. Chinese translation
- Chinese astronomy leaves Castor and Pollux in English while the narrative uses 卡斯托耳与波吕丢刻斯; the same referent has two surface forms.
- The Chinese summary uses 波吕丢刻斯, while later source/variant material may use Pollux; consistency needs review.
- Theoi remains untranslated in Chinese notes.
#### E. Research accuracy and source status
- The parentage of Castor and Polydeuces is explicitly noted as wider tradition rather than the cited chapter; verify the exact source basis.
- The Heracles/Apollo Theoi association and the Triptolemus/Iasion claim are secondary or alternative traditions and need source-level review.
- Section-level refs present: overview `iau-constellations`, `hyginus-astr-2.22`; narrative `hyginus-astr-2.22`, `theoi-star-myths`; legacy `iau-constellations`, `hyginus-astr-2.22`, `theoi-star-myths`.
- Variants marked `secondary-source`: `gemini-herakles-apollo`.
- Character records: 6; all have bilingual names/epithets/summaries and source refs, but reviewStatus/translationStatus are archive draft. Relations: 6; all have source refs, but reviewStatus/translationStatus are draft.


---

## 3.4 Cancer — 巨蟹座 (`/constellations/cancer`)

### 3.4.1 Overview and page identity

- **Canonical ID:** `cancer`
- **Slug:** `cancer`
- **Route:** `/constellations/cancer`
- **Traditional zodiac order:** 4
- **Type:** `zodiac`
- **IAU name:** Cancer (巨蟹座)
- **Genitive:** Cancri
- **Abbreviation:** Cnc
- **English epithet:** The Crab
- **Page header chip values:** order 04; abbreviation Cnc; 1218 HYG stars; 4 segments
- **Profile review status:** status `draft`, astronomy `verified-against-hyg-v4.4`, stick figure `verified-against-dcf21-iau`, mythology `draft`, translation `draft`, images `missing`
- **Editorial review status:** `revised-unreviewed`
- **Editorial translation status:** `revised`
- **Normalized mythology translation status:** `draft`


**Page heading / subtitle context**

- English primary name: Cancer
- Chinese primary name: 巨蟹座
- English epithet / subtitle: The Crab
- Latin name / genitive / abbreviation: Cancer / Cancri / Cnc
- Overview badge: `revised-unreviewed`; translation badge: `revised`

**Overview — English original**

> Cancer is the Crab, a small zodiac constellation between Gemini and Leo. Its faint figure is traditionally the crab sent against Heracles, while the Aselli star group has separate stories.

**Overview — Simplified Chinese original**

> 巨蟹座是位于双子座与狮子座之间的小型黄道星座，图形较为暗淡。传统上它是赫拉派去干扰赫拉克勒斯的螃蟹；“驴子”（Aselli）星群则有另外的来历。

**Overview source refs:** `iau-constellations`, `hyginus-astr-2.23`

### 3.4.2 Astronomy

**Editorial astronomy overview — English original**

> Cancer is a small northern zodiac constellation; its stick figure is a five-vertex crab. Its brightest star, Tarf, is only magnitude 3.53. HYG lists 1,218 stars in the region, 49 brighter than magnitude 6.

**Editorial astronomy overview — Simplified Chinese original**

> 巨蟹座是位于北天的小型黄道星座，其连线为五顶点的螃蟹图形。最亮星 Tarf 的视星等仅为 3.53。HYG 在该天区收录 1,218 颗恒星，其中 49 颗亮于 6 等。

**Rendered page facts and numerical data**

- HYG star count: 1218 (49 brighter than magnitude 6)
- Brightest star HIP: 40526
- Brightest star record: Tarf / magnitude 3.53
- Stick-figure vertices: 5; segments: 4
- Map centre: RA 8.696 h; Dec 17.912°; epoch J2000.0; derived from `stickFigureVertices`; RA wrap `False`
- Stick-figure span: 21.8° (radius 10.91°)
- Apparent area: `None` — page would display `Not included in the current archive`
- Boundary source/geometry: `None` / `None`
- Region data quality: `{"unmatchedHip": [], "fallbackMatches": [], "sentinelDistances": [], "notes": []}`
- Stick-figure source: `dcf21-iau-lines`; licence IDs: GPL-3.0, CC-BY-4.0; epoch: J2000.0
- Stick-figure polylines (HIP): `[[44066, 42911, 42806, 43103], [42911, 40526]]`
- Neighbouring-constellation vertices: `[]`

**Star table — all 5 records**

| Name (EN) | Name (zh-Hans) | Designation | HIP | Mag | Spectral | Distance (pc) | RA (h) | Dec (°) | Vertex / role | Source refs | Name status |
|---|---|---|---:|---:|---|---:|---:|---:|---|---|---|
| Tarf | MISSING | 17Bet Cnc | 40526 | 3.53 | K4III | 93.0233 | 8.275256 | 9.185545 | vertex / brightest | `hyg-v44` | zh-Hans-pending |
| Asellus Australis | MISSING | 47Del Cnc | 42911 | 3.94 | K0III | 40.032 | 8.744750 | 18.154309 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Yuyu | MISSING | 48Iot Cnc | 43103 | 4.03 | G8Iab: | 101.5228 | 8.778284 | 28.759898 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Acubens | MISSING | 65Alp Cnc | 44066 | 4.26 | A5m | 57.7367 | 8.974784 | 11.857701 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Asellus Borealis | MISSING | 43Gam Cnc | 42806 | 4.66 | A1IV | 55.5556 | 8.721431 | 21.468501 | vertex / vertex | `hyg-v44` | zh-Hans-pending |

**Page-level astronomy method and limitation copy**

> Location is the centre of the stick-figure vertices, not the centre of an official IAU boundary.
>
> Notable deep-sky objects: No curated deep-sky objects in this phase. The field is intentionally not filled with unverified examples.
>
> Seasonal visibility: Not yet curated. Visibility depends on the observer’s latitude and the date; the archive does not make a seasonal claim without a verified source.

### 3.4.3 Mythology

**Editorial narrative — English original**

> The crab is a small actor in the Heracles cycle. While Heracles fought the Hydra, Hera sent the crab to distract him; it seized his foot and was killed, and Hera placed it among the stars. The gesture is hostile, but the catasterism turns the defeated helper into a permanent sign.
>
> Hyginus also explains the Aselli, the two donkeys in Cancer, with two incompatible stories: one rewards them for carrying Dionysus through a marsh, the other connects them with the Giants. The crab and the donkeys are separate star groups, so the constellation contains several etiologies rather than one continuous myth.

**Editorial narrative — Simplified Chinese original**

> 螃蟹在赫拉克勒斯的故事里只是一个小角色。赫拉克勒斯与九头蛇搏斗时，赫拉派螃蟹去干扰他；螃蟹咬住他的脚，随即被杀，赫拉把它置于群星。这个动作原本充满敌意，升天却让失败的帮手成为长久的星象。
>
> 许癸努斯还为巨蟹座中的“驴子”给出两套互不相容的说法：一说它们因驮着狄俄尼索斯穿过沼泽而受赏，一说它们与癸干忒斯（巨人）有关。螃蟹与驴子是两组不同的星，因此这个星座包含多重成因，而不是一条连续的叙事。

**Narrative source refs:** `hyginus-astr-2.23`, `theoi-star-myths`

**Normalized archive myth summary — English original**

> Cancer is the crab that Hera sent to help the Hydra while Heracles fought it. The crab seized Heracles' foot and was killed; Hera placed it among the stars. Hyginus also records the Aselli, the two donkeys that carried Dionysus through a marsh and were rewarded with a place in the sky.

**Normalized archive myth summary — Simplified Chinese original**

> 巨蟹座是赫拉派去协助九头蛇、在赫拉克勒斯与之搏斗时咬住他脚踝的螃蟹。螃蟹被赫拉克勒斯杀死，赫拉把它置于群星之间。许癸努斯还记载了“驴子”（Aselli）：两头驴曾驮狄俄尼索斯穿过沼泽，因而被赏赐升天。

**Myth summary source refs:** `hyginus-astr-2.23`, `theoi-star-myths`

**Keywords EN:** Hera · Heracles · Hydra · Aselli · Dionysus
**Keywords zh-Hans:** 赫拉 · 赫拉克勒斯 · 九头蛇 · 阿塞利 · 狄俄尼索斯
**Character IDs recorded in mythology:** `hera`, `carcinus`, `herakles`, `hydra`, `aselli`, `dionysus`
**Mythology translation status:** `draft`

**Variants and interpretations — 3 entries**

##### The crab of Hera / 赫拉之蟹

- **Variant ID:** `cancer-crab`
- **Tradition EN:** Hyginus
- **Tradition zh-Hans:** 许癸努斯
- **Summary EN:** While Heracles fought the Lernaean Hydra, a crab came out of the marsh and bit his foot. Heracles killed it, and Hera placed it among the twelve signs.
- **Summary zh-Hans:** 赫拉克勒斯与勒拿九头蛇搏斗时，一只螃蟹从沼泽中出来咬住他的脚。赫拉克勒斯杀死螃蟹，赫拉把它置于黄道十二宫之中。
- **Source refs:** `hyginus-astr-2.23`
- **Verification:** `primary-source`

##### The Aselli of Dionysus / 狄俄尼索斯的驴子

- **Variant ID:** `cancer-aselli-liber`
- **Tradition EN:** Hyginus
- **Tradition zh-Hans:** 许癸努斯
- **Summary EN:** Dionysus, driven mad by Hera, was carried across a marsh by two donkeys. After he was freed from the madness at Dodona, he rewarded the animals with a place among the stars.
- **Summary zh-Hans:** 狄俄尼索斯被赫拉逼疯，两头驴驮他穿过沼泽。他在多多纳恢复神智后，赏赐这两头动物升上星空。
- **Source refs:** `hyginus-astr-2.23`
- **Verification:** `primary-source`

##### The Aselli and the Giants / 驴子与巨人

- **Variant ID:** `cancer-aselli-gigantomachy`
- **Tradition EN:** Eratosthenes via Hyginus
- **Tradition zh-Hans:** 厄拉托斯忒尼斯（经许癸努斯）
- **Summary EN:** Eratosthenes tells a different story: the donkeys carrying Dionysus, Hephaestus and the Sileni brayed in fear near the Giants, and the unfamiliar noise put the Giants to flight.
- **Summary zh-Hans:** 厄拉托斯忒尼斯讲述了另一种故事：驮着狄俄尼索斯、赫菲斯托斯与西勒诺斯的驴子在巨人附近受惊嘶鸣，这陌生的声音把巨人吓得溃逃。
- **Source refs:** `hyginus-astr-2.23`
- **Verification:** `primary-source`

**Uncertainties and gaps**

- **EN:** The Aselli are a distinct star group within Cancer, not the crab itself. Hyginus gives two different explanations for the donkeys.
- **zh-Hans:** 阿塞利是巨蟹座内的独立星群，并非螃蟹本身。许癸努斯为这两头驴给出了两种不同解释。

### 3.4.4 Cultural Legacy

**Editorial cultural legacy — English original**

> The crab is a minor actor in the Heracles cycle, sent by Hera while Heracles fought the Hydra. Its cultural prominence comes from the zodiac rather than from visual brightness; the sign Cancer is a 30-degree ecliptic sector, while the constellation is an IAU region.

**Editorial cultural legacy — Simplified Chinese original**

> 巨蟹在赫拉克勒斯神话中只是一个次要角色：赫拉在赫拉克勒斯与九头蛇搏斗时派出了它。它的文化显赫来自黄道传统，而非视觉亮度；巨蟹宫是按黄经 30 度划分的区间，而巨蟹座是 IAU 天区。

**Legacy source refs:** `iau-constellations`, `hyginus-astr-2.23`, `theoi-star-myths`

### 3.4.5 Related Characters

**Characters associated in the page filter (`constellationIds` includes `cancer`): 6**

#### Aselli (阿塞利（两头驴）)

- **ID:** `aselli`
- **Type:** `group`
- **Epithet EN:** The Donkeys
- **Epithet zh-Hans:** 驴子
- **Summary EN:** The two donkeys of Dionysus, represented by stars within Cancer and given two different aetiological stories by Hyginus.
- **Summary zh-Hans:** 狄俄尼索斯的两头驴，由巨蟹座内的星星代表；许癸努斯为它们给出了两种不同的成因故事。
- **Constellation IDs:** `cancer`
- **Source refs:** `hyginus-astr-2.23`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Carcinus (卡基诺斯（巨蟹）)

- **ID:** `carcinus`
- **Type:** `creature`
- **Epithet EN:** The Crab
- **Epithet zh-Hans:** 巨蟹
- **Summary EN:** The crab sent by Hera against Heracles while he fought the Hydra; it was killed and placed among the stars as Cancer.
- **Summary zh-Hans:** 赫拉在赫拉克勒斯与九头蛇搏斗时派出的螃蟹；它被杀死后升为巨蟹座。
- **Constellation IDs:** `cancer`
- **Source refs:** `hyginus-astr-2.23`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Dionysus (狄俄尼索斯)

- **ID:** `dionysus`
- **Type:** `deity`
- **Epithet EN:** The Twice-Born
- **Epithet zh-Hans:** 双重诞生者
- **Summary EN:** God of wine; the Hyades are called his nurses, and the Aselli are the donkeys that carried him through a marsh.
- **Summary zh-Hans:** 酒神；毕星团被称为他的乳母，阿塞利则是驮他穿过沼泽的两头驴。
- **Constellation IDs:** `cancer`, `taurus`
- **Source refs:** `hyginus-astr-2.21`, `hyginus-astr-2.23`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Hera (赫拉)

- **ID:** `hera`
- **Type:** `deity`
- **Epithet EN:** Queen of the Gods
- **Epithet zh-Hans:** 众神之后
- **Summary EN:** Queen of the gods; she sent the crab against Heracles and is credited with favoring the Nemean Lion in a secondary tradition.
- **Summary zh-Hans:** 众神之后；她派螃蟹去对付赫拉克勒斯，并在二手传统中被认为偏爱涅墨亚狮子。
- **Constellation IDs:** `cancer`, `leo`
- **Source refs:** `hyginus-astr-2.23`, `hyginus-astr-2.24`, `theoi-star-myths`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Heracles (赫拉克勒斯)

- **ID:** `herakles`
- **Type:** `hero`
- **Epithet EN:** The Strongest of Men
- **Epithet zh-Hans:** 最强之人
- **Summary EN:** Hero who killed the Nemean Lion and fought the Hydra; he also appears in Gemini's alternative tradition and in the Aselli story's background.
- **Summary zh-Hans:** 杀死涅墨亚狮子并与九头蛇搏斗的英雄；他也出现在双子座的异说以及阿塞利故事的背景中。
- **Constellation IDs:** `cancer`, `gemini`, `leo`
- **Source refs:** `hyginus-astr-2.22`, `hyginus-astr-2.23`, `hyginus-astr-2.24`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Hydra (勒拿九头蛇)

- **ID:** `hydra`
- **Type:** `creature`
- **Epithet EN:** The Many-Headed Serpent
- **Epithet zh-Hans:** 多头蛇
- **Summary EN:** The Lernaean Hydra, the many-headed serpent fought by Heracles; the crab was sent while that combat was underway.
- **Summary zh-Hans:** 勒拿九头蛇，与赫拉克勒斯搏斗的多头蛇；螃蟹正是在这场战斗进行时被派出的。
- **Constellation IDs:** `cancer`
- **Source refs:** `hyginus-astr-2.23`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

**Relationships associated with `cancer`: 6**

- **Carcinus → Heracles** — `rel-carcinus-bit-herakles`
  - Label EN: bit Heracles' foot
  - Label zh-Hans: 咬住赫拉克勒斯的脚
  - Type: `bit`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.23`

- **Dionysus → Aselli** — `rel-dionysus-catasterize-aselli`
  - Label EN: rewarded the donkeys with a place among the stars
  - Label zh-Hans: 赏赐驴子升上星空
  - Type: `catasterized`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.23`

- **Hera → Carcinus** — `rel-hera-catasterize-carcinus`
  - Label EN: placed the crab among the stars
  - Label zh-Hans: 把螃蟹置于群星
  - Type: `catasterized`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.23`

- **Hera → Carcinus** — `rel-hera-sent-carcinus`
  - Label EN: sent the crab against Heracles
  - Label zh-Hans: 派螃蟹去对付赫拉克勒斯
  - Type: `sent`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.23`

- **Heracles → Carcinus** — `rel-herakles-killed-carcinus`
  - Label EN: killed the crab
  - Label zh-Hans: 杀死螃蟹
  - Type: `killed`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.23`

- **Hydra ↔ Heracles** — `rel-hydra-fought-herakles`
  - Label EN: fought Heracles
  - Label zh-Hans: 与赫拉克勒斯搏斗
  - Type: `fought`; directed: `False`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.23`


### 3.4.6 Sources and Further Reading

The page source list is the union of `mythology.sourceRefs`, editorial `sourceRefs`, stick-figure refs, every star’s `sourceRefs`, and `iau-constellations`. This yields **5 sources**.

| ID | Type | Author | Title | URL | Verification |
|---|---|---|---|---|---|
| `dcf21-iau-lines` | `dataset` | Dominic Ford | Constellation stick figures (IAU set) | https://github.com/dcf21/constellation-stick-figures | `dataset-verified-hash` |
| `hyg-v44` | `dataset` | HYG Database project (astronexus) | HYG Database v4.4 | https://codeberg.org/astronexus/hyg | `dataset-verified-hash` |
| `hyginus-astr-2.23` | `primary` | Hyginus | De Astronomia | https://www.thelatinlibrary.com/hyginus/hyginus2.shtml | `primary-source-retrieved` |
| `iau-constellations` | `reference` | International Astronomical Union | The Constellations | https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx | `reference-retrieved` |
| `theoi-star-myths` | `secondary` | Aaron J. Atsma | Star Myths | https://www.theoi.com/greek-mythology/star-myths.html | `secondary-source-retrieved` |

**Section-to-reference associations recorded in the data**

| Section | Explicit refs |
|---|---|
| Overview | `iau-constellations`, `hyginus-astr-2.23` |
| Astronomy overview | **MISSING / REQUIRES REVIEW** — no dedicated ref field |
| Narrative | `hyginus-astr-2.23`, `theoi-star-myths` |
| Cultural legacy | `iau-constellations`, `hyginus-astr-2.23`, `theoi-star-myths` |
| Mythology summary | `hyginus-astr-2.23`, `theoi-star-myths` |
| Star chart / catalogue | `hyg-v44` |
| Stick figure | `dcf21-iau-lines` |
| Variants | `cancer-crab`: `hyginus-astr-2.23`; `cancer-aselli-liber`: `hyginus-astr-2.23`; `cancer-aselli-gigantomachy`: `hyginus-astr-2.23` |
| Characters | `aselli`: `hyginus-astr-2.23`; `carcinus`: `hyginus-astr-2.23`; `dionysus`: `hyginus-astr-2.21`, `hyginus-astr-2.23`; `hera`: `hyginus-astr-2.23`, `hyginus-astr-2.24`, `theoi-star-myths`; `herakles`: `hyginus-astr-2.22`, `hyginus-astr-2.23`, `hyginus-astr-2.24`; `hydra`: `hyginus-astr-2.23` |
| Relations | `rel-carcinus-bit-herakles`: `hyginus-astr-2.23`; `rel-dionysus-catasterize-aselli`: `hyginus-astr-2.23`; `rel-hera-catasterize-carcinus`: `hyginus-astr-2.23`; `rel-hera-sent-carcinus`: `hyginus-astr-2.23`; `rel-herakles-killed-carcinus`: `hyginus-astr-2.23`; `rel-hydra-fought-herakles`: `hyginus-astr-2.23` |

**Reference editions shown on every detail page**

- `aratus-phaenomena-kidd` — Aratus, *Phaenomena*, ed. Douglas Kidd (Cambridge University Press, 1997); 608 pp.; ISBN 0 521 58230 X; status `bibliographic-metadata-verified`. Local path: `references/Aratus Phaenomena (Douglas Kidd (editor, translator etc.) (z-library.sk, 1lib.sk, z-lib.sk).pdf`. Rights: Modern critical edition, translation and commentary; copyright Cambridge University Press. Not reproduced or quoted in the site.
- `hyginus-astr-vire-1992` — Hyginus, *De astronomia*, ed. Ghislaine Viré (B. G. Teubner, Stuttgart/Leipzig, 1992); 236 pp.; ISBN 3-519-01438-6; status `bibliographic-metadata-verified`. Local path: `references/De astronomia ed. Ghislaine Viré. Stugardiae et Lipsiae Teubner, 1992. BT ( etc.) (z-library.sk, 1lib.sk, z-lib.sk).pdf`. Rights: Modern critical edition; copyright B. G. Teubner. Not reproduced or quoted in the site.

**Sources present but not explicitly tied to a sentence or claim:** section-level and variant-level refs above are the only structural associations. The source register’s `usedFor` fields are broad topic labels; they are not sentence-level evidence maps.

### 3.4.7 Editorial Review Checklist

#### A. Content structure
- All seven rendered detail-page sections are present: Overview, Star chart, Astronomy, Mythology, Cultural legacy, Related characters, and Sources (six requested content categories plus the separate focused Star chart).
- The editorial JSON contains all four prose fields in both languages (`overview`, `astronomyOverview`, `narrative`, `culturalLegacy`).
- Star inventory: 5 rows; 5 vertices; 4 segments. Character associations: 6; relations: 6; variants: 3.
- **MISSING:** All star proper-name Chinese fields are `null` (`nameStatus: zh-Hans-pending`). The page falls back to English names.
- **INCOMPLETE TRANSLATION:** Chinese star names are absent; this is not a completed Chinese localization. Character, relation and variant Chinese are present but remain archive draft.
- **REQUIRES REVIEW:** the `astronomyOverview` prose has no dedicated source-ref field; the page relies on the generic editorial `sourceRefs` and data records.
- **REQUIRES REVIEW:** `review.images` is `missing` and `assets` is `[]` despite the project illustration integration; this audit does not change those records.
#### B. Repetition
- The crab/Hera/Heracles/Hydra episode is repeated in overview, narrative, legacy, summary and variant.
- The Aselli stories are repeated in narrative, summary and two variants; their relationship to the crab is separately explained.
#### C. English writing
- The Aselli are introduced in the overview as a "star group" but the overview does not define the name before the narrative explains the donkeys.
- The variant "the crab came out of the marsh" is slightly different from the overview’s "Hera sent the crab"; the agency/source distinction should be checked.
#### D. Chinese translation
- The keywords and narrative use 阿塞利 (a transliteration) while the variants use 驴子 (donkeys); this is a terminology inconsistency.
- Chinese astronomy leaves Tarf in English; the star table repeats English names.
- Theoi is left untranslated.
#### E. Research accuracy and source status
- The claim that Hera sent the crab and the variant that it came from the marsh need a precise source distinction.
- The two incompatible Aselli etiologies are correctly marked, but both are presented in the same section and should be checked against Hyginus 2.23.
- Section-level refs present: overview `iau-constellations`, `hyginus-astr-2.23`; narrative `hyginus-astr-2.23`, `theoi-star-myths`; legacy `iau-constellations`, `hyginus-astr-2.23`, `theoi-star-myths`.
- Variants marked `secondary-source`: none.
- Character records: 6; all have bilingual names/epithets/summaries and source refs, but reviewStatus/translationStatus are archive draft. Relations: 6; all have source refs, but reviewStatus/translationStatus are draft.


---

## 3.5 Leo — 狮子座 (`/constellations/leo`)

### 3.5.1 Overview and page identity

- **Canonical ID:** `leo`
- **Slug:** `leo`
- **Route:** `/constellations/leo`
- **Traditional zodiac order:** 5
- **Type:** `zodiac`
- **IAU name:** Leo (狮子座)
- **Genitive:** Leonis
- **Abbreviation:** Leo
- **English epithet:** The Lion
- **Page header chip values:** order 05; abbreviation Leo; 2165 HYG stars; 17 segments
- **Profile review status:** status `draft`, astronomy `verified-against-hyg-v4.4`, stick figure `verified-against-dcf21-iau`, mythology `draft`, translation `draft`, images `missing`
- **Editorial review status:** `revised-unreviewed`
- **Editorial translation status:** `revised`
- **Normalized mythology translation status:** `draft`


**Page heading / subtitle context**

- English primary name: Leo
- Chinese primary name: 狮子座
- English epithet / subtitle: The Lion
- Latin name / genitive / abbreviation: Leo / Leonis / Leo
- Overview badge: `revised-unreviewed`; translation badge: `revised`

**Overview — English original**

> Leo is the Lion, a large northern zodiac constellation whose head and heart are marked by bright stars. Greek tradition identifies it with the Nemean Lion of Heracles, though the catasterism is explained differently in different sources.

**Overview — Simplified Chinese original**

> 狮子座是位于北天的大型黄道星座，头部与心脏位置都有亮星。希腊传统把它认作赫拉克勒斯所杀的涅墨亚狮子，但不同文献对升天原因的解释并不一致。

**Overview source refs:** `iau-constellations`, `hyginus-astr-2.24`

### 3.5.2 Astronomy

**Editorial astronomy overview — English original**

> Leo is a large northern zodiac constellation whose figure is the Nemean Lion. Regulus (magnitude 1.36) is the brightest star. HYG lists 2,165 stars in the region, 80 brighter than magnitude 6.

**Editorial astronomy overview — Simplified Chinese original**

> 狮子座是位于北天的大型黄道星座，其图形为涅墨亚狮子。最亮星 Regulus 的视星等为 1.36。HYG 在该天区收录 2,165 颗恒星，其中 80 颗亮于 6 等。

**Rendered page facts and numerical data**

- HYG star count: 2165 (80 brighter than magnitude 6)
- Brightest star HIP: 49669
- Brightest star record: Regulus / magnitude 1.36
- Stick-figure vertices: 14; segments: 17
- Map centre: RA 10.5551 h; Dec 18.789°; epoch J2000.0; derived from `stickFigureVertices`; RA wrap `False`
- Stick-figure span: 37.2° (radius 18.61°)
- Apparent area: `None` — page would display `Not included in the current archive`
- Boundary source/geometry: `None` / `None`
- Region data quality: `{"unmatchedHip": [], "fallbackMatches": [], "sentinelDistances": [], "notes": []}`
- Stick-figure source: `dcf21-iau-lines`; licence IDs: GPL-3.0, CC-BY-4.0; epoch: J2000.0
- Stick-figure polylines (HIP): `[[55434, 55642, 54879, 54872, 57632, 54879, 49583, 50583, 53954, 54872], [49669, 49583], [49583, 47908, 46750, 46146, 48455, 50335, 50583], [48455, 47908]]`
- Neighbouring-constellation vertices: `[]`

**Star table — all 14 records**

| Name (EN) | Name (zh-Hans) | Designation | HIP | Mag | Spectral | Distance (pc) | RA (h) | Dec (°) | Vertex / role | Source refs | Name status |
|---|---|---|---:|---:|---|---:|---:|---:|---|---|---|
| Regulus | MISSING | 32Alp Leo | 49669 | 1.36 | B7V | 24.3132 | 10.139532 | 11.967207 | vertex / brightest | `hyg-v44` | zh-Hans-pending |
| Algieba | MISSING | 41Gam1Leo | 50583 | 2.01 | K0III | 39.8883 | 10.332873 | 19.841489 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Denebola | MISSING | 94Bet Leo | 57632 | 2.14 | A3Vvar | 10.9999 | 11.817663 | 14.572060 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Zosma | MISSING | 68Del Leo | 54872 | 2.56 | A4V | 17.9147 | 11.235138 | 20.523717 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Ras Elased Australis | MISSING | 17Eps Leo | 47908 | 2.97 | G0II | 75.643 | 9.764188 | 23.774255 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Chertan | MISSING | 70The Leo | 54879 | 3.33 | A2V | 50.6073 | 11.237335 | 15.429570 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Adhafera | MISSING | 36Zet Leo | 50335 | 3.43 | F0III | 84.0336 | 10.278171 | 23.417311 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 30Eta Leo | MISSING | 30Eta Leo | 49583 | 3.48 | A0Ib | 389.1051 | 10.122209 | 16.762664 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Rasalas | MISSING | 24Mu Leo | 48455 | 3.88 | K0III | 38.0518 | 9.879398 | 26.006951 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 78Iot Leo | MISSING | 78Iot Leo | 55642 | 4.00 | F2IV SB | 23.6742 | 11.398736 | 10.529509 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 77Sig Leo | MISSING | 77Sig Leo | 55434 | 4.05 | B9.5Vs | 67.4764 | 11.352276 | 6.029322 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Alterf | MISSING | 4Lam Leo | 46750 | 4.32 | K5IIIvar | 100.9082 | 9.528675 | 22.967971 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 60 Leo | MISSING | 60 Leo | 53954 | 4.42 | A1m | 38.8651 | 11.038827 | 20.179842 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 1Kap Leo | MISSING | 1Kap Leo | 46146 | 4.47 | K2III | 61.7284 | 9.410906 | 26.182324 | vertex / vertex | `hyg-v44` | zh-Hans-pending |

**Page-level astronomy method and limitation copy**

> Location is the centre of the stick-figure vertices, not the centre of an official IAU boundary.
>
> Notable deep-sky objects: No curated deep-sky objects in this phase. The field is intentionally not filled with unverified examples.
>
> Seasonal visibility: Not yet curated. Visibility depends on the observer’s latitude and the date; the archive does not make a seasonal claim without a verified source.

### 3.5.3 Mythology

**Editorial narrative — English original**

> The Nemean Lion was the beast of Heracles’ first labour. Its hide resisted weapons, so Heracles killed it by wrestling and thereafter wore its skin. The lion’s defeat is a hero’s victory, but the constellation’s catasterism is explained in two ways.
>
> Hyginus says Zeus placed the lion among the stars because it was king of beasts; other accounts credit Hera, for whom the lion was a creature. The difference matters: one version makes the sign a royal honor, the other a monument to the goddess’s hostility. Later royal readings of Leo build on the first, but the ancient evidence does not give a single official meaning.

**Editorial narrative — Simplified Chinese original**

> 涅墨亚狮子是赫拉克勒斯第一项功绩中的对手。它的皮刀枪不入，赫拉克勒斯只能徒手将它扼杀，此后披上狮皮。狮子被英雄击败，但关于它为何升天，古代文献有两种解释。
>
> 许癸努斯说，宙斯因狮子是百兽之王而把它置于群星；另有说法把这件事归给赫拉，因为狮子是她派出的生物。这一差别很重要：一种版本把星座解释为王权荣誉，另一种则把它视为女神敌意的纪念。后世把狮子座与王权联系起来，主要沿着前一种读法，但古代材料并没有给出唯一的官方含义。

**Narrative source refs:** `hyginus-astr-2.24`, `theoi-star-myths`

**Normalized archive myth summary — English original**

> Leo is the Nemean Lion, the beast Heracles strangled as his first labour. Hyginus says Zeus placed the lion among the stars because it is the king of beasts; other accounts credit Hera. The lion's hide was impervious to weapons, so Heracles killed it with his bare hands.

**Normalized archive myth summary — Simplified Chinese original**

> 狮子座是涅墨亚狮子，赫拉克勒斯的第一项功绩就是徒手扼杀这头猛兽。许癸努斯说宙斯因狮子为百兽之王而把它置于群星；另有说法归功于赫拉。狮皮刀枪不入，因此赫拉克勒斯只能徒手将它杀死。

**Myth summary source refs:** `hyginus-astr-2.24`, `theoi-star-myths`

**Keywords EN:** Nemean Lion · Heracles · Hera · first labour
**Keywords zh-Hans:** 涅墨亚狮子 · 赫拉克勒斯 · 赫拉 · 第一项功绩
**Character IDs recorded in mythology:** `nemean_lion`, `herakles`, `hera`, `zeus`
**Mythology translation status:** `draft`

**Variants and interpretations — 2 entries**

##### The Nemean Lion / 涅墨亚狮子

- **Variant ID:** `leo-nemean-lion`
- **Tradition EN:** Hyginus, following Pisander and others
- **Tradition zh-Hans:** 许癸努斯，依据皮珊德罗斯等人
- **Summary EN:** The lion was Heracles' first contest. Its hide could not be pierced, and Heracles killed it unarmed; Zeus placed it among the stars.
- **Summary zh-Hans:** 这头狮子是赫拉克勒斯的第一项试炼。它的皮无法被刺穿，赫拉克勒斯徒手将它杀死；宙斯把它置于群星。
- **Source refs:** `hyginus-astr-2.24`, `theoi-star-myths`
- **Verification:** `primary-source`

##### The lion as king of beasts / 百兽之王的狮子

- **Variant ID:** `leo-king-of-beasts`
- **Tradition EN:** Hyginus (Zeus); Theoi summary (Hera)
- **Tradition zh-Hans:** 许癸努斯（宙斯）；Theoi 综述（赫拉）
- **Summary EN:** Hyginus says Zeus placed the lion among the stars because it is the prince of beasts. Theoi's summary instead credits Hera, who favored the lion; both traditions are recorded here.
- **Summary zh-Hans:** 许癸努斯说宙斯因狮子为百兽之王而把它置于群星。Theoi 的综述则归功于偏爱狮子的赫拉；此处两种传统都予以保留。
- **Source refs:** `hyginus-astr-2.24`, `theoi-star-myths`
- **Verification:** `secondary-source`

**Uncertainties and gaps**

- **EN:** Hyginus credits Zeus with the catasterism; Theoi's summary credits Hera. The archive records both rather than choosing one.
- **zh-Hans:** 许癸努斯把升天归功于宙斯；Theoi 的综述归功于赫拉。本档案同时保留两说，不作单一裁决。

### 3.5.4 Cultural Legacy

**Editorial cultural legacy — English original**

> Hyginus explains the lion's catasterism through its status as king of beasts, while other accounts connect it with Heracles' first labour. That double explanation—royal emblem and heroic opponent—is part of the figure's later reception; the archive preserves both rather than choosing one.

**Editorial cultural legacy — Simplified Chinese original**

> 许癸努斯以“百兽之王”的身份解释狮子升天的原因，另有说法把它与赫拉克勒斯的第一项功绩联系起来。这种双重解释——王权象征与英雄对手——构成了该形象后来接受史的一部分；本档案同时保留两者，而非只取其一。

**Legacy source refs:** `iau-constellations`, `hyginus-astr-2.24`, `theoi-star-myths`

### 3.5.5 Related Characters

**Characters associated in the page filter (`constellationIds` includes `leo`): 4**

#### Hera (赫拉)

- **ID:** `hera`
- **Type:** `deity`
- **Epithet EN:** Queen of the Gods
- **Epithet zh-Hans:** 众神之后
- **Summary EN:** Queen of the gods; she sent the crab against Heracles and is credited with favoring the Nemean Lion in a secondary tradition.
- **Summary zh-Hans:** 众神之后；她派螃蟹去对付赫拉克勒斯，并在二手传统中被认为偏爱涅墨亚狮子。
- **Constellation IDs:** `cancer`, `leo`
- **Source refs:** `hyginus-astr-2.23`, `hyginus-astr-2.24`, `theoi-star-myths`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Heracles (赫拉克勒斯)

- **ID:** `herakles`
- **Type:** `hero`
- **Epithet EN:** The Strongest of Men
- **Epithet zh-Hans:** 最强之人
- **Summary EN:** Hero who killed the Nemean Lion and fought the Hydra; he also appears in Gemini's alternative tradition and in the Aselli story's background.
- **Summary zh-Hans:** 杀死涅墨亚狮子并与九头蛇搏斗的英雄；他也出现在双子座的异说以及阿塞利故事的背景中。
- **Constellation IDs:** `cancer`, `gemini`, `leo`
- **Source refs:** `hyginus-astr-2.22`, `hyginus-astr-2.23`, `hyginus-astr-2.24`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Nemean Lion (涅墨亚狮子)

- **ID:** `nemean_lion`
- **Type:** `creature`
- **Epithet EN:** The Lion of Nemea
- **Epithet zh-Hans:** 涅墨亚之狮
- **Summary EN:** The lion killed by Heracles as his first labour; its hide could not be pierced by weapons.
- **Summary zh-Hans:** 赫拉克勒斯第一项功绩中杀死的狮子；其皮无法被武器刺穿。
- **Constellation IDs:** `leo`
- **Source refs:** `hyginus-astr-2.24`, `theoi-star-myths`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Zeus (宙斯)

- **ID:** `zeus`
- **Type:** `deity`
- **Epithet EN:** King of the Gods
- **Epithet zh-Hans:** 众神之王
- **Summary EN:** King of the gods; he catasterizes several figures and carries off Europa and Ganymede in the myths of Taurus and Aquarius.
- **Summary zh-Hans:** 众神之王；在金牛座与水瓶座神话中，他把欧罗巴与伽倪墨得斯带走，并让多个形象升上星空。
- **Constellation IDs:** `aquarius`, `capricornus`, `gemini`, `leo`, `sagittarius`, `scorpius`, `taurus`, `virgo`
- **Source refs:** `hyginus-astr-2.20`, `hyginus-astr-2.21`, `hyginus-astr-2.22`, `hyginus-astr-2.24`, `hyginus-astr-2.25`, `hyginus-astr-2.26`, `hyginus-astr-2.27`, `hyginus-astr-2.28`, `hyginus-astr-2.29`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

**Relationships associated with `leo`: 3**

- **Hera → Nemean Lion** — `rel-hera-catasterize-nemean-lion`
  - Label EN: alternative tradition: Hera placed the lion among the stars
  - Label zh-Hans: 异说：赫拉把狮子置于群星
  - Type: `catasterized`; directed: `True`; confidence: `medium`
  - Verification: `secondary-source`; review: `draft`; translation: `draft`
  - Source refs: `theoi-star-myths`

- **Heracles → Nemean Lion** — `rel-herakles-killed-nemean-lion`
  - Label EN: killed the Nemean Lion
  - Label zh-Hans: 杀死涅墨亚狮子
  - Type: `killed`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.24`, `theoi-star-myths`

- **Zeus → Nemean Lion** — `rel-zeus-catasterize-nemean-lion`
  - Label EN: placed the lion among the stars
  - Label zh-Hans: 把狮子置于群星
  - Type: `catasterized`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.24`


### 3.5.6 Sources and Further Reading

The page source list is the union of `mythology.sourceRefs`, editorial `sourceRefs`, stick-figure refs, every star’s `sourceRefs`, and `iau-constellations`. This yields **5 sources**.

| ID | Type | Author | Title | URL | Verification |
|---|---|---|---|---|---|
| `dcf21-iau-lines` | `dataset` | Dominic Ford | Constellation stick figures (IAU set) | https://github.com/dcf21/constellation-stick-figures | `dataset-verified-hash` |
| `hyg-v44` | `dataset` | HYG Database project (astronexus) | HYG Database v4.4 | https://codeberg.org/astronexus/hyg | `dataset-verified-hash` |
| `hyginus-astr-2.24` | `primary` | Hyginus | De Astronomia | https://www.thelatinlibrary.com/hyginus/hyginus2.shtml | `primary-source-retrieved` |
| `iau-constellations` | `reference` | International Astronomical Union | The Constellations | https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx | `reference-retrieved` |
| `theoi-star-myths` | `secondary` | Aaron J. Atsma | Star Myths | https://www.theoi.com/greek-mythology/star-myths.html | `secondary-source-retrieved` |

**Section-to-reference associations recorded in the data**

| Section | Explicit refs |
|---|---|
| Overview | `iau-constellations`, `hyginus-astr-2.24` |
| Astronomy overview | **MISSING / REQUIRES REVIEW** — no dedicated ref field |
| Narrative | `hyginus-astr-2.24`, `theoi-star-myths` |
| Cultural legacy | `iau-constellations`, `hyginus-astr-2.24`, `theoi-star-myths` |
| Mythology summary | `hyginus-astr-2.24`, `theoi-star-myths` |
| Star chart / catalogue | `hyg-v44` |
| Stick figure | `dcf21-iau-lines` |
| Variants | `leo-nemean-lion`: `hyginus-astr-2.24`, `theoi-star-myths`; `leo-king-of-beasts`: `hyginus-astr-2.24`, `theoi-star-myths` |
| Characters | `hera`: `hyginus-astr-2.23`, `hyginus-astr-2.24`, `theoi-star-myths`; `herakles`: `hyginus-astr-2.22`, `hyginus-astr-2.23`, `hyginus-astr-2.24`; `nemean_lion`: `hyginus-astr-2.24`, `theoi-star-myths`; `zeus`: `hyginus-astr-2.20`, `hyginus-astr-2.21`, `hyginus-astr-2.22`, `hyginus-astr-2.24`, `hyginus-astr-2.25`, `hyginus-astr-2.26`, `hyginus-astr-2.27`, `hyginus-astr-2.28`, `hyginus-astr-2.29` |
| Relations | `rel-hera-catasterize-nemean-lion`: `theoi-star-myths`; `rel-herakles-killed-nemean-lion`: `hyginus-astr-2.24`, `theoi-star-myths`; `rel-zeus-catasterize-nemean-lion`: `hyginus-astr-2.24` |

**Reference editions shown on every detail page**

- `aratus-phaenomena-kidd` — Aratus, *Phaenomena*, ed. Douglas Kidd (Cambridge University Press, 1997); 608 pp.; ISBN 0 521 58230 X; status `bibliographic-metadata-verified`. Local path: `references/Aratus Phaenomena (Douglas Kidd (editor, translator etc.) (z-library.sk, 1lib.sk, z-lib.sk).pdf`. Rights: Modern critical edition, translation and commentary; copyright Cambridge University Press. Not reproduced or quoted in the site.
- `hyginus-astr-vire-1992` — Hyginus, *De astronomia*, ed. Ghislaine Viré (B. G. Teubner, Stuttgart/Leipzig, 1992); 236 pp.; ISBN 3-519-01438-6; status `bibliographic-metadata-verified`. Local path: `references/De astronomia ed. Ghislaine Viré. Stugardiae et Lipsiae Teubner, 1992. BT ( etc.) (z-library.sk, 1lib.sk, z-lib.sk).pdf`. Rights: Modern critical edition; copyright B. G. Teubner. Not reproduced or quoted in the site.

**Sources present but not explicitly tied to a sentence or claim:** section-level and variant-level refs above are the only structural associations. The source register’s `usedFor` fields are broad topic labels; they are not sentence-level evidence maps.

### 3.5.7 Editorial Review Checklist

#### A. Content structure
- All seven rendered detail-page sections are present: Overview, Star chart, Astronomy, Mythology, Cultural legacy, Related characters, and Sources (six requested content categories plus the separate focused Star chart).
- The editorial JSON contains all four prose fields in both languages (`overview`, `astronomyOverview`, `narrative`, `culturalLegacy`).
- Star inventory: 14 rows; 14 vertices; 17 segments. Character associations: 4; relations: 3; variants: 2.
- **MISSING:** All star proper-name Chinese fields are `null` (`nameStatus: zh-Hans-pending`). The page falls back to English names.
- **INCOMPLETE TRANSLATION:** Chinese star names are absent; this is not a completed Chinese localization. Character, relation and variant Chinese are present but remain archive draft.
- **REQUIRES REVIEW:** the `astronomyOverview` prose has no dedicated source-ref field; the page relies on the generic editorial `sourceRefs` and data records.
- **REQUIRES REVIEW:** `review.images` is `missing` and `assets` is `[]` despite the project illustration integration; this audit does not change those records.
#### B. Repetition
- The Nemean Lion as Heracles’ first labour is repeated in overview, narrative, cultural legacy, summary and both variants.
- The Zeus-versus-Hera catasterism disagreement is repeated in narrative, legacy and the variant label/summary.
#### C. English writing
- The archive alternates "first labour" and "first contest"; the wording is not wrong but should be standardized editorially.
- "Theoi’s summary" is an informal attribution and should be checked against the source register conventions.
#### D. Chinese translation
- Chinese astronomy leaves Regulus in English; Chinese star names are missing throughout the table.
- The Chinese narrative preserves both Zeus and Hera explanations, but the source distinction should be checked in Chinese as well as English.
#### E. Research accuracy and source status
- Hyginus credits Zeus; the Theoi summary credits Hera. The data marks the Hera relation as secondary-source/medium confidence; this conflict needs explicit editorial review.
- Section-level refs present: overview `iau-constellations`, `hyginus-astr-2.24`; narrative `hyginus-astr-2.24`, `theoi-star-myths`; legacy `iau-constellations`, `hyginus-astr-2.24`, `theoi-star-myths`.
- Variants marked `secondary-source`: `leo-king-of-beasts`.
- Character records: 4; all have bilingual names/epithets/summaries and source refs, but reviewStatus/translationStatus are archive draft. Relations: 3; all have source refs, but reviewStatus/translationStatus are draft.


---

## 3.6 Virgo — 处女座 (`/constellations/virgo`)

### 3.6.1 Overview and page identity

- **Canonical ID:** `virgo`
- **Slug:** `virgo`
- **Route:** `/constellations/virgo`
- **Traditional zodiac order:** 6
- **Type:** `zodiac`
- **IAU name:** Virgo (处女座)
- **Genitive:** Virginis
- **Abbreviation:** Vir
- **English epithet:** The Virgin
- **Page header chip values:** order 06; abbreviation Vir; 2921 HYG stars; 14 segments
- **Profile review status:** status `draft`, astronomy `verified-against-hyg-v4.4`, stick figure `verified-against-dcf21-iau`, mythology `draft`, translation `draft`, images `missing`
- **Editorial review status:** `revised-unreviewed`
- **Editorial translation status:** `revised`
- **Normalized mythology translation status:** `draft`


**Page heading / subtitle context**

- English primary name: Virgo
- Chinese primary name: 处女座
- English epithet / subtitle: The Virgin
- Latin name / genitive / abbreviation: Virgo / Virginis / Vir
- Overview badge: `revised-unreviewed`; translation badge: `revised`

**Overview — English original**

> Virgo is the Maiden, a large zodiac constellation whose brightest star is Spica. Greek sources identify the figure with Justice (Astraea) and also with Demeter, Tyche, Erigone, and Parthenos.

**Overview — Simplified Chinese original**

> 处女座是位于黄道的大型星座，最亮星为角宿一（Spica）。希腊文献把这位少女认作正义女神阿斯特赖亚，也提到得墨忒耳、堤喀、厄里戈涅与帕耳忒诺斯等身份。

**Overview source refs:** `iau-constellations`, `hyginus-astr-2.25`

### 3.6.2 Astronomy

**Editorial astronomy overview — English original**

> Virgo is a large equatorial zodiac constellation; its 14-vertex figure includes Spica. Spica (magnitude 0.98) is the brightest star, and HYG lists 2,921 stars in the region—the largest star count among the twelve in this archive.

**Editorial astronomy overview — Simplified Chinese original**

> 处女座是位于赤道附近的大型黄道星座，其 14 顶点连线包含 Spica。最亮星 Spica 的视星等为 0.98；HYG 在该天区收录 2,921 颗恒星，是本档案十二星座中数量最多的。

**Rendered page facts and numerical data**

- HYG star count: 2921 (97 brighter than magnitude 6)
- Brightest star HIP: 65474
- Brightest star record: Spica / magnitude 0.98
- Stick-figure vertices: 14; segments: 14
- Map centre: RA 13.1868 h; Dec 0.277°; epoch J2000.0; derived from `stickFigureVertices`; RA wrap `False`
- Stick-figure span: 47.6° (radius 23.81°)
- Apparent area: `None` — page would display `Not included in the current archive`
- Boundary source/geometry: `None` / `None`
- Region data quality: `{"unmatchedHip": [], "fallbackMatches": [], "sentinelDistances": [], "notes": []}`
- Stick-figure source: `dcf21-iau-lines`; licence IDs: GPL-3.0, CC-BY-4.0; epoch: J2000.0
- Stick-figure polylines (HIP): `[[72220, 68520, 66249, 69701, 71957], [66249, 61941, 60129, 57757, 57380, 58948, 60129], [63608, 63090, 61941, 64238, 65474]]`
- Neighbouring-constellation vertices: `[]`

**Star table — all 14 records**

| Name (EN) | Name (zh-Hans) | Designation | HIP | Mag | Spectral | Distance (pc) | RA (h) | Dec (°) | Vertex / role | Source refs | Name status |
|---|---|---|---:|---:|---|---:|---:|---:|---|---|---|
| Spica | MISSING | 67Alp Vir | 65474 | 0.98 | B1V | 76.5697 | 13.419883 | -11.161322 | vertex / brightest | `hyg-v44` | zh-Hans-pending |
| Porrima | MISSING | 29Gam Vir | 61941 | 2.74 | F0V+... | 11.685 | 12.694345 | -1.449375 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Vindemiatrix | MISSING | 47Eps Vir | 63608 | 2.85 | G8IIIvar | 33.6022 | 13.036278 | 10.959150 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Heze | MISSING | 79Zet Vir | 66249 | 3.38 | A3V | 22.7118 | 13.578220 | -0.595820 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Minelauva | MISSING | 43Del Vir | 63090 | 3.39 | M3III | 60.8273 | 12.926725 | 3.397470 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Zavijava | MISSING | 5Bet Vir | 57757 | 3.59 | F8V | 10.929 | 11.844922 | 1.764718 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Maenalus | MISSING | 109 Vir | 72220 | 3.73 | A0V | 41.2371 | 14.770812 | 1.892885 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 107Mu Vir | MISSING | 107Mu Vir | 71957 | 3.87 | F2III | 18.2715 | 14.717673 | -5.658207 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Zaniah | MISSING | 15Eta Vir | 60129 | 3.89 | A2IV | 81.367 | 12.331766 | -0.666803 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 3Nu Vir | MISSING | 3Nu Vir | 57380 | 4.04 | M0III | 90.0901 | 11.764322 | 6.529376 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Syrma | MISSING | 99Iot Vir | 69701 | 4.07 | F7V | 22.237 | 14.266908 | -6.000547 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 9Omi Vir | MISSING | 9Omi Vir | 58948 | 4.12 | G8III | 50.0501 | 12.086817 | 8.732985 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 93Tau Vir | MISSING | 93Tau Vir | 68520 | 4.23 | A3V | 68.9655 | 14.027443 | 1.544532 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 51The Vir | MISSING | 51The Vir | 64238 | 4.38 | A1V | 96.8054 | 13.165831 | -5.539010 | vertex / vertex | `hyg-v44` | zh-Hans-pending |

**Page-level astronomy method and limitation copy**

> Location is the centre of the stick-figure vertices, not the centre of an official IAU boundary.
>
> Notable deep-sky objects: No curated deep-sky objects in this phase. The field is intentionally not filled with unverified examples.
>
> Seasonal visibility: Not yet curated. Visibility depends on the observer’s latitude and the date; the archive does not make a seasonal claim without a verified source.

### 3.6.3 Mythology

**Editorial narrative — English original**

> Aratus gives the fullest early narrative. Justice, Dike, lived among the golden-age humans and shared their councils; when the silver age brought greed and the bronze age brought violence, she withdrew to the mountains and finally flew to the sky. There she appears as the Maiden, near Bootes.
>
> Hyginus collects several identifications: Hesiod’s daughter of Zeus and Themis, Aratus’s daughter of Astraeus and Aurora, and figures called Demeter, Tyche, Erigone, or Parthenos. The scales beside her were read both as Justice’s balance and as the scorpion’s claws. The constellation is therefore a record of competing readings, and its iconography should not be reduced to one allegory.

**Editorial narrative — Simplified Chinese original**

> 阿拉托斯提供了现存最早的完整叙述。正义女神狄刻曾与黄金时代的人类同住，参与他们的议事；白银时代带来贪婪，青铜时代带来暴力，她便退入山中，最后飞向天空，成为靠近牧夫座的少女。
>
> 许癸努斯汇集了多种身份说法：赫西俄德称她是宙斯与忒弥斯的女儿，阿拉托斯称她是阿斯特赖俄斯与厄俄斯的女儿，还有人把她认作得墨忒耳、堤喀、厄里戈涅或帕耳忒诺斯。她身旁的天秤，有时被读作正义的衡器，有时被读作天蝎的螯。处女座因此是一组竞争性读法的记录，不能简化成单一的寓意。

**Narrative source refs:** `aratus-phaenomena`, `hyginus-astr-2.25`, `theoi-star-myths`

**Normalized archive myth summary — English original**

> Virgo is the maiden, most often identified with Astraea, the goddess of justice, who left the earth at the end of the golden age. Hyginus reports Hesiod's view that she is the daughter of Zeus and Themis, and Aratus's view that she is the daughter of Astraeus and Aurora. Other traditions identify her with Demeter, Tyche, Erigone, or Parthenos.

**Normalized archive myth summary — Simplified Chinese original**

> 处女座是那位少女，最常被认作正义女神阿斯特赖亚；她在黄金时代结束时离开了大地。许癸努斯记载了赫西俄德的说法，认为她是宙斯与忒弥斯的女儿；也记载了阿拉托斯的说法，认为她是阿斯特赖俄斯与厄俄斯的女儿。另有传统把她认作得墨忒耳、堤喀、厄里戈涅或帕耳忒诺斯。

**Myth summary source refs:** `hyginus-astr-2.25`, `aratus-phaenomena`, `theoi-star-myths`

**Keywords EN:** Astraea · Justice · Demeter · Tyche · Erigone
**Keywords zh-Hans:** 阿斯特赖亚 · 正义 · 得墨忒耳 · 堤喀 · 厄里戈涅
**Character IDs recorded in mythology:** `astraea`, `zeus`, `themis`, `demeter`, `tyche`, `erigone`, `icarius`
**Mythology translation status:** `draft`

**Variants and interpretations — 5 entries**

##### Astraea, Justice / 正义女神阿斯特赖亚

- **Variant ID:** `virgo-astraea`
- **Tradition EN:** Hesiod and Aratus via Hyginus
- **Tradition zh-Hans:** 赫西俄德与阿拉托斯（经许癸努斯）
- **Summary EN:** Hesiod makes her the daughter of Zeus and Themis; Aratus makes her the daughter of Astraeus and Aurora. As Justice she lived among the golden-age humans and flew to the stars when the age of bronze began.
- **Summary zh-Hans:** 赫西俄德说她是宙斯与忒弥斯的女儿；阿拉托斯说她是阿斯特赖俄斯与厄俄斯的女儿。作为正义女神，她曾与黄金时代的人类同住，在青铜时代来临时飞向星空。
- **Source refs:** `hyginus-astr-2.25`, `aratus-phaenomena`
- **Verification:** `primary-source`

##### Demeter / 得墨忒耳

- **Variant ID:** `virgo-demeter`
- **Tradition EN:** Alternative tradition reported by Hyginus
- **Tradition zh-Hans:** 许癸努斯记载的异说
- **Summary EN:** Some identified the maiden with Demeter, the goddess of agriculture, who is often shown holding a sheaf of wheat.
- **Summary zh-Hans:** 有人把这位少女认作农业女神得墨忒耳；她常被描绘为手持一束麦穗。
- **Source refs:** `hyginus-astr-2.25`, `theoi-star-myths`
- **Verification:** `secondary-source`

##### Tyche, Fortune / 命运女神堤喀

- **Variant ID:** `virgo-tyche`
- **Tradition EN:** Alternative tradition reported by Hyginus
- **Tradition zh-Hans:** 许癸努斯记载的异说
- **Summary EN:** Others called the figure Fortune (Tyche), whose scales were placed beside her as Libra.
- **Summary zh-Hans:** 另一些人称这位形象为命运女神堤喀，她的秤被置于她身旁，成为天秤座。
- **Source refs:** `hyginus-astr-2.25`, `theoi-star-myths`
- **Verification:** `secondary-source`

##### Erigone / 厄里戈涅

- **Variant ID:** `virgo-erigone`
- **Tradition EN:** Alternative tradition reported by Hyginus
- **Tradition zh-Hans:** 许癸努斯记载的异说
- **Summary EN:** Some called her Erigone, daughter of Icarius; her story is treated more fully in the wider Erigone tradition.
- **Summary zh-Hans:** 有人称她为伊卡里俄斯的女儿厄里戈涅；她的故事在更广泛的厄里戈涅传统中有更完整的叙述。
- **Source refs:** `hyginus-astr-2.25`, `theoi-star-myths`
- **Verification:** `secondary-source`

##### Parthenos / 帕耳忒诺斯

- **Variant ID:** `virgo-parthenos`
- **Tradition EN:** Alternative tradition reported by Hyginus
- **Tradition zh-Hans:** 许癸努斯记载的异说
- **Summary EN:** A further tradition makes her Parthenos, daughter of Apollo and Chrysothemis, who died young and was placed among the stars by her father.
- **Summary zh-Hans:** 另一说认为她是阿波罗与克律索忒弥斯的女儿帕耳忒诺斯；她年少而亡，被父亲置于群星。
- **Source refs:** `hyginus-astr-2.25`
- **Verification:** `primary-source`

**Uncertainties and gaps**

- **EN:** Hyginus explicitly presents several identifications of Virgo. No single identification should be presented as the only ancient view.
- **zh-Hans:** 许癸努斯明确列出了处女座的多种身份说法，不应把其中任何一种当作唯一的古代观点。

### 3.6.4 Cultural Legacy

**Editorial cultural legacy — English original**

> Virgo's identity as Justice (Astraea) is linked in the sources with the adjacent scales of Libra. The maiden-and-scales pairing became an enduring allegorical image, but Hyginus also records Demeter, Tyche, Erigone and Parthenos as alternatives. The page keeps those alternatives visible.

**Editorial cultural legacy — Simplified Chinese original**

> 在现有文献中，处女座作为正义女神阿斯特赖亚的身份与相邻的天秤相连。少女与天秤的配对后来成为持久的寓意图像，但许癸努斯还记录了得墨忒耳、堤喀、厄里戈涅与帕耳忒诺斯等异说。本页保留这些不同说法。

**Legacy source refs:** `iau-constellations`, `aratus-phaenomena`, `theoi-star-myths`

### 3.6.5 Related Characters

**Characters associated in the page filter (`constellationIds` includes `virgo`): 7**

#### Astraea (阿斯特赖亚)

- **ID:** `astraea`
- **Type:** `personification`
- **Epithet EN:** Justice
- **Epithet zh-Hans:** 正义
- **Summary EN:** Personification of justice, identified with Virgo; her scales are associated with Libra in secondary summaries.
- **Summary zh-Hans:** 正义的化身，被认作处女座；在二手综述中，她的秤与天秤座相关。
- **Constellation IDs:** `libra`, `virgo`
- **Source refs:** `hyginus-astr-2.25`, `hyginus-astr-2.26`, `theoi-star-myths`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Demeter (得墨忒耳)

- **ID:** `demeter`
- **Type:** `deity`
- **Epithet EN:** The Grain Mother
- **Epithet zh-Hans:** 谷物之母
- **Summary EN:** Olympian goddess of agriculture, identified with Virgo in one tradition.
- **Summary zh-Hans:** 奥林匹斯农业女神，在一种传统中被认作处女座。
- **Constellation IDs:** `virgo`
- **Source refs:** `hyginus-astr-2.25`, `theoi-star-myths`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Erigone (厄里戈涅)

- **ID:** `erigone`
- **Type:** `heroine`
- **Epithet EN:** The Maiden of Icarius
- **Epithet zh-Hans:** 伊卡里俄斯之女
- **Summary EN:** Daughter of Icarius, identified with Virgo in one tradition.
- **Summary zh-Hans:** 伊卡里俄斯之女，在一种传统中被认作处女座。
- **Constellation IDs:** `virgo`
- **Source refs:** `hyginus-astr-2.25`, `theoi-star-myths`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Icarius (伊卡里俄斯)

- **ID:** `icarius`
- **Type:** `mortal`
- **Epithet EN:** The Vintner
- **Epithet zh-Hans:** 酿酒者
- **Summary EN:** Father of Erigone; his story is connected with the introduction of wine and with his daughter's grief.
- **Summary zh-Hans:** 厄里戈涅之父；他的故事与葡萄酒的传入以及女儿的悲痛有关。
- **Constellation IDs:** `virgo`
- **Source refs:** `hyginus-astr-2.25`, `theoi-star-myths`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Themis (忒弥斯)

- **ID:** `themis`
- **Type:** `deity`
- **Epithet EN:** Divine Order
- **Epithet zh-Hans:** 神圣秩序
- **Summary EN:** Titaness of divine order; in Hesiod's account she is the mother of Astraea.
- **Summary zh-Hans:** 掌管神圣秩序的提坦女神；在赫西俄德的说法中，她是阿斯特赖亚的母亲。
- **Constellation IDs:** `virgo`
- **Source refs:** `hyginus-astr-2.25`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Tyche (堤喀)

- **ID:** `tyche`
- **Type:** `deity`
- **Epithet EN:** Fortune
- **Epithet zh-Hans:** 命运
- **Summary EN:** Personification of fortune; identified with Virgo in one tradition, and her scales are associated with Libra.
- **Summary zh-Hans:** 命运的化身；在一种传统中被认作处女座，她的秤与天秤座相关。
- **Constellation IDs:** `libra`, `virgo`
- **Source refs:** `hyginus-astr-2.25`, `hyginus-astr-2.26`, `theoi-star-myths`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Zeus (宙斯)

- **ID:** `zeus`
- **Type:** `deity`
- **Epithet EN:** King of the Gods
- **Epithet zh-Hans:** 众神之王
- **Summary EN:** King of the gods; he catasterizes several figures and carries off Europa and Ganymede in the myths of Taurus and Aquarius.
- **Summary zh-Hans:** 众神之王；在金牛座与水瓶座神话中，他把欧罗巴与伽倪墨得斯带走，并让多个形象升上星空。
- **Constellation IDs:** `aquarius`, `capricornus`, `gemini`, `leo`, `sagittarius`, `scorpius`, `taurus`, `virgo`
- **Source refs:** `hyginus-astr-2.20`, `hyginus-astr-2.21`, `hyginus-astr-2.22`, `hyginus-astr-2.24`, `hyginus-astr-2.25`, `hyginus-astr-2.26`, `hyginus-astr-2.27`, `hyginus-astr-2.28`, `hyginus-astr-2.29`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

**Relationships associated with `virgo`: 3**

- **Icarius → Erigone** — `rel-icarius-parent-erigone`
  - Label EN: father of Erigone
  - Label zh-Hans: 厄里戈涅的父亲
  - Type: `parentOf`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.25`, `theoi-star-myths`

- **Themis → Astraea** — `rel-themis-parent-astraea`
  - Label EN: mother of Astraea in Hesiod's account
  - Label zh-Hans: 赫西俄德说法中阿斯特赖亚的母亲
  - Type: `parentOf`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.25`

- **Zeus → Astraea** — `rel-zeus-parent-astraea`
  - Label EN: father of Astraea in Hesiod's account
  - Label zh-Hans: 赫西俄德说法中阿斯特赖亚的父亲
  - Type: `parentOf`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.25`


### 3.6.6 Sources and Further Reading

The page source list is the union of `mythology.sourceRefs`, editorial `sourceRefs`, stick-figure refs, every star’s `sourceRefs`, and `iau-constellations`. This yields **7 sources**.

| ID | Type | Author | Title | URL | Verification |
|---|---|---|---|---|---|
| `aratus-phaenomena` | `primary` | Aratus | Phaenomena | https://www.theoi.com/Text/AratusPhaenomena.html | `primary-source-retrieved` |
| `dcf21-iau-lines` | `dataset` | Dominic Ford | Constellation stick figures (IAU set) | https://github.com/dcf21/constellation-stick-figures | `dataset-verified-hash` |
| `hyg-v44` | `dataset` | HYG Database project (astronexus) | HYG Database v4.4 | https://codeberg.org/astronexus/hyg | `dataset-verified-hash` |
| `hyginus-astr-2.25` | `primary` | Hyginus | De Astronomia | https://www.thelatinlibrary.com/hyginus/hyginus2.shtml | `primary-source-retrieved` |
| `hyginus-astr-2.26` | `primary` | Hyginus | De Astronomia | https://www.thelatinlibrary.com/hyginus/hyginus2.shtml | `primary-source-retrieved` |
| `iau-constellations` | `reference` | International Astronomical Union | The Constellations | https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx | `reference-retrieved` |
| `theoi-star-myths` | `secondary` | Aaron J. Atsma | Star Myths | https://www.theoi.com/greek-mythology/star-myths.html | `secondary-source-retrieved` |

**Section-to-reference associations recorded in the data**

| Section | Explicit refs |
|---|---|
| Overview | `iau-constellations`, `hyginus-astr-2.25` |
| Astronomy overview | **MISSING / REQUIRES REVIEW** — no dedicated ref field |
| Narrative | `aratus-phaenomena`, `hyginus-astr-2.25`, `theoi-star-myths` |
| Cultural legacy | `iau-constellations`, `aratus-phaenomena`, `theoi-star-myths` |
| Mythology summary | `hyginus-astr-2.25`, `aratus-phaenomena`, `theoi-star-myths` |
| Star chart / catalogue | `hyg-v44` |
| Stick figure | `dcf21-iau-lines` |
| Variants | `virgo-astraea`: `hyginus-astr-2.25`, `aratus-phaenomena`; `virgo-demeter`: `hyginus-astr-2.25`, `theoi-star-myths`; `virgo-tyche`: `hyginus-astr-2.25`, `theoi-star-myths`; `virgo-erigone`: `hyginus-astr-2.25`, `theoi-star-myths`; `virgo-parthenos`: `hyginus-astr-2.25` |
| Characters | `astraea`: `hyginus-astr-2.25`, `hyginus-astr-2.26`, `theoi-star-myths`; `demeter`: `hyginus-astr-2.25`, `theoi-star-myths`; `erigone`: `hyginus-astr-2.25`, `theoi-star-myths`; `icarius`: `hyginus-astr-2.25`, `theoi-star-myths`; `themis`: `hyginus-astr-2.25`; `tyche`: `hyginus-astr-2.25`, `hyginus-astr-2.26`, `theoi-star-myths`; `zeus`: `hyginus-astr-2.20`, `hyginus-astr-2.21`, `hyginus-astr-2.22`, `hyginus-astr-2.24`, `hyginus-astr-2.25`, `hyginus-astr-2.26`, `hyginus-astr-2.27`, `hyginus-astr-2.28`, `hyginus-astr-2.29` |
| Relations | `rel-icarius-parent-erigone`: `hyginus-astr-2.25`, `theoi-star-myths`; `rel-themis-parent-astraea`: `hyginus-astr-2.25`; `rel-zeus-parent-astraea`: `hyginus-astr-2.25` |

**Reference editions shown on every detail page**

- `aratus-phaenomena-kidd` — Aratus, *Phaenomena*, ed. Douglas Kidd (Cambridge University Press, 1997); 608 pp.; ISBN 0 521 58230 X; status `bibliographic-metadata-verified`. Local path: `references/Aratus Phaenomena (Douglas Kidd (editor, translator etc.) (z-library.sk, 1lib.sk, z-lib.sk).pdf`. Rights: Modern critical edition, translation and commentary; copyright Cambridge University Press. Not reproduced or quoted in the site.
- `hyginus-astr-vire-1992` — Hyginus, *De astronomia*, ed. Ghislaine Viré (B. G. Teubner, Stuttgart/Leipzig, 1992); 236 pp.; ISBN 3-519-01438-6; status `bibliographic-metadata-verified`. Local path: `references/De astronomia ed. Ghislaine Viré. Stugardiae et Lipsiae Teubner, 1992. BT ( etc.) (z-library.sk, 1lib.sk, z-lib.sk).pdf`. Rights: Modern critical edition; copyright B. G. Teubner. Not reproduced or quoted in the site.

**Sources present but not explicitly tied to a sentence or claim:** section-level and variant-level refs above are the only structural associations. The source register’s `usedFor` fields are broad topic labels; they are not sentence-level evidence maps.

### 3.6.7 Editorial Review Checklist

#### A. Content structure
- All seven rendered detail-page sections are present: Overview, Star chart, Astronomy, Mythology, Cultural legacy, Related characters, and Sources (six requested content categories plus the separate focused Star chart).
- The editorial JSON contains all four prose fields in both languages (`overview`, `astronomyOverview`, `narrative`, `culturalLegacy`).
- Star inventory: 14 rows; 14 vertices; 14 segments. Character associations: 7; relations: 3; variants: 5.
- **MISSING:** All star proper-name Chinese fields are `null` (`nameStatus: zh-Hans-pending`). The page falls back to English names.
- **INCOMPLETE TRANSLATION:** Chinese star names are absent; this is not a completed Chinese localization. Character, relation and variant Chinese are present but remain archive draft.
- **REQUIRES REVIEW:** the `astronomyOverview` prose has no dedicated source-ref field; the page relies on the generic editorial `sourceRefs` and data records.
- **REQUIRES REVIEW:** `review.images` is `missing` and `assets` is `[]` despite the project illustration integration; this audit does not change those records.
#### B. Repetition
- The Astraea/Justice identification and the alternative Demeter/Tyche/Erigone/Parthenos list recur in overview, narrative, legacy, summary and five variants.
- The scales/Libra connection appears in legacy, narrative and the Libra material; cross-page repetition should be coordinated.
#### C. English writing
- The page uses "Maiden", "Virgin" and "Justice" for related but not identical concepts; editorial terminology should be made consistent where the source permits.
- "Astraea" and "Astraeus" are distinct names and should be checked for accidental confusion.
- Theoi and Aratus source-summary conventions vary.
#### D. Chinese translation
- Chinese astronomy leaves Spica in English; the star table names are also English.
- Chinese uses 阿斯特赖亚/阿斯特赖俄斯, 得墨忒耳, 堤喀, 厄里戈涅, 帕耳忒诺斯; the glossary should confirm all preferred forms.
#### E. Research accuracy and source status
- Five identifications are marked as alternatives, but summary and variants are not equally sourced; Aratus and Hyginus attributions need line-level verification.
- The assertion that the scales were read as Justice’s balance and as the scorpion’s claws needs cross-checking against Hyginus 2.25/2.26 and Aratus.
- Section-level refs present: overview `iau-constellations`, `hyginus-astr-2.25`; narrative `aratus-phaenomena`, `hyginus-astr-2.25`, `theoi-star-myths`; legacy `iau-constellations`, `aratus-phaenomena`, `theoi-star-myths`.
- Variants marked `secondary-source`: `virgo-demeter`, `virgo-tyche`, `virgo-erigone`.
- Character records: 7; all have bilingual names/epithets/summaries and source refs, but reviewStatus/translationStatus are archive draft. Relations: 3; all have source refs, but reviewStatus/translationStatus are draft.


---

## 3.7 Libra — 天秤座 (`/constellations/libra`)

### 3.7.1 Overview and page identity

- **Canonical ID:** `libra`
- **Slug:** `libra`
- **Route:** `/constellations/libra`
- **Traditional zodiac order:** 7
- **Type:** `zodiac`
- **IAU name:** Libra (天秤座)
- **Genitive:** Librae
- **Abbreviation:** Lib
- **English epithet:** The Scales
- **Page header chip values:** order 07; abbreviation Lib; 1327 HYG stars; 6 segments
- **Profile review status:** status `draft`, astronomy `verified-against-hyg-v4.4`, stick figure `verified-against-dcf21-iau`, mythology `draft`, translation `draft`, images `missing`
- **Editorial review status:** `revised-unreviewed`
- **Editorial translation status:** `revised`
- **Normalized mythology translation status:** `draft`


**Page heading / subtitle context**

- English primary name: Libra
- Chinese primary name: 天秤座
- English epithet / subtitle: The Scales
- Latin name / genitive / abbreviation: Libra / Librae / Lib
- Overview badge: `revised-unreviewed`; translation badge: `revised`

**Overview — English original**

> Libra is the Scales, a small zodiac constellation between Virgo and Scorpius. Ancient sources often treat it as the scorpion’s claws, while later tradition identifies it with the scales of Justice or Fortune.

**Overview — Simplified Chinese original**

> 天秤座是位于处女座与天蝎座之间的小型黄道星座。古代材料常把它看作天蝎的螯，后来的传统则把它认作正义或命运的秤。

**Overview source refs:** `iau-constellations`, `hyginus-astr-2.26`

### 3.7.2 Astronomy

**Editorial astronomy overview — English original**

> Libra is a small southern zodiac constellation; its six-vertex figure is the Scales. Zubeneschamali (magnitude 2.61) is the brightest star. HYG lists 1,327 stars in the region, 49 brighter than magnitude 6.

**Editorial astronomy overview — Simplified Chinese original**

> 天秤座是位于南天的小型黄道星座，其六顶点图形为“秤”。最亮星 Zubeneschamali 的视星等为 2.61。HYG 在该天区收录 1,327 颗恒星，其中 49 颗亮于 6 等。

**Rendered page facts and numerical data**

- HYG star count: 1327 (49 brighter than magnitude 6)
- Brightest star HIP: 74785
- Brightest star record: Zubeneschamali / magnitude 2.61
- Stick-figure vertices: 6; segments: 6
- Map centre: RA 15.3361 h; Dec -20.631°; epoch J2000.0; derived from `stickFigureVertices`; RA wrap `False`
- Stick-figure span: 22.5° (radius 11.27°)
- Apparent area: `None` — page would display `Not included in the current archive`
- Boundary source/geometry: `None` / `None`
- Region data quality: `{"unmatchedHip": [], "fallbackMatches": [], "sentinelDistances": [], "notes": []}`
- Stick-figure source: `dcf21-iau-lines`; licence IDs: GPL-3.0, CC-BY-4.0; epoch: J2000.0
- Stick-figure polylines (HIP): `[[76600, 76470, 76333, 74785, 72622, 76333], [72622, 73714]]`
- Neighbouring-constellation vertices: `[]`

**Star table — all 6 records**

| Name (EN) | Name (zh-Hans) | Designation | HIP | Mag | Spectral | Distance (pc) | RA (h) | Dec (°) | Vertex / role | Source refs | Name status |
|---|---|---|---:|---:|---|---:|---:|---:|---|---|---|
| Zubeneschamali | MISSING | 27Bet Lib | 74785 | 2.61 | B8V | 56.7537 | 15.283449 | -9.382917 | vertex / brightest | `hyg-v44` | zh-Hans-pending |
| Zubenelgenubi | MISSING | 9Alp2Lib | 72622 | 2.75 | A3IV | 23.2396 | 14.847977 | -16.041778 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Brachium | MISSING | 20Sig Lib | 73714 | 3.25 | M3/M4III | 88.4173 | 15.067839 | -25.281965 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 39Ups Lib | MISSING | 39Ups Lib | 76470 | 3.60 | K3III | 68.5871 | 15.617070 | -28.135079 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 40Tau Lib | MISSING | 40Tau Lib | 76600 | 3.66 | B2.5V | 112.4859 | 15.644270 | -29.777754 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Zubenelhakrabi | MISSING | 38Gam Lib | 76333 | 3.91 | K0III | 50.025 | 15.592105 | -14.789537 | vertex / vertex | `hyg-v44` | zh-Hans-pending |

**Page-level astronomy method and limitation copy**

> Location is the centre of the stick-figure vertices, not the centre of an official IAU boundary.
>
> Notable deep-sky objects: No curated deep-sky objects in this phase. The field is intentionally not filled with unverified examples.
>
> Seasonal visibility: Not yet curated. Visibility depends on the observer’s latitude and the date; the archive does not make a seasonal claim without a verified source.

### 3.7.3 Mythology

**Editorial narrative — English original**

> In the earliest surviving celestial descriptions, Libra is not a separate figure but the Claws of Scorpius. Aratus lists the Claws among the zodiac signs, and Hyginus treats them as part of the scorpion’s body. The Roman name Libra, “scales,” reflects a later interpretation rather than the original Greek figure.
>
> The scales were attached to Astraea/Justice or to Tyche/Fortune, giving the sign an object instead of a living creature. The evidence does not show that one reading replaced the other everywhere; a Roman poet may use the scales, while a Greek catalogue still speaks of claws. The constellation’s history is therefore a history of translation and reinterpretation.

**Editorial narrative — Simplified Chinese original**

> 在现存较早的天象描述中，天秤并不是独立形象，而是天蝎的螯。阿拉托斯把“螯”列入黄道诸星座，许癸努斯也把它视为天蝎身体的一部分。罗马名称 Libra（“秤”）反映的是后来的解释，而不是最早的希腊图形。
>
> 这杆秤后来被系在阿斯特赖亚（正义）或堤喀（命运）身上，使这个星座从生物形象变成器物。材料并不支持“一种读法已在所有地方取代另一种”的说法：罗马诗人可以写秤，希腊星表仍可能说螯。天秤座的历史，因此也是翻译与重新解释的历史。

**Narrative source refs:** `aratus-phaenomena`, `hyginus-astr-2.26`, `theoi-star-myths`

**Normalized archive myth summary — English original**

> Libra is the Scales. In Hyginus's chapter on Scorpius, Libra is treated as part of the scorpion's body, its claws, while other traditions call it the scales of Astraea (Justice) or of Tyche (Fortune). The constellation is therefore a good example of how one figure can be interpreted through more than one myth.

**Normalized archive myth summary — Simplified Chinese original**

> 天秤座是“秤”。在许癸努斯关于天蝎座的章节中，天秤被当作天蝎身体的一部分，即它的螯；另有传统称它为阿斯特赖亚（正义）或堤喀（命运）的秤。这个星座因此是同一图形可被多种神话解释的好例子。

**Myth summary source refs:** `hyginus-astr-2.26`, `aratus-phaenomena`, `theoi-star-myths`

**Keywords EN:** scales · Astraea · Tyche · scorpion's claws
**Keywords zh-Hans:** 秤 · 阿斯特赖亚 · 堤喀 · 天蝎之螯
**Character IDs recorded in mythology:** `astraea`, `tyche`, `scorpion`
**Mythology translation status:** `draft`

**Variants and interpretations — 3 entries**

##### The scales of Astraea / 阿斯特赖亚的秤

- **Variant ID:** `libra-scales-astraea`
- **Tradition EN:** Theoi summary of the star myth
- **Tradition zh-Hans:** Theoi 星神话综述
- **Summary EN:** The scales are those of Astraea, the goddess of justice, placed beside Virgo in the sky.
- **Summary zh-Hans:** 这杆秤属于正义女神阿斯特赖亚，被置于天上的处女座旁边。
- **Source refs:** `theoi-star-myths`, `hyginus-astr-2.25`
- **Verification:** `secondary-source`

##### The scales of Tyche / 堤喀的秤

- **Variant ID:** `libra-scales-tyche`
- **Tradition EN:** Theoi summary of the star myth
- **Tradition zh-Hans:** Theoi 星神话综述
- **Summary EN:** Others call the scales those of Tyche, the goddess of fortune, who was also identified with Virgo.
- **Summary zh-Hans:** 另一些人称这杆秤属于命运女神堤喀；堤喀也曾被认作处女座。
- **Source refs:** `theoi-star-myths`, `hyginus-astr-2.25`
- **Verification:** `secondary-source`

##### The claws of the scorpion / 天蝎之螯

- **Variant ID:** `libra-scorpion-claws`
- **Tradition EN:** Hyginus
- **Tradition zh-Hans:** 许癸努斯
- **Summary EN:** Hyginus treats Libra as the claws of Scorpius: the scorpion's body is divided into two signs, and one of them is called Libra.
- **Summary zh-Hans:** 许癸努斯把天秤视为天蝎之螯：天蝎的身体被分为两个星座，其中之一被称为天秤。
- **Source refs:** `hyginus-astr-2.26`, `aratus-phaenomena`
- **Verification:** `primary-source`

**Uncertainties and gaps**

- **EN:** Hyginus's chapter is titled Scorpius and treats Libra as part of that figure; the separate 'scales' tradition is preserved by secondary summaries.
- **zh-Hans:** 许癸努斯本章标题为“天蝎座”，并把天秤视为该图形的一部分；独立的“秤”传统由二手综述保留。

### 3.7.4 Cultural Legacy

**Editorial cultural legacy — English original**

> Libra is unusual among the twelve in being an object rather than a living figure. Hyginus treats it as part of Scorpius—the scorpion's claws—while other traditions identify it as the scales of Astraea or Tyche. The sign Libra is a 30-degree sector, not the constellation region.

**Editorial cultural legacy — Simplified Chinese original**

> 天秤在十二星座中较为特殊：它是一件器物，而不是活物。许癸努斯把它当作天蝎座的一部分——蝎子的螯；另有传统把它认作阿斯特赖亚或堤喀的秤。天秤宫是 30 度区间，并非星座天区。

**Legacy source refs:** `iau-constellations`, `aratus-phaenomena`, `theoi-star-myths`

### 3.7.5 Related Characters

**Characters associated in the page filter (`constellationIds` includes `libra`): 3**

#### Astraea (阿斯特赖亚)

- **ID:** `astraea`
- **Type:** `personification`
- **Epithet EN:** Justice
- **Epithet zh-Hans:** 正义
- **Summary EN:** Personification of justice, identified with Virgo; her scales are associated with Libra in secondary summaries.
- **Summary zh-Hans:** 正义的化身，被认作处女座；在二手综述中，她的秤与天秤座相关。
- **Constellation IDs:** `libra`, `virgo`
- **Source refs:** `hyginus-astr-2.25`, `hyginus-astr-2.26`, `theoi-star-myths`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Scorpion (天蝎)

- **ID:** `scorpion`
- **Type:** `creature`
- **Epithet EN:** The Scorpion
- **Epithet zh-Hans:** 蝎子
- **Summary EN:** The scorpion sent by Gaia against Orion; it killed him and was placed among the stars as Scorpius.
- **Summary zh-Hans:** 盖亚派去对付俄里翁的蝎子；它杀死了俄里翁，并升为天蝎座。
- **Constellation IDs:** `libra`, `scorpius`
- **Source refs:** `hyginus-astr-2.26`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Tyche (堤喀)

- **ID:** `tyche`
- **Type:** `deity`
- **Epithet EN:** Fortune
- **Epithet zh-Hans:** 命运
- **Summary EN:** Personification of fortune; identified with Virgo in one tradition, and her scales are associated with Libra.
- **Summary zh-Hans:** 命运的化身；在一种传统中被认作处女座，她的秤与天秤座相关。
- **Constellation IDs:** `libra`, `virgo`
- **Source refs:** `hyginus-astr-2.25`, `hyginus-astr-2.26`, `theoi-star-myths`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

**Relationships associated with `libra`: 0**

- No character-to-character relationships are recorded for this constellation in the archive.

### 3.7.6 Sources and Further Reading

The page source list is the union of `mythology.sourceRefs`, editorial `sourceRefs`, stick-figure refs, every star’s `sourceRefs`, and `iau-constellations`. This yields **6 sources**.

| ID | Type | Author | Title | URL | Verification |
|---|---|---|---|---|---|
| `aratus-phaenomena` | `primary` | Aratus | Phaenomena | https://www.theoi.com/Text/AratusPhaenomena.html | `primary-source-retrieved` |
| `dcf21-iau-lines` | `dataset` | Dominic Ford | Constellation stick figures (IAU set) | https://github.com/dcf21/constellation-stick-figures | `dataset-verified-hash` |
| `hyg-v44` | `dataset` | HYG Database project (astronexus) | HYG Database v4.4 | https://codeberg.org/astronexus/hyg | `dataset-verified-hash` |
| `hyginus-astr-2.26` | `primary` | Hyginus | De Astronomia | https://www.thelatinlibrary.com/hyginus/hyginus2.shtml | `primary-source-retrieved` |
| `iau-constellations` | `reference` | International Astronomical Union | The Constellations | https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx | `reference-retrieved` |
| `theoi-star-myths` | `secondary` | Aaron J. Atsma | Star Myths | https://www.theoi.com/greek-mythology/star-myths.html | `secondary-source-retrieved` |

**Section-to-reference associations recorded in the data**

| Section | Explicit refs |
|---|---|
| Overview | `iau-constellations`, `hyginus-astr-2.26` |
| Astronomy overview | **MISSING / REQUIRES REVIEW** — no dedicated ref field |
| Narrative | `aratus-phaenomena`, `hyginus-astr-2.26`, `theoi-star-myths` |
| Cultural legacy | `iau-constellations`, `aratus-phaenomena`, `theoi-star-myths` |
| Mythology summary | `hyginus-astr-2.26`, `aratus-phaenomena`, `theoi-star-myths` |
| Star chart / catalogue | `hyg-v44` |
| Stick figure | `dcf21-iau-lines` |
| Variants | `libra-scales-astraea`: `theoi-star-myths`, `hyginus-astr-2.25`; `libra-scales-tyche`: `theoi-star-myths`, `hyginus-astr-2.25`; `libra-scorpion-claws`: `hyginus-astr-2.26`, `aratus-phaenomena` |
| Characters | `astraea`: `hyginus-astr-2.25`, `hyginus-astr-2.26`, `theoi-star-myths`; `scorpion`: `hyginus-astr-2.26`; `tyche`: `hyginus-astr-2.25`, `hyginus-astr-2.26`, `theoi-star-myths` |
| Relations | No relations recorded |

**Reference editions shown on every detail page**

- `aratus-phaenomena-kidd` — Aratus, *Phaenomena*, ed. Douglas Kidd (Cambridge University Press, 1997); 608 pp.; ISBN 0 521 58230 X; status `bibliographic-metadata-verified`. Local path: `references/Aratus Phaenomena (Douglas Kidd (editor, translator etc.) (z-library.sk, 1lib.sk, z-lib.sk).pdf`. Rights: Modern critical edition, translation and commentary; copyright Cambridge University Press. Not reproduced or quoted in the site.
- `hyginus-astr-vire-1992` — Hyginus, *De astronomia*, ed. Ghislaine Viré (B. G. Teubner, Stuttgart/Leipzig, 1992); 236 pp.; ISBN 3-519-01438-6; status `bibliographic-metadata-verified`. Local path: `references/De astronomia ed. Ghislaine Viré. Stugardiae et Lipsiae Teubner, 1992. BT ( etc.) (z-library.sk, 1lib.sk, z-lib.sk).pdf`. Rights: Modern critical edition; copyright B. G. Teubner. Not reproduced or quoted in the site.

**Sources present but not explicitly tied to a sentence or claim:** section-level and variant-level refs above are the only structural associations. The source register’s `usedFor` fields are broad topic labels; they are not sentence-level evidence maps.

### 3.7.7 Editorial Review Checklist

#### A. Content structure
- All seven rendered detail-page sections are present: Overview, Star chart, Astronomy, Mythology, Cultural legacy, Related characters, and Sources (six requested content categories plus the separate focused Star chart).
- The editorial JSON contains all four prose fields in both languages (`overview`, `astronomyOverview`, `narrative`, `culturalLegacy`).
- Star inventory: 6 rows; 6 vertices; 6 segments. Character associations: 3; relations: 0; variants: 3.
- **MISSING:** All star proper-name Chinese fields are `null` (`nameStatus: zh-Hans-pending`). The page falls back to English names.
- **INCOMPLETE TRANSLATION:** Chinese star names are absent; this is not a completed Chinese localization. Character, relation and variant Chinese are present but remain archive draft.
- **REQUIRES REVIEW:** the `astronomyOverview` prose has no dedicated source-ref field; the page relies on the generic editorial `sourceRefs` and data records.
- **REQUIRES REVIEW:** `review.images` is `missing` and `assets` is `[]` despite the project illustration integration; this audit does not change those records.
#### B. Repetition
- The "scales vs scorpion’s claws" argument is repeated in overview, narrative, legacy and three variants.
- The Astraea/Tyche scale identifications recur in narrative, legacy, summary and variants.
#### C. English writing
- "Claws" is capitalized in some passages and lowercase in others; the convention should be checked.
- “Libra is the Scales” and “scales of Justice or Fortune” use slightly different conceptual capitalization.
- Theoi is used as an informal summary attribution.
#### D. Chinese translation
- The Chinese alternates 天秤 and 秤; this may be intentional for constellation vs object, but should be checked.
- Chinese astronomy leaves Zubeneschamali in English; all star names remain English.
- Theoi remains untranslated.
#### E. Research accuracy and source status
- The claim that Aratus calls the Claws a zodiac sign and Hyginus treats them as part of Scorpius requires careful source distinction.
- The secondary-only scale variants need verification against the cited Hyginus/Aratus record and Theoi summary.
- No character-to-character relationships are recorded for Libra; this is a declared gap, not necessarily an error.
- Section-level refs present: overview `iau-constellations`, `hyginus-astr-2.26`; narrative `aratus-phaenomena`, `hyginus-astr-2.26`, `theoi-star-myths`; legacy `iau-constellations`, `aratus-phaenomena`, `theoi-star-myths`.
- Variants marked `secondary-source`: `libra-scales-astraea`, `libra-scales-tyche`.
- Character records: 3; all have bilingual names/epithets/summaries and source refs, but reviewStatus/translationStatus are archive draft. Relations: 0; all have source refs, but reviewStatus/translationStatus are draft.


---

## 3.8 Scorpius — 天蝎座 (`/constellations/scorpius`)

### 3.8.1 Overview and page identity

- **Canonical ID:** `scorpius`
- **Slug:** `scorpius`
- **Route:** `/constellations/scorpius`
- **Traditional zodiac order:** 8
- **Type:** `zodiac`
- **IAU name:** Scorpius (天蝎座)
- **Genitive:** Scorpii
- **Abbreviation:** Sco
- **English epithet:** The Scorpion
- **Page header chip values:** order 08; abbreviation Sco; 1722 HYG stars; 17 segments
- **Profile review status:** status `draft`, astronomy `verified-against-hyg-v4.4`, stick figure `verified-against-dcf21-iau`, mythology `draft`, translation `draft`, images `missing`
- **Editorial review status:** `revised-unreviewed`
- **Editorial translation status:** `revised`
- **Normalized mythology translation status:** `draft`


**Page heading / subtitle context**

- English primary name: Scorpius
- Chinese primary name: 天蝎座
- English epithet / subtitle: The Scorpion
- Latin name / genitive / abbreviation: Scorpius / Scorpii / Sco
- Overview badge: `revised-unreviewed`; translation badge: `revised`

**Overview — English original**

> Scorpius is the Scorpion, a large southern zodiac constellation whose bright star Antares marks the creature’s heart. Its myth is bound to Orion, whose rising and setting are opposed to the scorpion’s.

**Overview — Simplified Chinese original**

> 天蝎座是位于南天的大型黄道星座，亮星心宿二（Antares）位于蝎子的心脏位置。它的神话与俄里翁相连，两者的升落彼此相对。

**Overview source refs:** `iau-constellations`, `hyginus-astr-2.26`

### 3.8.2 Astronomy

**Editorial astronomy overview — English original**

> Scorpius is a large southern zodiac constellation; its 18-vertex figure includes Antares. Antares (magnitude 1.06) is the brightest star. HYG lists 1,722 stars in the region, 103 brighter than magnitude 6.

**Editorial astronomy overview — Simplified Chinese original**

> 天蝎座是位于南天的大型黄道星座，其 18 顶点连线包含 Antares。最亮星 Antares 的视星等为 1.06。HYG 在该天区收录 1,722 颗恒星，其中 103 颗亮于 6 等。

**Rendered page facts and numerical data**

- HYG star count: 1722 (103 brighter than magnitude 6)
- Brightest star HIP: 80763
- Brightest star record: Antares / magnitude 1.06
- Stick-figure vertices: 18; segments: 17
- Map centre: RA 16.8135 h; Dec -33.128°; epoch J2000.0; derived from `stickFigureVertices`; RA wrap `False`
- Stick-figure span: 32.9° (radius 16.46°)
- Apparent area: `None` — page would display `Not included in the current archive`
- Boundary source/geometry: `None` / `None`
- Region data quality: `{"unmatchedHip": [], "fallbackMatches": [], "sentinelDistances": [], "notes": []}`
- Stick-figure source: `dcf21-iau-lines`; licence IDs: GPL-3.0, CC-BY-4.0; epoch: J2000.0
- Stick-figure polylines (HIP): `[[87261, 85927, 85696, 86670, 87073, 86228, 84143, 82729, 82514, 82396, 81266, 80763, 80112, 78401, 78820, 79374], [78401, 78265, 78104]]`
- Neighbouring-constellation vertices: `[]`

**Star table — all 18 records**

| Name (EN) | Name (zh-Hans) | Designation | HIP | Mag | Spectral | Distance (pc) | RA (h) | Dec (°) | Vertex / role | Source refs | Name status |
|---|---|---|---:|---:|---|---:|---:|---:|---|---|---|
| Antares | MISSING | 21Alp Sco | 80763 | 1.06 | M1Ib + B2.5V | 169.7793 | 16.490128 | -26.432002 | vertex / brightest | `hyg-v44` | zh-Hans-pending |
| Shaula | MISSING | 35Lam Sco | 85927 | 1.62 | B1.5IV+... | 175.1313 | 17.560145 | -37.103821 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Sargas | MISSING | The Sco | 86228 | 1.86 | F1II | 92.081 | 17.621980 | -42.997824 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Dschubba | MISSING | 7Del Sco | 78401 | 2.29 | B0.2IV | 150.6024 | 16.005557 | -22.621710 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Larawag | MISSING | 26Eps Sco | 82396 | 2.29 | K2IIIb | 19.5351 | 16.836080 | -34.293232 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Kap Sco | MISSING | Kap Sco | 86670 | 2.39 | B1.5III | 148.1481 | 17.708132 | -39.029983 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Acrab | MISSING | 8Bet1Sco | 78820 | 2.56 | B0.5V | 123.9157 | 16.090620 | -19.805453 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Lesath | MISSING | 34Ups Sco | 85696 | 2.70 | B2IV | 176.6784 | 17.512732 | -37.295811 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Paikauhale | MISSING | 23Tau Sco | 81266 | 2.82 | B0V | 145.3488 | 16.598043 | -28.216016 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Fang | MISSING | 6Pi Sco | 78265 | 2.89 | B1V + B2V | 179.5332 | 15.980865 | -26.114105 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Alniyat | MISSING | 20Sig Sco | 80112 | 2.90 | B1III | 213.6752 | 16.353143 | -25.592796 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Iot1Sco | MISSING | Iot1Sco | 87073 | 2.99 | F3Ia | 591.716 | 17.793078 | -40.126997 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Xamidimura | MISSING | Mu 1Sco | 82514 | 3.00 | B1.5IV + B | 153.6098 | 16.864509 | -38.047380 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Fuyue | MISSING | MISSING | 87261 | 3.19 | K0/K1III | 38.5802 | 17.830965 | -37.043304 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Eta Sco | MISSING | Eta Sco | 84143 | 3.32 | F3p | 22.5276 | 17.202552 | -43.239189 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Zet2Sco | MISSING | Zet2Sco | 82729 | 3.62 | K4III | 40.568 | 16.909731 | -42.361313 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Iklil | MISSING | 5Rho Sco | 78104 | 3.87 | B2IV/V | 144.7178 | 15.948077 | -29.214073 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Jabbah | MISSING | 14Nu Sco | 79374 | 4.00 | B2IV | 145.3488 | 16.199926 | -19.460708 | vertex / vertex | `hyg-v44` | zh-Hans-pending |

**Page-level astronomy method and limitation copy**

> Location is the centre of the stick-figure vertices, not the centre of an official IAU boundary.
>
> Notable deep-sky objects: No curated deep-sky objects in this phase. The field is intentionally not filled with unverified examples.
>
> Seasonal visibility: Not yet curated. Visibility depends on the observer’s latitude and the date; the archive does not make a seasonal claim without a verified source.

### 3.8.3 Mythology

**Editorial narrative — English original**

> Orion’s boast that he could kill every beast brought the scorpion against him. Earth sent the creature, it killed Orion, and Zeus placed both in the sky. Their rising and setting are opposed, so Orion flees as the scorpion appears.
>
> Aratus turns this opposition into a visible seasonal sign and describes Orion’s flight; Hyginus makes the scorpion the instrument of death and adds Artemis’s request that Orion be honored. The details of Orion’s parentage and death vary, but the antagonism between the two figures is stable.

**Editorial narrative — Simplified Chinese original**

> 俄里翁夸口能杀死一切野兽，蝎子因此被派来对付他。大地女神派出这只生物，蝎子杀死了俄里翁，宙斯随后把两者都置于天空。它们的升落彼此相对：蝎子升起时，俄里翁沉落。
>
> 阿拉托斯把这种对立写成可见的季节标记，并描述俄里翁的逃离；许癸努斯则让蝎子成为致死的工具，还加入阿尔忒弥斯请求为俄里翁争取荣誉的情节。俄里翁的父母与死亡细节在不同版本中有出入，但两个形象之间的敌对关系始终稳定。

**Narrative source refs:** `aratus-phaenomena`, `hyginus-astr-2.26`, `theoi-star-myths`

**Normalized archive myth summary — English original**

> Scorpius is the scorpion sent by Earth (Gaia) to kill Orion after he boasted that he could kill every creature. Zeus placed both Orion and the scorpion among the stars, and their rising and setting are opposed. Artemis, who favored Orion, asked Zeus to honor him as well. Hyginus also notes that Libra was regarded as part of the scorpion.

**Normalized archive myth summary — Simplified Chinese original**

> 天蝎座是大地女神盖亚派去杀死俄里翁的蝎子。俄里翁夸口能杀死一切生物，盖亚便派蝎子将他杀死。宙斯把俄里翁与蝎子都置于群星，并让它们的升落彼此相对。偏爱俄里翁的阿尔忒弥斯也请求宙斯给予他同样的荣誉。许癸努斯还指出，天秤座曾被看作天蝎的一部分。

**Myth summary source refs:** `hyginus-astr-2.26`, `aratus-phaenomena`, `theoi-star-myths`

**Keywords EN:** Orion · Gaia · Artemis · scorpion · catasterism
**Keywords zh-Hans:** 俄里翁 · 盖亚 · 阿尔忒弥斯 · 蝎子 · 升天
**Character IDs recorded in mythology:** `scorpion`, `orion`, `gaia`, `zeus`, `artemis`
**Mythology translation status:** `draft`

**Variants and interpretations — 3 entries**

##### The scorpion of Gaia / 盖亚的蝎子

- **Variant ID:** `scorpius-gaia`
- **Tradition EN:** Hyginus
- **Tradition zh-Hans:** 许癸努斯
- **Summary EN:** Orion boasted to Artemis and Leto that he could kill every creature born of the earth. Earth sent a scorpion, which killed him; Zeus admired both and placed them among the stars.
- **Summary zh-Hans:** 俄里翁向阿尔忒弥斯与勒托夸口，说自己能杀死大地上生出的一切生物。大地派出一只蝎子将他杀死；宙斯赞叹两者，把它们都置于群星。
- **Source refs:** `hyginus-astr-2.26`
- **Verification:** `primary-source`

##### Orion and the scorpion in the sky / 天上的俄里翁与蝎子

- **Variant ID:** `scorpius-orion-catasterism`
- **Tradition EN:** Hyginus
- **Tradition zh-Hans:** 许癸努斯
- **Summary EN:** Artemis asked Zeus to grant Orion the same honor that Earth had received for the scorpion. The two were arranged so that Orion sets as the scorpion rises.
- **Summary zh-Hans:** 阿尔忒弥斯请求宙斯赐予俄里翁与蝎子同等的荣誉。两者被安排成：蝎子升起时，俄里翁沉落。
- **Source refs:** `hyginus-astr-2.26`, `aratus-phaenomena`
- **Verification:** `primary-source`

##### Libra as the scorpion's claws / 天秤作为天蝎之螯

- **Variant ID:** `scorpius-libra-claws`
- **Tradition EN:** Hyginus
- **Tradition zh-Hans:** 许癸努斯
- **Summary EN:** Because the scorpion's body was divided into two signs, one part was called Libra by the Romans.
- **Summary zh-Hans:** 由于天蝎的身体被分为两个星座，其中一部分被罗马人称为天秤。
- **Source refs:** `hyginus-astr-2.26`
- **Verification:** `primary-source`

**Uncertainties and gaps**

- **EN:** The chapter's main etiological point is the opposite rising and setting of Orion and Scorpius; the identity of the scorpion's sender is Earth/Gaia in this version.
- **zh-Hans:** 本章的主要成因解释是俄里翁与天蝎的升落相对；在这一版本中，派遣蝎子的是大地女神盖亚。

### 3.8.4 Cultural Legacy

**Editorial cultural legacy — English original**

> The scorpion is set opposite Orion in the sky, and Hyginus makes that opposition part of the catasterism story: Orion sets as the scorpion rises. The figure's cultural force comes from this seasonal antagonism as much as from its shape.

**Editorial cultural legacy — Simplified Chinese original**

> 天蝎与俄里翁在天上彼此相对，许癸努斯把这种相对关系写进了升天故事：蝎子升起时，俄里翁沉落。这个形象的文化力量，既来自它的形状，也来自这种季节性的敌对关系。

**Legacy source refs:** `iau-constellations`, `aratus-phaenomena`, `theoi-star-myths`

### 3.8.5 Related Characters

**Characters associated in the page filter (`constellationIds` includes `scorpius`): 5**

#### Artemis (阿尔忒弥斯)

- **ID:** `artemis`
- **Type:** `deity`
- **Epithet EN:** Lady of the Hunt
- **Epithet zh-Hans:** 狩猎女神
- **Summary EN:** Olympian goddess of the hunt; she favored Orion and asked Zeus to give him a place among the stars.
- **Summary zh-Hans:** 奥林匹斯狩猎女神；她偏爱俄里翁，并请求宙斯让他在群星中占有一席之地。
- **Constellation IDs:** `scorpius`
- **Source refs:** `hyginus-astr-2.26`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Gaia (盖亚)

- **ID:** `gaia`
- **Type:** `deity`
- **Epithet EN:** Earth
- **Epithet zh-Hans:** 大地
- **Summary EN:** Earth goddess who sent the scorpion against Orion after his boast.
- **Summary zh-Hans:** 大地女神；在俄里翁夸口之后派蝎子去对付他。
- **Constellation IDs:** `scorpius`
- **Source refs:** `hyginus-astr-2.26`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Orion (俄里翁)

- **ID:** `orion`
- **Type:** `hero`
- **Epithet EN:** The Hunter
- **Epithet zh-Hans:** 猎人
- **Summary EN:** Hunter and giant who pursued the Pleiades and was killed by the scorpion sent by Gaia; both were placed among the stars.
- **Summary zh-Hans:** 猎人与巨人；他追逐普勒阿得斯姊妹，后被盖亚派出的蝎子杀死；两者都被置于群星。
- **Constellation IDs:** `scorpius`, `taurus`
- **Source refs:** `hyginus-astr-2.21`, `hyginus-astr-2.26`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Scorpion (天蝎)

- **ID:** `scorpion`
- **Type:** `creature`
- **Epithet EN:** The Scorpion
- **Epithet zh-Hans:** 蝎子
- **Summary EN:** The scorpion sent by Gaia against Orion; it killed him and was placed among the stars as Scorpius.
- **Summary zh-Hans:** 盖亚派去对付俄里翁的蝎子；它杀死了俄里翁，并升为天蝎座。
- **Constellation IDs:** `libra`, `scorpius`
- **Source refs:** `hyginus-astr-2.26`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Zeus (宙斯)

- **ID:** `zeus`
- **Type:** `deity`
- **Epithet EN:** King of the Gods
- **Epithet zh-Hans:** 众神之王
- **Summary EN:** King of the gods; he catasterizes several figures and carries off Europa and Ganymede in the myths of Taurus and Aquarius.
- **Summary zh-Hans:** 众神之王；在金牛座与水瓶座神话中，他把欧罗巴与伽倪墨得斯带走，并让多个形象升上星空。
- **Constellation IDs:** `aquarius`, `capricornus`, `gemini`, `leo`, `sagittarius`, `scorpius`, `taurus`, `virgo`
- **Source refs:** `hyginus-astr-2.20`, `hyginus-astr-2.21`, `hyginus-astr-2.22`, `hyginus-astr-2.24`, `hyginus-astr-2.25`, `hyginus-astr-2.26`, `hyginus-astr-2.27`, `hyginus-astr-2.28`, `hyginus-astr-2.29`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

**Relationships associated with `scorpius`: 5**

- **Artemis → Orion** — `rel-artemis-requested-orion`
  - Label EN: asked Zeus to honor Orion
  - Label zh-Hans: 请求宙斯给予俄里翁荣誉
  - Type: `requestedCatasterism`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.26`

- **Gaia → Scorpion** — `rel-gaia-sent-scorpion`
  - Label EN: sent the scorpion against Orion
  - Label zh-Hans: 派蝎子去对付俄里翁
  - Type: `sent`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.26`

- **Scorpion → Orion** — `rel-scorpion-killed-orion`
  - Label EN: killed Orion
  - Label zh-Hans: 杀死俄里翁
  - Type: `killed`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.26`

- **Zeus → Orion** — `rel-zeus-catasterize-orion`
  - Label EN: placed Orion among the stars
  - Label zh-Hans: 把俄里翁置于群星
  - Type: `catasterized`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.26`

- **Zeus → Scorpion** — `rel-zeus-catasterize-scorpion`
  - Label EN: placed the scorpion among the stars
  - Label zh-Hans: 把蝎子置于群星
  - Type: `catasterized`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.26`


### 3.8.6 Sources and Further Reading

The page source list is the union of `mythology.sourceRefs`, editorial `sourceRefs`, stick-figure refs, every star’s `sourceRefs`, and `iau-constellations`. This yields **6 sources**.

| ID | Type | Author | Title | URL | Verification |
|---|---|---|---|---|---|
| `aratus-phaenomena` | `primary` | Aratus | Phaenomena | https://www.theoi.com/Text/AratusPhaenomena.html | `primary-source-retrieved` |
| `dcf21-iau-lines` | `dataset` | Dominic Ford | Constellation stick figures (IAU set) | https://github.com/dcf21/constellation-stick-figures | `dataset-verified-hash` |
| `hyg-v44` | `dataset` | HYG Database project (astronexus) | HYG Database v4.4 | https://codeberg.org/astronexus/hyg | `dataset-verified-hash` |
| `hyginus-astr-2.26` | `primary` | Hyginus | De Astronomia | https://www.thelatinlibrary.com/hyginus/hyginus2.shtml | `primary-source-retrieved` |
| `iau-constellations` | `reference` | International Astronomical Union | The Constellations | https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx | `reference-retrieved` |
| `theoi-star-myths` | `secondary` | Aaron J. Atsma | Star Myths | https://www.theoi.com/greek-mythology/star-myths.html | `secondary-source-retrieved` |

**Section-to-reference associations recorded in the data**

| Section | Explicit refs |
|---|---|
| Overview | `iau-constellations`, `hyginus-astr-2.26` |
| Astronomy overview | **MISSING / REQUIRES REVIEW** — no dedicated ref field |
| Narrative | `aratus-phaenomena`, `hyginus-astr-2.26`, `theoi-star-myths` |
| Cultural legacy | `iau-constellations`, `aratus-phaenomena`, `theoi-star-myths` |
| Mythology summary | `hyginus-astr-2.26`, `aratus-phaenomena`, `theoi-star-myths` |
| Star chart / catalogue | `hyg-v44` |
| Stick figure | `dcf21-iau-lines` |
| Variants | `scorpius-gaia`: `hyginus-astr-2.26`; `scorpius-orion-catasterism`: `hyginus-astr-2.26`, `aratus-phaenomena`; `scorpius-libra-claws`: `hyginus-astr-2.26` |
| Characters | `artemis`: `hyginus-astr-2.26`; `gaia`: `hyginus-astr-2.26`; `orion`: `hyginus-astr-2.21`, `hyginus-astr-2.26`; `scorpion`: `hyginus-astr-2.26`; `zeus`: `hyginus-astr-2.20`, `hyginus-astr-2.21`, `hyginus-astr-2.22`, `hyginus-astr-2.24`, `hyginus-astr-2.25`, `hyginus-astr-2.26`, `hyginus-astr-2.27`, `hyginus-astr-2.28`, `hyginus-astr-2.29` |
| Relations | `rel-artemis-requested-orion`: `hyginus-astr-2.26`; `rel-gaia-sent-scorpion`: `hyginus-astr-2.26`; `rel-scorpion-killed-orion`: `hyginus-astr-2.26`; `rel-zeus-catasterize-orion`: `hyginus-astr-2.26`; `rel-zeus-catasterize-scorpion`: `hyginus-astr-2.26` |

**Reference editions shown on every detail page**

- `aratus-phaenomena-kidd` — Aratus, *Phaenomena*, ed. Douglas Kidd (Cambridge University Press, 1997); 608 pp.; ISBN 0 521 58230 X; status `bibliographic-metadata-verified`. Local path: `references/Aratus Phaenomena (Douglas Kidd (editor, translator etc.) (z-library.sk, 1lib.sk, z-lib.sk).pdf`. Rights: Modern critical edition, translation and commentary; copyright Cambridge University Press. Not reproduced or quoted in the site.
- `hyginus-astr-vire-1992` — Hyginus, *De astronomia*, ed. Ghislaine Viré (B. G. Teubner, Stuttgart/Leipzig, 1992); 236 pp.; ISBN 3-519-01438-6; status `bibliographic-metadata-verified`. Local path: `references/De astronomia ed. Ghislaine Viré. Stugardiae et Lipsiae Teubner, 1992. BT ( etc.) (z-library.sk, 1lib.sk, z-lib.sk).pdf`. Rights: Modern critical edition; copyright B. G. Teubner. Not reproduced or quoted in the site.

**Sources present but not explicitly tied to a sentence or claim:** section-level and variant-level refs above are the only structural associations. The source register’s `usedFor` fields are broad topic labels; they are not sentence-level evidence maps.

### 3.8.7 Editorial Review Checklist

#### A. Content structure
- All seven rendered detail-page sections are present: Overview, Star chart, Astronomy, Mythology, Cultural legacy, Related characters, and Sources (six requested content categories plus the separate focused Star chart).
- The editorial JSON contains all four prose fields in both languages (`overview`, `astronomyOverview`, `narrative`, `culturalLegacy`).
- Star inventory: 18 rows; 18 vertices; 17 segments. Character associations: 5; relations: 5; variants: 3.
- **MISSING:** All star proper-name Chinese fields are `null` (`nameStatus: zh-Hans-pending`). The page falls back to English names.
- **INCOMPLETE TRANSLATION:** Chinese star names are absent; this is not a completed Chinese localization. Character, relation and variant Chinese are present but remain archive draft.
- **REQUIRES REVIEW:** the `astronomyOverview` prose has no dedicated source-ref field; the page relies on the generic editorial `sourceRefs` and data records.
- **REQUIRES REVIEW:** `review.images` is `missing` and `assets` is `[]` despite the project illustration integration; this audit does not change those records.
#### B. Repetition
- The Orion–scorpion opposition is repeated in overview, narrative, legacy, summary and all variants.
- The Libra-as-claws material repeats the Libra page and appears in a Scorpius variant; cross-page coordination is needed.
#### C. English writing
- The archive uses "Earth", "Earth/Gaia" and "Gaia" for the same sender; standardize only after source review.
- "Scorpius" is canonical, but the image/archive filename uses "Scorpio"; this is a naming convention to preserve/document, not silently change.
#### D. Chinese translation
- Chinese astronomy leaves Antares in English; star names are missing throughout.
- The Chinese uses 盖亚 and 大地女神 for the same figure; the distinction may be contextual but should be reviewed.
- Theoi remains untranslated.
#### E. Research accuracy and source status
- Orion’s parentage and death vary; the page presents one Gaia/Zeus/Artemis synthesis and should distinguish the source strands.
- The claim that Libra was part of the scorpion’s body comes from Hyginus 2.26; coordinate with the Libra review.
- Section-level refs present: overview `iau-constellations`, `hyginus-astr-2.26`; narrative `aratus-phaenomena`, `hyginus-astr-2.26`, `theoi-star-myths`; legacy `iau-constellations`, `aratus-phaenomena`, `theoi-star-myths`.
- Variants marked `secondary-source`: none.
- Character records: 5; all have bilingual names/epithets/summaries and source refs, but reviewStatus/translationStatus are archive draft. Relations: 5; all have source refs, but reviewStatus/translationStatus are draft.


---

## 3.9 Sagittarius — 射手座（人马座） (`/constellations/sagittarius`)

### 3.9.1 Overview and page identity

- **Canonical ID:** `sagittarius`
- **Slug:** `sagittarius`
- **Route:** `/constellations/sagittarius`
- **Traditional zodiac order:** 9
- **Type:** `zodiac`
- **IAU name:** Sagittarius (射手座（人马座）)
- **Genitive:** Sagittarii
- **Abbreviation:** Sgr
- **English epithet:** The Archer
- **Page header chip values:** order 09; abbreviation Sgr; 2503 HYG stars; 13 segments
- **Profile review status:** status `draft`, astronomy `verified-against-hyg-v4.4`, stick figure `verified-against-dcf21-iau`, mythology `draft`, translation `draft`, images `missing`
- **Editorial review status:** `revised-unreviewed`
- **Editorial translation status:** `revised`
- **Normalized mythology translation status:** `draft`


**Page heading / subtitle context**

- English primary name: Sagittarius
- Chinese primary name: 射手座（人马座）
- English epithet / subtitle: The Archer
- Latin name / genitive / abbreviation: Sagittarius / Sagittarii / Sgr
- Overview badge: `revised-unreviewed`; translation badge: `revised`

**Overview — English original**

> Sagittarius is the Archer, a southern zodiac constellation shown as a centaur drawing a bow. Hyginus preserves the identification with Crotus, son of Eupheme, while others call the figure a Centaur.

**Overview — Simplified Chinese original**

> 射手座是位于南天的黄道星座，形象为拉弓的半人马。许癸努斯保留了欧斐墨之子克罗托斯的说法，也有人直接把这位弓箭手认作半人马。

**Overview source refs:** `iau-constellations`, `hyginus-astr-2.27`

### 3.9.2 Astronomy

**Editorial astronomy overview — English original**

> Sagittarius is a southern zodiac constellation; its ten-vertex figure is the Archer. Kaus Australis (magnitude 1.79) is the brightest star. HYG lists 2,503 stars in the region, 116 brighter than magnitude 6.

**Editorial astronomy overview — Simplified Chinese original**

> 射手座是位于南天的黄道星座，其十顶点图形为弓箭手。最亮星 Kaus Australis 的视星等为 1.79。HYG 在该天区收录 2,503 颗恒星，其中 116 颗亮于 6 等。

**Rendered page facts and numerical data**

- HYG star count: 2503 (116 brighter than magnitude 6)
- Brightest star HIP: 90185
- Brightest star record: Kaus Australis / magnitude 1.79
- Stick-figure vertices: 10; segments: 13
- Map centre: RA 18.5709 h; Dec -28.97°; epoch J2000.0; derived from `stickFigureVertices`; RA wrap `False`
- Stick-figure span: 18.3° (radius 9.17°)
- Apparent area: `None` — page would display `Not included in the current archive`
- Boundary source/geometry: `None` / `None`
- Region data quality: `{"unmatchedHip": [], "fallbackMatches": [], "sentinelDistances": [89341], "notes": []}`
- Stick-figure source: `dcf21-iau-lines`; licence IDs: GPL-3.0, CC-BY-4.0; epoch: J2000.0
- Stick-figure polylines (HIP): `[[89341, 90496, 92041, 92855, 93864, 93506, 90185, 88635, 89931, 90496], [93506, 92041, 89931, 90185, 89642]]`
- Neighbouring-constellation vertices: `[]`

**Star table — all 10 records**

| Name (EN) | Name (zh-Hans) | Designation | HIP | Mag | Spectral | Distance (pc) | RA (h) | Dec (°) | Vertex / role | Source refs | Name status |
|---|---|---|---:|---:|---|---:|---:|---:|---|---|---|
| Kaus Australis | MISSING | 20Eps Sgr | 90185 | 1.79 | B9.5III | 43.9367 | 18.402868 | -34.384616 | vertex / brightest | `hyg-v44` | zh-Hans-pending |
| Nunki | MISSING | 34Sig Sgr | 92855 | 2.05 | B2.5V | 69.8324 | 18.921090 | -26.296722 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Ascella | MISSING | 38Zet Sgr | 93506 | 2.60 | A3IV | 27.0416 | 19.043532 | -29.880105 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Kaus Media | MISSING | 19Del Sgr | 89931 | 2.72 | K3III | 106.6098 | 18.349900 | -29.828103 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Kaus Borealis | MISSING | 22Lam Sgr | 90496 | 2.82 | K1IIIb | 23.9693 | 18.466179 | -25.421700 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Alnasl | MISSING | 10Gam2Sgr | 88635 | 2.98 | K0III | 29.7 | 18.096803 | -30.424091 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Eta Sgr | MISSING | Eta Sgr | 89642 | 3.10 | M2III | 44.7427 | 18.293793 | -36.761686 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 27Phi Sgr | MISSING | 27Phi Sgr | 92041 | 3.17 | B8.5III | 73.3676 | 18.760940 | -26.990778 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 40Tau Sgr | MISSING | 40Tau Sgr | 93864 | 3.32 | K1/K2III | 37.2856 | 19.115670 | -27.670423 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Polis | MISSING | 13Mu Sgr | 89341 | 3.84 | B2III: | MISSING (missing-or-dubious) | 18.229392 | -21.058834 | vertex / vertex | `hyg-v44` | zh-Hans-pending |

**Page-level astronomy method and limitation copy**

> Location is the centre of the stick-figure vertices, not the centre of an official IAU boundary.
>
> Notable deep-sky objects: No curated deep-sky objects in this phase. The field is intentionally not filled with unverified examples.
>
> Seasonal visibility: Not yet curated. Visibility depends on the observer’s latitude and the date; the archive does not make a seasonal claim without a verified source.

### 3.9.3 Mythology

**Editorial narrative — English original**

> The Archer is a hybrid figure: a human torso, a horse’s body, a bow, and a satyr-like tail. Hyginus reports that many call him a Centaur but rejects that identification because Centaurs do not use bows; his preferred account makes the figure Crotus, son of Eupheme, the nurse of the Muses.
>
> Crotus was a swift hunter and musician, and the Muses asked Zeus to place him among the stars. The alternative Centaur identification, including Chiron, remains in the tradition but is not Hyginus’s primary version. The mixed form is thus not a mistake but a record of competing readings.

**Editorial narrative — Simplified Chinese original**

> 射手是一个混合形象：人的上身、马的身体、一张弓，以及近似萨提尔的尾巴。许癸努斯说，许多人称他为半人马，但他否定了这一说法，因为半人马并不使用弓箭；他更倾向的解释是，这位弓箭手是缪斯的乳母欧斐墨之子克罗托斯。
>
> 克罗托斯是迅捷的猎手，也擅长音乐，缪斯请求宙斯把他置于群星。包括喀戎在内的半人马异说仍在传统中流传，但并不是许癸努斯的首选版本。于是，这种混合形态不是错误，而是竞争性读法的记录。

**Narrative source refs:** `hyginus-astr-2.27`, `theoi-star-myths`

**Normalized archive myth summary — English original**

> Sagittarius is the Archer. Hyginus reports that many identify him as a Centaur, but others deny this because Centaurs did not use bows. He records the alternative that the figure is Crotus, son of Eupheme, the nurse of the Muses: a swift hunter and musician whom the Muses asked Zeus to place among the stars. His horse legs, arrows and satyr tail each signify an aspect of his skills.

**Normalized archive myth summary — Simplified Chinese original**

> 射手座是弓箭手。许癸努斯记载，许多人认为他是半人马，但也有人否认，因为半人马并不使用弓箭。他记录另一种说法：这个形象是克罗托斯，母亲是缪斯的乳母欧斐墨；克罗托斯是迅捷的猎手和乐师，缪斯请求宙斯把他置于群星。他的马腿、箭和萨提尔式的尾巴分别象征他的技艺。

**Myth summary source refs:** `hyginus-astr-2.27`, `theoi-star-myths`

**Keywords EN:** Crotus · Muses · Centaur · Chiron · archery
**Keywords zh-Hans:** 克罗托斯 · 缪斯 · 半人马 · 喀戎 · 射箭
**Character IDs recorded in mythology:** `crotus`, `eupheme`, `muses`, `zeus`, `chiron`
**Mythology translation status:** `draft`

**Variants and interpretations — 2 entries**

##### Crotus, son of Eupheme / 欧斐墨之子克罗托斯

- **Variant ID:** `sagittarius-crotus`
- **Tradition EN:** Sositheus via Hyginus
- **Tradition zh-Hans:** 索西忒俄斯（经许癸努斯）
- **Summary EN:** Crotus lived on Mount Helicon with the Muses, excelling as a hunter and musician. The Muses asked Zeus to place him among the stars; his horse legs, arrows and satyr tail represent his speed, archery and musical nature.
- **Summary zh-Hans:** 克罗托斯与缪斯同住赫利孔山，既是出色的猎手，也是出色的乐师。缪斯请求宙斯把他置于群星；他的马腿、箭和萨提尔尾巴分别象征他的速度、箭术与音乐天性。
- **Source refs:** `hyginus-astr-2.27`
- **Verification:** `primary-source`

##### The Centaur, and Chiron / 半人马与喀戎

- **Variant ID:** `sagittarius-centaur`
- **Tradition EN:** Common tradition; Chiron in Theoi's summary
- **Tradition zh-Hans:** 通行传统；Theoi 综述中的喀戎
- **Summary EN:** Many called the figure a Centaur, though some objected that Centaurs did not use bows. Theoi's summary associates the archer with Chiron; Hyginus's own preferred account in this chapter is Crotus.
- **Summary zh-Hans:** 许多人称这个形象为半人马，但也有人反驳说半人马并不使用弓箭。Theoi 的综述把这位弓箭手与喀戎联系起来；许癸努斯本章更倾向的说法则是克罗托斯。
- **Source refs:** `hyginus-astr-2.27`, `theoi-star-myths`
- **Verification:** `secondary-source`

**Uncertainties and gaps**

- **EN:** The identification with Chiron is not Hyginus's preferred account; the chapter's Crotus narrative is treated here as the primary version.
- **zh-Hans:** 与喀戎的认同并非许癸努斯的首选说法；本档案把本章的克罗托斯叙事视为主要版本。

### 3.9.4 Cultural Legacy

**Editorial cultural legacy — English original**

> The Archer is identified as a Centaur in one tradition and as Crotus, son of Eupheme, in Hyginus's preferred account. That unresolved double identity is itself part of the constellation's reception: the figure can be read as a composite of equine, human and musical attributes.

**Editorial cultural legacy — Simplified Chinese original**

> 射手在一种传统中被认作半人马，在许癸努斯更倾向的说法中则是欧斐墨之子克罗托斯。这种未定的双重身份本身构成了星座接受史的一部分：这个形象可以读作马、人与音乐技艺的复合体。

**Legacy source refs:** `iau-constellations`, `hyginus-astr-2.27`, `theoi-star-myths`

### 3.9.5 Related Characters

**Characters associated in the page filter (`constellationIds` includes `sagittarius`): 5**

#### Chiron (喀戎)

- **ID:** `chiron`
- **Type:** `centaur`
- **Epithet EN:** The Wise Centaur
- **Epithet zh-Hans:** 智慧的半人马
- **Summary EN:** The wise Centaur associated with Sagittarius in a secondary tradition; Hyginus's preferred account in the chapter is Crotus.
- **Summary zh-Hans:** 与射手座相关的智慧半人马，见于二手传统；许癸努斯本章更倾向的说法是克罗托斯。
- **Constellation IDs:** `sagittarius`
- **Source refs:** `hyginus-astr-2.27`, `theoi-star-myths`
- **Verification:** `secondary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Crotus (克罗托斯)

- **ID:** `crotus`
- **Type:** `hero`
- **Epithet EN:** The Hunter-Musician
- **Epithet zh-Hans:** 猎手乐师
- **Summary EN:** Son of Eupheme, a swift hunter and musician who lived with the Muses on Helicon and was placed among the stars at their request.
- **Summary zh-Hans:** 欧斐墨之子，迅捷的猎手与乐师，与缪斯同住赫利孔山，并应她们的请求升上星空。
- **Constellation IDs:** `sagittarius`
- **Source refs:** `hyginus-astr-2.27`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Eupheme (欧斐墨)

- **ID:** `eupheme`
- **Type:** `nymph`
- **Epithet EN:** Nurse of the Muses
- **Epithet zh-Hans:** 缪斯的乳母
- **Summary EN:** Nurse of the Muses and mother of Crotus, the hunter-musician associated with Sagittarius.
- **Summary zh-Hans:** 缪斯的乳母，也是与射手座相关的猎手乐师克罗托斯之母。
- **Constellation IDs:** `sagittarius`
- **Source refs:** `hyginus-astr-2.27`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Muses (缪斯女神)

- **ID:** `muses`
- **Type:** `group`
- **Epithet EN:** The Nine
- **Epithet zh-Hans:** 九位缪斯
- **Summary EN:** The goddesses of the arts, companions and patrons of Crotus; they asked Zeus to place him among the stars.
- **Summary zh-Hans:** 艺术女神，克罗托斯的同伴与庇护者；她们请求宙斯把他置于群星。
- **Constellation IDs:** `sagittarius`
- **Source refs:** `hyginus-astr-2.27`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Zeus (宙斯)

- **ID:** `zeus`
- **Type:** `deity`
- **Epithet EN:** King of the Gods
- **Epithet zh-Hans:** 众神之王
- **Summary EN:** King of the gods; he catasterizes several figures and carries off Europa and Ganymede in the myths of Taurus and Aquarius.
- **Summary zh-Hans:** 众神之王；在金牛座与水瓶座神话中，他把欧罗巴与伽倪墨得斯带走，并让多个形象升上星空。
- **Constellation IDs:** `aquarius`, `capricornus`, `gemini`, `leo`, `sagittarius`, `scorpius`, `taurus`, `virgo`
- **Source refs:** `hyginus-astr-2.20`, `hyginus-astr-2.21`, `hyginus-astr-2.22`, `hyginus-astr-2.24`, `hyginus-astr-2.25`, `hyginus-astr-2.26`, `hyginus-astr-2.27`, `hyginus-astr-2.28`, `hyginus-astr-2.29`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

**Relationships associated with `sagittarius`: 3**

- **Eupheme → Crotus** — `rel-eupheme-parent-crotus`
  - Label EN: mother of Crotus
  - Label zh-Hans: 克罗托斯的母亲
  - Type: `parentOf`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.27`

- **Muses → Crotus** — `rel-muses-patronize-crotus`
  - Label EN: companions and patrons of Crotus
  - Label zh-Hans: 克罗托斯的同伴与庇护者
  - Type: `patronized`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.27`

- **Zeus → Crotus** — `rel-zeus-catasterize-crotus`
  - Label EN: placed Crotus among the stars at the Muses' request
  - Label zh-Hans: 应缪斯请求把克罗托斯置于群星
  - Type: `catasterized`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.27`


### 3.9.6 Sources and Further Reading

The page source list is the union of `mythology.sourceRefs`, editorial `sourceRefs`, stick-figure refs, every star’s `sourceRefs`, and `iau-constellations`. This yields **5 sources**.

| ID | Type | Author | Title | URL | Verification |
|---|---|---|---|---|---|
| `dcf21-iau-lines` | `dataset` | Dominic Ford | Constellation stick figures (IAU set) | https://github.com/dcf21/constellation-stick-figures | `dataset-verified-hash` |
| `hyg-v44` | `dataset` | HYG Database project (astronexus) | HYG Database v4.4 | https://codeberg.org/astronexus/hyg | `dataset-verified-hash` |
| `hyginus-astr-2.27` | `primary` | Hyginus | De Astronomia | https://www.thelatinlibrary.com/hyginus/hyginus2.shtml | `primary-source-retrieved` |
| `iau-constellations` | `reference` | International Astronomical Union | The Constellations | https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx | `reference-retrieved` |
| `theoi-star-myths` | `secondary` | Aaron J. Atsma | Star Myths | https://www.theoi.com/greek-mythology/star-myths.html | `secondary-source-retrieved` |

**Section-to-reference associations recorded in the data**

| Section | Explicit refs |
|---|---|
| Overview | `iau-constellations`, `hyginus-astr-2.27` |
| Astronomy overview | **MISSING / REQUIRES REVIEW** — no dedicated ref field |
| Narrative | `hyginus-astr-2.27`, `theoi-star-myths` |
| Cultural legacy | `iau-constellations`, `hyginus-astr-2.27`, `theoi-star-myths` |
| Mythology summary | `hyginus-astr-2.27`, `theoi-star-myths` |
| Star chart / catalogue | `hyg-v44` |
| Stick figure | `dcf21-iau-lines` |
| Variants | `sagittarius-crotus`: `hyginus-astr-2.27`; `sagittarius-centaur`: `hyginus-astr-2.27`, `theoi-star-myths` |
| Characters | `chiron`: `hyginus-astr-2.27`, `theoi-star-myths`; `crotus`: `hyginus-astr-2.27`; `eupheme`: `hyginus-astr-2.27`; `muses`: `hyginus-astr-2.27`; `zeus`: `hyginus-astr-2.20`, `hyginus-astr-2.21`, `hyginus-astr-2.22`, `hyginus-astr-2.24`, `hyginus-astr-2.25`, `hyginus-astr-2.26`, `hyginus-astr-2.27`, `hyginus-astr-2.28`, `hyginus-astr-2.29` |
| Relations | `rel-eupheme-parent-crotus`: `hyginus-astr-2.27`; `rel-muses-patronize-crotus`: `hyginus-astr-2.27`; `rel-zeus-catasterize-crotus`: `hyginus-astr-2.27` |

**Reference editions shown on every detail page**

- `aratus-phaenomena-kidd` — Aratus, *Phaenomena*, ed. Douglas Kidd (Cambridge University Press, 1997); 608 pp.; ISBN 0 521 58230 X; status `bibliographic-metadata-verified`. Local path: `references/Aratus Phaenomena (Douglas Kidd (editor, translator etc.) (z-library.sk, 1lib.sk, z-lib.sk).pdf`. Rights: Modern critical edition, translation and commentary; copyright Cambridge University Press. Not reproduced or quoted in the site.
- `hyginus-astr-vire-1992` — Hyginus, *De astronomia*, ed. Ghislaine Viré (B. G. Teubner, Stuttgart/Leipzig, 1992); 236 pp.; ISBN 3-519-01438-6; status `bibliographic-metadata-verified`. Local path: `references/De astronomia ed. Ghislaine Viré. Stugardiae et Lipsiae Teubner, 1992. BT ( etc.) (z-library.sk, 1lib.sk, z-lib.sk).pdf`. Rights: Modern critical edition; copyright B. G. Teubner. Not reproduced or quoted in the site.

**Sources present but not explicitly tied to a sentence or claim:** section-level and variant-level refs above are the only structural associations. The source register’s `usedFor` fields are broad topic labels; they are not sentence-level evidence maps.

### 3.9.7 Editorial Review Checklist

#### A. Content structure
- All seven rendered detail-page sections are present: Overview, Star chart, Astronomy, Mythology, Cultural legacy, Related characters, and Sources (six requested content categories plus the separate focused Star chart).
- The editorial JSON contains all four prose fields in both languages (`overview`, `astronomyOverview`, `narrative`, `culturalLegacy`).
- Star inventory: 10 rows; 10 vertices; 13 segments. Character associations: 5; relations: 3; variants: 2.
- **MISSING:** All star proper-name Chinese fields are `null` (`nameStatus: zh-Hans-pending`). The page falls back to English names.
- **INCOMPLETE TRANSLATION:** Chinese star names are absent; this is not a completed Chinese localization. Character, relation and variant Chinese are present but remain archive draft.
- **REQUIRES REVIEW:** the `astronomyOverview` prose has no dedicated source-ref field; the page relies on the generic editorial `sourceRefs` and data records.
- **REQUIRES REVIEW:** `review.images` is `missing` and `assets` is `[]` despite the project illustration integration; this audit does not change those records.
#### B. Repetition
- Crotus, Eupheme, the Muses, the Centaur alternative and the hybrid form recur in overview, narrative, legacy, summary and variants.
- The “Centaurs do not use bows” argument is repeated in narrative and variants.
#### C. English writing
- The archive alternates "Centaur" and "centaur"; this should be standardized after source review.
- "Crotus, son of Eupheme" and "Eupheme, the nurse of the Muses" are dense; check that the genealogy is unambiguous.
- Theoi is used for the Chiron alternative.
#### D. Chinese translation
- Chinese astronomy leaves Kaus Australis in English; star names are missing.
- The Chinese uses 射手座（人马座） in the IA name and 半人马 for the creature; these are different concepts and should not be conflated.
- The Chinese variant labels/notes leave Theoi untranslated.
#### E. Research accuracy and source status
- The Chiron identification is marked secondary and explicitly not Hyginus’s preferred account; verify the distinction in all sections.
- The exact relationship between Crotus and Eupheme, and the Muses’ request, should be checked against Hyginus 2.27.
- The star table includes Polis with missing/dubious distance; the page correctly shows unknown, but the data note should remain explicit.
- Section-level refs present: overview `iau-constellations`, `hyginus-astr-2.27`; narrative `hyginus-astr-2.27`, `theoi-star-myths`; legacy `iau-constellations`, `hyginus-astr-2.27`, `theoi-star-myths`.
- Variants marked `secondary-source`: `sagittarius-centaur`.
- Character records: 5; all have bilingual names/epithets/summaries and source refs, but reviewStatus/translationStatus are archive draft. Relations: 3; all have source refs, but reviewStatus/translationStatus are draft.


---

## 3.10 Capricornus — 摩羯座 (`/constellations/capricornus`)

### 3.10.1 Overview and page identity

- **Canonical ID:** `capricornus`
- **Slug:** `capricornus`
- **Route:** `/constellations/capricornus`
- **Traditional zodiac order:** 10
- **Type:** `zodiac`
- **IAU name:** Capricornus (摩羯座)
- **Genitive:** Capricorni
- **Abbreviation:** Cap
- **English epithet:** The Sea Goat
- **Page header chip values:** order 10; abbreviation Cap; 975 HYG stars; 8 segments
- **Profile review status:** status `draft`, astronomy `verified-against-hyg-v4.4`, stick figure `verified-against-dcf21-iau`, mythology `draft`, translation `draft`, images `missing`
- **Editorial review status:** `revised-unreviewed`
- **Editorial translation status:** `revised`
- **Normalized mythology translation status:** `draft`


**Page heading / subtitle context**

- English primary name: Capricornus
- Chinese primary name: 摩羯座
- English epithet / subtitle: The Sea Goat
- Latin name / genitive / abbreviation: Capricornus / Capricorni / Cap
- Overview badge: `revised-unreviewed`; translation badge: `revised`

**Overview — English original**

> Capricornus is the Sea Goat, a southern zodiac constellation combining a goat’s forepart with a fish tail. Its myth is associated with Aegipan and with Pan’s escape from Typhon.

**Overview — Simplified Chinese original**

> 摩羯座是位于南天的黄道星座，形象为山羊前身与鱼尾的结合。它的神话与埃癸潘以及潘躲避提丰的故事有关。

**Overview source refs:** `iau-constellations`, `hyginus-astr-2.28`

### 3.10.2 Astronomy

**Editorial astronomy overview — English original**

> Capricornus is a southern zodiac constellation; its eight-vertex figure is the Sea Goat. Deneb Algedi (magnitude 2.85) is the brightest star. HYG lists 975 stars in the region, 47 brighter than magnitude 6—the smallest HYG count among the twelve in this archive.

**Editorial astronomy overview — Simplified Chinese original**

> 摩羯座是位于南天的黄道星座，其八顶点图形为“海山羊”。最亮星 Deneb Algedi 的视星等为 2.85。HYG 在该天区收录 975 颗恒星，其中 47 颗亮于 6 等，是本档案十二星座中数量最少的。

**Rendered page facts and numerical data**

- HYG star count: 975 (47 brighter than magnitude 6)
- Brightest star HIP: 107556
- Brightest star record: Deneb Algedi / magnitude 2.85
- Stick-figure vertices: 8; segments: 8
- Map centre: RA 21.0341 h; Dec -19.165°; epoch J2000.0; derived from `stickFigureVertices`; RA wrap `False`
- Stick-figure span: 24.9° (radius 12.47°)
- Apparent area: `None` — page would display `Not included in the current archive`
- Boundary source/geometry: `None` / `None`
- Region data quality: `{"unmatchedHip": [], "fallbackMatches": [], "sentinelDistances": [], "notes": []}`
- Stick-figure source: `dcf21-iau-lines`; licence IDs: GPL-3.0, CC-BY-4.0; epoch: J2000.0
- Stick-figure polylines (HIP): `[[107556, 106985, 104139, 100064, 100345, 102485, 102978, 105881, 107556]]`
- Neighbouring-constellation vertices: `[]`

**Star table — all 8 records**

| Name (EN) | Name (zh-Hans) | Designation | HIP | Mag | Spectral | Distance (pc) | RA (h) | Dec (°) | Vertex / role | Source refs | Name status |
|---|---|---|---:|---:|---|---:|---:|---:|---|---|---|
| Deneb Algedi | MISSING | 49Del Cap | 107556 | 2.85 | A5mF2 (IV) | 11.8666 | 21.784011 | -16.127286 | vertex / brightest | `hyg-v44` | zh-Hans-pending |
| Dabih | MISSING | 9Bet Cap | 100345 | 3.05 | A5:n | 100.2004 | 20.350187 | -14.781367 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Algedi | MISSING | 6Alp2Cap | 100064 | 3.58 | G6/G8III | 32.4465 | 20.300904 | -12.544852 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Nashira | MISSING | 40Gam Cap | 106985 | 3.69 | A7III:mp... | 48.1464 | 21.668181 | -16.662308 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 34Zet Cap | MISSING | 34Zet Cap | 105881 | 3.77 | G4Ibp... | 118.2033 | 21.444452 | -22.411332 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Udang | MISSING | 23The Cap | 104139 | 4.08 | A1V | 49.7265 | 21.099118 | -17.232861 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 18Ome Cap | MISSING | 18Ome Cap | 102978 | 4.12 | K4III | 258.3979 | 20.863692 | -26.919133 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 16Psi Cap | MISSING | 16Psi Cap | 102485 | 4.13 | F5V | 14.6778 | 20.768260 | -25.270898 | vertex / vertex | `hyg-v44` | zh-Hans-pending |

**Page-level astronomy method and limitation copy**

> Location is the centre of the stick-figure vertices, not the centre of an official IAU boundary.
>
> Notable deep-sky objects: No curated deep-sky objects in this phase. The field is intentionally not filled with unverified examples.
>
> Seasonal visibility: Not yet curated. Visibility depends on the observer’s latitude and the date; the archive does not make a seasonal claim without a verified source.

### 3.10.3 Mythology

**Editorial narrative — English original**

> The Sea Goat joins a goat’s forepart to a fish’s tail. Hyginus connects the figure with Aegipan, who was raised with Zeus and placed among the stars, and with Pan, who leaped into a river while fleeing Typhon and whose lower body became fish-like.
>
> One version makes Aegipan the first to cause panic among the Titans; another uses the fish tail to explain the escape from Typhon. The goat nurse Amalthea belongs to the wider tradition and is not named in the surviving Hyginus chapter. The constellation’s composite form accommodates both the nurse and the flight story.

**Editorial narrative — Simplified Chinese original**

> 海山羊把山羊的前半身与鱼尾接在一起。许癸努斯把这个形象与埃癸潘联系起来：埃癸潘与宙斯一同被抚养，后来被置于群星；他也提到潘在躲避提丰时跳入河中，下半身因此变成鱼形。
>
> 一种版本说，埃癸潘最先让提坦神陷入恐慌；另一种版本则用鱼尾解释他如何逃过提丰。山羊乳母阿玛尔忒亚属于更广泛的神话传统，现存的许癸努斯章节并未点出她的名字。星座的复合形态同时容纳了乳母与逃亡两条线索。

**Narrative source refs:** `hyginus-astr-2.28`, `theoi-star-myths`

**Normalized archive myth summary — English original**

> Capricornus is the Sea Goat, whose form resembles Aegipan. Hyginus says Zeus, who was nursed with him, placed him among the stars. In one account Aegipan was the first to strike panic into the Titans; in another, Pan leaped into a river while fleeing Typhon and his lower body became fish-like. The constellation combines goat and fish.

**Normalized archive myth summary — Simplified Chinese original**

> 摩羯座是“海山羊”，形象类似埃癸潘。许癸努斯说，宙斯曾与埃癸潘一同被抚育，因此把他置于群星。一种说法称埃癸潘最先让提坦神陷入恐慌；另一种说法称潘在躲避提丰时跳入河中，下半身变成鱼形。这个星座因此兼具山羊与鱼的特征。

**Myth summary source refs:** `hyginus-astr-2.28`, `theoi-star-myths`

**Keywords EN:** Aegipan · Pan · Typhon · goat · fish
**Keywords zh-Hans:** 埃癸潘 · 潘 · 提丰 · 山羊 · 鱼
**Character IDs recorded in mythology:** `aegipan`, `zeus`, `pan`, `typhon`, `amalthea`
**Mythology translation status:** `draft`

**Variants and interpretations — 2 entries**

##### Aegipan and the goat nurse / 埃癸潘与母山羊乳母

- **Variant ID:** `capricornus-aegipan`
- **Tradition EN:** Hyginus, following Eratosthenes
- **Tradition zh-Hans:** 许癸努斯，依据厄拉托斯忒尼斯
- **Summary EN:** Zeus was nursed with Aegipan and wished to honor him among the stars. Aegipan was said to have first struck the Titans with panic, and his lower body was fish-shaped because he hurled shells at the enemy.
- **Summary zh-Hans:** 宙斯曾与埃癸潘一同被抚养，因此想把他置于群星以示尊崇。据说埃癸潘最先让提坦神陷入恐慌；他的下半身呈鱼形，是因为他曾向敌人投掷贝壳。
- **Source refs:** `hyginus-astr-2.28`
- **Verification:** `primary-source`

##### Pan, Typhon, and the fish tail / 潘、提丰与鱼尾

- **Variant ID:** `capricornus-pan-typhon`
- **Tradition EN:** Egyptian priests and poets via Hyginus
- **Tradition zh-Hans:** 埃及祭司与诗人（经许癸努斯）
- **Summary EN:** When Typhon attacked the gods in Egypt, Pan leaped into the river and changed his lower body into a fish while keeping his upper body as a goat. Zeus admired the invention and fixed the image among the stars.
- **Summary zh-Hans:** 提丰在埃及袭击众神时，潘跳入河中，把下半身变成鱼，上半身仍保持山羊形。宙斯赞赏这一创造，把该形象固定在群星之间。
- **Source refs:** `hyginus-astr-2.28`
- **Verification:** `primary-source`

**Uncertainties and gaps**

- **EN:** Hyginus uses both Aegipan and Pan in the same chapter; the relationship between the two figures is not fully consistent. The name Amalthea for the goat nurse comes from the wider tradition and is marked as secondary.
- **zh-Hans:** 许癸努斯在同一章中同时使用埃癸潘与潘，两个形象之间的关系并不完全一致。母山羊乳母名为阿玛尔忒亚，来自更广泛的神话传统，已标记为二手来源。

### 3.10.4 Cultural Legacy

**Editorial cultural legacy — English original**

> The sea-goat combines a goat's forepart with a fish tail. Hyginus connects the form with Aegipan and with Pan's flight from Typhon; the composite figure became a stable iconographic type. The constellation is an IAU region, while Capricorn is also a zodiac sign.

**Editorial cultural legacy — Simplified Chinese original**

> 海山羊把山羊的前半身与鱼尾结合起来。许癸努斯把这一形态与埃癸潘以及潘躲避提丰的故事联系起来；这种复合形象后来成为稳定的图像类型。摩羯座是 IAU 天区，而摩羯宫同时也是一个占星宫位。

**Legacy source refs:** `iau-constellations`, `hyginus-astr-2.28`, `theoi-star-myths`

### 3.10.5 Related Characters

**Characters associated in the page filter (`constellationIds` includes `capricornus`): 5**

#### Aegipan (埃癸潘)

- **ID:** `aegipan`
- **Type:** `deity`
- **Epithet EN:** The Goat-Fish
- **Epithet zh-Hans:** 山羊鱼
- **Summary EN:** A goat-fish companion of Zeus, associated with panic and with the constellation Capricornus.
- **Summary zh-Hans:** 与宙斯关系密切的山羊鱼形象，与恐慌及摩羯座相关。
- **Constellation IDs:** `capricornus`
- **Source refs:** `hyginus-astr-2.28`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Amalthea (阿玛尔忒亚)

- **ID:** `amalthea`
- **Type:** `nymph`
- **Epithet EN:** The Goat Nurse
- **Epithet zh-Hans:** 母山羊乳母
- **Summary EN:** The goat or nymph who nursed the infant Zeus; her name is supplied by the wider tradition rather than by the surviving wording of Hyginus 2.28.
- **Summary zh-Hans:** 抚养幼年宙斯的母山羊或宁芙；其名字来自更广泛的神话传统，而非许癸努斯 2.28 的现存原文。
- **Constellation IDs:** `capricornus`
- **Source refs:** `hyginus-astr-2.28`, `theoi-star-myths`
- **Verification:** `secondary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Pan (潘)

- **ID:** `pan`
- **Type:** `deity`
- **Epithet EN:** The Goat-Footed God
- **Epithet zh-Hans:** 羊足之神
- **Summary EN:** Arcadian god who fled Typhon by leaping into a river and taking a fish's lower body; associated with Capricornus.
- **Summary zh-Hans:** 阿卡迪亚神；他为躲避提丰跳入河中，下半身化为鱼形；与摩羯座相关。
- **Constellation IDs:** `capricornus`
- **Source refs:** `hyginus-astr-2.28`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Typhon (提丰)

- **ID:** `typhon`
- **Type:** `monster`
- **Epithet EN:** The Storm-Monster
- **Epithet zh-Hans:** 风暴怪物
- **Summary EN:** Monster opposed to the gods; he pursued Aphrodite and Eros to the Euphrates and Pan in the Capricornus narrative.
- **Summary zh-Hans:** 与众神为敌的怪物；他把阿佛洛狄忒与厄洛斯追到幼发拉底河，并在摩羯座叙事中追逐潘。
- **Constellation IDs:** `capricornus`, `pisces`
- **Source refs:** `hyginus-astr-2.28`, `hyginus-astr-2.30`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Zeus (宙斯)

- **ID:** `zeus`
- **Type:** `deity`
- **Epithet EN:** King of the Gods
- **Epithet zh-Hans:** 众神之王
- **Summary EN:** King of the gods; he catasterizes several figures and carries off Europa and Ganymede in the myths of Taurus and Aquarius.
- **Summary zh-Hans:** 众神之王；在金牛座与水瓶座神话中，他把欧罗巴与伽倪墨得斯带走，并让多个形象升上星空。
- **Constellation IDs:** `aquarius`, `capricornus`, `gemini`, `leo`, `sagittarius`, `scorpius`, `taurus`, `virgo`
- **Source refs:** `hyginus-astr-2.20`, `hyginus-astr-2.21`, `hyginus-astr-2.22`, `hyginus-astr-2.24`, `hyginus-astr-2.25`, `hyginus-astr-2.26`, `hyginus-astr-2.27`, `hyginus-astr-2.28`, `hyginus-astr-2.29`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

**Relationships associated with `capricornus`: 4**

- **Amalthea → Zeus** — `rel-amalthea-nurse-zeus`
  - Label EN: nursed the infant Zeus
  - Label zh-Hans: 抚养幼年宙斯
  - Type: `nursed`; directed: `True`; confidence: `high`
  - Verification: `secondary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.28`, `theoi-star-myths`

- **Pan ↔ Aegipan** — `rel-pan-identified-aegipan`
  - Label EN: identified with Aegipan in the Capricornus chapter
  - Label zh-Hans: 在摩羯座章节中与埃癸潘相认同
  - Type: `identifiedWith`; directed: `False`; confidence: `medium`
  - Verification: `mixed`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.28`

- **Typhon → Pan** — `rel-typhon-pursue-pan`
  - Label EN: pursued Pan, who fled into the river
  - Label zh-Hans: 追逐潘，潘逃入河中
  - Type: `pursued`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.28`

- **Zeus → Aegipan** — `rel-zeus-catasterize-aegipan`
  - Label EN: placed Aegipan among the stars
  - Label zh-Hans: 把埃癸潘置于群星
  - Type: `catasterized`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.28`


### 3.10.6 Sources and Further Reading

The page source list is the union of `mythology.sourceRefs`, editorial `sourceRefs`, stick-figure refs, every star’s `sourceRefs`, and `iau-constellations`. This yields **5 sources**.

| ID | Type | Author | Title | URL | Verification |
|---|---|---|---|---|---|
| `dcf21-iau-lines` | `dataset` | Dominic Ford | Constellation stick figures (IAU set) | https://github.com/dcf21/constellation-stick-figures | `dataset-verified-hash` |
| `hyg-v44` | `dataset` | HYG Database project (astronexus) | HYG Database v4.4 | https://codeberg.org/astronexus/hyg | `dataset-verified-hash` |
| `hyginus-astr-2.28` | `primary` | Hyginus | De Astronomia | https://www.thelatinlibrary.com/hyginus/hyginus2.shtml | `primary-source-retrieved` |
| `iau-constellations` | `reference` | International Astronomical Union | The Constellations | https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx | `reference-retrieved` |
| `theoi-star-myths` | `secondary` | Aaron J. Atsma | Star Myths | https://www.theoi.com/greek-mythology/star-myths.html | `secondary-source-retrieved` |

**Section-to-reference associations recorded in the data**

| Section | Explicit refs |
|---|---|
| Overview | `iau-constellations`, `hyginus-astr-2.28` |
| Astronomy overview | **MISSING / REQUIRES REVIEW** — no dedicated ref field |
| Narrative | `hyginus-astr-2.28`, `theoi-star-myths` |
| Cultural legacy | `iau-constellations`, `hyginus-astr-2.28`, `theoi-star-myths` |
| Mythology summary | `hyginus-astr-2.28`, `theoi-star-myths` |
| Star chart / catalogue | `hyg-v44` |
| Stick figure | `dcf21-iau-lines` |
| Variants | `capricornus-aegipan`: `hyginus-astr-2.28`; `capricornus-pan-typhon`: `hyginus-astr-2.28` |
| Characters | `aegipan`: `hyginus-astr-2.28`; `amalthea`: `hyginus-astr-2.28`, `theoi-star-myths`; `pan`: `hyginus-astr-2.28`; `typhon`: `hyginus-astr-2.28`, `hyginus-astr-2.30`; `zeus`: `hyginus-astr-2.20`, `hyginus-astr-2.21`, `hyginus-astr-2.22`, `hyginus-astr-2.24`, `hyginus-astr-2.25`, `hyginus-astr-2.26`, `hyginus-astr-2.27`, `hyginus-astr-2.28`, `hyginus-astr-2.29` |
| Relations | `rel-amalthea-nurse-zeus`: `hyginus-astr-2.28`, `theoi-star-myths`; `rel-pan-identified-aegipan`: `hyginus-astr-2.28`; `rel-typhon-pursue-pan`: `hyginus-astr-2.28`; `rel-zeus-catasterize-aegipan`: `hyginus-astr-2.28` |

**Reference editions shown on every detail page**

- `aratus-phaenomena-kidd` — Aratus, *Phaenomena*, ed. Douglas Kidd (Cambridge University Press, 1997); 608 pp.; ISBN 0 521 58230 X; status `bibliographic-metadata-verified`. Local path: `references/Aratus Phaenomena (Douglas Kidd (editor, translator etc.) (z-library.sk, 1lib.sk, z-lib.sk).pdf`. Rights: Modern critical edition, translation and commentary; copyright Cambridge University Press. Not reproduced or quoted in the site.
- `hyginus-astr-vire-1992` — Hyginus, *De astronomia*, ed. Ghislaine Viré (B. G. Teubner, Stuttgart/Leipzig, 1992); 236 pp.; ISBN 3-519-01438-6; status `bibliographic-metadata-verified`. Local path: `references/De astronomia ed. Ghislaine Viré. Stugardiae et Lipsiae Teubner, 1992. BT ( etc.) (z-library.sk, 1lib.sk, z-lib.sk).pdf`. Rights: Modern critical edition; copyright B. G. Teubner. Not reproduced or quoted in the site.

**Sources present but not explicitly tied to a sentence or claim:** section-level and variant-level refs above are the only structural associations. The source register’s `usedFor` fields are broad topic labels; they are not sentence-level evidence maps.

### 3.10.7 Editorial Review Checklist

#### A. Content structure
- All seven rendered detail-page sections are present: Overview, Star chart, Astronomy, Mythology, Cultural legacy, Related characters, and Sources (six requested content categories plus the separate focused Star chart).
- The editorial JSON contains all four prose fields in both languages (`overview`, `astronomyOverview`, `narrative`, `culturalLegacy`).
- Star inventory: 8 rows; 8 vertices; 8 segments. Character associations: 5; relations: 4; variants: 2.
- **MISSING:** All star proper-name Chinese fields are `null` (`nameStatus: zh-Hans-pending`). The page falls back to English names.
- **INCOMPLETE TRANSLATION:** Chinese star names are absent; this is not a completed Chinese localization. Character, relation and variant Chinese are present but remain archive draft.
- **REQUIRES REVIEW:** the `astronomyOverview` prose has no dedicated source-ref field; the page relies on the generic editorial `sourceRefs` and data records.
- **REQUIRES REVIEW:** `review.images` is `missing` and `assets` is `[]` despite the project illustration integration; this audit does not change those records.
#### B. Repetition
- Aegipan/Pan, the goat-fish form, Zeus’s honor and the flight from Typhon recur in overview, narrative, legacy, summary and variants.
- The two explanations for panic and fish-tail transformation overlap across narrative and variants.
#### C. English writing
- The chapter uses both "Aegipan" and "Pan" and says their relationship is not fully consistent; this is flagged in the uncertainty but remains a clarity issue.
- The goat nurse Amalthea is mentioned as outside the cited chapter; ensure this distinction is not lost.
- Theoi is used as a secondary summary.
#### D. Chinese translation
- Chinese astronomy leaves Deneb Algedi in English; star names are missing.
- 埃癸潘 and 潘 are distinct transliterations; their relationship should be checked in Chinese.
- Theoi remains untranslated.
#### E. Research accuracy and source status
- Aegipan and Pan are not fully resolved in the source; the page should keep the uncertainty explicit.
- The Amalthea claim is explicitly secondary and not in the surviving Hyginus chapter; verify before publication.
- Section-level refs present: overview `iau-constellations`, `hyginus-astr-2.28`; narrative `hyginus-astr-2.28`, `theoi-star-myths`; legacy `iau-constellations`, `hyginus-astr-2.28`, `theoi-star-myths`.
- Variants marked `secondary-source`: none.
- Character records: 5; all have bilingual names/epithets/summaries and source refs, but reviewStatus/translationStatus are archive draft. Relations: 4; all have source refs, but reviewStatus/translationStatus are draft.


---

## 3.11 Aquarius — 水瓶座 (`/constellations/aquarius`)

### 3.11.1 Overview and page identity

- **Canonical ID:** `aquarius`
- **Slug:** `aquarius`
- **Route:** `/constellations/aquarius`
- **Traditional zodiac order:** 11
- **Type:** `zodiac`
- **IAU name:** Aquarius (水瓶座)
- **Genitive:** Aquarii
- **Abbreviation:** Aqr
- **English epithet:** The Water Bearer
- **Page header chip values:** order 11; abbreviation Aqr; 2188 HYG stars; 17 segments
- **Profile review status:** status `draft`, astronomy `verified-against-hyg-v4.4`, stick figure `verified-against-dcf21-iau`, mythology `draft`, translation `draft`, images `missing`
- **Editorial review status:** `revised-unreviewed`
- **Editorial translation status:** `revised`
- **Normalized mythology translation status:** `draft`


**Page heading / subtitle context**

- English primary name: Aquarius
- Chinese primary name: 水瓶座
- English epithet / subtitle: The Water Bearer
- Latin name / genitive / abbreviation: Aquarius / Aquarii / Aqr
- Overview badge: `revised-unreviewed`; translation badge: `revised`

**Overview — English original**

> Aquarius is the Water Bearer, a large zodiac constellation between Capricornus and Pisces. Ancient sources identify the figure with Ganymede, Deucalion, or Cecrops.

**Overview — Simplified Chinese original**

> 水瓶座是位于摩羯座与双鱼座之间的大型黄道星座。古代文献把这位持水者认作伽倪墨得斯、丢卡利翁或刻克洛普斯。

**Overview source refs:** `iau-constellations`, `hyginus-astr-2.29`

### 3.11.2 Astronomy

**Editorial astronomy overview — English original**

> Aquarius is a large equatorial zodiac constellation; its 16-vertex figure is the Water Bearer. Sadalsuud (magnitude 2.90) is the brightest star. HYG lists 2,188 stars in the region, 99 brighter than magnitude 6.

**Editorial astronomy overview — Simplified Chinese original**

> 水瓶座是位于赤道附近的大型黄道星座，其 16 顶点图形为“持水者”。最亮星 Sadalsuud 的视星等为 2.90。HYG 在该天区收录 2,188 颗恒星，其中 99 颗亮于 6 等。

**Rendered page facts and numerical data**

- HYG star count: 2188 (99 brighter than magnitude 6)
- Brightest star HIP: 106278
- Brightest star record: Sadalsuud / magnitude 2.9
- Stick-figure vertices: 16; segments: 17
- Map centre: RA 22.5169 h; Dec -8.277°; epoch J2000.0; derived from `stickFigureVertices`; RA wrap `False`
- Stick-figure span: 51.1° (radius 25.55°)
- Apparent area: `None` — page would display `Not included in the current archive`
- Boundary source/geometry: `None` / `None`
- Region data quality: `{"unmatchedHip": [], "fallbackMatches": [], "sentinelDistances": [], "notes": []}`
- Stick-figure source: `dcf21-iau-lines`; licence IDs: GPL-3.0, CC-BY-4.0; epoch: J2000.0
- Stick-figure polylines (HIP): `[[109074, 110395, 110960, 110672, 109074, 106278, 102618], [111497, 110960], [106278, 109139], [109074, 110003, 112961, 114724, 114855, 115438], [112961, 112716, 113136, 114855, 114341]]`
- Neighbouring-constellation vertices: `[]`

**Star table — all 16 records**

| Name (EN) | Name (zh-Hans) | Designation | HIP | Mag | Spectral | Distance (pc) | RA (h) | Dec (°) | Vertex / role | Source refs | Name status |
|---|---|---|---:|---:|---|---:|---:|---:|---|---|---|
| Sadalsuud | MISSING | 22Bet Aqr | 106278 | 2.90 | G0Ib | 164.7446 | 21.525982 | -5.571172 | vertex / brightest | `hyg-v44` | zh-Hans-pending |
| Sadalmelik | MISSING | 34Alp Aqr | 109074 | 2.95 | G2Ib | 160.5136 | 22.096399 | -0.319851 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Skat | MISSING | 76Del Aqr | 113136 | 3.27 | A3V | 49.2368 | 22.910837 | -15.820820 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 55Zet1Aqr | MISSING | 55Zet1Aqr | 110960 | 3.65 | F3III-IV | 28.169 | 22.480531 | -0.019972 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Safina | MISSING | 88 Aqr | 114341 | 3.68 | K1III | 82.9876 | 23.157443 | -21.172410 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Shatabhisha | MISSING | 73Lam Aqr | 112961 | 3.73 | M2IIIvar | 118.0638 | 22.876910 | -7.579599 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Albali | MISSING | 2Eps Aqr | 102618 | 3.78 | A1V | 63.6943 | 20.794598 | -9.495776 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Sadachbia | MISSING | 48Gam Aqr | 110395 | 3.86 | A0V | 50.2008 | 22.360938 | -1.387331 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 98 Aqr | MISSING | 98 Aqr | 115438 | 3.96 | K0III | 50.1002 | 23.382842 | -20.100580 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 62Eta Aqr | MISSING | 62Eta Aqr | 111497 | 4.04 | B9IV-Vn | 51.4668 | 22.589272 | -0.117498 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 71Tau2Aqr | MISSING | 71Tau2Aqr | 112716 | 4.05 | K5III | 97.371 | 22.826528 | -13.592632 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Ancha | MISSING | 43The Aqr | 110003 | 4.17 | G8III-IV | 57.4713 | 22.280565 | -7.783290 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 90Phi Aqr | MISSING | 90Phi Aqr | 114724 | 4.22 | M2III | 61.9579 | 23.238711 | -6.049003 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 91Psi1Aqr | MISSING | 91Psi1Aqr | 114855 | 4.24 | K0III | 45.9348 | 23.264859 | -9.087737 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 33Iot Aqr | MISSING | 33Iot Aqr | 109139 | 4.29 | B8V | 53.7057 | 22.107286 | -13.869679 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 52Pi Aqr | MISSING | 52Pi Aqr | 110672 | 4.80 | B1Ve | 239.8082 | 22.421284 | 1.377401 | vertex / vertex | `hyg-v44` | zh-Hans-pending |

**Page-level astronomy method and limitation copy**

> Location is the centre of the stick-figure vertices, not the centre of an official IAU boundary.
>
> Notable deep-sky objects: No curated deep-sky objects in this phase. The field is intentionally not filled with unverified examples.
>
> Seasonal visibility: Not yet curated. Visibility depends on the observer’s latitude and the date; the archive does not make a seasonal claim without a verified source.

### 3.11.3 Mythology

**Editorial narrative — English original**

> The Water Bearer has three competing identities in Hyginus. Ganymede is the beautiful Trojan carried off by Zeus to serve as cupbearer; Deucalion is the survivor of the great flood; Cecrops is the early Athenian king who established libations with water before wine.
>
> The pouring gesture can be read as divine service, as the release of flood waters, or as a founding ritual, and the chapter presents these as alternatives rather than a single biography. The constellation therefore preserves a cluster of explanations around water, kingship, and the gods.

**Editorial narrative — Simplified Chinese original**

> 许癸努斯为持水者给出三种彼此竞争的身份。伽倪墨得斯是宙斯带走的美丽特洛伊少年，在众神席间斟酒；丢卡利翁是大洪水的幸存者；刻克洛普斯则是雅典早期的国王，在葡萄酒尚未普及时确立了以水奠酒的做法。
>
> 倾水的动作可以读作对神的服侍，也可以读作洪水的释放，或一种建国礼俗；许癸努斯把这些说法并列，而不是编成一部单一传记。星座因此围绕水、王权与神意，保存了一组彼此关联却并不相同的解释。

**Narrative source refs:** `hyginus-astr-2.29`, `theoi-star-myths`

**Normalized archive myth summary — English original**

> Aquarius is the Water Bearer. Hyginus reports the common identification with Ganymede, whom Zeus carried off for his beauty and made a cupbearer of the gods. Other accounts identify the figure with Deucalion, during whose reign the great flood occurred, or with Cecrops, an early Athenian king who established libations with water before wine was known.

**Normalized archive myth summary — Simplified Chinese original**

> 水瓶座是“持水者”。许癸努斯记载，最常见的说法认为他是伽倪墨得斯；宙斯因他的美貌把他带走，让他担任众神的斟酒者。另有说法认为他是丢卡利翁——在他统治时期发生了大洪水；或认为是刻克洛普斯——这位雅典早期国王在葡萄酒出现之前确立了以水奠酒的做法。

**Myth summary source refs:** `hyginus-astr-2.29`, `theoi-star-myths`

**Keywords EN:** Ganymede · Deucalion · Cecrops · flood · libation
**Keywords zh-Hans:** 伽倪墨得斯 · 丢卡利翁 · 刻克洛普斯 · 洪水 · 奠酒
**Character IDs recorded in mythology:** `ganymede`, `zeus`, `deucalion`, `cecrops`
**Mythology translation status:** `draft`

**Variants and interpretations — 3 entries**

##### Ganymede, cupbearer of the gods / 众神的斟酒者伽倪墨得斯

- **Variant ID:** `aquarius-ganymede`
- **Tradition EN:** Common tradition via Hyginus
- **Tradition zh-Hans:** 通行传统（经许癸努斯）
- **Summary EN:** Zeus carried off Ganymede for his beauty and made him the gods' cupbearer; the constellation shows him pouring water.
- **Summary zh-Hans:** 宙斯因伽倪墨得斯美貌而把他带走，让他担任众神的斟酒者；星座表现他倾倒清水。
- **Source refs:** `hyginus-astr-2.29`
- **Verification:** `primary-source`

##### Deucalion and the flood / 丢卡利翁与大洪水

- **Variant ID:** `aquarius-deucalion`
- **Tradition EN:** Hegesianax via Hyginus
- **Tradition zh-Hans:** 赫格西阿纳克斯（经许癸努斯）
- **Summary EN:** Hegesianax identified the Water Bearer with Deucalion, because in his reign so much water poured from the sky that the great flood occurred.
- **Summary zh-Hans:** 赫格西阿纳克斯认为持水者是丢卡利翁，因为在他统治时期天上倾泻大量雨水，形成了大洪水。
- **Source refs:** `hyginus-astr-2.29`
- **Verification:** `primary-source`

##### Cecrops and water libations / 刻克洛普斯与水奠

- **Variant ID:** `aquarius-cecrops`
- **Tradition EN:** Eubulus via Hyginus
- **Tradition zh-Hans:** 欧布洛斯（经许癸努斯）
- **Summary EN:** Eubulus identified the figure with Cecrops, arguing that before wine was known the gods were honored with water libations.
- **Summary zh-Hans:** 欧布洛斯认为这个形象是刻克洛普斯，并指出在葡萄酒出现之前，人们以水奠酒敬神。
- **Source refs:** `hyginus-astr-2.29`
- **Verification:** `primary-source`

**Uncertainties and gaps**

- **EN:** The three identifications are alternatives in Hyginus; the chapter does not establish one as definitive.
- **zh-Hans:** 这三种身份说法在许癸努斯笔下是并列异说，本章并未确立唯一的权威版本。

### 3.11.4 Cultural Legacy

**Editorial cultural legacy — English original**

> The Water Bearer was identified with Ganymede, Deucalion and Cecrops in different traditions. Those alternatives connect the figure to three different cultural concerns: divine service, flood memory, and the ritual use of water before wine. The archive preserves the alternatives rather than reducing them to one.

**Editorial cultural legacy — Simplified Chinese original**

> 持水者在不同传统中分别被认作伽倪墨得斯、丢卡利翁与刻克洛普斯。这些异说把该形象与三种不同的文化关切联系起来：对神的服侍、洪水记忆，以及葡萄酒出现之前以水奠酒的礼俗。本档案保留这些异说，而不把它们化约为一种。

**Legacy source refs:** `iau-constellations`, `hyginus-astr-2.29`, `theoi-star-myths`

### 3.11.5 Related Characters

**Characters associated in the page filter (`constellationIds` includes `aquarius`): 4**

#### Cecrops (刻克洛普斯)

- **ID:** `cecrops`
- **Type:** `mortal`
- **Epithet EN:** The Earth-Born King
- **Epithet zh-Hans:** 地生王
- **Summary EN:** An early Athenian king associated in one tradition with the Water Bearer because he established water libations before wine was known.
- **Summary zh-Hans:** 雅典早期国王；一种传统把他与持水者联系起来，因为他在葡萄酒出现之前确立了以水奠酒的做法。
- **Constellation IDs:** `aquarius`
- **Source refs:** `hyginus-astr-2.29`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Deucalion (丢卡利翁)

- **ID:** `deucalion`
- **Type:** `hero`
- **Epithet EN:** The Flood Survivor
- **Epithet zh-Hans:** 洪水幸存者
- **Summary EN:** An early king whose reign was marked by the great flood; one tradition identifies him with Aquarius.
- **Summary zh-Hans:** 一位统治时期发生大洪水的早期国王；一种传统把他认作水瓶座。
- **Constellation IDs:** `aquarius`
- **Source refs:** `hyginus-astr-2.29`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Ganymede (伽倪墨得斯)

- **ID:** `ganymede`
- **Type:** `hero`
- **Epithet EN:** Cupbearer of the Gods
- **Epithet zh-Hans:** 众神的斟酒者
- **Summary EN:** Trojan youth carried off by Zeus for his beauty and made cupbearer of the gods; associated with Aquarius.
- **Summary zh-Hans:** 特洛伊少年；宙斯因他的美貌把他带走，让他担任众神的斟酒者；与水瓶座相关。
- **Constellation IDs:** `aquarius`
- **Source refs:** `hyginus-astr-2.29`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Zeus (宙斯)

- **ID:** `zeus`
- **Type:** `deity`
- **Epithet EN:** King of the Gods
- **Epithet zh-Hans:** 众神之王
- **Summary EN:** King of the gods; he catasterizes several figures and carries off Europa and Ganymede in the myths of Taurus and Aquarius.
- **Summary zh-Hans:** 众神之王；在金牛座与水瓶座神话中，他把欧罗巴与伽倪墨得斯带走，并让多个形象升上星空。
- **Constellation IDs:** `aquarius`, `capricornus`, `gemini`, `leo`, `sagittarius`, `scorpius`, `taurus`, `virgo`
- **Source refs:** `hyginus-astr-2.20`, `hyginus-astr-2.21`, `hyginus-astr-2.22`, `hyginus-astr-2.24`, `hyginus-astr-2.25`, `hyginus-astr-2.26`, `hyginus-astr-2.27`, `hyginus-astr-2.28`, `hyginus-astr-2.29`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

**Relationships associated with `aquarius`: 2**

- **Ganymede → Zeus** — `rel-ganymede-cupbearer-zeus`
  - Label EN: cupbearer of the gods
  - Label zh-Hans: 众神的斟酒者
  - Type: `cupbearerOf`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.29`

- **Zeus → Ganymede** — `rel-zeus-abduct-ganymede`
  - Label EN: carried off Ganymede
  - Label zh-Hans: 带走伽倪墨得斯
  - Type: `abducted`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.29`


### 3.11.6 Sources and Further Reading

The page source list is the union of `mythology.sourceRefs`, editorial `sourceRefs`, stick-figure refs, every star’s `sourceRefs`, and `iau-constellations`. This yields **5 sources**.

| ID | Type | Author | Title | URL | Verification |
|---|---|---|---|---|---|
| `dcf21-iau-lines` | `dataset` | Dominic Ford | Constellation stick figures (IAU set) | https://github.com/dcf21/constellation-stick-figures | `dataset-verified-hash` |
| `hyg-v44` | `dataset` | HYG Database project (astronexus) | HYG Database v4.4 | https://codeberg.org/astronexus/hyg | `dataset-verified-hash` |
| `hyginus-astr-2.29` | `primary` | Hyginus | De Astronomia | https://www.thelatinlibrary.com/hyginus/hyginus2.shtml | `primary-source-retrieved` |
| `iau-constellations` | `reference` | International Astronomical Union | The Constellations | https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx | `reference-retrieved` |
| `theoi-star-myths` | `secondary` | Aaron J. Atsma | Star Myths | https://www.theoi.com/greek-mythology/star-myths.html | `secondary-source-retrieved` |

**Section-to-reference associations recorded in the data**

| Section | Explicit refs |
|---|---|
| Overview | `iau-constellations`, `hyginus-astr-2.29` |
| Astronomy overview | **MISSING / REQUIRES REVIEW** — no dedicated ref field |
| Narrative | `hyginus-astr-2.29`, `theoi-star-myths` |
| Cultural legacy | `iau-constellations`, `hyginus-astr-2.29`, `theoi-star-myths` |
| Mythology summary | `hyginus-astr-2.29`, `theoi-star-myths` |
| Star chart / catalogue | `hyg-v44` |
| Stick figure | `dcf21-iau-lines` |
| Variants | `aquarius-ganymede`: `hyginus-astr-2.29`; `aquarius-deucalion`: `hyginus-astr-2.29`; `aquarius-cecrops`: `hyginus-astr-2.29` |
| Characters | `cecrops`: `hyginus-astr-2.29`; `deucalion`: `hyginus-astr-2.29`; `ganymede`: `hyginus-astr-2.29`; `zeus`: `hyginus-astr-2.20`, `hyginus-astr-2.21`, `hyginus-astr-2.22`, `hyginus-astr-2.24`, `hyginus-astr-2.25`, `hyginus-astr-2.26`, `hyginus-astr-2.27`, `hyginus-astr-2.28`, `hyginus-astr-2.29` |
| Relations | `rel-ganymede-cupbearer-zeus`: `hyginus-astr-2.29`; `rel-zeus-abduct-ganymede`: `hyginus-astr-2.29` |

**Reference editions shown on every detail page**

- `aratus-phaenomena-kidd` — Aratus, *Phaenomena*, ed. Douglas Kidd (Cambridge University Press, 1997); 608 pp.; ISBN 0 521 58230 X; status `bibliographic-metadata-verified`. Local path: `references/Aratus Phaenomena (Douglas Kidd (editor, translator etc.) (z-library.sk, 1lib.sk, z-lib.sk).pdf`. Rights: Modern critical edition, translation and commentary; copyright Cambridge University Press. Not reproduced or quoted in the site.
- `hyginus-astr-vire-1992` — Hyginus, *De astronomia*, ed. Ghislaine Viré (B. G. Teubner, Stuttgart/Leipzig, 1992); 236 pp.; ISBN 3-519-01438-6; status `bibliographic-metadata-verified`. Local path: `references/De astronomia ed. Ghislaine Viré. Stugardiae et Lipsiae Teubner, 1992. BT ( etc.) (z-library.sk, 1lib.sk, z-lib.sk).pdf`. Rights: Modern critical edition; copyright B. G. Teubner. Not reproduced or quoted in the site.

**Sources present but not explicitly tied to a sentence or claim:** section-level and variant-level refs above are the only structural associations. The source register’s `usedFor` fields are broad topic labels; they are not sentence-level evidence maps.

### 3.11.7 Editorial Review Checklist

#### A. Content structure
- All seven rendered detail-page sections are present: Overview, Star chart, Astronomy, Mythology, Cultural legacy, Related characters, and Sources (six requested content categories plus the separate focused Star chart).
- The editorial JSON contains all four prose fields in both languages (`overview`, `astronomyOverview`, `narrative`, `culturalLegacy`).
- Star inventory: 16 rows; 16 vertices; 17 segments. Character associations: 4; relations: 2; variants: 3.
- **MISSING:** All star proper-name Chinese fields are `null` (`nameStatus: zh-Hans-pending`). The page falls back to English names.
- **INCOMPLETE TRANSLATION:** Chinese star names are absent; this is not a completed Chinese localization. Character, relation and variant Chinese are present but remain archive draft.
- **REQUIRES REVIEW:** the `astronomyOverview` prose has no dedicated source-ref field; the page relies on the generic editorial `sourceRefs` and data records.
- **REQUIRES REVIEW:** `review.images` is `missing` and `assets` is `[]` despite the project illustration integration; this audit does not change those records.
#### B. Repetition
- Ganymede, Deucalion and Cecrops are repeated in overview, narrative, legacy, summary and three variants.
- The “water, kingship and gods” interpretive frame is repeated in narrative and legacy.
#### C. English writing
- Theoi is used for the source-summary layer.
#### D. Chinese translation
- Chinese astronomy leaves Sadalsuud in English; star names are missing.
- 伽倪墨得斯, 丢卡利翁, 刻克洛普斯 should be checked against the glossary.
- Theoi remains untranslated.
#### E. Research accuracy and source status
- The three identities are alternatives, not a single biography; ensure no section implies a definitive identification.
- The Deucalion flood and Cecrops libation claims need source-level verification.
- Section-level refs present: overview `iau-constellations`, `hyginus-astr-2.29`; narrative `hyginus-astr-2.29`, `theoi-star-myths`; legacy `iau-constellations`, `hyginus-astr-2.29`, `theoi-star-myths`.
- Variants marked `secondary-source`: none.
- Character records: 4; all have bilingual names/epithets/summaries and source refs, but reviewStatus/translationStatus are archive draft. Relations: 2; all have source refs, but reviewStatus/translationStatus are draft.


---

## 3.12 Pisces — 双鱼座 (`/constellations/pisces`)

### 3.12.1 Overview and page identity

- **Canonical ID:** `pisces`
- **Slug:** `pisces`
- **Route:** `/constellations/pisces`
- **Traditional zodiac order:** 12
- **Type:** `zodiac`
- **IAU name:** Pisces (双鱼座)
- **Genitive:** Piscium
- **Abbreviation:** Psc
- **English epithet:** The Fishes
- **Page header chip values:** order 12; abbreviation Psc; 1992 HYG stars; 18 segments
- **Profile review status:** status `draft`, astronomy `verified-against-hyg-v4.4`, stick figure `verified-against-dcf21-iau`, mythology `draft`, translation `draft`, images `missing`
- **Editorial review status:** `revised-unreviewed`
- **Editorial translation status:** `revised`
- **Normalized mythology translation status:** `draft`


**Page heading / subtitle context**

- English primary name: Pisces
- Chinese primary name: 双鱼座
- English epithet / subtitle: The Fishes
- Latin name / genitive / abbreviation: Pisces / Piscium / Psc
- Overview badge: `revised-unreviewed`; translation badge: `revised`

**Overview — English original**

> Pisces is the Fishes, a large zodiac constellation near the celestial equator. Hyginus connects the pair with Aphrodite and Eros escaping Typhon, and records an alternative tradition from Eratosthenes.

**Overview — Simplified Chinese original**

> 双鱼座是位于天赤道附近的大型黄道星座。许癸努斯把这对鱼与阿佛洛狄忒、厄洛斯躲避提丰的故事联系起来，也记录了厄拉托斯忒尼斯的另一说。

**Overview source refs:** `iau-constellations`, `hyginus-astr-2.30`

### 3.12.2 Astronomy

**Editorial astronomy overview — English original**

> Pisces is a large equatorial zodiac constellation; its 17-vertex figure is a pair of Fishes. Alpherg (magnitude 3.62) is the brightest star. HYG lists 1,992 stars in the region, 79 brighter than magnitude 6.

**Editorial astronomy overview — Simplified Chinese original**

> 双鱼座是位于赤道附近的大型黄道星座，其 17 顶点图形为一对鱼。最亮星 Alpherg 的视星等为 3.62。HYG 在该天区收录 1,992 颗恒星，其中 79 颗亮于 6 等。

**Rendered page facts and numerical data**

- HYG star count: 1992 (79 brighter than magnitude 6)
- Brightest star HIP: 7097
- Brightest star record: Alpherg / magnitude 3.62
- Stick-figure vertices: 17; segments: 18
- Map centre: RA 0.7504 h; Dec 10.189°; epoch J2000.0; derived from `stickFigureVertices`; RA wrap `True`
- Stick-figure span: 45.7° (radius 22.86°)
- Apparent area: `None` — page would display `Not included in the current archive`
- Boundary source/geometry: `None` / `None`
- Region data quality: `{"unmatchedHip": [], "fallbackMatches": [], "sentinelDistances": [], "notes": []}`
- Stick-figure source: `dcf21-iau-lines`; licence IDs: GPL-3.0, CC-BY-4.0; epoch: J2000.0
- Stick-figure polylines (HIP): `[[116771, 115830, 114971, 115738, 116928, 116771, 118268, 3786, 4906, 5737, 7007, 7884, 9487, 8198, 7097, 5742, 5586, 6193, 5742]]`
- Neighbouring-constellation vertices: `[]`

**Star table — all 17 records**

| Name (EN) | Name (zh-Hans) | Designation | HIP | Mag | Spectral | Distance (pc) | RA (h) | Dec (°) | Vertex / role | Source refs | Name status |
|---|---|---|---:|---:|---|---:|---:|---:|---|---|---|
| Alpherg | MISSING | 99Eta Psc | 7097 | 3.62 | G8III | 107.1811 | 1.524725 | 15.345823 | vertex / brightest | `hyg-v44` | zh-Hans-pending |
| 6Gam Psc | MISSING | 6Gam Psc | 114971 | 3.70 | G7III | 42.3012 | 23.286094 | 3.282289 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Alrescha | MISSING | 113Alp Psc | 9487 | 3.82 | A2 | 46.1681 | 2.034117 | 2.763759 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 28Ome Psc | MISSING | 28Ome Psc | 118268 | 4.03 | F4IV | 31.9898 | 23.988525 | 6.863321 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 17Iot Psc | MISSING | 17Iot Psc | 116771 | 4.13 | F7V | 13.7137 | 23.665844 | 5.626292 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Torcular | MISSING | 110Omi Psc | 8198 | 4.26 | K0III | 85.6898 | 1.756564 | 9.157736 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 71Eps Psc | MISSING | 71Eps Psc | 4906 | 4.27 | K0III | 55.7414 | 1.049058 | 7.890135 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 10The Psc | MISSING | 10The Psc | 115830 | 4.27 | K1III | 45.5373 | 23.466138 | 6.378992 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 63Del Psc | MISSING | 63Del Psc | 3786 | 4.44 | K5III | 95.4198 | 0.811373 | 7.585079 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 106Nu Psc | MISSING | 106Nu Psc | 7884 | 4.45 | K3III | 111.3586 | 1.690526 | 5.487613 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 18Lam Psc | MISSING | 18Lam Psc | 116928 | 4.49 | A7V | 32.6904 | 23.700779 | 1.780041 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 83Tau Psc | MISSING | 83Tau Psc | 5586 | 4.51 | K0III-IV... | 51.7598 | 1.194342 | 30.089638 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 85Phi Psc | MISSING | 85Phi Psc | 5742 | 4.67 | K0III... | 136.7989 | 1.229152 | 24.583713 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 90Ups Psc | MISSING | 90Ups Psc | 6193 | 4.74 | A3V | 94.4287 | 1.324443 | 27.264059 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 98Mu Psc | MISSING | 98Mu Psc | 7007 | 4.84 | K4III | 93.1966 | 1.503087 | 6.143820 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| 8Kap Psc | MISSING | 8Kap Psc | 115738 | 4.95 | A0p | 47.0588 | 23.448876 | 1.255608 | vertex / vertex | `hyg-v44` | zh-Hans-pending |
| Revati | MISSING | 86Zet Psc | 5737 | 5.21 | A7IV | 53.3049 | 1.228857 | 7.575354 | vertex / vertex | `hyg-v44` | zh-Hans-pending |

**Page-level astronomy method and limitation copy**

> Location is the centre of the stick-figure vertices, not the centre of an official IAU boundary.
>
> Notable deep-sky objects: No curated deep-sky objects in this phase. The field is intentionally not filled with unverified examples.
>
> Seasonal visibility: Not yet curated. Visibility depends on the observer’s latitude and the date; the archive does not make a seasonal claim without a verified source.

### 3.12.3 Mythology

**Editorial narrative — English original**

> Hyginus, following Diognetus of Erythrae, tells that Aphrodite and Eros came to the Euphrates and were surprised by Typhon. They leaped into the river and took the form of fish; the Syrians therefore abstained from eating fish. Aratus describes the two fishes and the knot that joins their tails.
>
> Hyginus also cites Eratosthenes for a different origin but does not preserve its narrative, so the surviving evidence is incomplete. The constellation is a pair, and its iconography preserves both the escape and the bond between the fish; no single authoritative version can be reconstructed from the texts available here.

**Editorial narrative — Simplified Chinese original**

> 许癸努斯依据厄律特赖的狄奥格涅托斯说，阿佛洛狄忒与厄洛斯来到幼发拉底河，提丰突然出现。两人跳入河中，化作鱼形；叙利亚人因此忌讳吃鱼。阿拉托斯则描写两条鱼以及连接鱼尾的绳结。
>
> 许癸努斯还引用厄拉托斯忒尼斯，作为另一种起源说法，却没有保留其完整叙事，因此现存材料并不完整。双鱼座是一对形象，其图像既保存了逃亡，也保存了两条鱼之间的联结；仅凭现有文本，无法重建一个唯一权威的版本。

**Narrative source refs:** `aratus-phaenomena`, `hyginus-astr-2.30`, `theoi-star-myths`

**Normalized archive myth summary — English original**

> Pisces is the pair of Fishes. Hyginus, following Diognetus of Erythrae, says Aphrodite and her son Eros came to the Euphrates in Syria; when Typhon suddenly appeared, they leaped into the river and took the form of fish. The Syrians therefore abstained from eating fish. Eratosthenes is cited for a different account of the fish's origin.

**Normalized archive myth summary — Simplified Chinese original**

> 双鱼座是一对鱼。许癸努斯依据厄律特赖的狄奥格涅托斯说，阿佛洛狄忒与儿子厄洛斯来到叙利亚的幼发拉底河；提丰突然出现，他们跳入河中，化作鱼形。因此叙利亚人忌讳吃鱼。许癸努斯还引用了厄拉托斯忒尼斯的另一种说法。

**Myth summary source refs:** `hyginus-astr-2.30`, `aratus-phaenomena`, `theoi-star-myths`

**Keywords EN:** Aphrodite · Eros · Typhon · Euphrates · fish
**Keywords zh-Hans:** 阿佛洛狄忒 · 厄洛斯 · 提丰 · 幼发拉底河 · 鱼
**Character IDs recorded in mythology:** `aphrodite`, `eros`, `typhon`
**Mythology translation status:** `draft`

**Variants and interpretations — 2 entries**

##### Aphrodite and Eros as fishes / 化作鱼形的阿佛洛狄忒与厄洛斯

- **Variant ID:** `pisces-aphrodite-eros`
- **Tradition EN:** Diognetus of Erythrae via Hyginus
- **Tradition zh-Hans:** 厄律特赖的狄奥格涅托斯（经许癸努斯）
- **Summary EN:** Aphrodite and Eros were at the Euphrates when Typhon appeared. They threw themselves into the river and changed into fish, escaping the monster; the Syrians thereafter abstained from fish.
- **Summary zh-Hans:** 阿佛洛狄忒与厄洛斯在幼发拉底河畔时，提丰突然出现。他们跳入河中化作鱼，逃过怪物；此后叙利亚人忌讳吃鱼。
- **Source refs:** `hyginus-astr-2.30`
- **Verification:** `primary-source`

##### Eratosthenes' alternative / 厄拉托斯忒尼斯的异说

- **Variant ID:** `pisces-eratosthenes`
- **Tradition EN:** Eratosthenes via Hyginus
- **Tradition zh-Hans:** 厄拉托斯忒尼斯（经许癸努斯）
- **Summary EN:** Hyginus cites Eratosthenes for a different account of the fish's origin, but the surviving chapter does not narrate its details.
- **Summary zh-Hans:** 许癸努斯引用了厄拉托斯忒尼斯关于鱼之起源的另一种说法，但现存本章并未叙述其细节。
- **Source refs:** `hyginus-astr-2.30`
- **Verification:** `primary-source`

**Uncertainties and gaps**

- **EN:** Hyginus mentions Eratosthenes' alternative but does not preserve its narrative. The archive does not reconstruct the missing details.
- **zh-Hans:** 许癸努斯提到厄拉托斯忒尼斯的异说，却未保留其叙事。本档案不重构这些缺失的细节。

### 3.12.4 Cultural Legacy

**Editorial cultural legacy — English original**

> Hyginus tells how Aphrodite and Eros escaped Typhon by taking fish form, and notes the Syrian abstention from fish. The two-fish figure is also a zodiac sign, but the sign and the IAU constellation are not the same object; the archive keeps the narrative, the taboo and the astronomical region distinct.

**Editorial cultural legacy — Simplified Chinese original**

> 许癸努斯讲述了阿佛洛狄忒与厄洛斯化作鱼形逃过提丰的故事，并提到叙利亚人忌讳吃鱼。双鱼图形同时也是一个占星宫位，但宫位与 IAU 星座并非同一对象；本档案把叙事、禁忌与天文天区区分开来。

**Legacy source refs:** `iau-constellations`, `aratus-phaenomena`, `theoi-star-myths`

### 3.12.5 Related Characters

**Characters associated in the page filter (`constellationIds` includes `pisces`): 3**

#### Aphrodite (阿佛洛狄忒)

- **ID:** `aphrodite`
- **Type:** `deity`
- **Epithet EN:** Goddess of Love
- **Epithet zh-Hans:** 爱神
- **Summary EN:** Olympian goddess of love; with Eros she escaped Typhon by taking the form of fish.
- **Summary zh-Hans:** 奥林匹斯爱神；她与厄洛斯一起化作鱼形，逃过提丰。
- **Constellation IDs:** `pisces`
- **Source refs:** `hyginus-astr-2.30`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Eros (厄洛斯)

- **ID:** `eros`
- **Type:** `deity`
- **Epithet EN:** The Winged Archer
- **Epithet zh-Hans:** 带翼弓箭手
- **Summary EN:** Son of Aphrodite; with her he escaped Typhon by taking the form of a fish.
- **Summary zh-Hans:** 阿佛洛狄忒之子；他与母亲一起化作鱼形，逃过提丰。
- **Constellation IDs:** `pisces`
- **Source refs:** `hyginus-astr-2.30`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

#### Typhon (提丰)

- **ID:** `typhon`
- **Type:** `monster`
- **Epithet EN:** The Storm-Monster
- **Epithet zh-Hans:** 风暴怪物
- **Summary EN:** Monster opposed to the gods; he pursued Aphrodite and Eros to the Euphrates and Pan in the Capricornus narrative.
- **Summary zh-Hans:** 与众神为敌的怪物；他把阿佛洛狄忒与厄洛斯追到幼发拉底河，并在摩羯座叙事中追逐潘。
- **Constellation IDs:** `capricornus`, `pisces`
- **Source refs:** `hyginus-astr-2.28`, `hyginus-astr-2.30`
- **Verification:** `primary-source`
- **Review status:** `draft`
- **Translation status:** `draft`

**Relationships associated with `pisces`: 3**

- **Aphrodite → Eros** — `rel-aphrodite-parent-eros`
  - Label EN: mother of Eros
  - Label zh-Hans: 厄洛斯的母亲
  - Type: `parentOf`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.30`

- **Typhon → Aphrodite** — `rel-typhon-pursue-aphrodite`
  - Label EN: pursued Aphrodite to the Euphrates
  - Label zh-Hans: 把阿佛洛狄忒追到幼发拉底河
  - Type: `pursued`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.30`

- **Typhon → Eros** — `rel-typhon-pursue-eros`
  - Label EN: pursued Eros with Aphrodite
  - Label zh-Hans: 连同阿佛洛狄忒一起追逐厄洛斯
  - Type: `pursued`; directed: `True`; confidence: `high`
  - Verification: `primary-source`; review: `draft`; translation: `draft`
  - Source refs: `hyginus-astr-2.30`


### 3.12.6 Sources and Further Reading

The page source list is the union of `mythology.sourceRefs`, editorial `sourceRefs`, stick-figure refs, every star’s `sourceRefs`, and `iau-constellations`. This yields **6 sources**.

| ID | Type | Author | Title | URL | Verification |
|---|---|---|---|---|---|
| `aratus-phaenomena` | `primary` | Aratus | Phaenomena | https://www.theoi.com/Text/AratusPhaenomena.html | `primary-source-retrieved` |
| `dcf21-iau-lines` | `dataset` | Dominic Ford | Constellation stick figures (IAU set) | https://github.com/dcf21/constellation-stick-figures | `dataset-verified-hash` |
| `hyg-v44` | `dataset` | HYG Database project (astronexus) | HYG Database v4.4 | https://codeberg.org/astronexus/hyg | `dataset-verified-hash` |
| `hyginus-astr-2.30` | `primary` | Hyginus | De Astronomia | https://www.thelatinlibrary.com/hyginus/hyginus2.shtml | `primary-source-retrieved` |
| `iau-constellations` | `reference` | International Astronomical Union | The Constellations | https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx | `reference-retrieved` |
| `theoi-star-myths` | `secondary` | Aaron J. Atsma | Star Myths | https://www.theoi.com/greek-mythology/star-myths.html | `secondary-source-retrieved` |

**Section-to-reference associations recorded in the data**

| Section | Explicit refs |
|---|---|
| Overview | `iau-constellations`, `hyginus-astr-2.30` |
| Astronomy overview | **MISSING / REQUIRES REVIEW** — no dedicated ref field |
| Narrative | `aratus-phaenomena`, `hyginus-astr-2.30`, `theoi-star-myths` |
| Cultural legacy | `iau-constellations`, `aratus-phaenomena`, `theoi-star-myths` |
| Mythology summary | `hyginus-astr-2.30`, `aratus-phaenomena`, `theoi-star-myths` |
| Star chart / catalogue | `hyg-v44` |
| Stick figure | `dcf21-iau-lines` |
| Variants | `pisces-aphrodite-eros`: `hyginus-astr-2.30`; `pisces-eratosthenes`: `hyginus-astr-2.30` |
| Characters | `aphrodite`: `hyginus-astr-2.30`; `eros`: `hyginus-astr-2.30`; `typhon`: `hyginus-astr-2.28`, `hyginus-astr-2.30` |
| Relations | `rel-aphrodite-parent-eros`: `hyginus-astr-2.30`; `rel-typhon-pursue-aphrodite`: `hyginus-astr-2.30`; `rel-typhon-pursue-eros`: `hyginus-astr-2.30` |

**Reference editions shown on every detail page**

- `aratus-phaenomena-kidd` — Aratus, *Phaenomena*, ed. Douglas Kidd (Cambridge University Press, 1997); 608 pp.; ISBN 0 521 58230 X; status `bibliographic-metadata-verified`. Local path: `references/Aratus Phaenomena (Douglas Kidd (editor, translator etc.) (z-library.sk, 1lib.sk, z-lib.sk).pdf`. Rights: Modern critical edition, translation and commentary; copyright Cambridge University Press. Not reproduced or quoted in the site.
- `hyginus-astr-vire-1992` — Hyginus, *De astronomia*, ed. Ghislaine Viré (B. G. Teubner, Stuttgart/Leipzig, 1992); 236 pp.; ISBN 3-519-01438-6; status `bibliographic-metadata-verified`. Local path: `references/De astronomia ed. Ghislaine Viré. Stugardiae et Lipsiae Teubner, 1992. BT ( etc.) (z-library.sk, 1lib.sk, z-lib.sk).pdf`. Rights: Modern critical edition; copyright B. G. Teubner. Not reproduced or quoted in the site.

**Sources present but not explicitly tied to a sentence or claim:** section-level and variant-level refs above are the only structural associations. The source register’s `usedFor` fields are broad topic labels; they are not sentence-level evidence maps.

### 3.12.7 Editorial Review Checklist

#### A. Content structure
- All seven rendered detail-page sections are present: Overview, Star chart, Astronomy, Mythology, Cultural legacy, Related characters, and Sources (six requested content categories plus the separate focused Star chart).
- The editorial JSON contains all four prose fields in both languages (`overview`, `astronomyOverview`, `narrative`, `culturalLegacy`).
- Star inventory: 17 rows; 17 vertices; 18 segments. Character associations: 3; relations: 3; variants: 2.
- **MISSING:** All star proper-name Chinese fields are `null` (`nameStatus: zh-Hans-pending`). The page falls back to English names.
- **INCOMPLETE TRANSLATION:** Chinese star names are absent; this is not a completed Chinese localization. Character, relation and variant Chinese are present but remain archive draft.
- **REQUIRES REVIEW:** the `astronomyOverview` prose has no dedicated source-ref field; the page relies on the generic editorial `sourceRefs` and data records.
- **REQUIRES REVIEW:** `review.images` is `missing` and `assets` is `[]` despite the project illustration integration; this audit does not change those records.
#### B. Repetition
- Aphrodite/Eros/Typhon, the fish transformation and the Syrian fish taboo recur in overview, narrative, legacy, summary and variants.
- The Eratosthenes alternative is mentioned in narrative, summary and a variant, but its missing narrative is not resolved.
#### C. English writing
- The archive uses "Fishes" in the IAU name and "two fishes" in the narrative; check capitalization and number conventions.
- "The fish’s origin" in the variant may obscure that the constellation is a pair; review wording.
- Theoi is used for the secondary summary.
#### D. Chinese translation
- Chinese astronomy leaves Alpherg in English; star names are missing.
- The Chinese uses 双鱼座/一对鱼/两条鱼; these are contextually related but should be checked for consistency.
- Theoi remains untranslated.
#### E. Research accuracy and source status
- The Eratosthenes alternative is explicitly incomplete; the page must not reconstruct it.
- The Syrian fish taboo and Aphrodite/Eros flight need source-level verification against Hyginus 2.30.
- Section-level refs present: overview `iau-constellations`, `hyginus-astr-2.30`; narrative `aratus-phaenomena`, `hyginus-astr-2.30`, `theoi-star-myths`; legacy `iau-constellations`, `aratus-phaenomena`, `theoi-star-myths`.
- Variants marked `secondary-source`: none.
- Character records: 3; all have bilingual names/epithets/summaries and source refs, but reviewStatus/translationStatus are archive draft. Relations: 3; all have source refs, but reviewStatus/translationStatus are draft.


---

## 4. Cross-Constellation Editorial Issues

### 4.1 Inconsistent terminology and naming

- **Pollux / Polydeuces.** Gemini’s overview, summary and star name use *Pollux*, while the narrative uses *Polydeuces*. The character ID is `polydeuces`; Chinese consistently uses 波吕丢刻斯. Review whether all English page copy should use one surface form and how the Greek/Latin name is presented.
- **Scorpius / Scorpio.** All canonical data uses `scorpius` and *Scorpius*; the image archive/file uses *Scorpio*. Do not silently rename either; document the asset convention.
- **Capricornus / Capricorn.** Data uses *Capricornus*; the source image file uses *Capricorn*; the cultural-legacy text uses *Capricorn* for the astrological sign. This is defensible but should be explained consistently.
- **The Virgin / Maiden / Justice.** Virgo’s IAU epithet is *The Virgin*; the narrative uses *Maiden*, *Justice*, *Astraea*, and several alternatives. These are not interchangeable without qualification.
- **Aegipan / Pan.** Capricornus uses both names and explicitly notes that the chapter’s relationship between them is not fully consistent.
- **Earth / Gaia.** Scorpius alternates *Earth*, *Gaia*, and *Earth/Gaia*.
- **Aselli / donkeys.** Cancer uses the Latin *Aselli* in one place and *donkeys* in another; Chinese uses 阿塞利 and 驴子.
- **Centaur / centaur.** Sagittarius uses both capitalized and lowercase forms; the IAU/English name *The Archer* is distinct from the creature.
- **Theoi.** Used throughout as an informal source attribution for Aaron J. Atsma’s *Star Myths*; the register title is `Star Myths`, not “Theoi”.
- **HYG star names in Chinese prose.** Chinese astronomy paragraphs retain English proper names (Hamal, Aldebaran, Castor, Pollux, Spica, Antares, Regulus, Kaus Australis, Deneb Algedi, Alpherg, Sadalsuud, etc.). This is an untranslated technical-name layer, not a complete Chinese localization.

### 4.2 Similar or duplicated descriptions

- The **Aries** flight/fleece sequence appears in overview, narrative, legacy, summary and three variants.
- **Taurus** repeats Europa/Io and Hyades/Pleiades across overview, narrative, legacy, summary and four variants; star counts are repeated in overview/astronomy.
- **Gemini** repeats the Dioscuri devotion and alternative pairs across five sections.
- **Cancer** repeats the crab/Hydra episode and the Aselli material across five sections.
- **Leo** repeats the Nemean Lion/Heracles narrative and the Zeus/Hera disagreement.
- **Virgo** repeats Astraea/Justice and the five identifications; Libra’s scales overlap Virgo’s legacy and narrative.
- **Libra** repeats scales-vs-claws and Astraea/Tyche; the same material appears on Scorpius.
- **Scorpius** repeats Orion’s opposition and the Libra-as-claws variant.
- **Sagittarius** repeats Crotus, Eupheme, the Muses and the Centaur alternative.
- **Capricornus** repeats Aegipan/Pan and the fish-tail flight.
- **Aquarius** repeats the three identities and the water/kingship/gods interpretation.
- **Pisces** repeats Aphrodite/Eros/Typhon and the fish taboo.
- These overlaps are not automatically redundant: overview, narrative, legacy and variant sections serve different editorial functions. The review question is whether each repetition adds evidence, interpretation, or a distinct tradition. The audit flags them for deliberate compression or cross-linking only after source review.

### 4.3 Inconsistent astronomical terminology

- “IAU region”, “IAU constellation”, “constellation region”, and “sky region” are used for the same concept; the archive should fix one primary term and explain the distinction from a zodiac sign.
- “Brighter than magnitude 6” (page label) and “starsBrighterThan6” (data field) are consistent in meaning but not visually marked as a magnitude limit in every sentence.
- “Apparent area” is always `null` and the page says “Not included in the current archive”; the absence is data, not a measurement of zero.
- Star “distance” sometimes means parsecs, while the English prose sometimes leaves the unit implicit; the table uses pc.
- “Stick-figure span” is twice the map radius; the page does not explain the derivation.
- The term “catasterism” is used without a glossary definition.
- **Chinese star names** are absent throughout the star table; this is the largest terminology gap, not a stylistic preference.
- The Chinese prose mixes translated constellation/character names with untranslated star names and source names.

### 4.4 Inconsistent Chinese translations

- The page-level Chinese editorial prose is marked revised-unreviewed; characters, relations and variants remain archive draft. The same page can therefore mix revision layers.
- **Aries:** Chinese narrative adds “献给当地神庙” while English says “dedicated its fleece”.
- **Cancer:** 阿塞利 vs 驴子 for Aselli/donkeys.
- **Gemini:** 波吕丢刻斯 in Chinese prose vs *Pollux* in English/star table.
- **Virgo:** 阿斯特赖亚/阿斯特赖俄斯 and the five alternative names need glossary checks.
- **Capricornus:** 埃癸潘/潘 relationship; 阿玛尔忒亚 is secondary.
- **Pisces:** 双鱼座 / 一对鱼 / 两条鱼.
- **Scorpius:** 盖亚 / 大地女神.
- **Libra:** 天秤 / 秤; the distinction may be useful for constellation vs object but must be intentional.
- **Sagittarius:** 射手座（人马座） vs 半人马; do not treat these as the same entity.
- Source titles, author names, *Theoi*, and star proper names remain English in Chinese contexts.

### 4.5 Other coherence issues

- The top-level `translationNote` and editorial `translationNote` describe different Chinese revision states; the page-level revision badge is driven by the editorial entry, while the profile mythology status remains `draft`.
- `review.images` remains `missing` and `assets` remains empty despite the integrated illustration set; asset metadata and review state are stale.
- No `characters.json` or `relations.json` records have been promoted beyond draft; their Chinese summaries are present but not certified.
- Libra has no character-to-character relationships; the page displays the “no relationships” message. This is an intentional gap to preserve, not an invitation to invent edges.
- Variant records have no `reviewStatus` or `translationStatus` fields; their verification status (`primary-source`/`secondary-source`) does not certify their Chinese draft.
- All source associations are section-level or record-level. No sentence-level claim map exists.
- Source `usedFor` labels are broad and sometimes refer to planned uses; they are not proof of support for every sentence.

### 4.6 Source/status counts

- 12 profiles; all have `review.status: draft`.
- 12 editorial entries; all have `reviewStatus: revised-unreviewed` and `translationStatus: revised`.
- 12 mythology summaries; all `translationStatus: draft`.
- 43 characters; all `reviewStatus: draft`, `translationStatus: draft`; verification split between `primary-source` and `secondary-source`.
- 47 relations; all `reviewStatus: draft`, `translationStatus: draft`; verification includes `primary-source`, `secondary-source`, and `mixed`.
- 24 source records; 18 source IDs occur in detail-page source sets; 6 do not.
- 12 star tables with 142 total star rows; all Chinese proper names are null.

## 5. Source Audit

### 5.1 Source register

The source register contains 24 entries. Full metadata is reproduced here; the per-constellation sections show the subset rendered on each page.


#### `apollodorus-bibliotheca`

- **Type:** `primary`
- **Author / institution:** Apollodorus
- **Title:** Bibliotheca
- **Version:** James George Frazer, Loeb Classical Library (1921); Perseus Digital Library
- **Locator:** 1.9.1 (Phrixus and Helle)
- **Language:** en
- **URL:** https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0548.tlg001.perseus-eng2/section:1.9.1/
- **Accessed:** 2026-12-04
- **Verification status:** `primary-source-retrieved`
- **Used for:** ["Aries: Phrixus, Helle, the flight, and the fleece"]
- **Rights:** Frazer's Loeb translation is public domain in the United States; Perseus presentation terms apply. Used as a primary-text finding aid; no long passage is reproduced.
- **Notes:** The passage supplies the flight and Helle's fall; it does not supply Hyginus's Ammon/Hermippus/Leon alternatives.

#### `aratus-phaenomena`

- **Type:** `primary`
- **Author / institution:** Aratus
- **Title:** Phaenomena
- **Version:** A. W. Mair, Loeb Classical Library 129 (1921); Theoi Classical Texts transcription
- **Locator:** 96–136 (Virgo/Justice); 239–245 (Pisces); 545–549 (zodiacal Claws); 634–645 (Orion and Scorpius)
- **Language:** en
- **URL:** https://www.theoi.com/Text/AratusPhaenomena.html
- **Accessed:** 2026-12-04
- **Verification status:** `primary-source-retrieved`
- **Used for:** ["Aratus's Justice narrative", "Orion and Scorpius", "zodiacal Claws", "Pisces star description"]
- **Rights:** Mair's 1921 Loeb translation is public domain in the United States; the Theoi transcription and site presentation carry their own terms. Used as a primary-text finding aid; no long passage is reproduced.
- **Notes:** Passage locators are Aratean line numbers, checked against the Theoi transcription. This is not a critical edition; Kidd 1997 is the editorial reference.

#### `dcf21-iau-lines`

- **Type:** `dataset`
- **Author / institution:** Dominic Ford
- **Title:** Constellation stick figures (IAU set)
- **Version:** 2015-2025
- **Locator:** MISSING
- **Language:** en
- **URL:** https://github.com/dcf21/constellation-stick-figures
- **Accessed:** 2026-11-20
- **Verification status:** `dataset-verified-hash`
- **Used for:** ["traditional stick-figure polylines", "neighbouring-constellation vertex flags"]
- **Rights:** GPLv3 per the file header and repository README. The README also states that the underlying IAU figures are CC BY 4.0. Treat both as applicable and obtain legal review before distribution.
- **Notes:** Local file is byte-identical to the upstream file. The GPLv3 header is preserved.

#### `hyg-v44`

- **Type:** `dataset`
- **Author / institution:** HYG Database project (astronexus)
- **Title:** HYG Database v4.4
- **Version:** 4.4
- **Locator:** MISSING
- **Language:** en
- **URL:** https://codeberg.org/astronexus/hyg
- **Accessed:** 2026-11-20
- **Verification status:** `dataset-verified-hash`
- **Used for:** ["star positions", "magnitudes", "spectral types", "distances", "HIP identifiers"]
- **Rights:** CC BY-SA 4.0. Attribution and share-alike apply to adaptations and redistribution.
- **Notes:** Local file is byte-identical to the official v4.4 CSV after decompression. See manifest.json for hashes.

#### `hyg-v44-version-info`

- **Type:** `dataset-documentation`
- **Author / institution:** HYG Database project (astronexus)
- **Title:** HYG version changes (v4.4 and earlier)
- **Version:** 4.4
- **Locator:** MISSING
- **Language:** en
- **URL:** https://codeberg.org/astronexus/hyg/raw/branch/main/data/hyg/version-info.md
- **Accessed:** 2026-11-20
- **Verification status:** `dataset-documentation-retrieved`
- **Used for:** ["HIP 55203 deletion note", "Xi Ursae Majoris cross-identification"]
- **Rights:** CC BY-SA 4.0, as part of the HYG repository.
- **Notes:** The note explicitly states that HIP 55203 was deleted because it was not associated with a valid data set, while the Xi UMa components keep HD/HR/Gliese IDs.

#### `hyginus-astr-2.20`

- **Type:** `primary`
- **Author / institution:** Hyginus
- **Title:** De Astronomia
- **Version:** MISSING
- **Locator:** 2.20 (Aries); Viré 1992, pp. 59–62
- **Language:** la
- **URL:** https://www.thelatinlibrary.com/hyginus/hyginus2.shtml
- **Accessed:** 2026-11-20
- **Verification status:** `primary-source-retrieved`
- **Used for:** ["Aries myth", "catasterism", "alternative traditions"]
- **Rights:** Classical Latin text: public domain. No explicit site licence was verified for the HTML edition; cite the edition and verify before redistribution.
- **Notes:** Latin text used as the primary textual basis. A local copy of Viré's 1992 Teubner edition is listed under reference editions; passage-level collation was not performed.

#### `hyginus-astr-2.21`

- **Type:** `primary`
- **Author / institution:** Hyginus
- **Title:** De Astronomia
- **Version:** MISSING
- **Locator:** 2.21 (Taurus); Viré 1992, pp. 63–65
- **Language:** la
- **URL:** https://www.thelatinlibrary.com/hyginus/hyginus2.shtml
- **Accessed:** 2026-11-20
- **Verification status:** `primary-source-retrieved`
- **Used for:** ["Taurus myth", "Hyades", "Pleiades", "Io", "Europa"]
- **Rights:** Classical Latin text: public domain. No explicit site licence was verified for the HTML edition; cite the edition and verify before redistribution.
- **Notes:** Latin text used as the primary textual basis. A local copy of Viré's 1992 Teubner edition is listed under reference editions; passage-level collation was not performed.

#### `hyginus-astr-2.22`

- **Type:** `primary`
- **Author / institution:** Hyginus
- **Title:** De Astronomia
- **Version:** MISSING
- **Locator:** 2.22 (Gemini); Viré 1992, p. 66
- **Language:** la
- **URL:** https://www.thelatinlibrary.com/hyginus/hyginus2.shtml
- **Accessed:** 2026-11-20
- **Verification status:** `primary-source-retrieved`
- **Used for:** ["Gemini myth", "Dioscuri", "alternative traditions"]
- **Rights:** Classical Latin text: public domain. No explicit site licence was verified for the HTML edition; cite the edition and verify before redistribution.
- **Notes:** Latin text used as the primary textual basis. A local copy of Viré's 1992 Teubner edition is listed under reference editions; passage-level collation was not performed.

#### `hyginus-astr-2.23`

- **Type:** `primary`
- **Author / institution:** Hyginus
- **Title:** De Astronomia
- **Version:** MISSING
- **Locator:** 2.23 (Cancer); Viré 1992, pp. 67–68
- **Language:** la
- **URL:** https://www.thelatinlibrary.com/hyginus/hyginus2.shtml
- **Accessed:** 2026-11-20
- **Verification status:** `primary-source-retrieved`
- **Used for:** ["Cancer myth", "Aselli", "Heracles and the Hydra"]
- **Rights:** Classical Latin text: public domain. No explicit site licence was verified for the HTML edition; cite the edition and verify before redistribution.
- **Notes:** Latin text used as the primary textual basis. A local copy of Viré's 1992 Teubner edition is listed under reference editions; passage-level collation was not performed.

#### `hyginus-astr-2.24`

- **Type:** `primary`
- **Author / institution:** Hyginus
- **Title:** De Astronomia
- **Version:** MISSING
- **Locator:** 2.24 (Leo); Viré 1992, pp. 69–70
- **Language:** la
- **URL:** https://www.thelatinlibrary.com/hyginus/hyginus2.shtml
- **Accessed:** 2026-11-20
- **Verification status:** `primary-source-retrieved`
- **Used for:** ["Leo myth", "Nemean Lion", "Coma Berenices aside"]
- **Rights:** Classical Latin text: public domain. No explicit site licence was verified for the HTML edition; cite the edition and verify before redistribution.
- **Notes:** Latin text used as the primary textual basis. A local copy of Viré's 1992 Teubner edition is listed under reference editions; passage-level collation was not performed.

#### `hyginus-astr-2.25`

- **Type:** `primary`
- **Author / institution:** Hyginus
- **Title:** De Astronomia
- **Version:** MISSING
- **Locator:** 2.25 (Virgo); Viré 1992, p. 71
- **Language:** la
- **URL:** https://www.thelatinlibrary.com/hyginus/hyginus2.shtml
- **Accessed:** 2026-11-20
- **Verification status:** `primary-source-retrieved`
- **Used for:** ["Virgo myth", "Astraea", "alternative identifications"]
- **Rights:** Classical Latin text: public domain. No explicit site licence was verified for the HTML edition; cite the edition and verify before redistribution.
- **Notes:** Latin text used as the primary textual basis. A local copy of Viré's 1992 Teubner edition is listed under reference editions; passage-level collation was not performed.

#### `hyginus-astr-2.26`

- **Type:** `primary`
- **Author / institution:** Hyginus
- **Title:** De Astronomia
- **Version:** MISSING
- **Locator:** 2.26 (Scorpius; includes Libra); Viré 1992, p. 72
- **Language:** la
- **URL:** https://www.thelatinlibrary.com/hyginus/hyginus2.shtml
- **Accessed:** 2026-11-20
- **Verification status:** `primary-source-retrieved`
- **Used for:** ["Scorpius myth", "Libra as the scorpion's claws", "Orion"]
- **Rights:** Classical Latin text: public domain. No explicit site licence was verified for the HTML edition; cite the edition and verify before redistribution.
- **Notes:** Latin text used as the primary textual basis. Libra is discussed within the Scorpius chapter. A local copy of Viré's 1992 Teubner edition is listed under reference editions; passage-level collation was not performed.

#### `hyginus-astr-2.27`

- **Type:** `primary`
- **Author / institution:** Hyginus
- **Title:** De Astronomia
- **Version:** MISSING
- **Locator:** 2.27 (Sagittarius); Viré 1992, p. 73
- **Language:** la
- **URL:** https://www.thelatinlibrary.com/hyginus/hyginus2.shtml
- **Accessed:** 2026-11-20
- **Verification status:** `primary-source-retrieved`
- **Used for:** ["Sagittarius myth", "Crotus", "Centaur alternative"]
- **Rights:** Classical Latin text: public domain. No explicit site licence was verified for the HTML edition; cite the edition and verify before redistribution.
- **Notes:** Latin text used as the primary textual basis. A local copy of Viré's 1992 Teubner edition is listed under reference editions; passage-level collation was not performed.

#### `hyginus-astr-2.28`

- **Type:** `primary`
- **Author / institution:** Hyginus
- **Title:** De Astronomia
- **Version:** MISSING
- **Locator:** 2.28 (Capricornus); Viré 1992, p. 74
- **Language:** la
- **URL:** https://www.thelatinlibrary.com/hyginus/hyginus2.shtml
- **Accessed:** 2026-11-20
- **Verification status:** `primary-source-retrieved`
- **Used for:** ["Capricornus myth", "Aegipan", "Pan and Typhon"]
- **Rights:** Classical Latin text: public domain. No explicit site licence was verified for the HTML edition; cite the edition and verify before redistribution.
- **Notes:** Latin text used as the primary textual basis. A local copy of Viré's 1992 Teubner edition is listed under reference editions; passage-level collation was not performed.

#### `hyginus-astr-2.29`

- **Type:** `primary`
- **Author / institution:** Hyginus
- **Title:** De Astronomia
- **Version:** MISSING
- **Locator:** 2.29 (Aquarius); Viré 1992, p. 75
- **Language:** la
- **URL:** https://www.thelatinlibrary.com/hyginus/hyginus2.shtml
- **Accessed:** 2026-11-20
- **Verification status:** `primary-source-retrieved`
- **Used for:** ["Aquarius myth", "Ganymede", "Deucalion", "Cecrops"]
- **Rights:** Classical Latin text: public domain. No explicit site licence was verified for the HTML edition; cite the edition and verify before redistribution.
- **Notes:** Latin text used as the primary textual basis. A local copy of Viré's 1992 Teubner edition is listed under reference editions; passage-level collation was not performed.

#### `hyginus-astr-2.30`

- **Type:** `primary`
- **Author / institution:** Hyginus
- **Title:** De Astronomia
- **Version:** MISSING
- **Locator:** 2.30 (Pisces); Viré 1992, p. 76
- **Language:** la
- **URL:** https://www.thelatinlibrary.com/hyginus/hyginus2.shtml
- **Accessed:** 2026-11-20
- **Verification status:** `primary-source-retrieved`
- **Used for:** ["Pisces myth", "Aphrodite and Eros", "Typhon"]
- **Rights:** Classical Latin text: public domain. No explicit site licence was verified for the HTML edition; cite the edition and verify before redistribution.
- **Notes:** Latin text used as the primary textual basis. A local copy of Viré's 1992 Teubner edition is listed under reference editions; passage-level collation was not performed.

#### `iau-constellations`

- **Type:** `reference`
- **Author / institution:** International Astronomical Union
- **Title:** The Constellations
- **Version:** MISSING
- **Locator:** MISSING
- **Language:** en
- **URL:** https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx
- **Accessed:** 2026-11-20
- **Verification status:** `reference-retrieved`
- **Used for:** ["official constellation definitions", "IAU abbreviations", "academic distinction between regions and figures"]
- **Rights:** Text copyright IAU unless otherwise stated. The constellation charts/images are released under CC BY 4.0; individual images carry their own credits.
- **Notes:** The IAU explicitly states that no stick figures are formally defined for IAU constellations.

#### `in-the-sky-ecliptic`

- **Type:** `reference`
- **Author / institution:** Dominic Ford
- **Title:** Ecliptic
- **Version:** MISSING
- **Locator:** MISSING
- **Language:** en
- **URL:** https://in-the-sky.org/article.php?term=ecliptic
- **Accessed:** 2026-11-20
- **Verification status:** `secondary-reference-retrieved`
- **Used for:** ["Ophiuchus note", "ecliptic vs zodiac signs", "constellation sizes"]
- **Rights:** Site copyright Dominic Ford 2011-2026. Cited as a supplementary educational source; no prose is copied.
- **Notes:** Supplementary source for the Ophiuchus educational note. It is not one of the project's core sources.

#### `nasa-space-place`

- **Type:** `reference`
- **Author / institution:** NASA Space Place
- **Title:** What Are Constellations?
- **Version:** MISSING
- **Locator:** MISSING
- **Language:** en
- **URL:** https://spaceplace.nasa.gov/constellations/en/
- **Accessed:** 2026-11-20
- **Verification status:** `reference-retrieved`
- **Used for:** ["public-facing astronomy/astrology distinction"]
- **Rights:** NASA media guidelines. Individual images carry credits; third-party components may have separate rights.
- **Notes:** Used for the educational distinction between astronomy and astrology; no NASA images are included.

#### `ovid-metamorphoses`

- **Type:** `primary`
- **Author / institution:** Ovid
- **Title:** Metamorphoses
- **Version:** A. S. Kline English translation, University of Virginia Electronic Text Center
- **Locator:** 2.833–875 (Jupiter and Europa)
- **Language:** en
- **URL:** https://ovid.lib.virginia.edu/trans/Metamorph.htm
- **Accessed:** 2026-12-04
- **Verification status:** `primary-source-retrieved`
- **Used for:** ["Taurus: Jupiter and Europa"]
- **Rights:** Modern translation by A. S. Kline; assume copyright. Cited as a primary-text finding aid; no translation is reproduced.
- **Notes:** The passage supports the Europa narrative only; it is not used as evidence for the Io identification or for the Hyades/Pleiades etiologies.

#### `simbad`

- **Type:** `reference`
- **Author / institution:** CDS / SIMBAD
- **Title:** SIMBAD Astronomical Database
- **Version:** MISSING
- **Locator:** MISSING
- **Language:** en
- **URL:** https://simbad.cfa.harvard.edu/simbad/
- **Accessed:** MISSING
- **Verification status:** `not-accessible-during-audit`
- **Used for:** ["planned independent cross-identification"]
- **Rights:** Service terms and citation requirements apply; do not bulk-redistribute.
- **Notes:** Unavailable on 2026-11-20 (timeout and HTTP 404 from the CDS mirror). Not used to verify any claim in this archive.

#### `stellarium`

- **Type:** `reference`
- **Author / institution:** Stellarium contributors
- **Title:** Stellarium
- **Version:** MISSING
- **Locator:** MISSING
- **Language:** en
- **URL:** https://stellarium.org/
- **Accessed:** 2026-11-20
- **Verification status:** `reference-only`
- **Used for:** ["planned visualization reference"]
- **Rights:** Application code is GPLv2 (COPYING). Sky-culture data and assets may carry separate licences; verify per asset.
- **Notes:** No Stellarium code or assets are included in this phase.

#### `theoi-hyginus-grant`

- **Type:** `translation`
- **Author / institution:** Mary Grant
- **Title:** Hyginus, Astronomica 2.1-17 (English translation)
- **Version:** MISSING
- **Locator:** Astronomica 2.1-17
- **Language:** en
- **URL:** https://www.theoi.com/Text/HyginusAstronomica.html
- **Accessed:** 2026-11-20
- **Verification status:** `translation-reference-only`
- **Used for:** ["general translation reference; not used for zodiac chapters 2.20-30"]
- **Rights:** Modern translation by Mary Grant (1960). Assume copyright. Not copied into this archive; cited only as a reference for checking.
- **Notes:** The Theoi page retrieved for this project covers Astronomica 2.1-17 only. The zodiac chapters 2.20-30 were read in Latin. The Grant translation is not redistributed.

#### `theoi-star-myths`

- **Type:** `secondary`
- **Author / institution:** Aaron J. Atsma
- **Title:** Star Myths
- **Version:** MISSING
- **Locator:** constellation summaries
- **Language:** en
- **URL:** https://www.theoi.com/greek-mythology/star-myths.html
- **Accessed:** 2026-11-20
- **Verification status:** `secondary-source-retrieved`
- **Used for:** ["finding aid", "alternative traditions", "cross-checking Hyginus locators"]
- **Rights:** Site copyright 2000-2017 Aaron J. Atsma. Used as a finding aid only; no prose or images are copied into this archive.
- **Notes:** Theoi's summaries often cite Hyginus by book/chapter. They are not a critical edition.

### 5.2 Page-level source coverage

| Constellation | Page source IDs | Count | Section-level refs present | Astronomy ref field |
|---|---|---:|---|---|
| Aries | `apollodorus-bibliotheca`, `dcf21-iau-lines`, `hyg-v44`, `hyginus-astr-2.20`, `iau-constellations`, `theoi-star-myths` | 6 | Overview, narrative, legacy; variants/characters/relations separately | **MISSING / REQUIRES REVIEW** |
| Taurus | `dcf21-iau-lines`, `hyg-v44`, `hyginus-astr-2.21`, `iau-constellations`, `ovid-metamorphoses`, `theoi-star-myths` | 6 | Overview, narrative, legacy; variants/characters/relations separately | **MISSING / REQUIRES REVIEW** |
| Gemini | `dcf21-iau-lines`, `hyg-v44`, `hyginus-astr-2.22`, `iau-constellations`, `theoi-star-myths` | 5 | Overview, narrative, legacy; variants/characters/relations separately | **MISSING / REQUIRES REVIEW** |
| Cancer | `dcf21-iau-lines`, `hyg-v44`, `hyginus-astr-2.23`, `iau-constellations`, `theoi-star-myths` | 5 | Overview, narrative, legacy; variants/characters/relations separately | **MISSING / REQUIRES REVIEW** |
| Leo | `dcf21-iau-lines`, `hyg-v44`, `hyginus-astr-2.24`, `iau-constellations`, `theoi-star-myths` | 5 | Overview, narrative, legacy; variants/characters/relations separately | **MISSING / REQUIRES REVIEW** |
| Virgo | `aratus-phaenomena`, `dcf21-iau-lines`, `hyg-v44`, `hyginus-astr-2.25`, `hyginus-astr-2.26`, `iau-constellations`, `theoi-star-myths` | 7 | Overview, narrative, legacy; variants/characters/relations separately | **MISSING / REQUIRES REVIEW** |
| Libra | `aratus-phaenomena`, `dcf21-iau-lines`, `hyg-v44`, `hyginus-astr-2.26`, `iau-constellations`, `theoi-star-myths` | 6 | Overview, narrative, legacy; variants/characters/relations separately | **MISSING / REQUIRES REVIEW** |
| Scorpius | `aratus-phaenomena`, `dcf21-iau-lines`, `hyg-v44`, `hyginus-astr-2.26`, `iau-constellations`, `theoi-star-myths` | 6 | Overview, narrative, legacy; variants/characters/relations separately | **MISSING / REQUIRES REVIEW** |
| Sagittarius | `dcf21-iau-lines`, `hyg-v44`, `hyginus-astr-2.27`, `iau-constellations`, `theoi-star-myths` | 5 | Overview, narrative, legacy; variants/characters/relations separately | **MISSING / REQUIRES REVIEW** |
| Capricornus | `dcf21-iau-lines`, `hyg-v44`, `hyginus-astr-2.28`, `iau-constellations`, `theoi-star-myths` | 5 | Overview, narrative, legacy; variants/characters/relations separately | **MISSING / REQUIRES REVIEW** |
| Aquarius | `dcf21-iau-lines`, `hyg-v44`, `hyginus-astr-2.29`, `iau-constellations`, `theoi-star-myths` | 5 | Overview, narrative, legacy; variants/characters/relations separately | **MISSING / REQUIRES REVIEW** |
| Pisces | `aratus-phaenomena`, `dcf21-iau-lines`, `hyg-v44`, `hyginus-astr-2.30`, `iau-constellations`, `theoi-star-myths` | 6 | Overview, narrative, legacy; variants/characters/relations separately | **MISSING / REQUIRES REVIEW** |

### 5.3 Sources present but not clearly linked to specific page claims

- All source associations in the editorial layer are **section-level**: `overviewSourceRefs`, `narrativeSourceRefs`, `legacySourceRefs`. They do not identify individual sentences or claims.
- `astronomyOverview` has **no dedicated source-ref field**. Numerical facts can be traced to HYG v4.4 and the IAU region concept, but the record does not state that mapping per sentence.
- The mythology summary has a whole-section `sourceRefs` list; variants each have refs, but the summary’s individual claims are not individually mapped.
- Character and relation records have `sourceRefs` per record, not per phrase.
- Page method copy (`noneCurated`, `visibilityNote`, `dataNote`, location note) is editorial policy; it is not a cited factual claim, but it also has no source refs.
- Source register `usedFor` strings are broad topic labels (for example “Aries myth”, “alternative traditions”), not evidence that every sentence in that page is supported.

### 5.4 Claims/sections requiring external verification

No claim below is declared false. These are traceability/verification flags only.

- **All astronomy overviews:** star counts, brightest-star identities/magnitudes, and “largest/smallest among the twelve” comparisons need a fresh HYG/IAU data check even though the normalized star data supports them.
- **All cultural-legacy sections:** historical/cultural influence claims have section refs but need source-to-sentence verification.
- **Aries:** temple detail in Chinese; Ammon/Hermippus/Leon variants; Leon’s full wording absent from the Latin chapter; Nubes/Nephele relationship.
- **Taurus:** Ovid used for Europa only; Io and Hyades/Pleiades claims; faintest Pleiad detail.
- **Gemini:** parentage of Castor/Polydeuces; Heracles/Apollo and Triptolemus/Iasion alternatives.
- **Cancer:** Hera sends crab vs crab comes from marsh; two incompatible Aselli stories.
- **Leo:** Zeus vs Hera catasterism; Theoi summary vs Hyginus.
- **Virgo:** five identifications; Aratus vs Hyginus; scales/claws overlap with Libra.
- **Libra:** “earliest surviving descriptions”, Aratus’s Claws, Roman naming; scales of Astraea/Tyche are secondary summaries.
- **Scorpius:** Gaia/Earth sender; Orion parentage/death; Artemis request; Libra-as-claws.
- **Sagittarius:** Crotus/Eupheme/Muses; Chiron alternative; “Centaurs do not use bows”.
- **Capricornus:** Aegipan/Pan relationship; Amalthea outside the cited chapter; fish-tail explanation.
- **Aquarius:** Ganymede/Deucalion/Cecrops alternatives; flood and libation details.
- **Pisces:** Eratosthenes alternative explicitly missing; Syrian fish taboo; Aphrodite/Eros flight.

### 5.5 References that appear incomplete

- The eleven `hyginus-astr-2.20`–`2.30` records have a locator and Latin URL but `version: MISSING`; the local Viré edition is separately listed.
- `dcf21-iau-lines`, `hyg-v44`, `iau-constellations`, `in-the-sky-ecliptic`, `nasa-space-place`, `simbad`, and `stellarium` lack at least one of version/locator.
- `simbad` is explicitly `not-accessible-during-audit`; it is not used to verify any claim.
- `theoi-hyginus-grant` covers Astronomica 2.1–2.17 only and is explicitly not used for the zodiac chapters 2.20–2.30.
- Both local reference editions are not publicly linked (`localPath` points into `references/`); their bibliographic metadata is marked verified but their texts are not distributed.
- No public URL is recorded for the two local reference editions, by design.
- The image files are not represented in `assets.json`; source/licence/alt metadata for the illustrations is therefore absent from the normalized asset register.
- Source `usedFor` values are not a complete claim map.

### 5.6 Possible inconsistencies between content and recorded sources

- **Aries Chinese narrative** adds a temple dedication not present in the English source sentence; requires review against Hyginus/Apollodorus.
- **Leo** has a Zeus/Hera conflict between Hyginus and Theoi; the data itself records the Hera relation as secondary-source/medium confidence, but the prose presents both.
- **Libra** uses secondary summaries for the scales-of-Astraea/Tyche variants while the primary Hyginus chapter treats the claws; the distinction is stated but needs editorial sign-off.
- **Capricornus** explicitly says Aegipan/Pan are not fully consistent; the prose’s synthesis should not imply a resolved identity.
- **Pisces** explicitly says the Eratosthenes alternative is not preserved; any attempt to supply its missing narrative would exceed the evidence.
- **Sagittarius** marks Chiron as secondary and not Hyginus’s preferred account; the Chiron material should stay labeled.
- **Status mismatch:** `review.images: missing` / `assets: []` vs the integrated illustrations; no source/licence record was added in this phase.
- **Translation mismatch:** top-level Chinese is described as machine-generated draft; editorial Chinese is described as revised-unreviewed; profile/variant/character Chinese is still draft.
- **Source use:** `in-the-sky-ecliptic` and `nasa-space-place` support top-level educational notices but are absent from detail-page source sets; this is not an error, but a scope distinction that should be explicit.

### 5.7 Unused or not-page-linked source entries

The following six register entries are not used by any detail-page source set:

- `hyg-v44-version-info` — dataset documentation; used for the HYG deletion/cross-identification note.
- `in-the-sky-ecliptic` — top-level Ophiuchus/ecliptic notice only.
- `nasa-space-place` — top-level astronomy/astrology notice only.
- `simbad` — recorded as not accessible during audit.
- `stellarium` — planned visualization reference only.
- `theoi-hyginus-grant` — chapters 2.1–2.17 only; explicitly not used for 2.20–2.30.

## 6. Recommended Editorial Sequence

This is a review order, not a rewrite plan.

1. **Aries** — shortest star inventory and the clearest test case for the shared page template, section/source layout, Chinese revision badges, and star-name fallback.
2. **Taurus, Gemini, Cancer** — Hyginus 2.21–2.23; compare competing identifications, alternative pairs, variant handling, and the Hyades/Pleiades/Aselli terminology.
3. **Leo, Virgo, Libra, Scorpius** — Hyginus 2.24–2.26; resolve the Zeus/Hera conflict, Virgo’s five identities, Libra’s scales-vs-claws material, and the shared Orion/Libra cross-links.
4. **Sagittarius, Capricornus, Aquarius, Pisces** — Hyginus 2.27–2.30; review Crotus/Chiron, Aegipan/Pan, the three Water Bearer identities, and the explicitly incomplete Pisces alternative.
5. **Cross-page pass** — after individual source checks, normalize Pollux/Polydeuces, Scorpius/Scorpio, Capricornus/Capricorn, Maiden/Virgin, Theoi citation form, Chinese star-name policy, and the translation/status badges.
6. **Source-register pass** — fill missing version/locator/accessed metadata only after verification; do not invent citations. Add image rights/licence/alt records to the asset architecture separately.
7. **Final consistency pass** — re-read all twelve pages against the edited source notes; verify character/relation names, Chinese terminology, page source sets, and the shared template labels.

## 7. Content Integrity

- Every quoted field above was read programmatically from the production JSON and inserted without paraphrasing or translation.
- No production content, data, image, or source file was modified by this audit.
- The only new artifact is this file.
- No external sources were consulted for this phase; all research flags remain for the separate verification step.
- Where a field is absent, this document says **MISSING** rather than filling it.
- Where a translation is present but draft/partial, this document records the status rather than silently certifying it.
- All twelve profiles, their editorial prose, star rows, related characters, relations, and page source sets were extracted. No production content field was inaccessible or omitted from this artifact.
- No production file was written while generating this document; the exact production hashes are recorded in Appendix A.

## Appendix A — Production data hashes at audit time

| File | SHA-256 | Bytes |
|---|---|---:|
| `data/normalized/constellations.json` | `68b2c80fe3fa3027680c1d0740b6d3731edf5dab595f1a70f85ec6c46fccdf51` | 241966 |
| `data/editorial/constellation_details.json` | `4fb12bd7cb44d387f73c5e70b6442345593b7d05be8ae3ee643b46fd3a253998` | 44503 |
| `data/normalized/characters.json` | `f096317a8a8b905c90c2ee52d85a2544259a1979dcabf742d2f0dfab60e678de` | 32783 |
| `data/normalized/relations.json` | `71455bb290ba0378ed3dfcd1cf71f93b5a0fa527490f949a6397f193abbcec93` | 27638 |
| `data/normalized/sources.json` | `71a9c3138d9dea05c044e695749c35ff44df4fb40c58c32e22bafd0430518608` | 19401 |
| `data/normalized/stars.json` | `fe925fe46b67a495513fe1f233b60b588fc5748c038a460c62b1faff12c722ac` | 882871 |
| `data/editorial/glossary.json` | `9ca8705937acb1392e271c7a9a594d8d79cf40bfd58331b6243a862750ff5adf` | 22741 |
| `data/normalized/assets.json` | `b8351b6e397bfd58580757adab560eb51acc5e7f7b519767b0c4fd00c5b7b1a6` | 789 |

These hashes are recorded so the production data can be checked again after the audit. They are not a substitute for a Git diff.

