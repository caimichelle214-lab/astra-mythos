import { useLanguage, type Language } from './LanguageContext';

type Copy = { en: string; 'zh-Hans': string };

export const UI_COPY = {
  languageLabel: { en: 'Language', 'zh-Hans': '语言' },
  mapEyebrow: { en: 'The celestial atlas', 'zh-Hans': '天球图谱' },
  mapTitle: { en: 'Zodiac Map', 'zh-Hans': '黄道星图' },
  mapLede: {
    en: 'A unified map of the twelve traditional zodiac constellations, drawn from J2000 star positions and the archive’s stick-figure geometry.',
    'zh-Hans': '以 J2000 恒星位置与档案中的传统连线为基础，呈现十二个传统黄道星座的统一星图。',
  },
  mapMetaEpoch: { en: 'J2000.0', 'zh-Hans': 'J2000.0' },
  mapMetaAtlas: { en: 'HYG v4.4 · 12 constellations', 'zh-Hans': 'HYG v4.4 · 12 星座' },
  loadingMap: {
    en: 'Loading star positions and stick-figure geometry…',
    'zh-Hans': '正在载入恒星位置与连线几何……',
  },
  mapLoadError: {
    en: 'The map data could not be loaded.',
    'zh-Hans': '无法载入星图数据。',
  },
  tryAgain: { en: 'Try again', 'zh-Hans': '重试' },
  methodNote: { en: 'Method note', 'zh-Hans': '方法说明' },
  aboutSources: { en: 'About the Project', 'zh-Hans': '项目介绍' },
  unmatchedLines: {
    en: 'unmatched line(s) omitted; no invented connections were drawn.',
    'zh-Hans': '条无法匹配的连线已省略；不绘制虚构连接。',
  },
  selectPrompt: { en: 'Select a constellation', 'zh-Hans': '选择一个星座' },
  selectHint: {
    en: 'Hover to preview. Click a figure, star, or label to view its details below.',
    'zh-Hans': '悬停预览；点击图形、星点或标签，在下方查看星座详情。',
  },
  selected: { en: 'Selected constellation', 'zh-Hans': '已选星座' },
  openProfile: { en: 'Open full profile', 'zh-Hans': '打开完整档案' },
  clearSelection: { en: 'Clear selection', 'zh-Hans': '清除选择' },
  constellationIndex: { en: 'Constellation index', 'zh-Hans': '星座索引' },
  hygStars: { en: 'HYG stars', 'zh-Hans': 'HYG 恒星' },
  brightStars: { en: 'Brighter than mag 6', 'zh-Hans': '亮于 6 等' },
  vertices: { en: 'Stick-figure vertices', 'zh-Hans': '连线顶点' },
  segments: { en: 'Stick-figure segments', 'zh-Hans': '连线线段' },
  epoch: { en: 'Coordinate frame', 'zh-Hans': '坐标历元' },
  dragHint: {
    en: 'Drag or two-finger scroll to pan · Mouse wheel or pinch to zoom',
    'zh-Hans': '拖动或双指滚动平移 · 鼠标滚轮或捏合缩放',
  },
  zoomIn: { en: 'Zoom in', 'zh-Hans': '放大' },
  zoomOut: { en: 'Zoom out', 'zh-Hans': '缩小' },
  resetView: { en: 'Reset view', 'zh-Hans': '重置视图' },
  legendStars: {
    en: 'Star size shows apparent magnitude',
    'zh-Hans': '星点大小表示视星等',
  },
  legendLines: {
    en: 'Gold lines are traditional figures, not IAU boundaries',
    'zh-Hans': '金色连线为传统图形，并非 IAU 边界',
  },
  legendEcliptic: {
    en: 'Blue ring marks the ecliptic',
    'zh-Hans': '蓝色圆环标示黄道',
  },
  mapFootnote: {
    en: 'Equatorial J2000 positions are converted to ecliptic longitude and latitude, then wrapped into an annular zodiac map. No coordinates are invented; unmatched line vertices would be omitted and flagged.',
    'zh-Hans': '赤道 J2000 坐标先转换为黄经与黄纬，再映射为环形黄道星图。不虚构坐标；若连线顶点无法匹配，将省略并标记。',
  },
  dataQuality: {
    en: 'All 142 zodiac stick-figure vertices are matched to HYG by HIP. HIP 55203 is not used by the twelve figures.',
    'zh-Hans': '142 个黄道连线顶点均已按 HIP 匹配到 HYG。HIP 55203 不用于十二星座连线。',
  },
  starMagnitude: { en: 'mag', 'zh-Hans': '星等' },
  starHip: { en: 'HIP', 'zh-Hans': 'HIP' },
  starNamePending: { en: 'Chinese name pending', 'zh-Hans': '中文名待审' },
  close: { en: 'Close', 'zh-Hans': '关闭' },
  astronomy: { en: 'Astronomy', 'zh-Hans': '天文学' },
  mythology: { en: 'Mythology', 'zh-Hans': '神话' },
  brightestStar: { en: 'Brightest star', 'zh-Hans': '最亮恒星' },
  variants: { en: 'Variants', 'zh-Hans': '异说' },
  characters: { en: 'Characters', 'zh-Hans': '人物' },
  previous: { en: 'Previous', 'zh-Hans': '上一星座' },
  next: { en: 'Next', 'zh-Hans': '下一星座' },
  draftTranslation: { en: 'Chinese draft', 'zh-Hans': '中文草稿' },
  reviewStatus: { en: 'Review status', 'zh-Hans': '审校状态' },
  zodiacLabel: { en: 'Zodiac', 'zh-Hans': '黄道星座' },
  iauConstellation: { en: 'IAU constellation', 'zh-Hans': 'IAU 星座' },
  hygStarsInConstellation: {
    en: 'HYG stars in this constellation',
    'zh-Hans': '本星座内的 HYG 恒星',
  },
  brighterThan6: { en: 'Brighter than magnitude 6', 'zh-Hans': '亮于 6 等' },
  stickFigureSegments: { en: 'Stick-figure segments', 'zh-Hans': '连线线段' },
  coordinateFrame: { en: 'Coordinate frame', 'zh-Hans': '坐标历元' },
  profileSummary: { en: 'Profile summary', 'zh-Hans': '档案摘要' },
  theSky: { en: 'The sky', 'zh-Hans': '天空' },
  theStory: { en: 'The story', 'zh-Hans': '故事' },
  phasePreview: { en: 'Phase 3B preview', 'zh-Hans': '第三阶段 B 预览' },
  phasePreviewBody: {
    en: 'This is a working profile preview, not the final detail page. The full narrative, star table, character network, and source panel are planned for the next phase.',
    'zh-Hans': '这是可运行的档案预览，并非最终详情页。完整叙事、恒星表、人物网络与来源面板将在后续阶段实现。',
  },
  constellationAstronomyNote: {
    en: 'The star counts use the HYG constellation label. The gold figure is a cultural stick figure, not an official IAU boundary. No boundary geometry is included in this phase.',
    'zh-Hans': '恒星计数采用 HYG 的星座标签。金色图形是文化性的传统连线，并非官方 IAU 边界；本阶段不包含边界几何。',
  },
  reviewVerifiedDraft: {
    en: 'Review status: astronomy and stick figure verified against the Phase 2 archive; mythology and translation remain draft.',
    'zh-Hans': '审校状态：天文与连线数据已依据第二阶段档案核验；神话与译文仍为草稿。',
  },
  countVariants: {
    en: 'The archive preserves {n} variants of this figure and links it to {c} characters. The summary above is an editorial draft, not a claim of a single authoritative version.',
    'zh-Hans': '档案保留了这个形象的 {n} 种异说，并关联 {c} 位人物。上方摘要是编辑草稿，不代表唯一权威版本。',
  },
} satisfies Record<string, Copy>;

export type UIKey = keyof typeof UI_COPY;

export function copy(key: UIKey, language: Language): string {
  return UI_COPY[key][language];
}

export function useCopy() {
  const { language } = useLanguage();
  return (key: UIKey) => copy(key, language);
}
