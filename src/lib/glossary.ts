import glossary from '../../data/editorial/glossary.json';
import type { Language } from '../i18n/LanguageContext';

function lookup(kind: 'constellations' | 'characters', id: string) {
  return glossary[kind].find((entry) => entry.id === id);
}

export function glossaryConstellationName(
  id: string,
  language: Language,
  fallback: string,
): string {
  const entry = lookup('constellations', id);
  return entry ? (language === 'zh-Hans' ? entry.zh : entry.en) : fallback;
}

export function glossaryCharacterName(
  id: string,
  language: Language,
  fallback: string,
): string {
  const entry = lookup('characters', id);
  return entry ? (language === 'zh-Hans' ? entry.zh : entry.en) : fallback;
}

export function glossaryCharacterEntry(id: string) {
  return lookup('characters', id);
}

export function glossaryConstellationEntry(id: string) {
  return lookup('constellations', id);
}
