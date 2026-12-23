import { useLanguage, type Language } from './LanguageContext';

type Copy = { en: string; 'zh-Hans': string };

export const SITE_COPY = {
  skip: { en: 'Skip to content', 'zh-Hans': '跳至正文' },
  brandHome: { en: 'ASTRA MYTHOS home', 'zh-Hans': 'ASTRA MYTHOS 首页' },
  brandTagline: { en: 'Stars · Myths · Memory', 'zh-Hans': '星辰 · 神话 · 记忆' },
  primaryNav: { en: 'Primary navigation', 'zh-Hans': '主导航' },
  openMenu: { en: 'Open navigation', 'zh-Hans': '打开导航' },
  closeMenu: { en: 'Close navigation', 'zh-Hans': '关闭导航' },
  navHome: { en: 'Home', 'zh-Hans': '首页' },
  navMap: { en: 'Zodiac Map', 'zh-Hans': '黄道星图' },
  navArchive: { en: 'Mythology Archive', 'zh-Hans': '神话档案' },
  navConnections: { en: 'Myth Connections', 'zh-Hans': '神话关系' },
  navLab: { en: 'Astronomy Lab', 'zh-Hans': '天文学实验室' },
  navCards: { en: 'Zodiac Cards', 'zh-Hans': '星座卡牌' },
  navAbout: { en: 'About the Project', 'zh-Hans': '项目介绍' },
  footerTagline: {
    en: 'An interactive journey through stars and myths.',
    'zh-Hans': '星辰与神话的互动探索之旅。',
  },
  footerPhase: {
    en: 'Research prototype · Data licensing review pending',
    'zh-Hans': '研究原型 · 数据许可审查中',
  },
  homeSubtitle: {
    en: 'An Interactive Journey Through Stars and Myths',
    'zh-Hans': '星辰与神话的互动探索之旅',
  },
  homeStart: { en: 'START', 'zh-Hans': '开始探索' },
  homeAbout: { en: 'About the Project', 'zh-Hans': '项目介绍' },
} satisfies Record<string, Copy>;

export function siteCopy(key: keyof typeof SITE_COPY, language: Language): string {
  return SITE_COPY[key][language];
}

export function useSiteCopy() {
  const { language } = useLanguage();
  return (key: keyof typeof SITE_COPY) => siteCopy(key, language);
}
