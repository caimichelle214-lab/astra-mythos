import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SectionHeading } from '../components/SectionHeading';
import { loadLabData } from '../data/loaders';
import { useAsyncData } from '../hooks/useAsyncData';
import { pickBilingual, useLanguage } from '../i18n/LanguageContext';
import { useLabCopy } from '../i18n/lab';
import { glossaryConstellationName } from '../lib/glossary';
import type { ConstellationProfile, StarRecord } from '../types/data';

const MAGNITUDE_BINS = [
  { id: 'lt2', label: '< 2', max: 2 },
  { id: '2to3', label: '2–3', max: 3 },
  { id: '3to4', label: '3–4', max: 4 },
  { id: '4to5', label: '4–5', max: 5 },
  { id: '5to6', label: '5–6', max: 6 },
  { id: 'gte6', label: '≥ 6', max: Infinity },
] as const;

const SPECTRAL_CLASSES = ['O', 'B', 'A', 'F', 'G', 'K', 'M'] as const;

function formatRa(hours: number) {
  const totalMinutes = Math.round(hours * 60);
  const h = Math.floor(totalMinutes / 60) % 24;
  const m = totalMinutes % 60;
  return `${h}h ${m.toString().padStart(2, '0')}m`;
}

function formatDec(degrees: number) {
  const sign = degrees >= 0 ? '+' : '−';
  const absolute = Math.abs(degrees);
  const d = Math.floor(absolute);
  const m = Math.round((absolute - d) * 60);
  return `${sign}${d}° ${m.toString().padStart(2, '0')}′`;
}

function fill(template: string, values: Record<string, string | number>) {
  return Object.entries(values).reduce(
    (result, [key, value]) => result.replaceAll(`{${key}}`, String(value)),
    template,
  );
}

function LabLoading() {
  const t = useLabCopy();
  return (
    <div className="page-loading lab-loading" aria-busy="true">
      <div className="skeleton skeleton--line skeleton--short" />
      <div className="skeleton skeleton--line skeleton--hero" />
      <p>{t('title')}…</p>
    </div>
  );
}

export function AstronomyLabPage() {
  const t = useLabCopy();
  const { language } = useLanguage();
  const { status, data, error, retry } = useAsyncData(loadLabData);
  const [constellationFilter, setConstellationFilter] = useState('all');
  const [maxMagnitude, setMaxMagnitude] = useState('all');
  const [verticesOnly, setVerticesOnly] = useState(false);
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(80);

  const stars = data?.stars.stars ?? [];
  const profiles = data?.constellations.constellations ?? [];

  const profileById = useMemo(
    () => new Map(profiles.map((profile) => [profile.id, profile])),
    [profiles],
  );
  const profileByAbbr = useMemo(
    () => new Map(profiles.map((profile) => [profile.iau.abbreviation, profile])),
    [profiles],
  );

  const profileForStar = (star: StarRecord): ConstellationProfile | undefined => {
    for (const id of star.constellationIds) {
      const profile = profileById.get(id);
      if (profile) {
        return profile;
      }
    }
    return star.hygConstellation
      ? profileByAbbr.get(star.hygConstellation)
      : undefined;
  };

  const normalizedQuery = query.trim().toLocaleLowerCase();
  const filteredStars = useMemo(() => {
    const magnitudeLimit =
      maxMagnitude === 'all' ? Infinity : Number(maxMagnitude);
    return stars
      .filter((star) => {
        if (verticesOnly && !star.isStickFigureVertex) {
          return false;
        }
        if (star.magnitude > magnitudeLimit) {
          return false;
        }
        if (constellationFilter !== 'all') {
          const profile = profileForStar(star);
          if (profile?.id !== constellationFilter) {
            return false;
          }
        }
        if (!normalizedQuery) {
          return true;
        }
        return [
          star.name.en,
          star.name['zh-Hans'] ?? '',
          star.designation ?? '',
          String(star.hip),
        ]
          .join(' ')
          .toLocaleLowerCase()
          .includes(normalizedQuery);
      })
      .sort((a, b) => a.magnitude - b.magnitude);
  }, [constellationFilter, maxMagnitude, normalizedQuery, stars, verticesOnly]);

  const magnitudeCounts = MAGNITUDE_BINS.map((bin, index) => {
    const min = index === 0 ? -Infinity : MAGNITUDE_BINS[index - 1].max;
    return {
      ...bin,
      count: stars.filter(
        (star) => star.magnitude > min && star.magnitude <= bin.max,
      ).length,
    };
  });
  const maxMagnitudeCount = Math.max(...magnitudeCounts.map((bin) => bin.count), 1);

  const spectralCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const star of stars) {
      const first = (star.spectralType ?? '').trim().charAt(0).toUpperCase();
      const key = (SPECTRAL_CLASSES as readonly string[]).includes(first)
        ? first
        : 'Other';
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    return [...SPECTRAL_CLASSES, 'Other'].map((key) => ({
      key,
      count: counts.get(key) ?? 0,
    }));
  }, [stars]);
  const maxSpectralCount = Math.max(...spectralCounts.map((item) => item.count), 1);

  const brightest = useMemo(
    () => [...stars].sort((a, b) => a.magnitude - b.magnitude).slice(0, 8),
    [stars],
  );

  useEffect(() => {
    setVisibleCount(80);
  }, [constellationFilter, maxMagnitude, normalizedQuery, verticesOnly]);

  const clearFilters = () => {
    setConstellationFilter('all');
    setMaxMagnitude('all');
    setVerticesOnly(false);
    setQuery('');
  };

  return (
    <main id="main" className="page lab-page">
      <div className="container">
        <div className="page-topline">
          <nav className="breadcrumb" aria-label={t('home')}>
            <Link to="/">{t('home')}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{t('title')}</span>
          </nav>
        </div>

        <header className="lab-header">
          <div>
            <p className="eyebrow">{t('eyebrow')}</p>
            <h1>{t('title')}</h1>
            <p className="lede">{t('lede')}</p>
          </div>
          <div className="chip-row">
            <span className="chip">
              {stars.length} {t('stars')}
            </span>
            <span className="chip">
              {profileById.size} {t('constellations')}
            </span>
          </div>
        </header>

        <section className="lab-section lab-reading-section">
          <SectionHeading title={t('reading')} />
          <div className="lab-reading-grid">
            <article>
              <h3>{t('magnitudeHeading')}</h3>
              <p>{t('magnitudeNote')}</p>
              <p>{t('magnitudeExample')}</p>
            </article>
            <article>
              <h3>{t('spectralHeading')}</h3>
              <p>{t('spectralNote')}</p>
              <p>{t('spectralExample')}</p>
            </article>
            <article>
              <h3>{t('distanceHeading')}</h3>
              <p>{t('distanceNote')}</p>
              <p>{t('distanceExample')}</p>
            </article>
            <article>
              <h3>{t('coordinatesHeading')}</h3>
              <p>{t('coordinateNote')}</p>
              <p>{t('coordinateExample')}</p>
            </article>
          </div>
        </section>

        {status === 'loading' ? <LabLoading /> : null}
        {status === 'error' ? (
          <div className="data-error" role="alert">
            <p className="data-error__title">{t('loadError')}</p>
            <p>{error}</p>
            <button type="button" className="button button--small" onClick={retry}>
              {t('retry')}
            </button>
          </div>
        ) : null}

        {status === 'success' ? (
          <>
            <section className="lab-section">
              <SectionHeading
                eyebrow={t('brightness')}
                title={t('overview')}
                description={t('overviewNote')}
              />
              <div className="lab-stat-grid">
                <div>
                  <strong>{data.stars.counts.stars.toLocaleString('en-US')}</strong>
                  <span>{t('stars')}</span>
                </div>
                <div>
                  <strong>{data.stars.counts.brightStarCount}</strong>
                  <span>{t('brightStars')}</span>
                </div>
                <div>
                  <strong>{data.stars.counts.zodiacVertexCount}</strong>
                  <span>{t('vertices')}</span>
                </div>
                <div>
                  <strong>{data.constellations.counts.constellations}</strong>
                  <span>{t('constellations')}</span>
                </div>
              </div>

              <div className="lab-chart-grid">
                <article className="lab-chart">
                  <h3>{t('magnitudeDistribution')}</h3>
                  <div className="lab-bars">
                    {magnitudeCounts.map((bin) => (
                      <div className="lab-bar-row" key={bin.id}>
                        <span className="lab-bar-label">mag {bin.label}</span>
                        <span className="lab-bar-track">
                          <span
                            className="lab-bar-fill"
                            style={{ width: `${(bin.count / maxMagnitudeCount) * 100}%` }}
                          />
                        </span>
                        <span className="lab-bar-count">{bin.count}</span>
                      </div>
                    ))}
                  </div>
                </article>
                <article className="lab-chart">
                  <h3>{t('spectralClasses')}</h3>
                  <div className="lab-bars">
                    {spectralCounts.map((item) => (
                      <div className="lab-bar-row" key={item.key}>
                        <span className="lab-bar-label">{item.key}</span>
                        <span className="lab-bar-track">
                          <span
                            className="lab-bar-fill lab-bar-fill--blue"
                            style={{ width: `${(item.count / maxSpectralCount) * 100}%` }}
                          />
                        </span>
                        <span className="lab-bar-count">{item.count}</span>
                      </div>
                    ))}
                  </div>
                </article>
              </div>
            </section>

            <section className="lab-section">
              <SectionHeading title={t('explorer')} description={t('explorerNote')} />
              <div className="lab-toolbar">
                <label className="archive-field" htmlFor="lab-constellation">
                  <span>{t('filterConstellation')}</span>
                  <select
                    id="lab-constellation"
                    value={constellationFilter}
                    onChange={(event) => setConstellationFilter(event.target.value)}
                  >
                    <option value="all">{t('allConstellations')}</option>
                    {profiles.map((profile) => (
                      <option value={profile.id} key={profile.id}>
                        {glossaryConstellationName(
                          profile.id,
                          language,
                          language === 'zh-Hans' ? profile.iau.nameZh : profile.iau.name,
                        )}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="archive-field" htmlFor="lab-magnitude">
                  <span>{t('maxMagnitude')}</span>
                  <select
                    id="lab-magnitude"
                    value={maxMagnitude}
                    onChange={(event) => setMaxMagnitude(event.target.value)}
                  >
                    <option value="all">{t('allMagnitudes')}</option>
                    <option value="2">≤ 2</option>
                    <option value="3">≤ 3</option>
                    <option value="4">≤ 4</option>
                    <option value="5">≤ 5</option>
                    <option value="6">≤ 6</option>
                  </select>
                </label>
                <label className="lab-checkbox">
                  <input
                    type="checkbox"
                    checked={verticesOnly}
                    onChange={(event) => setVerticesOnly(event.target.checked)}
                  />
                  <span>{t('verticesOnly')}</span>
                </label>
                <label className="archive-field archive-field--search" htmlFor="lab-search">
                  <span>{t('search')}</span>
                  <input
                    id="lab-search"
                    type="search"
                    value={query}
                    placeholder={t('searchPlaceholder')}
                    onChange={(event) => setQuery(event.target.value)}
                  />
                </label>
                <button
                  type="button"
                  className="button button--small button--ghost"
                  onClick={clearFilters}
                >
                  {t('clearFilters')}
                </button>
              </div>

              <p className="lab-results" aria-live="polite">
                {fill(t('results'), {
                  shown: Math.min(filteredStars.length, visibleCount),
                  total: filteredStars.length,
                })}
              </p>

              {filteredStars.length > 0 ? (
                <div className="detail-table-wrap">
                  <table className="detail-table lab-table">
                    <caption>{t('tableCaption')}</caption>
                    <thead>
                      <tr>
                        <th scope="col">{t('star')}</th>
                        <th scope="col">{t('hip')}</th>
                        <th scope="col">{t('constellation')}</th>
                        <th scope="col">{t('magnitude')}</th>
                        <th scope="col">{t('spectral')}</th>
                        <th scope="col">{t('distance')}</th>
                        <th scope="col">{t('coordinates')}</th>
                        <th scope="col">{t('vertex')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredStars.slice(0, visibleCount).map((star) => {
                        const profile = profileForStar(star);
                        return (
                          <tr key={star.hip}>
                            <td>
                              {pickBilingual(star.name, language)}
                            </td>
                            <td>{star.hip}</td>
                            <td>
                              {profile ? (
                                <Link to={profile.route}>
                                  {glossaryConstellationName(
                                    profile.id,
                                    language,
                                    language === 'zh-Hans'
                                      ? profile.iau.nameZh
                                      : profile.iau.name,
                                  )}
                                </Link>
                              ) : (
                                star.hygConstellation ?? '—'
                              )}
                            </td>
                            <td>{star.magnitude.toFixed(2)}</td>
                            <td>{star.spectralType ?? '—'}</td>
                            <td>
                              {star.distancePc === null || star.distanceStatus !== 'reported'
                                ? t('distanceUnknown')
                                : `${star.distancePc.toFixed(1)} pc`}
                            </td>
                            <td>
                              {formatRa(star.raHours)} · {formatDec(star.decDeg)}
                            </td>
                            <td>{star.isStickFigureVertex ? '✓' : '—'}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="lab-empty">{t('noResults')}</p>
              )}
              {filteredStars.length > visibleCount ? (
                <button
                  type="button"
                  className="button button--small button--ghost lab-show-more"
                  onClick={() => setVisibleCount((current) => current + 80)}
                >
                  {t('showMore')}
                </button>
              ) : null}
            </section>

            <section className="lab-section">
              <SectionHeading title={t('brightest')} description={t('brightestNote')} />
              <div className="lab-bright-grid">
                {brightest.map((star) => {
                  const profile = profileForStar(star);
                  return (
                    <article className="lab-bright-card" key={star.hip}>
                      <span className="lab-bright-card__mag">{star.magnitude.toFixed(2)}</span>
                      <h3>{pickBilingual(star.name, language)}</h3>
                      <p>
                        HIP {star.hip}
                        {profile ? (
                          <>
                            {' '}·{' '}
                            <Link to={profile.route}>
                              {glossaryConstellationName(
                                profile.id,
                                language,
                                language === 'zh-Hans' ? profile.iau.nameZh : profile.iau.name,
                              )}
                            </Link>
                          </>
                        ) : null}
                      </p>
                      <p className="lab-muted">
                        {star.spectralType ?? '—'} ·{' '}
                        {star.distancePc === null || star.distanceStatus !== 'reported'
                          ? t('distanceUnknown')
                          : `${star.distancePc.toFixed(1)} pc`}
                      </p>
                    </article>
                  );
                })}
              </div>
            </section>

            <section className="lab-section">
              <article className="lab-distinction">
                <p className="eyebrow">{t('distinctionTitle')}</p>
                <p>{t('distinctionNote')}</p>
              </article>
            </section>
          </>
        ) : null}
      </div>
    </main>
  );
}
