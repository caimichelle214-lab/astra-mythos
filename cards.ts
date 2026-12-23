import { useLanguage, type Language } from './LanguageContext';

type Copy = { en: string; 'zh-Hans': string };

export const CARD_COMPLETION_MESSAGE = {
  en: 'All twelve constellations collected! Keep exploring your celestial collection.',
  'zh-Hans': '十二星座已集齐！继续探索你的星空收藏。',
} as const;

export const CARD_DUPLICATE_NOTICE = {
  'zh-Hans': '已拥有这张星座卡，正在打开收藏卡片。',
  en: 'Already collected! Returning to your card.',
} as const;

export const CARD_COPY = {
  title: { en: 'Zodiac Card Collection', 'zh-Hans': '星座卡牌' },
  home: { en: 'Home', 'zh-Hans': '首页' },
  breadcrumb: { en: 'Zodiac Card Collection', 'zh-Hans': '星座卡牌' },
  loading: { en: 'Preparing the card stock…', 'zh-Hans': '正在准备卡牌……' },
  loadError: { en: 'The card collection data could not be loaded.', 'zh-Hans': '无法载入卡牌数据。' },
  retry: { en: 'Try again', 'zh-Hans': '重试' },

  albumTitle: { en: 'Collection album', 'zh-Hans': '收集卡册' },
  albumProgress: { en: '{n} / 12', 'zh-Hans': '{n} / 12' },
  drawCount: { en: 'Draw {n}', 'zh-Hans': '第 {n} 抽' },

  wishLabelOptional: { en: 'Wish Card (optional)', 'zh-Hans': '心愿卡（可选）' },
  wishNoneOption: { en: 'No Wish Card', 'zh-Hans': '不选择心愿卡' },
  clearWish: { en: 'Clear', 'zh-Hans': '清除' },

  rulesHelp: { en: 'Guarantee rules', 'zh-Hans': '保底规则' },
  rulesWish: {
    en: 'Wish Card is optional and can be changed at any time. Weight ×1.5; after selecting or changing it, the fifth draw guarantees it if still missing.',
    'zh-Hans': '心愿卡可选，可随时更改。权重 ×1.5；选择或更换后，第五抽若仍未获得则必得。',
  },
  rulesNoWish: {
    en: 'Without a Wish Card, all twelve constellations are equally likely.',
    'zh-Hans': '未选择心愿卡时，十二星座等概率。',
  },
  rulesDraw20: {
    en: 'Draw 20 adds every missing unique constellation.',
    'zh-Hans': '第 20 抽补齐所有尚未收集的星座。',
  },
  rulesDuplicates: {
    en: 'Duplicates return to the existing card and still count toward draws.',
    'zh-Hans': '重复星座会回到已有卡牌，但仍计入抽卡次数。',
  },

  drawCard: { en: 'Draw a card', 'zh-Hans': '抽取卡牌' },
  drawButtonAria: { en: 'Draw the next card', 'zh-Hans': '抽取下一张卡牌' },
  resultNew: { en: 'New constellation: {name}', 'zh-Hans': '新星座：{name}' },
  resultWishGuarantee: {
    en: 'Wish Card guarantee: {name}',
    'zh-Hans': '心愿卡保底：{name}',
  },
  resultFullGuaranteeOne: {
    en: 'Draw 20 guarantee: the last missing constellation was added.',
    'zh-Hans': '第 20 抽保底：最后缺少的星座已补齐。',
  },
  resultFullGuarantee: {
    en: 'Draw 20 guarantee: {n} missing constellations added.',
    'zh-Hans': '第 20 抽保底：补齐 {n} 个星座。',
  },

  deckLabel: { en: 'Collection album', 'zh-Hans': '收集卡册' },
  deckControls: { en: 'Card album navigation', 'zh-Hans': '卡册浏览控制' },
  previousCard: { en: 'Previous card in album', 'zh-Hans': '卡册中的上一张卡牌' },
  nextCard: { en: 'Next card in album', 'zh-Hans': '卡册中的下一张卡牌' },
  openCard: { en: 'Open card', 'zh-Hans': '查看卡牌' },
  openCardLabel: { en: 'Open {name} card', 'zh-Hans': '查看{name}卡牌' },
  deckEmptyTitle: { en: 'No cards yet', 'zh-Hans': '尚未抽到卡牌' },

  resetCollection: { en: 'Start a new collection', 'zh-Hans': '重新开始收藏' },
  resetConfirm: {
    en: 'Clear every collected card, the draw count and the Wish Card?',
    'zh-Hans': '清除所有已收集卡牌、抽卡次数和心愿卡选择？',
  },

  cardViewerTitle: { en: '{name} card', 'zh-Hans': '{name}卡牌' },
  backToAlbum: { en: 'Back to album', 'zh-Hans': '返回卡册' },
  flipCard: { en: 'Flip card', 'zh-Hans': '翻面' },
  showBack: { en: 'Show back', 'zh-Hans': '查看背面' },
  showFront: { en: 'Show front', 'zh-Hans': '查看正面' },
  zoomIn: { en: 'Zoom in', 'zh-Hans': '放大' },
  zoomOut: { en: 'Zoom out', 'zh-Hans': '缩小' },
  zoomReset: { en: 'Reset zoom', 'zh-Hans': '重置缩放' },
  zoomLevel: { en: 'Zoom {n}%', 'zh-Hans': '缩放 {n}%' },
  zoomControls: { en: 'Zoom controls', 'zh-Hans': '缩放控制' },
  saveCardBoth: { en: 'Save to Photos · 保存卡片到相册', 'zh-Hans': '保存卡片到相册 · Save to Photos' },
  saving: { en: 'Saving…', 'zh-Hans': '保存中……' },
  saved: { en: 'Saved.', 'zh-Hans': '已保存。' },
  saveError: { en: 'The PNG could not be created.', 'zh-Hans': '无法生成 PNG。' },
  saveCancelled: { en: 'Share cancelled.', 'zh-Hans': '已取消分享。' },
  saveShareHint: {
    en: 'Choose “Save Image” in the iOS share sheet if you are on a phone.',
    'zh-Hans': '若在手机上，请在分享菜单中选择“存储图像”。',
  },
  cardCount: { en: 'Card {current} / {total}', 'zh-Hans': '第 {current} / {total} 张' },

  revealEyebrow: { en: 'The twentieth draw', 'zh-Hans': '第二十抽' },
  revealTitle: { en: 'The circle is complete', 'zh-Hans': '星环圆满' },
  revealBody: {
    en: 'Every remaining constellation has been added to your collection album.',
    'zh-Hans': '所有尚未收集的星座已加入你的卡册。',
  },
  revealAwardedAria: {
    en: 'Constellations awarded by the twentieth-draw guarantee',
    'zh-Hans': '第二十抽保底补齐的星座',
  },
  revealAwardedOne: {
    en: '1 card added to your collection album',
    'zh-Hans': '1 张卡牌加入卡册',
  },
  revealAwarded: {
    en: '{n} cards added to your collection album',
    'zh-Hans': '{n} 张卡牌加入卡册',
  },
  revealCardAlt: {
    en: '{name} card awarded by the twentieth-draw guarantee',
    'zh-Hans': '第二十抽保底补齐的{name}卡牌',
  },
  revealContinue: { en: 'Continue exploring', 'zh-Hans': '继续探索' },
} satisfies Record<string, Copy>;

export type CardCopyKey = keyof typeof CARD_COPY;

export function cardCopy(key: CardCopyKey, language: Language): string {
  return CARD_COPY[key][language];
}

export function useCardCopy() {
  const { language } = useLanguage();
  return (key: CardCopyKey) => cardCopy(key, language);
}

export function fillCardCopy(template: string, values: Record<string, string | number>): string {
  return Object.entries(values).reduce(
    (result, [key, value]) => result.replaceAll(`{${key}}`, String(value)),
    template,
  );
}
