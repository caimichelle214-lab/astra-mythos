import { Link, useParams } from 'react-router-dom';
import type { CSSProperties } from 'react';
import { ConstellationChart } from '../components/detail/ConstellationChart';
import { NarrativeSubsections } from '../components/detail/NarrativeSubsections';
import { StaticConstellationChart } from '../components/detail/StaticConstellationChart';
import { BookPageFrame } from '../components/detail/BookPageFrame';
import { SectionHeading } from '../components/SectionHeading';
import { loadDetailData } from '../data/loaders';
import { STATIC_STAR_CHARTS } from '../data/staticStarCharts';
import { ZODIAC_GLYPHS } from '../data/zodiacGlyphs';
import { ZODIAC_ILLUSTRATIONS } from '../data/zodiacIllustrations';
import { useAsyncData } from '../hooks/useAsyncData';
import { pickBilingual, useLanguage } from '../i18n/LanguageContext';
import { glossaryConstellationName } from '../lib/glossary';
import {
  characterTypeLabel,
  useDetailCopy,
} from '../i18n/detail';
import type { Character, SourceRecord, StarRecord } from '../types/data';

const CHAPTER_ACCENTS = ['#8fb5ff', '#b79cff', '#e7c27a', '#7fc8d8', '#c6a0ff', '#9bcfb1'];

// Detail-page display titles that differ from the canonical IAU/glossary names.
// Only the page title is overridden; the IAU metadata stays intact.
const DETAIL_TITLE_OVERRIDES: Record<
  string,
  Partial<Record<'en' | 'zh-Hans', string>>
> = {
  sagittarius: { 'zh-Hans': '射手座' },
};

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
  if (m === 60) {
    return `${sign}${d + 1}° 00′`;
  }
  return `${sign}${d}° ${m.toString().padStart(2, '0')}′`;
}

function formatDistance(star: StarRecord, unknownLabel: string) {
  if (star.distancePc === null || star.distanceStatus !== 'reported') {
    return unknownLabel;
  }
  return `${star.distancePc.toFixed(1)} pc`;
}

function splitParagraphs(text: string) {
  return text.split(/\n\s*\n/).map((paragraph) => paragraph.trim()).filter(Boolean);
}


function DetailLoading() {
  return (
    <div className="container page-loading" aria-busy="true">
      <div className="skeleton skeleton--line skeleton--short" />
      <div className="skeleton skeleton--line skeleton--hero" />
      <div className="skeleton skeleton--line" />
      <div className="detail-loading-grid">
        <div className="skeleton skeleton--panel" />
        <div className="skeleton skeleton--panel" />
      </div>
    </div>
  );
}

export function ConstellationPage() {
  const { id } = useParams<{ id: string }>();
  const { status, data, error, retry } = useAsyncData(loadDetailData);
  const { language } = useLanguage();
  const t = useDetailCopy();

  if (status === 'loading') {
    return (
      <main id="main" className="page">
        <DetailLoading />
      </main>
    );
  }

  if (status === 'error') {
    return (
      <main id="main" className="page">
        <div className="container">
          <div className="data-error" role="alert">
            <p className="data-error__title">{t('loadError')}</p>
            <p>{error}</p>
            <button className="button button--small" type="button" onClick={retry}>
              {t('retry')}
            </button>
          </div>
        </div>
      </main>
    );
  }

  const profile = data.constellations.constellations.find(
    (item) => item.slug === id || item.id === id,
  );
  const editorial = profile ? data.editorial.constellations[profile.id] : undefined;

  if (!profile || !editorial) {
    return (
      <main id="main" className="page">
        <div className="container empty-state">
          <p className="eyebrow">{t('chapter')}</p>
          <h1>{t('notFoundTitle')}</h1>
          <p>{t('notFoundBody')}</p>
          <Link className="button" to="/map">
            {t('backToMap')} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </main>
    );
  }

  const chapterNumber = String(profile.traditionalZodiacOrder).padStart(2, '0');
  const glyph = ZODIAC_GLYPHS[profile.id] ?? '✦';
  const illustration = ZODIAC_ILLUSTRATIONS[profile.id];
  const staticStarChart = STATIC_STAR_CHARTS[profile.id];
  const accent = CHAPTER_ACCENTS[(profile.traditionalZodiacOrder - 1) % CHAPTER_ACCENTS.length];
  const titleOverride = DETAIL_TITLE_OVERRIDES[profile.id];
  const primaryName =
    titleOverride?.[language] ??
    glossaryConstellationName(
      profile.id,
      language,
      language === 'zh-Hans' ? profile.iau.nameZh : profile.iau.name,
    );
  const secondaryLanguage = language === 'zh-Hans' ? 'en' : 'zh-Hans';
  const secondaryName =
    titleOverride?.[secondaryLanguage] ??
    glossaryConstellationName(
      profile.id,
      secondaryLanguage,
      secondaryLanguage === 'zh-Hans' ? profile.iau.nameZh : profile.iau.name,
    );
  const brightestStar = profile.astronomy.stars.find(
    (star) => star.hip === profile.astronomy.region.brightestStarHip,
  );

  const sourceById = new Map<string, SourceRecord>(
    data.sources.sources.map((source) => [source.id, source]),
  );
  const sourceRefs = Array.from(
    new Set([
      ...profile.mythology.sourceRefs,
      ...profile.mythology.variants.flatMap((variant) => variant.sourceRefs),
      ...editorial.overviewSourceRefs,
      ...editorial.narrativeSourceRefs,
      ...editorial.legacySourceRefs,
      ...editorial.sourceRefs,
      ...profile.astronomy.stickFigure.sourceRefs,
      ...profile.astronomy.stars.flatMap((star) => star.sourceRefs),
      'iau-constellations',
    ]),
  );
  const sourceList = sourceRefs
    .map((ref) => sourceById.get(ref))
    .filter((source): source is SourceRecord => Boolean(source));

  const sourceGroups = [
    {
      id: 'primary',
      title: t('primarySources'),
      items: sourceList.filter((source) => source.type === 'primary'),
    },
    {
      id: 'secondary',
      title: t('secondarySources'),
      items: sourceList.filter(
        (source) =>
          source.type === 'secondary' ||
          source.type === 'translation' ||
          source.type === 'translation-reference-only' ||
          source.type === 'reference',
      ),
    },
    {
      id: 'data',
      title: t('dataSources'),
      items: sourceList.filter(
        (source) =>
          source.type === 'dataset' || source.type === 'dataset-documentation',
      ),
    },
  ].filter((group) => group.items.length > 0);

  const characterById = new Map<string, Character>(
    data.characters.characters.map((character) => [character.id, character]),
  );
  const excludedCharacterIds = new Set(editorial.excludedCharacterIds ?? []);
  const excludedRelationIds = new Set(editorial.excludedRelationIds ?? []);
  const characterOverrides = editorial.characterOverrides ?? {};
  const characterOrder = new Map(
    (editorial.characterOrder ?? []).map((id, index) => [id, index]),
  );
  const relationOrder = new Map(
    (editorial.relationOrder ?? []).map((id, index) => [id, index]),
  );
  const relatedCharacters = data.characters.characters
    .filter(
      (character) =>
        character.constellationIds.includes(profile.id) &&
        !excludedCharacterIds.has(character.id),
    )
    .map((character): Character => {
      const override = characterOverrides[character.id];
      return override ? { ...character, ...override } : character;
    });
  if (characterOrder.size > 0) {
    relatedCharacters.sort(
      (a, b) =>
        (characterOrder.get(a.id) ?? Number.MAX_SAFE_INTEGER) -
        (characterOrder.get(b.id) ?? Number.MAX_SAFE_INTEGER),
    );
  }
  const relatedRelations = data.relations.relations.filter(
    (relation) =>
      relation.constellationIds.includes(profile.id) &&
      !excludedRelationIds.has(relation.id),
  );
  if (relationOrder.size > 0) {
    relatedRelations.sort(
      (a, b) =>
        (relationOrder.get(a.id) ?? Number.MAX_SAFE_INTEGER) -
        (relationOrder.get(b.id) ?? Number.MAX_SAFE_INTEGER),
    );
  }

  const profileIndex = data.constellations.constellations.findIndex(
    (item) => item.id === profile.id,
  );
  const previous =
    profileIndex > 0 ? data.constellations.constellations[profileIndex - 1] : undefined;
  const next =
    profileIndex < data.constellations.constellations.length - 1
      ? data.constellations.constellations[profileIndex + 1]
      : undefined;

  const characterName = (characterId: string) => {
    const character = characterById.get(characterId);
    if (!character) {
      return characterId;
    }
    return pickBilingual(character.names, language);
  };

  return (
    <main id="main" className="page detail-page">
      <div className="container">
        <div className="page-topline">
          <nav className="breadcrumb" aria-label={t('breadcrumb')}>
            <Link to="/">{t('home')}</Link>
            <span aria-hidden="true">/</span>
            <Link to="/map">{t('backToMap')}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{primaryName}</span>
          </nav>
        </div>

        <header
          id="overview"
          className="detail-hero"
          style={{ '--chapter-accent': accent } as CSSProperties}
        >
          <div className="detail-hero__copy">
            <p className="eyebrow">
              {t('chapter')} {chapterNumber} · {t('overview')}
            </p>
            <h1>{primaryName}</h1>
            <p className="detail-hero__secondary">{secondaryName}</p>
            <p className="detail-hero__epithet">{profile.iau.englishName}</p>
            <p className="detail-hero__latin">
              {profile.iau.name} · {profile.iau.genitive} · {profile.iau.abbreviation}
            </p>
            <p className="detail-hero__intro">
              {pickBilingual(editorial.overview, language)}
            </p>
            <div className="chip-row detail-hero__chips">
              <span className="chip">
                {t('zodiacOrder')} {chapterNumber}
              </span>
              <span className="chip">{profile.iau.abbreviation}</span>
              <span className="chip">{profile.astronomy.region.starCountHyg} {t('hygStars')}</span>
              <span className="chip">{profile.astronomy.stickFigure.segmentCount} {t('segments')}</span>
            </div>
          </div>
          {illustration ? (
            <figure
              className={`detail-hero__illustration ${
                illustration.width < illustration.height
                  ? 'detail-hero__illustration--portrait'
                  : 'detail-hero__illustration--landscape'
              }`}
            >
              <img
                className="detail-hero__illustration-image"
                src={illustration.path}
                alt={illustration.alt}
                width={illustration.width}
                height={illustration.height}
                decoding="async"
              />
            </figure>
          ) : (
            <div className="detail-hero__sigil" aria-hidden="true">
              {glyph}
            </div>
          )}
        </header>

        <nav className="detail-nav" aria-label={t('onThisPage')}>
          <a href="#overview">{t('overview')}</a>
          <a href="#chart">{t('chart')}</a>
          <a href="#astronomy">{t('astronomy')}</a>
          <a href="#narrative">{t('narrative')}</a>
          <a href="#characters">{t('relatedCharacters')}</a>
        </nav>

        <section id="chart" className="detail-section">
          <SectionHeading
            title={t('chartTitle')}
            description={t('chartDescription')}
          />
          <div className="detail-chart-grid">
            <ConstellationChart profile={profile} stars={data.stars.stars} />
            {staticStarChart ? (
              <StaticConstellationChart chart={staticStarChart} />
            ) : null}
          </div>
          <aside className="detail-chart-facts" aria-label={t('astronomy')}>
            <dl className="detail-fact-list">
              <div>
                <dt>{t('hygStars')}</dt>
                <dd>{profile.astronomy.region.starCountHyg.toLocaleString('en-US')}</dd>
              </div>
              <div>
                <dt>{t('brightStars')}</dt>
                <dd>{profile.astronomy.region.starsBrighterThan6}</dd>
              </div>
              <div>
                <dt>{t('vertices')}</dt>
                <dd>{profile.astronomy.stickFigure.vertexCount}</dd>
              </div>
              <div>
                <dt>{t('segments')}</dt>
                <dd>{profile.astronomy.stickFigure.segmentCount}</dd>
              </div>
            </dl>
          </aside>
        </section>

        <section id="astronomy" className="detail-section">
          <SectionHeading
            eyebrow={t('astronomy')}
            title={t('astronomyOverview')}
          />
          <div className="detail-two-col">
            <div className="detail-prose">
              <p>{pickBilingual(editorial.astronomyOverview, language)}</p>
              <p>
                <strong>{t('location')}:</strong>{' '}
                {t('rightAscension')} {formatRa(profile.astronomy.map.centerRaHours)} ·{' '}
                {t('declination')} {formatDec(profile.astronomy.map.centerDecDeg)} ·{' '}
                {t('coordinateFrame')} {profile.astronomy.map.epoch}
              </p>
            </div>
            <aside className="detail-fact-grid" aria-label={t('astronomy')}>
              <div>
                <span>{t('rightAscension')}</span>
                <strong>{formatRa(profile.astronomy.map.centerRaHours)}</strong>
              </div>
              <div>
                <span>{t('declination')}</span>
                <strong>{formatDec(profile.astronomy.map.centerDecDeg)}</strong>
              </div>
              {profile.astronomy.region.areaSqDeg !== null ? (
                <div>
                  <span>{t('area')}</span>
                  <strong>{profile.astronomy.region.areaSqDeg} sq deg</strong>
                </div>
              ) : null}
              <div>
                <span>{t('stickFigureSpan')}</span>
                <strong>{(profile.astronomy.map.radiusDeg * 2).toFixed(1)}°</strong>
              </div>
              <div>
                <span>{t('brightest')}</span>
                <strong>
                  {brightestStar
                    ? pickBilingual(brightestStar.name, language)
                    : `HIP ${profile.astronomy.region.brightestStarHip}`}
                </strong>
              </div>
              <div>
                <span>{t('magnitude')}</span>
                <strong>{brightestStar?.magnitude.toFixed(2) ?? '—'}</strong>
              </div>
            </aside>
          </div>

          <h3 className="detail-subheading">{t('starTable')}</h3>
          <div className="detail-table-wrap">
            <table className="detail-table" aria-label={t('starTable')}>
              <thead>
                <tr>
                  <th scope="col">{t('star')}</th>
                  <th scope="col">{t('designation')}</th>
                  <th scope="col">HIP</th>
                  <th scope="col">{t('magnitude')}</th>
                  <th scope="col">{t('spectralType')}</th>
                  <th scope="col">{t('distance')}</th>
                </tr>
              </thead>
              <tbody>
                {profile.astronomy.stars.map((star) => (
                  <tr key={star.hip}>
                    <td>{pickBilingual(star.name, language)}</td>
                    <td>{star.designation ?? '—'}</td>
                    <td>{star.hip}</td>
                    <td>{star.magnitude.toFixed(2)}</td>
                    <td>{star.spectralType ?? '—'}</td>
                    <td>{formatDistance(star, t('distanceUnknown'))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <BookPageFrame>
          <section id="narrative" className="detail-section detail-section--narrative">
          <SectionHeading title={t('narrative')} />
          <NarrativeSubsections
            subsections={[
              {
                id: 'narrative-main-myth',
                title: t('mainMyth'),
                paragraphs: splitParagraphs(
                  pickBilingual(editorial.narrative, language),
                ),
              },
              ...(editorial.variantsNarrative
                ? [
                    {
                      id: 'narrative-alternatives',
                      title: t('variants'),
                      paragraphs: splitParagraphs(
                        pickBilingual(editorial.variantsNarrative, language),
                      ),
                      subsections: (editorial.variantsSubsections ?? []).map(
                        (subsection) => ({
                          id: subsection.id,
                          title: pickBilingual(subsection.title, language),
                          paragraphs: splitParagraphs(
                            pickBilingual(subsection.paragraphs, language),
                          ),
                        }),
                      ),
                    },
                  ]
                : []),
              {
                id: 'narrative-legacy',
                title: t('legacyTitle'),
                paragraphs: splitParagraphs(
                  pickBilingual(editorial.culturalLegacy, language),
                ),
              },
            ]}
          />
        </section>

        <section id="characters" className="detail-section detail-section--characters">
          <SectionHeading title={t('relatedCharacters')} />
          {editorial.charactersNarrative ? (
            <div className="detail-prose detail-editorial-copy">
              {splitParagraphs(
                pickBilingual(editorial.charactersNarrative, language),
              ).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          ) : null}
          <div className="character-grid">
            {relatedCharacters.map((character) => (
              <article className="character-card" key={character.id}>
                <div className="character-card__head">
                  <p className="eyebrow">{characterTypeLabel(character.type, language)}</p>
                </div>
                <h3>{pickBilingual(character.names, language)}</h3>
                <p className="character-card__epithet">
                  {pickBilingual(character.epithet, language)}
                </p>
                <p>{pickBilingual(character.summary, language)}</p>
              </article>
            ))}
          </div>

          <div className="detail-book__relationships">
            <SectionHeading title={t('relationships')} />
            {editorial.relationshipsNarrative ? (
            <div className="detail-prose detail-editorial-copy">
              {splitParagraphs(
                pickBilingual(editorial.relationshipsNarrative, language),
              ).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          ) : null}
          {relatedRelations.length > 0 ? (
            <ul className="relation-list">
              {relatedRelations.map((relation) => (
                <li className="relation-row" key={relation.id}>
                  <div>
                    <strong>{characterName(relation.from)}</strong>{' '}
                    <span aria-hidden="true">{relation.directed ? '→' : '↔'}</span>{' '}
                    <strong>{characterName(relation.to)}</strong>
                  </div>
                  <p>{pickBilingual(relation.label, language)}</p>
                </li>
              ))}
            </ul>
            ) : editorial.relationshipsNarrative ? null : (
              <p className="detail-muted">{t('noRelations')}</p>
            )}
          </div>
        </section>
        </BookPageFrame>

        <section id="sources" className="detail-section" aria-label={t('sources')}>
          <div className="detail-source-groups">
            {sourceGroups.map((group) => (
              <div className="detail-source-group" key={group.id}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((source) => (
                    <li className="detail-source" key={source.id}>
                      <h4>
                        {source.url ? (
                          <a href={source.url} target="_blank" rel="noreferrer">
                            {source.title} <span aria-hidden="true">↗</span>
                          </a>
                        ) : (
                          source.title
                        )}
                      </h4>
                      <p className="detail-source__author">{source.author}</p>
                      {source.locator ? (
                        <p className="detail-source__locator">{source.locator}</p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </section>

        <div className="detail-footer-nav">
          <Link className="button button--ghost" to="/map">
            <span aria-hidden="true">←</span> {t('backToMap')}
          </Link>
          <div className="detail-prev-next">
            {previous ? (
              <Link to={previous.route} className="detail-prev-next__item">
                <span>{t('previous')}</span>
                <strong>
                  {language === 'zh-Hans' ? previous.iau.nameZh : previous.iau.name}
                </strong>
              </Link>
            ) : null}
            {next ? (
              <Link
                to={next.route}
                className="detail-prev-next__item detail-prev-next__item--next"
              >
                <span>{t('next')}</span>
                <strong>{language === 'zh-Hans' ? next.iau.nameZh : next.iau.name}</strong>
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </main>
  );
}
