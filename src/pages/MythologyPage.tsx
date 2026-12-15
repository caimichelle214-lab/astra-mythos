import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CharacterProfile } from '../components/mythology/CharacterProfile';
import { loadMythologyData } from '../data/loaders';
import { useAsyncData } from '../hooks/useAsyncData';
import { pickBilingual, useLanguage } from '../i18n/LanguageContext';
import { characterTypeLabel } from '../i18n/detail';
import { useMythologyCopy } from '../i18n/mythology';
import { glossaryCharacterName } from '../lib/glossary';
import {
  characterRelationCounts,
  characterSearchText,
  constellationName,
  sourceMap,
} from '../lib/mythology';
function fill(template: string, values: Record<string, string | number>) {
  return Object.entries(values).reduce(
    (result, [key, value]) => result.replaceAll(`{${key}}`, String(value)),
    template,
  );
}

function ArchiveLoading() {
  const t = useMythologyCopy();
  return (
    <div className="archive-loading" aria-busy="true">
      <div className="skeleton skeleton--line skeleton--short" />
      <div className="skeleton skeleton--line skeleton--hero" />
      <p>{t('archiveTitle')}…</p>
    </div>
  );
}

export function MythologyPage() {
  const { language } = useLanguage();
  const t = useMythologyCopy();
  const { status, data, error, retry } = useAsyncData(loadMythologyData);
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [constellationFilter, setConstellationFilter] = useState('all');

  const selectedId = searchParams.get('character');
  const selectedCharacter =
    data?.characters.characters.find((character) => character.id === selectedId) ??
    null;

  const constellations = data?.constellations.constellations ?? [];
  const characters = data?.characters.characters ?? [];
  const relations = data?.relations.relations ?? [];
  const sources = data?.sources.sources ?? [];
  const constellationsById = useMemo(
    () => new Map(constellations.map((profile) => [profile.id, profile])),
    [constellations],
  );
  const charactersById = useMemo(
    () => new Map(characters.map((character) => [character.id, character])),
    [characters],
  );
  const sourcesById = useMemo(() => sourceMap(sources), [sources]);
  const relationCounts = useMemo(
    () => characterRelationCounts(characters, relations),
    [characters, relations],
  );

  const normalizedQuery = query.trim().toLocaleLowerCase();
  const filteredCharacters = useMemo(() => {
    return characters
      .filter((character) => {
        if (
          constellationFilter !== 'all' &&
          !character.constellationIds.includes(constellationFilter)
        ) {
          return false;
        }
        if (!normalizedQuery) {
          return true;
        }
        return characterSearchText(character).includes(normalizedQuery);
      })
      .sort((a, b) => a.names.en.localeCompare(b.names.en));
  }, [characters, constellationFilter, normalizedQuery]);

  const hasFilters =
    Boolean(query.trim()) || constellationFilter !== 'all';

  const clearFilters = () => {
    setQuery('');
    setConstellationFilter('all');
  };

  const closeProfile = () => {
    setSearchParams({});
  };

  const resultLabel = fill(t('resultsCount'), {
    shown: filteredCharacters.length,
    total: characters.length,
  });

  return (
    <main id="main" className="page archive-page">
      <div className="container">
        <div className="page-topline">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">{t('home')}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{t('archiveTitle')}</span>
          </nav>
        </div>

        <section className="archive-search">
          <label className="archive-field archive-field--search" htmlFor="archive-search">
            <span>{t('searchLabel')}</span>
            <input
              id="archive-search"
              type="search"
              value={query}
              placeholder={t('searchPlaceholder')}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <label className="archive-field archive-field--constellation" htmlFor="archive-constellation">
            <span>{t('searchConstellation')}</span>
            <select
              id="archive-constellation"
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
        </section>

        {status === 'loading' ? <ArchiveLoading /> : null}
        {status === 'error' ? (
          <div className="data-error" role="alert">
            <p className="data-error__title">{t('archiveTitle')}</p>
            <p>{error}</p>
            <button type="button" className="button button--small" onClick={retry}>
              {t('retry')}
            </button>
          </div>
        ) : null}

        {status === 'success' ? (
          <>
            <div className="archive-results-head">
              <p className="archive-results-count" aria-live="polite">
                {resultLabel}
              </p>
              <button
                type="button"
                className="button button--small button--ghost archive-results__clear"
                onClick={clearFilters}
                disabled={!hasFilters}
              >
                {t('clearFilters')}
              </button>
            </div>

            <div className={`archive-layout${selectedCharacter ? ' has-profile' : ''}`}>
              <div className="archive-collection">
                {filteredCharacters.length > 0 ? (
                  <ul className="myth-grid" aria-label={t('archiveCharacters')}>
                    {filteredCharacters.map((character) => (
                      <li key={character.id}>
                        <Link
                          className={`myth-card${
                            selectedId === character.id ? ' is-selected' : ''
                          }`}
                          to={`/mythology?character=${character.id}`}
                          aria-current={selectedId === character.id ? 'page' : undefined}
                        >
                          <div className="myth-card__topline">
                            <span className="myth-card__role">
                              {characterTypeLabel(character.type, language)}
                            </span>
                            <span className="myth-card__count">
                              {relationCounts.get(character.id) ?? 0}{' '}
                              {t('relationships')}
                            </span>
                          </div>
                          <h2>
                            {glossaryCharacterName(
                              character.id,
                              language,
                              pickBilingual(character.names, language),
                            )}
                          </h2>
                          <p className="myth-card__secondary">
                            {language === 'zh-Hans'
                              ? character.names.en
                              : character.names['zh-Hans'] ?? character.names.en}
                          </p>
                          <p className="myth-card__epithet">
                            {pickBilingual(character.epithet, language)}
                          </p>
                          <p className="myth-card__summary">
                            {pickBilingual(character.summary, language)}
                          </p>
                          <div className="myth-card__constellations">
                            {character.constellationIds.map((id) => {
                              const profile = constellationsById.get(id);
                              return profile ? (
                                <span key={id} className="myth-chip myth-chip--small">
                                  {constellationName(profile, language)}
                                </span>
                              ) : null;
                            })}
                          </div>
                          <span className="myth-card__cta">
                            {t('viewProfile')} <span aria-hidden="true">→</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="archive-empty">
                    <p className="eyebrow">{t('archiveTitle')}</p>
                    <h2>{t('noResults')}</h2>
                    <p>{t('noResultsHint')}</p>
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
                  mode="archive"
                  onClose={closeProfile}
                />
              ) : null}
            </div>

          </>
        ) : null}
      </div>
    </main>
  );
}
