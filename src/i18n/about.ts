import { useLanguage, type Language } from './LanguageContext';

type Copy = { en: string; 'zh-Hans': string };

export const ABOUT_COPY = {
  title: { en: 'About the Project', 'zh-Hans': '项目介绍' },
  lede: {
    en: 'An interactive exploration of how the night sky has been mapped, imagined, and woven into mythology.',
    'zh-Hans': '通过星图、神话文本与人物关系，探索星空如何被记录、描绘与讲述。',
  },
  loadError: {
    en: 'The references could not be loaded.',
    'zh-Hans': '无法载入参考资料。',
  },
  retry: { en: 'Try again', 'zh-Hans': '重试' },
  ideaLabel: { en: 'Project Idea', 'zh-Hans': '项目缘起' },
  ideaTitle: { en: 'How the Sky Became a Story', 'zh-Hans': '天空如何成为故事' },
  ideaP1: {
    en: 'In modern astronomy, constellations are defined regions of the celestial sphere with established boundaries. The familiar patterns we recognize in the sky, however, come from the traditional practice of connecting selected stars with imaginary lines. Many of these patterns are also associated with ancient myths. Celestial regions, constellation figures, and mythological stories are related, but they are not the same thing.',
    'zh-Hans': '在现代天文学中，星座是天球上边界明确的区域；我们熟悉的星座图案，则来自人们将部分恒星用线连接起来的传统表达。许多这样的图案又与古代神话相连。天区、连线与故事彼此关联，却不是同一回事。',
  },
  ideaP2: {
    en: 'ASTRA MYTHOS brings these different layers together while keeping them distinct. Stellar positions and observational data come from modern star catalogues; constellation lines illustrate traditional star patterns; and mythological narratives are researched through ancient texts. Different accounts, conflicting descriptions, and uncertain details are presented separately rather than combined into a single seemingly definitive version.',
    'zh-Hans': 'ASTRA MYTHOS 将这几个层面并置呈现：恒星的位置与观测数据依据现代星表，连线用于展示传统星群图案，神话内容则依据古代文本整理。对于不同作者的异说、彼此矛盾的记载，以及无法确定的细节，档案会分别呈现，而不会将它们合并成一个看似确定的版本。',
  },
  scopeLabel: { en: 'Project Scope', 'zh-Hans': '项目范围' },
  scopeTitle: {
    en: 'From Star Maps to Mythological Archives',
    'zh-Hans': '从星图到神话档案',
  },
  scopeP1: {
    en: 'Explore the project through its interactive Zodiac Map, twelve constellation chapters, Mythology Archive, Mythology Relations graph, and Astronomy Lab.',
    'zh-Hans': '你可以通过交互式黄道星图、十二个星座章节、神话档案、人物关系图和天文学实验室探索本项目。',
  },
  scopeP2: {
    en: 'The Astronomy Lab offers a closer look at the observational data in HYG v4.4. It uses the same stellar catalogue as the star maps rather than introducing a separate dataset.',
    'zh-Hans': '天文学实验室从观测数据的角度进一步展示和解读 HYG v4.4 星表，与星图使用同一份恒星数据，而不是另一套独立的数据集。',
  },
  dataLabel: { en: 'Data & Method', 'zh-Hans': '数据与方法' },
  dataTitle: { en: 'Three Distinct Layers', 'zh-Hans': '三种资料，彼此区分' },
  dataDescription: {
    en: 'The project organizes astronomical data, constellation figures, and mythological texts as three distinct layers, bringing them together through the twelve zodiac constellations.',
    'zh-Hans': '整理后的档案将天文数据、星座图形和神话文本分别处理，并通过十二个星座将它们联系起来。',
  },
  stellarTitle: { en: 'Stellar Data', 'zh-Hans': '恒星数据' },
  stellarBody: {
    en: 'HYG Database v4.4 provides the J2000 positions, apparent magnitudes, spectral types, and distances used in this project.',
    'zh-Hans': 'HYG Database v4.4 提供本项目使用的恒星 J2000 位置、视星等、光谱型与距离数据。',
  },
  stellarMeta: {
    en: '{constellations} constellations · {vertices} mapped vertices',
    'zh-Hans': '{constellations} 个星座 · {vertices} 个已映射顶点',
  },
  figuresTitle: { en: 'Constellation Figures', 'zh-Hans': '星座图形' },
  figuresBody: {
    en: 'The constellation lines are based on the IAU star patterns compiled by Dominic Ford. They provide a visual guide to familiar star patterns; the lines do not represent physical connections between stars.',
    'zh-Hans': '星座连线依据 Dominic Ford 整理的 IAU 星座图形资料，用于呈现人们熟悉的星群形状。连线是辨认星群的视觉约定，并不表示恒星在太空中实际相连。',
  },
  figuresMeta: {
    en: '{constellations} zodiac constellations · {connections} connections',
    'zh-Hans': '{constellations} 个黄道星座 · {connections} 条连线',
  },
  mythsTitle: { en: 'Mythological Texts', 'zh-Hans': '神话文本' },
  mythsBody: {
    en: 'Mythological entries draw primarily on ancient authors such as Hyginus, Aratus, Ovid, and Apollodorus. Variations between sources are recorded separately. Claims that cannot be supported by the available evidence are not presented as established facts. Theoi is used as a supplementary research aid, not as the sole authority.',
    'zh-Hans': '神话内容主要参考 Hyginus、Aratus、Ovid 与 Apollodorus 等古代作者的文本。不同来源的异说会分别记录；若现有资料不足以支持某项说法，则不会将其写成确定事实。Theoi 主要用于辅助查找与核对文本线索，而非作为唯一依据。',
  },
  sourcesLabel: { en: 'Sources & Credits', 'zh-Hans': '资料来源与署名' },
  sourcesTitle: { en: 'References', 'zh-Hans': '参考资料' },
  sourcesDescription: {
    en: 'The following references document the stellar data, constellation figures, and astronomical background used in this project. Original titles, source information, and licensing details are retained as published.',
    'zh-Hans': '本项目使用的恒星数据、星座图形和天文学参考资料列于下方。数据来源、原始作品与许可信息按照各自的发布记录标注。',
  },
  licenseLabel: { en: 'License & attribution', 'zh-Hans': '许可与署名' },
  versionLabel: { en: 'Version {version}', 'zh-Hans': '版本 {version}' },
} satisfies Record<string, Copy>;

const SOURCE_TYPES: Record<string, Copy> = {
  primary: { en: 'primary', 'zh-Hans': '原始文献' },
  reference: { en: 'reference', 'zh-Hans': '参考资料' },
  dataset: { en: 'dataset', 'zh-Hans': '数据集' },
  'dataset-documentation': { en: 'dataset documentation', 'zh-Hans': '数据集文档' },
  translation: { en: 'translation', 'zh-Hans': '译本' },
  secondary: { en: 'secondary', 'zh-Hans': '二手研究' },
};

export function aboutCopy(key: keyof typeof ABOUT_COPY, language: Language): string {
  return ABOUT_COPY[key][language];
}

export function useAboutCopy() {
  const { language } = useLanguage();
  return (key: keyof typeof ABOUT_COPY) => aboutCopy(key, language);
}

export function sourceTypeLabel(type: string, language: Language): string {
  return SOURCE_TYPES[type]?.[language] ?? type.replace(/-/g, ' ');
}
