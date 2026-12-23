import type { ConstellationProfile, StarRecord } from '../types/data';

export interface CardFaceContent {
  id: string;
  order: number;
  orderLabel: string;
  nameEn: string;
  nameUpper: string;
  nameZh: string;
  shortZh: string;
  titleEn: string;
  blurbEn: string;
  blurbZh: string;
  mainStar: string;
  hygStars: string;
  brightStars: string;
}

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

export function toRomanOrder(order: number): string {
  return ROMAN[Math.max(0, Math.min(ROMAN.length - 1, order - 1))];
}

function firstSentences(text: string, language: 'en' | 'zh', count = 2): string {
  let found = 0;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (language === 'en') {
      if (char !== '.' && char !== '!' && char !== '?') continue;
      const next = text[index + 1];
      if (next !== undefined && !/\s/.test(next)) continue;
    } else if (char !== '。' && char !== '！' && char !== '？') {
      continue;
    }
    found += 1;
    if (found >= count) return text.slice(0, index + 1).trim();
  }
  return text.trim();
}

function shortenChineseName(name: string): string {
  return name.replace(/（[^）]*）|\([^)]*\)/g, '').replace(/座$/, '').trim();
}

function mainStarName(profile: ConstellationProfile): string {
  const stars = profile.astronomy.stars;
  const brightest: StarRecord | undefined =
    stars.find((star) => star.role === 'brightest' && star.name.en) ??
    stars.find((star) => star.role === 'brightest') ??
    stars.find((star) => star.name.en) ??
    stars[0];
  if (!brightest) return '—';
  return brightest.name.en || brightest.designation || `HIP ${brightest.hip}`;
}

export function getCardFaceContent(profile: ConstellationProfile): CardFaceContent {
  const order = profile.traditionalZodiacOrder;
  return {
    id: profile.id,
    order,
    orderLabel: toRomanOrder(order),
    nameEn: profile.iau.name,
    nameUpper: profile.iau.name.toUpperCase(),
    nameZh: profile.iau.nameZh,
    shortZh: shortenChineseName(profile.iau.nameZh),
    titleEn: profile.iau.englishName,
    blurbEn: firstSentences(profile.mythology.summary.en, 'en', 2),
    blurbZh: firstSentences(
      profile.mythology.summary['zh-Hans'] ?? profile.mythology.summary.en,
      'zh',
      2,
    ),
    mainStar: mainStarName(profile),
    hygStars: profile.astronomy.region.starCountHyg.toLocaleString('en-US'),
    brightStars: profile.astronomy.region.starsBrighterThan6.toLocaleString('en-US'),
  };
}
