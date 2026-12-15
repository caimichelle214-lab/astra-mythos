import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CharacterProfile } from '../components/mythology/CharacterProfile';
import { RelationshipGraph } from '../components/mythology/RelationshipGraph';
import { loadMythologyData } from '../data/loaders';
import { useAsyncData } from '../hooks/useAsyncData';
import { useLanguage } from '../i18n/LanguageContext';
import { useMythologyCopy } from '../i18n/mythology';
import {
  RELATION_CATEGORIES,
  constellationName,
  relationCategory,
  relationCategoryLabel,
  sourceMap,
} from '../lib/mythology';

function ConnectionLoading() {
  const t = useMythologyCopy();
  return (
    <div className="connections-loading" aria-busy="true">
      <div className="skeleton skeleton--line skeleton--short" />
      <div className="skeleton skeleton--line skeleton--hero" />
      <p>{t('connectionsTitle')}…</p>
    </div>
  );
}

export function ConnectionsPage() {
  const { language } = useLanguage();
  const t = useMythologyCopy();
  const { status, data, error, retry } = useAsyncData(loadMythologyData);
  const [searchParams, setSearchParams] = useSearchParams();
  const [constellationFilter, setConstellationFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const selectedId = searchParams.get('character');

  const characters = data?.characters.characters ?? [];
  const relations = data?.relations.relations ?? [];
  const constellations = data?.constellations.constellations ?? [];
  const sources = data?.sources.sources ?? [];

  const charactersById = useMemo(
    () => new Map(characters.map((character) => [character.id, character])),
    [characters],
  );
  const constellationsById = useMemo(
    () => new Map(constellations.map((profile) => [profile.id, profile])),
    [constellations],
  );
  const sourcesById = useMemo(() => sourceMap(sources), [sources]);

  const constellationOrder = useMemo(
    () => constellations.map((profile) => profile.id),
    [constellations],
  );

  const availableCategories = useMemo(
    () =>
      RELATION_CATEGORIES.filter((category) =>
        relations.some((relation) => relationCategory(relation.type) === category.id),
      ),
    [relations],
  );

  const filtered = useMemo(() => {
    const baseCharacters =
      constellationFilter === 'all'
        ? characters
        : characters.filter((character) =>
            character.constellationIds.includes(constellationFilter),
          );
    const baseIds = new Set(baseCharacters.map((character) => character.id));
    const baseRelations = relations.filter(
      (relation) =>
        baseIds.has(relation.from) &&
        baseIds.has(relation.to) &&
        (categoryFilter === 'all' ||
          relationCategory(relation.type) === categoryFilter),
    );

    if (categoryFilter === 'all') {
      return {
        characters: baseCharacters,
        relations: baseRelations,
      };
    }

    const participating = new Set<string>();
    for (const relation of baseRelations) {
      participating.add(relation.from);
      participating.add(relation.to);
    }
    return {
      characters: baseCharacters.filter((character) => participating.has(character.id)),
      relations: baseRelations,
    };
  }, [categoryFilter, characters, constellationFilter, relations]);

  const selectedCharacter =
    charactersById.get(selectedId ?? '') ?? null;

  useEffect(() => {
    if (status !== 'success' || !selectedId) {
      return;
    }
    if (!filtered.characters.some((character) => character.id === selectedId)) {
      setSearchParams({});
    }
  }, [filtered.characters, selectedId, setSearchParams, status]);

  const selectCharacter = (id: string) => {
    setSearchParams({ character: id });
  };

  const clearFilters = () => {
    setConstellationFilter('all');
    setCategoryFilter('all');
  };

  const hasFilters = constellationFilter !== 'all' || categoryFilter !== 'all';

  return (
    <main id="main" className="page connections-page">
      <div className="container">
        <div className="page-topline">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">{t('home')}</Link>
            <span aria-hidden="true">/</span>
            <Link to="/mythology">{t('archiveTitle')}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{t('connectionsTitle')}</span>
          </nav>
        </div>

        {status === 'loading' ? <ConnectionLoading /> : null}
        {status === 'error' ? (
          <div className="data-error" role="alert">
            <p className="data-error__title">{t('connectionsTitle')}</p>
            <p>{error}</p>
            <button type="button" className="button button--small" onClick={retry}>
              {t('retry')}
            </button>
          </div>
        ) : null}

        {status === 'success' ? (
          <>
            <section className="connections-toolbar" aria-label={t('graphTitle')}>
              <label className="archive-field" htmlFor="connection-category">
                <span>{t('filterCategory')}</span>
                <select
                  id="connection-category"
                  value={categoryFilter}
                  onChange={(event) => setCategoryFilter(event.target.value)}
                >
                  <option value="all">{t('allCategories')}</option>
                  {availableCategories.map((category) => (
                    <option value={category.id} key={category.id}>
                      {relationCategoryLabel(category.id, language)}
                    </option>
                  ))}
                </select>
              </label>
              <label className="archive-field" htmlFor="connection-constellation">
                <span>{t('filterConstellation')}</span>
                <select
                  id="connection-constellation"
                  value={constellationFilter}
                  onChange={(event) => setConstellationFilter(event.target.value)}
                >
                  <option value="all">{t('allConstellations')}</option>
                  {constellations.map((profile) => (
                    <option value={profile.id} key={profile.id}>
                      {constellationName(profile, language)}
                    </option>
                  ))}
                </select>
              </label>
              <button
                type="button"
                className="button button--small button--ghost"
                onClick={clearFilters}
                disabled={!hasFilters}
              >
                {t('clearFilters')}
              </button>
            </section>

            <div className={`connections-layout${selectedCharacter ? ' has-profile' : ''}`}>
              <div className="connections-graph-column">
                {filtered.characters.length > 0 ? (
                  <RelationshipGraph
                    characters={filtered.characters}
                    relations={filtered.relations}
                    relationshipTypes={data.relations.relationTypes}
                    constellationOrder={constellationOrder}
                    selectedId={selectedCharacter?.id ?? null}
                    onSelect={selectCharacter}
                  />
                ) : (
                  <div className="archive-empty">
                    <p className="eyebrow">{t('connectionsTitle')}</p>
                    <h2>{t('graphFilteredEmpty')}</h2>
                    <button
                      type="button"
                      className="button button--small"
                      onClick={clearFilters}
                    >
                      {t('clearFilters')}
                    </button>
                  </div>
                )}

              </div>

              {selectedCharacter ? (
                <CharacterProfile
                  character={selectedCharacter}
                  charactersById={charactersById}
                  relations={relations}
                  relationshipTypes={data.relations.relationTypes}
                  constellationsById={constellationsById}
                  sourcesById={sourcesById}
                  mode="graph"
                  onClose={() => setSearchParams({})}
                  onSelectCharacter={selectCharacter}
                />
              ) : (
                <aside className="character-profile character-profile--empty">
                  <p className="eyebrow">{t('selectedCharacter')}</p>
                  <h2>{t('noSelection')}</h2>
                  <p>{t('focusedConnectionHint')}</p>
                </aside>
              )}
            </div>

          </>
        ) : null}
      </div>
    </main>
  );
}
