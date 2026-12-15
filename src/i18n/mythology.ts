import { useLanguage, type Language } from './LanguageContext';

type Copy = { en: string; 'zh-Hans': string };

export const MYTHOLOGY_COPY = {
  home: { en: 'Home', 'zh-Hans': '首页' },
  retry: { en: 'Retry', 'zh-Hans': '重试' },
  archiveEyebrow: { en: 'The archive', 'zh-Hans': '神话档案' },
  archiveTitle: { en: 'Mythology Archive', 'zh-Hans': '神话档案' },
  archiveLede: {
    en: 'A curated index of the characters recorded in the constellation narratives: gods, heroes, nymphs, creatures, and groups, with their roles, relationships, and sources.',
    'zh-Hans': '按星座叙事整理的人物索引：神祇、英雄、宁芙、生物与群体，并标注其角色、关系与来源。',
  },
  archiveCharacters: { en: 'characters', 'zh-Hans': '位人物' },
  archiveRelationships: { en: 'recorded relationships', 'zh-Hans': '条已记录关系' },
  searchLabel: { en: 'Search People', 'zh-Hans': '搜索人物' },
  searchConstellation: { en: 'Search Constellation', 'zh-Hans': '搜索星座' },
  searchPlaceholder: {
    en: 'English name, Chinese name, or epithet',
    'zh-Hans': '英文名、中文名或称号',
  },
  filterConstellation: { en: 'Constellation', 'zh-Hans': '星座' },
  filterRole: { en: 'Mythological role', 'zh-Hans': '神话角色' },
  allConstellations: { en: 'All constellations', 'zh-Hans': '全部星座' },
  allRoles: { en: 'All roles', 'zh-Hans': '全部角色' },
  clearFilters: { en: 'Clear filters', 'zh-Hans': '清除筛选' },
  resultsCount: {
    en: 'Showing {shown} of {total} characters',
    'zh-Hans': '显示 {shown} / {total} 位人物',
  },
  noResults: {
    en: 'No characters match these filters.',
    'zh-Hans': '没有符合当前筛选条件的人物。',
  },
  noResultsHint: {
    en: 'Try a broader search or clear the filters.',
    'zh-Hans': '请尝试更宽泛的搜索，或清除筛选条件。',
  },
  relationships: { en: 'relationships', 'zh-Hans': '条关系' },
  associatedConstellations: { en: 'Associated constellations', 'zh-Hans': '相关星座' },
  viewProfile: { en: 'View profile', 'zh-Hans': '查看档案' },
  closeProfile: { en: 'Close profile', 'zh-Hans': '关闭档案' },
  profileEyebrow: { en: 'Character profile', 'zh-Hans': '人物档案' },
  epithet: { en: 'Epithet', 'zh-Hans': '称号' },
  role: { en: 'Mythological role', 'zh-Hans': '神话角色' },
  biography: { en: 'Biography', 'zh-Hans': '传记' },
  alternativeNames: { en: 'Names and forms', 'zh-Hans': '名称与形式' },
  greekFormMissing: {
    en: 'No Greek-script form is recorded in this normalized archive; no transliteration has been invented.',
    'zh-Hans': '本规范档案未记录希腊文原名；此处未自行补写转写。',
  },
  relatedCharacters: { en: 'Related characters', 'zh-Hans': '相关人物' },
  recordedRelationships: { en: 'Recorded relationships', 'zh-Hans': '已记录关系' },
  noRelationships: {
    en: 'No relationships are recorded for this character.',
    'zh-Hans': '本档案未记录该人物的关系。',
  },
  sources: { en: 'Sources', 'zh-Hans': '来源' },
  noSources: {
    en: 'No source record is attached to this entry.',
    'zh-Hans': '此条目暂无来源记录。',
  },
  findInGraph: { en: 'Find in the relationship graph', 'zh-Hans': '在关系图中查找' },
  openArchive: { en: 'Open archive profile', 'zh-Hans': '打开档案' },
  archiveDraft: { en: 'Chinese draft', 'zh-Hans': '中文草稿' },
  archiveNote: {
    en: 'This index reuses the normalized character and relationship records. It does not add new characters or claims. Greek forms and reviewed Chinese translations are not yet present in the archive.',
    'zh-Hans': '本索引复用规范人物与关系记录，不新增人物或论断。档案尚未收录希腊文原名与经审校的中文译文。',
  },
  illustrationsMissing: {
    en: 'Approved character illustrations are not present in the public assets, so no image slots are shown.',
    'zh-Hans': '公共资源中尚无获准使用的人物插图，因此不显示图片占位。',
  },
  connectionsEyebrow: { en: 'The network', 'zh-Hans': '关系网络' },
  connectionsTitle: { en: 'Myth Connections', 'zh-Hans': '神话关系' },
  connectionsLede: {
    en: 'Explore the relationships that connect characters across the twelve constellation narratives.',
    'zh-Hans': '探索十二星座叙事中连接人物的关系网络。',
  },
  graphTitle: { en: 'Relationship graph', 'zh-Hans': '关系图' },
  graphDescription: {
    en: 'Drag a node to reposition it. Drag the background to pan. Two-finger scrolling moves the page.',
    'zh-Hans': '拖动节点可调整位置；拖动背景可平移。双指滑动可滚动页面。',
  },
  filterCategory: { en: 'Relationship category', 'zh-Hans': '关系类别' },
  allCategories: { en: 'All categories', 'zh-Hans': '全部类别' },
  graphFilteredEmpty: {
    en: 'No recorded relationships match the current filters.',
    'zh-Hans': '当前筛选条件下没有已记录的关系。',
  },
  zoomIn: { en: 'Zoom in', 'zh-Hans': '放大' },
  zoomOut: { en: 'Zoom out', 'zh-Hans': '缩小' },
  resetView: { en: 'Reset view', 'zh-Hans': '重置视图' },
  selectedCharacter: { en: 'Selected character', 'zh-Hans': '已选人物' },
  noSelection: { en: 'Select a character in the graph.', 'zh-Hans': '请在关系图中选择一位人物。' },
  directConnections: { en: 'Direct connections', 'zh-Hans': '直接关系' },
  connectedCharacters: { en: 'Connected characters', 'zh-Hans': '关联人物' },
  relationshipType: { en: 'Relationship type', 'zh-Hans': '关系类型' },
  relationshipCategory: { en: 'Category', 'zh-Hans': '类别' },
  evidence: { en: 'Evidence', 'zh-Hans': '证据' },
  openProfile: { en: 'Open archive profile', 'zh-Hans': '打开档案' },
  openConstellation: { en: 'Open constellation', 'zh-Hans': '打开星座' },
  graphLegend: { en: 'Edge colours by relationship category', 'zh-Hans': '按关系类别着色的连线' },
  graphSelected: { en: 'Selected', 'zh-Hans': '已选' },
  graphConnected: { en: 'Directly connected', 'zh-Hans': '直接关联' },
  graphInstructions: {
    en: 'Pinch apart or together, or use the + / − controls, to zoom. “Reset view” restores the view.',
    'zh-Hans': '双指张合或使用 + / − 按钮可缩放；“重置视图”恢复视图。',
  },
  accessibleList: { en: 'Accessible relationship list', 'zh-Hans': '无障碍关系列表' },
  accessibleListDescription: {
    en: 'The graph is also available as a table, so every relationship can be read, linked, and navigated by keyboard.',
    'zh-Hans': '关系图同时提供表格视图，所有关系均可阅读、链接并通过键盘访问。',
  },
  tableCaption: {
    en: 'Recorded character relationships in the current filter',
    'zh-Hans': '当前筛选条件下的已记录人物关系',
  },
  from: { en: 'From', 'zh-Hans': '起点' },
  to: { en: 'To', 'zh-Hans': '终点' },
  relationship: { en: 'Relationship', 'zh-Hans': '关系' },
  type: { en: 'Type', 'zh-Hans': '类型' },
  category: { en: 'Category', 'zh-Hans': '类别' },
  noEdgesInList: {
    en: 'No edges match the current filters.',
    'zh-Hans': '当前筛选条件下没有连线。',
  },
  nodeLabel: { en: 'Character node', 'zh-Hans': '人物节点' },
  edgeLabel: { en: 'Relationship edge', 'zh-Hans': '关系连线' },
  networkAria: {
    en: 'Interactive relationship network of mythological characters',
    'zh-Hans': '神话人物关系互动网络',
  },
  graphDraft: { en: 'Chinese draft', 'zh-Hans': '中文草稿' },
  graphCompactHint: {
    en: 'On small screens, key hub names, the selected character, and its direct connections are labelled.',
    'zh-Hans': '在小屏幕上显示关键核心人物、选中人物及其直接关联人物的名称。',
  },
  listView: { en: 'List view', 'zh-Hans': '列表视图' },
  graphView: { en: 'Graph view', 'zh-Hans': '视图' },
  showList: { en: 'Show accessible list', 'zh-Hans': '显示无障碍列表' },
  hideList: { en: 'Hide accessible list', 'zh-Hans': '隐藏无障碍列表' },
  focusedConnectionHint: {
    en: 'Selecting a node highlights it and its direct connections.',
    'zh-Hans': '选择节点后会高亮该人物及其直接关系。',
  },
} satisfies Record<string, Copy>;

export type MythologyKey = keyof typeof MYTHOLOGY_COPY;

export function mythologyCopy(key: MythologyKey, language: Language): string {
  return MYTHOLOGY_COPY[key][language];
}

export function useMythologyCopy() {
  const { language } = useLanguage();
  return (key: MythologyKey) => mythologyCopy(key, language);
}
