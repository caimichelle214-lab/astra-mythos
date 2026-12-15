import { useLanguage, type Language } from './LanguageContext';

type Copy = { en: string; 'zh-Hans': string };

export const DETAIL_COPY = {
  chapter: { en: 'Chapter', 'zh-Hans': '章节' },
  home: { en: 'Home', 'zh-Hans': '首页' },
  loadError: {
    en: 'The constellation chapter could not be loaded.',
    'zh-Hans': '无法载入星座章节。',
  },
  retry: { en: 'Retry', 'zh-Hans': '重试' },
  notFoundTitle: { en: 'Chapter not found', 'zh-Hans': '未找到章节' },
  notFoundBody: {
    en: 'There is no complete zodiac profile at this address. The archive contains the twelve traditional zodiac constellations.',
    'zh-Hans': '此地址没有完整的黄道星座档案。本档案包含十二个传统黄道星座。',
  },
  verificationLocalMetadata: {
    en: 'Local file metadata only',
    'zh-Hans': '仅本地文件元数据',
  },
  verificationBibliographic: {
    en: 'Bibliographic metadata verified',
    'zh-Hans': '书目信息已核验',
  },
  overview: { en: 'Overview', 'zh-Hans': '概览' },
  latinName: { en: 'Latin name', 'zh-Hans': '拉丁名' },
  genitive: { en: 'Genitive', 'zh-Hans': '属格' },
  iauAbbreviation: { en: 'IAU abbreviation', 'zh-Hans': 'IAU 缩写' },
  zodiacOrder: { en: 'Zodiac order', 'zh-Hans': '黄道次序' },
  englishName: { en: 'English name', 'zh-Hans': '英文名' },
  chineseName: { en: 'Chinese name', 'zh-Hans': '中文名' },
  glyph: { en: 'Glyph', 'zh-Hans': '符号' },
  introduction: { en: 'Introduction', 'zh-Hans': '导言' },
  chart: { en: 'Star chart', 'zh-Hans': '星图' },
  chartTitle: { en: 'A focused star chart', 'zh-Hans': '聚焦星图' },
  chartDescription: {
    en: 'Actual HYG J2000 positions and the archive’s stick-figure segments for this constellation.',
    'zh-Hans': '使用 HYG 的 J2000 实际位置与本档案中的该星座连线。',
  },
  chartNoConnections: {
    en: 'No drawable stick-figure connections were available for this profile.',
    'zh-Hans': '该档案没有可绘制的连线。',
  },
  chartZoomIn: { en: 'Zoom in', 'zh-Hans': '放大' },
  chartZoomOut: { en: 'Zoom out', 'zh-Hans': '缩小' },
  chartReset: { en: 'Reset view', 'zh-Hans': '重置视图' },
  chartControls: { en: 'Star chart view controls', 'zh-Hans': '星图视图控制' },
  astronomy: { en: 'Astronomy', 'zh-Hans': '天文学' },
  astronomyOverview: { en: 'A closer look', 'zh-Hans': '近观' },
  location: { en: 'Location', 'zh-Hans': '位置' },
  rightAscension: { en: 'Right ascension', 'zh-Hans': '赤经' },
  declination: { en: 'Declination', 'zh-Hans': '赤纬' },
  coordinateFrame: { en: 'Coordinate frame', 'zh-Hans': '坐标历元' },
  area: { en: 'Apparent area', 'zh-Hans': '视面积' },
  notIncluded: {
    en: 'Not included in the current archive',
    'zh-Hans': '当前档案未收录',
  },
  stickFigureSpan: { en: 'Stick-figure span', 'zh-Hans': '连线角跨度' },
  hygStars: { en: 'HYG stars', 'zh-Hans': 'HYG 恒星' },
  brightStars: { en: 'Brighter than mag 6', 'zh-Hans': '亮于 6 等' },
  brightest: { en: 'Brightest star', 'zh-Hans': '最亮恒星' },
  vertices: { en: 'Stick-figure vertices', 'zh-Hans': '连线顶点' },
  segments: { en: 'Stick-figure segments', 'zh-Hans': '连线线段' },
  starTable: { en: 'Principal stick-figure stars', 'zh-Hans': '主要连线恒星' },
  star: { en: 'Star', 'zh-Hans': '恒星' },
  designation: { en: 'Designation', 'zh-Hans': '星表编号' },
  magnitude: { en: 'Magnitude', 'zh-Hans': '视星等' },
  spectralType: { en: 'Spectral type', 'zh-Hans': '光谱型' },
  distance: { en: 'Distance', 'zh-Hans': '距离' },
  distanceUnknown: { en: 'Unknown / dubious', 'zh-Hans': '未知/存疑' },
  deepSky: { en: 'Notable deep-sky objects', 'zh-Hans': '值得注意的深空天体' },
  noneCurated: {
    en: 'No curated deep-sky objects in this phase. The field is intentionally not filled with unverified examples.',
    'zh-Hans': '本阶段尚未整理深空天体；此处不以未核验的例子填充。',
  },
  visibility: { en: 'Seasonal visibility', 'zh-Hans': '季节可见性' },
  visibilityNote: {
    en: 'Not yet curated. Visibility depends on the observer’s latitude and the date; the archive does not make a seasonal claim without a verified source.',
    'zh-Hans': '尚未整理。可见性取决于观测者纬度与日期；没有可靠来源时，本档案不作季节性断言。',
  },
  mythology: { en: 'Mythology', 'zh-Hans': '神话' },
  narrative: { en: 'Narrative', 'zh-Hans': '叙事' },
  mainMyth: { en: 'Main Myth', 'zh-Hans': '主要神话' },
  variants: { en: 'Variants and interpretations', 'zh-Hans': '异说与解释' },
  uncertainties: { en: 'Uncertainties and gaps', 'zh-Hans': '不确定性与空白' },
  storyLink: { en: 'Story and constellation', 'zh-Hans': '故事与星座' },
  storyLinkNote: {
    en: 'The constellation is a cultural memorial. Its gold lines are a modern visualization of a traditional pattern, not an ancient drawing or an official IAU boundary.',
    'zh-Hans': '星座是文化记忆的载体。金色连线是对传统图形的现代可视化，并非古代原图，也不是官方 IAU 边界。',
  },
  evidencePrimary: { en: 'Primary-source tradition', 'zh-Hans': '原始文献传统' },
  evidenceSecondary: { en: 'Secondary summary', 'zh-Hans': '二手综述' },
  evidenceMixed: { en: 'Mixed / interpretive', 'zh-Hans': '混合/解释性' },
  evidenceLabel: { en: 'Evidence', 'zh-Hans': '证据' },
  culturalLegacy: { en: 'Cultural legacy', 'zh-Hans': '文化传承' },
  legacyTitle: { en: 'From myth to memory', 'zh-Hans': '从神话到记忆' },
  publisherNotVerified: {
    en: 'Publisher not verified',
    'zh-Hans': '出版者未核验',
  },
  legacyDraft: { en: 'Editorial synthesis · draft', 'zh-Hans': '编辑综合 · 草稿' },
  legacyRevised: {
    en: 'Editorial synthesis · revised',
    'zh-Hans': '编辑综合 · 修订稿',
  },
  relatedCharacters: { en: 'Related Characters', 'zh-Hans': '相关人物' },
  relationships: { en: 'Relationships in this constellation', 'zh-Hans': '本星座中的关系' },
  noRelations: {
    en: 'No character-to-character relationships are recorded for this constellation in the archive.',
    'zh-Hans': '本档案暂未记录该星座中人物与人物之间的关系。',
  },
  sources: { en: 'Sources and further reading', 'zh-Hans': '来源与延伸阅读' },
  primarySources: { en: 'Ancient primary sources', 'zh-Hans': '古代原始文献' },
  secondarySources: { en: 'Modern references', 'zh-Hans': '现代参考资料' },
  dataSources: { en: 'Data and catalogues', 'zh-Hans': '数据与星表' },
  referenceEditions: {
    en: 'Reference editions in the research folder',
    'zh-Hans': '研究目录中的参考版本',
  },
  localEdition: {
    en: 'Local edition; not publicly linked',
    'zh-Hans': '本地版本；不提供公开链接',
  },
  backToMap: { en: 'Back to Zodiac Map', 'zh-Hans': '返回黄道星图' },
  previous: { en: 'Previous constellation', 'zh-Hans': '上一星座' },
  next: { en: 'Next constellation', 'zh-Hans': '下一星座' },
  onThisPage: { en: 'On this page', 'zh-Hans': '本页目录' },
  draftTranslation: { en: 'Chinese draft', 'zh-Hans': '中文草稿' },
  revisedTranslation: {
    en: 'Chinese revision · pending review',
    'zh-Hans': '中文修订稿 · 待审',
  },
  archiveDraft: { en: 'Archive Chinese draft', 'zh-Hans': '档案中文草稿' },
  overviewSources: { en: 'Overview sources', 'zh-Hans': '概览来源' },
  narrativeSources: { en: 'Narrative sources', 'zh-Hans': '叙事来源' },
  legacySources: { en: 'Legacy sources', 'zh-Hans': '文化传承来源' },
  variantSources: { en: 'Variant sources', 'zh-Hans': '异说来源' },
  sectionSources: { en: 'Section sources', 'zh-Hans': '本节来源' },
  reviewDraft: {
    en: 'The overview, astronomy, narrative, variant and cultural-legacy prose now uses the Phase 4B constellation drafts and remains pending source and bilingual review. Character and relationship records retain archive draft status. Astronomy and stick-figure data are verified against the Phase 2 archive.',
    'zh-Hans': '概览、天文、叙事、异说与文化传承现采用第四阶段星座编辑稿，仍待来源与双语审阅。人物与关系记录仍为档案草稿。天文与连线数据已依据第二阶段档案核验。',
  },
  draftCitations: {
    en: 'Citations in the current editorial draft',
    'zh-Hans': '当前编辑稿引用',
  },
  dataNote: {
    en: 'Star data: HYG v4.4 (CC BY-SA 4.0). Stick figures: dcf21/IAU patterns (GPLv3; underlying IAU figures CC BY 4.0). The gold figures are not official IAU boundaries.',
    'zh-Hans': '恒星数据：HYG v4.4（CC BY-SA 4.0）。连线：dcf21/IAU 图形（GPLv3；底层 IAU 图形 CC BY 4.0）。金色图形并非官方 IAU 边界。',
  },
  sourceTypePrimary: { en: 'Primary source', 'zh-Hans': '原始文献' },
  sourceTypeSecondary: { en: 'Secondary reference', 'zh-Hans': '二手参考' },
  sourceTypeDataset: { en: 'Dataset', 'zh-Hans': '数据集' },
  sourceTypeReference: { en: 'Reference', 'zh-Hans': '参考资料' },
  sourceTypeTranslation: { en: 'Translation', 'zh-Hans': '译本' },
  sourceTypeDatasetDocumentation: {
    en: 'Dataset documentation',
    'zh-Hans': '数据集说明',
  },
  accessed: { en: 'Accessed', 'zh-Hans': '访问日期' },
  notAccessed: { en: 'Not accessed', 'zh-Hans': '未访问' },
  chartAlt: { en: 'Star chart of', 'zh-Hans': '星图：' },
  charactersCount: { en: 'characters', 'zh-Hans': '位人物' },
  variantsCount: { en: 'variants', 'zh-Hans': '种异说' },
  sourceCount: { en: 'sources', 'zh-Hans': '条来源' },
  starNamePending: { en: 'Chinese name pending', 'zh-Hans': '中文名待审' },
  breadcrumb: { en: 'Breadcrumb', 'zh-Hans': '面包屑' },
} satisfies Record<string, Copy>;

export type DetailKey = keyof typeof DETAIL_COPY;

export function detailCopy(key: DetailKey, language: Language): string {
  return DETAIL_COPY[key][language];
}

export function useDetailCopy() {
  const { language } = useLanguage();
  return (key: DetailKey) => detailCopy(key, language);
}

const CHARACTER_TYPES: Record<string, Copy> = {
  deity: { en: 'Deity', 'zh-Hans': '神祇' },
  deity_nymph: { en: 'Deity / Nymph', 'zh-Hans': '神祇／仙女' },
  hero: { en: 'Hero', 'zh-Hans': '英雄' },
  heroine: { en: 'Heroine', 'zh-Hans': '女性英雄' },
  creature: { en: 'Creature', 'zh-Hans': '生物' },
  group: { en: 'Group', 'zh-Hans': '群体' },
  personification: { en: 'Personification', 'zh-Hans': '拟人化形象' },
  mortal: { en: 'Mortal', 'zh-Hans': '凡人' },
  nymph: { en: 'Nymph', 'zh-Hans': '宁芙' },
  centaur: { en: 'Centaur', 'zh-Hans': '半人马' },
  monster: { en: 'Monster', 'zh-Hans': '怪物' },
  historical: { en: 'Historical Figure', 'zh-Hans': '历史人物' },
  mythological_figure: { en: 'Mythological Figure', 'zh-Hans': '神话人物' },
};

const EVIDENCE_LABELS: Record<string, Copy> = {
  'primary-source': { en: 'Primary-source tradition', 'zh-Hans': '原始文献传统' },
  'secondary-source': { en: 'Secondary summary', 'zh-Hans': '二手综述' },
  mixed: { en: 'Mixed / interpretive', 'zh-Hans': '混合/解释性' },
};

export function evidenceLabel(status: string, language: Language): string {
  const entry = EVIDENCE_LABELS[status];
  return entry ? entry[language] : status;
}

export function characterTypeLabel(type: string, language: Language): string {
  const entry = CHARACTER_TYPES[type];
  if (!entry) {
    return type;
  }
  return entry[language];
}

export function sourceTypeLabel(type: string, language: Language): string {
  const key: DetailKey =
    type === 'primary'
      ? 'sourceTypePrimary'
      : type === 'secondary'
        ? 'sourceTypeSecondary'
        : type === 'dataset' || type === 'dataset-documentation'
          ? type === 'dataset'
            ? 'sourceTypeDataset'
            : 'sourceTypeDatasetDocumentation'
          : type === 'translation' || type === 'translation-reference-only'
            ? 'sourceTypeTranslation'
            : 'sourceTypeReference';
  return detailCopy(key, language);
}
