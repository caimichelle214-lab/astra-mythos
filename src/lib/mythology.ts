import type {
  BilingualText,
  Character,
  ConstellationProfile,
  Relation,
  SourceRecord,
} from '../types/data';
import type { Language } from '../i18n/LanguageContext';

export type RelationCategoryId =
  | 'family'
  | 'conflict'
  | 'pursuit'
  | 'patronage'
  | 'transformation'
  | 'other';

export interface RelationCategory {
  id: RelationCategoryId;
  label: BilingualText;
  color: string;
  types: string[];
}

export const RELATION_CATEGORIES: RelationCategory[] = [
  {
    id: 'family',
    label: { en: 'Family', 'zh-Hans': '亲属' },
    color: '#e7c27a',
    types: ['parentOf', 'siblingOf'],
  },
  {
    id: 'conflict',
    label: { en: 'Conflict', 'zh-Hans': '冲突' },
    color: '#e58f8f',
    types: ['killed', 'fought', 'bit', 'wrestled', 'persecuted', 'offended', 'seized'],
  },
  {
    id: 'pursuit',
    label: { en: 'Pursuit & abduction', 'zh-Hans': '追逐与劫掠' },
    color: '#b38cff',
    types: ['pursued', 'abducted'],
  },
  {
    id: 'patronage',
    label: { en: 'Patronage & rescue', 'zh-Hans': '庇护与救助' },
    color: '#79a8ff',
    types: [
      'sent',
      'nursed',
      'rescued',
      'gaveHorses',
      'patronized',
      'cupbearerOf',
      'requestedCatasterism',
      'aided',
    ],
  },
  {
    id: 'transformation',
    label: { en: 'Transformation & catasterism', 'zh-Hans': '变形与升天' },
    color: '#65c7bf',
    types: ['catasterized', 'transformed'],
  },
  {
    id: 'other',
    label: { en: 'Other', 'zh-Hans': '其他' },
    color: '#9aa5c4',
    types: ['carried', 'identifiedWith', 'gave'],
  },
];

export const RELATION_CATEGORY_BY_TYPE: Record<string, RelationCategoryId> =
  Object.fromEntries(
    RELATION_CATEGORIES.flatMap((category) =>
      category.types.map((type) => [type, category.id]),
    ),
  );

export const RELATION_CATEGORY_BY_ID = new Map(
  RELATION_CATEGORIES.map((category) => [category.id, category]),
);

export function relationCategory(type: string): RelationCategoryId {
  return RELATION_CATEGORY_BY_TYPE[type] ?? 'other';
}

export function relationCategoryLabel(
  category: RelationCategoryId,
  language: Language,
): string {
  return RELATION_CATEGORY_BY_ID.get(category)?.label[language] ?? category;
}

export function relationCategoryColor(type: string): string {
  const category = relationCategory(type);
  return RELATION_CATEGORY_BY_ID.get(category)?.color ?? '#9aa5c4';
}

export const CHARACTER_TYPE_COLORS: Record<string, string> = {
  deity: '#e7c27a',
  deity_nymph: '#d6b36c',
  hero: '#79a8ff',
  heroine: '#c39bff',
  nymph: '#75c9a3',
  mortal: '#e3a27a',
  personification: '#d58dbb',
  centaur: '#b38cff',
  creature: '#65c7bf',
  monster: '#e58f8f',
  group: '#9aa5c4',
};

export function characterTypeColor(type: string): string {
  return CHARACTER_TYPE_COLORS[type] ?? '#9aa5c4';
}

const CHARACTER_TYPE_ORDER = [
  'deity',
  'deity_nymph',
  'hero',
  'mythological_figure',
  'heroine',
  'nymph',
  'mortal',
  'personification',
  'centaur',
  'historical',
  'creature',
  'monster',
  'group',
];

export function characterTypeOrder(type: string): number {
  const index = CHARACTER_TYPE_ORDER.indexOf(type);
  return index === -1 ? CHARACTER_TYPE_ORDER.length : index;
}

export function characterRelationCounts(
  characters: Character[],
  relations: Relation[],
): Map<string, number> {
  const counts = new Map(characters.map((character) => [character.id, 0]));
  for (const relation of relations) {
    if (counts.has(relation.from)) {
      counts.set(relation.from, (counts.get(relation.from) ?? 0) + 1);
    }
    if (counts.has(relation.to)) {
      counts.set(relation.to, (counts.get(relation.to) ?? 0) + 1);
    }
  }
  return counts;
}

export function relationsForCharacter(
  characterId: string,
  relations: Relation[],
): Relation[] {
  return relations.filter(
    (relation) => relation.from === characterId || relation.to === characterId,
  );
}

export function otherCharacterId(
  relation: Relation,
  characterId: string,
): string {
  return relation.from === characterId ? relation.to : relation.from;
}

export function characterName(
  character: Character | undefined,
  language: Language,
): string {
  if (!character) {
    return '';
  }
  return character.names[language] ?? character.names.en;
}

export function constellationName(
  profile: ConstellationProfile,
  language: Language,
): string {
  return language === 'zh-Hans' ? profile.iau.nameZh : profile.iau.name;
}

export function sourceMap(sources: SourceRecord[]): Map<string, SourceRecord> {
  return new Map(sources.map((source) => [source.id, source]));
}

export function resolveSources(
  refs: string[],
  sourcesById: Map<string, SourceRecord>,
): SourceRecord[] {
  return refs
    .map((ref) => sourcesById.get(ref))
    .filter((source): source is SourceRecord => Boolean(source));
}

export function relationTypeLabel(
  type: string,
  relationTypes: Record<string, BilingualText>,
  language: Language,
): string {
  const label = relationTypes[type];
  if (!label) {
    return type;
  }
  return label[language] ?? label.en;
}

export function characterSearchText(character: Character): string {
  return [
    character.id,
    character.names.en,
    character.names['zh-Hans'] ?? '',
    character.epithet.en,
    character.epithet['zh-Hans'] ?? '',
  ]
    .join(' ')
    .toLocaleLowerCase();
}
