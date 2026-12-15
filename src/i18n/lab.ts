import { useLanguage, type Language } from './LanguageContext';

type Copy = { en: string; 'zh-Hans': string };

export const LAB_COPY = {
  home: { en: 'Home', 'zh-Hans': '首页' },
  eyebrow: { en: 'The observing room', 'zh-Hans': '观测室' },
  title: { en: 'Astronomy Lab', 'zh-Hans': '天文学实验室' },
  lede: {
    en: 'An observational reading of the archive’s HYG catalogue: magnitudes, spectral classes, distances, and the limits of the data.',
    'zh-Hans': '从观测角度阅读档案中的 HYG 星表：视星等、光谱型、距离，以及数据本身的边界。',
  },
  stars: { en: 'stars', 'zh-Hans': '颗恒星' },
  brightStars: { en: 'brighter than mag 6', 'zh-Hans': '亮于 6 等' },
  vertices: { en: 'mapped vertices', 'zh-Hans': '连线顶点' },
  constellations: { en: 'constellations', 'zh-Hans': '个星座' },
  overview: { en: 'The catalogue at a glance', 'zh-Hans': '星表概览' },
  overviewNote: {
    en: 'The archive keeps 992 HYG stars that are matched to the twelve zodiac regions or used as stick-figure vertices.',
    'zh-Hans': '本档案保留 992 颗与十二黄道天区匹配、或用作连线顶点的 HYG 恒星。',
  },
  magnitudeDistribution: { en: 'Magnitude distribution', 'zh-Hans': '视星等分布' },
  spectralClasses: { en: 'Spectral classes', 'zh-Hans': '光谱型分布' },
  brightness: { en: 'Brightness', 'zh-Hans': '亮度' },
  explorer: { en: 'Star explorer', 'zh-Hans': '恒星浏览' },
  explorerNote: {
    en: 'Filter the archive by constellation, brightness, or stick-figure membership. Coordinates and distances are shown as recorded; missing values are not replaced.',
    'zh-Hans': '按星座、亮度或连线成员筛选档案。坐标与距离按记录显示；缺失值不以零或其他数值替代。',
  },
  filterConstellation: { en: 'Constellation', 'zh-Hans': '星座' },
  allConstellations: { en: 'All constellations', 'zh-Hans': '全部星座' },
  maxMagnitude: { en: 'Maximum magnitude', 'zh-Hans': '最暗视星等' },
  allMagnitudes: { en: 'All magnitudes', 'zh-Hans': '全部星等' },
  verticesOnly: { en: 'Stick-figure vertices only', 'zh-Hans': '仅显示连线顶点' },
  search: { en: 'Search', 'zh-Hans': '搜索' },
  searchPlaceholder: {
    en: 'Name, designation, or HIP',
    'zh-Hans': '名称、星表编号或 HIP',
  },
  clearFilters: { en: 'Clear filters', 'zh-Hans': '清除筛选' },
  results: {
    en: 'Showing {shown} of {total} matching stars',
    'zh-Hans': '显示 {shown} / {total} 颗符合条件的恒星',
  },
  noResults: {
    en: 'No stars match these filters.',
    'zh-Hans': '没有符合当前筛选条件的恒星。',
  },
  star: { en: 'Star', 'zh-Hans': '恒星' },
  hip: { en: 'HIP', 'zh-Hans': 'HIP' },
  constellation: { en: 'Constellation', 'zh-Hans': '星座' },
  magnitude: { en: 'Magnitude', 'zh-Hans': '视星等' },
  spectral: { en: 'Spectral type', 'zh-Hans': '光谱型' },
  distance: { en: 'Distance', 'zh-Hans': '距离' },
  coordinates: { en: 'J2000 coordinates', 'zh-Hans': 'J2000 坐标' },
  distanceUnknown: { en: 'Unknown / dubious', 'zh-Hans': '未知/存疑' },
  brightest: { en: 'Brightest stars', 'zh-Hans': '最亮恒星' },
  brightestNote: {
    en: 'The smallest magnitude values are the brightest stars. These entries are not a claim that the stars are physically the most luminous.',
    'zh-Hans': '视星等数值越小，恒星看起来越亮。这些条目并不意味着它们在物理上最明亮。',
  },
  reading: { en: 'How to Read the Data', 'zh-Hans': '如何阅读数据' },
  magnitudeHeading: { en: 'Apparent Magnitude', 'zh-Hans': '视星等' },
  magnitudeNote: {
    en: 'Apparent magnitude tells us how bright a star looks from Earth. The smaller the magnitude number, the brighter the star appears. A difference of five magnitudes corresponds to a brightness difference of about 100 times.',
    'zh-Hans': '它表示一颗恒星从地球上看起来有多亮。数字越小，看起来越亮；相差 5 个星等，亮度约相差 100 倍。',
  },
  magnitudeExample: {
    en: 'For example, a star with an apparent magnitude of 1 appears about 100 times brighter than a star with a magnitude of 6.',
    'zh-Hans': '例如：一颗视星等为 1 的恒星，看起来约比视星等为 6 的恒星亮 100 倍。',
  },
  spectralHeading: { en: 'Spectral Type', 'zh-Hans': '光谱型' },
  spectralNote: {
    en: 'Stars emit light at different wavelengths. By studying this light, astronomers classify stars into different spectral types. A star\'s spectral type mainly tells us about its surface temperature.',
    'zh-Hans': '恒星发出的光包含不同波长。天文学家通过分析这些光，把恒星分成不同的光谱类型。光谱型主要反映恒星表面的温度。',
  },
  spectralExample: {
    en: 'The main sequence of spectral classes runs from O, B, A, F, G, K to M, roughly from hottest to coolest. For example, the Sun is classified as G2V: G2 identifies its specific spectral type, while V indicates that it is a main-sequence star.',
    'zh-Hans': '常见类型从 O、B、A、F、G、K 到 M，大致由温度最高到最低排列。例如，太阳的光谱型是 G2V，其中 G2 表示具体的光谱类别，V 表示它属于主序星。',
  },
  distanceHeading: { en: 'Distance', 'zh-Hans': '距离' },
  distanceNote: {
    en: 'Distances are given in parsecs (pc). One parsec is approximately 3.26 light-years. A smaller number means that the star is closer to us.',
    'zh-Hans': '这里的距离以秒差距（pc）为单位。1 秒差距约等于 3.26 光年。数字越小，说明这颗恒星离我们越近。',
  },
  distanceExample: {
    en: 'For example, a star at a distance of 10 pc is approximately 32.6 light-years away. When a distance is missing or cannot be reliably determined, the archive displays it as "Unknown" rather than treating it as zero.',
    'zh-Hans': '例如：如果一颗恒星距离我们 10 pc，那么它距离我们约 32.6 光年。如果数据缺失或无法确认，页面会显示「未知」，而不是把距离当作 0。',
  },
  coordinatesHeading: { en: 'J2000 Coordinates', 'zh-Hans': 'J2000 坐标' },
  coordinateNote: {
    en: 'Coordinates tell us where to find a star in the sky. You can think of them as a system of longitude and latitude for the celestial sphere: right ascension works roughly like longitude and is measured in hours, while declination works like latitude and is measured in degrees. Positive declination indicates a position north of the celestial equator; negative declination indicates a position south of it.',
    'zh-Hans': '坐标告诉我们一颗恒星在天空中的哪个方向。可以把它们理解成天球上的经纬度：赤经相当于经度，以小时表示；赤纬相当于纬度，以度表示。赤纬为正表示位于天球赤道以北，为负则表示位于以南。',
  },
  coordinateExample: {
    en: 'For example, right ascension 05h and declination +20° describe a direction at five hours of right ascension and 20 degrees north of the celestial equator. J2000 identifies the reference epoch used for these coordinates, based on the year 2000.',
    'zh-Hans': '例如：赤经 05h、赤纬 +20°，表示这颗恒星位于赤经 5 小时、赤纬北纬 20° 对应的天球方向。J2000 是这套坐标采用的参考历元，以 2000 年为基准。',
  },
  distinctionTitle: { en: 'Astronomy Is Not Astrology', 'zh-Hans': '天文学不是占星术' },
  distinctionNote: {
    en: 'The constellations defined by the International Astronomical Union (IAU) are regions of the celestial sphere with officially established boundaries. Constellation lines are traditional visual guides that help us recognize star patterns; the stars are not physically connected in space. Astrology, on the other hand, belongs to a separate cultural tradition.',
    'zh-Hans': '国际天文学联合会（IAU）划定的星座，是天球上具有明确边界的区域。星座连线则是人们为了辨认星群而采用的传统图示方式，恒星在太空中并不是真的彼此相连。占星术则属于另一套文化传统。',
  },
  openConstellation: { en: 'Open constellation', 'zh-Hans': '打开星座' },
  loadError: { en: 'The astronomy catalogue could not be loaded.', 'zh-Hans': '无法载入天文星表。' },
  retry: { en: 'Retry', 'zh-Hans': '重试' },
  tableCaption: {
    en: 'HYG stars in the current filter',
    'zh-Hans': '当前筛选条件下的 HYG 恒星',
  },
  vertex: { en: 'Vertex', 'zh-Hans': '顶点' },
  allStars: { en: 'All stars', 'zh-Hans': '全部恒星' },
  showMore: { en: 'Show more stars', 'zh-Hans': '显示更多恒星' },
} satisfies Record<string, Copy>;

export function labCopy(key: keyof typeof LAB_COPY, language: Language): string {
  return LAB_COPY[key][language];
}

export function useLabCopy() {
  const { language } = useLanguage();
  return (key: keyof typeof LAB_COPY) => labCopy(key, language);
}
