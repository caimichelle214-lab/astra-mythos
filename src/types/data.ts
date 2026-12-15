export interface BilingualText {
  en: string;
  'zh-Hans': string | null;
}

export interface IauIdentity {
  name: string;
  genitive: string;
  abbreviation: string;
  englishName: string;
  nameZh: string;
}

export interface RegionStats {
  boundarySourceId: string | null;
  boundaryGeometry: unknown | null;
  areaSqDeg: number | null;
  starCountHyg: number;
  starsBrighterThan6: number;
  brightestStarHip: number;
}

export interface MapView {
  epoch: string;
  centerRaHours: number;
  centerDecDeg: number;
  radiusDeg: number;
  raWrap: boolean;
  derivedFrom: string;
}

export interface StickFigure {
  sourceId: string;
  sourceRefs: string[];
  licenseIds: string[];
  epoch: string;
  lines: number[][];
  vertexCount: number;
  segmentCount: number;
  neighbouringConstellationVertices: number[];
}

export interface StarRecord {
  hip: number;
  hygId: number;
  hd: number | null;
  hr: number | null;
  gl: string | null;
  name: BilingualText;
  nameStatus: string;
  nameSource: string;
  designation: string | null;
  bayer: string | null;
  flamsteed: string | null;
  magnitude: number;
  absoluteMagnitude: number;
  spectralType: string | null;
  colorIndex: number | null;
  distancePc: number | null;
  distanceStatus: string;
  raHours: number;
  decDeg: number;
  radialVelocityKmS: number | null;
  radialVelocityStatus: string;
  luminositySolar: number | null;
  hygConstellation: string | null;
  comp: number;
  isStickFigureVertex: boolean;
  role: string;
  constellationIds: string[];
  sourceRefs: string[];
}

export interface MythVariant {
  id: string;
  label: BilingualText;
  tradition: BilingualText;
  summary: BilingualText;
  sourceRefs: string[];
  verificationStatus: string;
}

export interface Mythology {
  summary: BilingualText;
  keywords: {
    en: string[];
    'zh-Hans': string[];
  };
  characterIds: string[];
  variants: MythVariant[];
  sourceRefs: string[];
  uncertainties: BilingualText[];
  translationStatus: string;
}

export interface DataQuality {
  unmatchedHip: number[];
  fallbackMatches: unknown[];
  sentinelDistances: number[];
  notes: string[];
}

export interface ReviewState {
  status: string;
  astronomy: string;
  stickFigure: string;
  mythology: string;
  translation: string;
  images: string;
}

export interface ConstellationProfile {
  id: string;
  slug: string;
  route: string;
  constellationType: string;
  traditionalZodiacOrder: number;
  iau: IauIdentity;
  astronomy: {
    region: RegionStats;
    map: MapView;
    stickFigure: StickFigure;
    stars: StarRecord[];
  };
  mythology: Mythology;
  assets: unknown[];
  dataQuality: DataQuality;
  review: ReviewState;
}

export interface FallbackAlias {
  hip: number;
  matchField: string;
  matchValue: string;
  hygId: number;
  reason: string;
  sourceRefs: string[];
  isZodiac: boolean;
  appliesTo: string;
}

export interface NeighbouringVertexAudit {
  section: string;
  hip: number;
  hygId: number | null;
  hygConstellation: string | null;
  properName: string | null;
  occurrences: number;
}

export interface LineFileAudit {
  sections: number;
  polylines: number;
  segments: number;
  uniqueHip: number;
  asteriskOccurrences: number;
  neighbouringConstellationVertices: NeighbouringVertexAudit[];
  serpensMapping: Array<{ section: string; abbreviation: string }>;
  noFigureSections: string[];
}

export interface ConstellationsDocument {
  schemaVersion: string;
  generatedAt: string;
  locales: string[];
  defaultLocale: string;
  translationStatus: string;
  translationNote: string;
  academicNotice: BilingualText;
  academicNoticeSourceRefs: string[];
  zodiacNotice: BilingualText;
  zodiacNoticeSourceRefs: string[];
  ophiuchusNote: {
    status: string;
    en: string;
    'zh-Hans': string;
    sourceRefs: string[];
  };
  fallbackAliases: FallbackAlias[];
  lineFileAudit: LineFileAudit;
  counts: {
    constellations: number;
    zodiacVertices: number;
    zodiacSegments: number;
  };
  constellations: ConstellationProfile[];
}

export interface StarsDocument {
  schemaVersion: string;
  generatedAt: string;
  coordinateFrame: {
    epoch: string;
    equinox: string;
    raUnit: string;
    decUnit: string;
    notes: string;
  };
  selection: {
    criteria: string;
    zodiacConstellations: string[];
    brightStarCutoffMagnitude: number;
    excluded: string[];
  };
  counts: {
    stars: number;
    zodiacVertexCount: number;
    backgroundStarCount: number;
    brightStarCount: number;
    zodiacConstellationCount: number;
  };
  stars: StarRecord[];
}

export interface Character {
  id: string;
  type: string;
  names: BilingualText;
  epithet: BilingualText;
  summary: BilingualText;
  sourceRefs: string[];
  verificationStatus: string;
  constellationIds: string[];
  reviewStatus: string;
  translationStatus: string;
}

export interface CharactersDocument {
  schemaVersion: string;
  generatedAt: string;
  translationStatus: string;
  translationNote: string;
  counts: { characters: number };
  characters: Character[];
}

export interface Relation {
  id: string;
  from: string;
  to: string;
  type: string;
  directed: boolean;
  label: BilingualText;
  sourceRefs: string[];
  confidence: string;
  verificationStatus: string;
  constellationIds: string[];
  reviewStatus: string;
  translationStatus: string;
}

export interface RelationsDocument {
  schemaVersion: string;
  generatedAt: string;
  translationStatus: string;
  relationTypes: Record<string, BilingualText>;
  counts: { relations: number };
  relations: Relation[];
}

export interface SourceRecord {
  id: string;
  type: string;
  author: string;
  title: string;
  version?: string;
  locator?: string;
  language: string;
  url: string;
  accessed: string | null;
  rights: string;
  verificationStatus: string;
  usedFor: string[];
  notes: string;
}

export interface SourcesDocument {
  schemaVersion: string;
  generatedAt: string;
  counts: { sources: number };
  sources: SourceRecord[];
}

export interface GlossaryName {
  id: string;
  en: string;
  zh: string;
  latin?: string;
  greek: string | null;
  alternates: string[];
  notes: BilingualText;
}

export interface GlossaryTerm {
  en: string;
  zh: string;
  notes: BilingualText;
}

export interface GlossaryDocument {
  schemaVersion: string;
  generatedAt: string;
  translationStatus: string;
  note: BilingualText;
  constellations: GlossaryName[];
  characters: GlossaryName[];
  terms: GlossaryTerm[];
}

export interface EditorialEntry {
  overview: BilingualText;
  narrative: BilingualText;
  astronomyOverview: BilingualText;
  culturalLegacy: BilingualText;
  /** Phase 4B draft prose, integrated into existing page sections. */
  variantsNarrative?: BilingualText;
  variantsSubsections?: Array<{
    id: string;
    title: BilingualText;
    paragraphs: BilingualText;
  }>;
  charactersNarrative?: BilingualText;
  relationshipsNarrative?: BilingualText;
  starNameNote?: BilingualText;
  draftCitations?: string[];
  editorialNotes?: string[];
  excludedCharacterIds?: string[];
  excludedRelationIds?: string[];
  characterOrder?: string[];
  relationOrder?: string[];
  characterOverrides?: Record<
    string,
    Partial<Pick<Character, 'type' | 'names' | 'epithet' | 'summary'>>
  >;
  integrationStatus?: string;
  overviewSourceRefs: string[];
  narrativeSourceRefs: string[];
  legacySourceRefs: string[];
  sourceRefs: string[];
  reviewStatus: string;
  translationStatus: string;
}

export interface ReferenceEdition {
  id: string;
  author: string;
  title: string;
  editor: string;
  publisher: string | null;
  year: string | null;
  pages: number | null;
  isbn?: string;
  series?: string;
  localPath: string;
  rights: string;
  verificationStatus: string;
  notes: BilingualText;
}

export interface ConstellationEditorialDocument {
  schemaVersion: string;
  generatedAt: string;
  translationStatus: string;
  translationNote: string;
  referenceEditions: ReferenceEdition[];
  constellations: Record<string, EditorialEntry>;
}

export interface AssetsDocument {
  schemaVersion: string;
  generatedAt: string;
  policy: {
    requiresCredit: boolean;
    acceptedLicenses: string[];
    prohibited: string[];
    notes: BilingualText;
  };
  assets: unknown[];
}
