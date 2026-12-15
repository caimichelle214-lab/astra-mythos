import { SectionHeading } from '../components/SectionHeading';
import { loadAboutData } from '../data/loaders';
import { useAsyncData } from '../hooks/useAsyncData';
import { useLanguage } from '../i18n/LanguageContext';
import { sourceTypeLabel, useAboutCopy } from '../i18n/about';

function fill(template: string, values: Record<string, string | number>) {
  return Object.entries(values).reduce(
    (result, [key, value]) => result.replaceAll(`{${key}}`, String(value)),
    template,
  );
}

export function AboutPage() {
  const { language } = useLanguage();
  const t = useAboutCopy();
  const { status, data, error, retry } = useAsyncData(loadAboutData);

  return (
    <main id="main" className="page about-page">
      <div className="container">
        <header className="page-header">
          <h1>{t('title')}</h1>
          <p className="lede">{t('lede')}</p>
        </header>

        {status === 'loading' ? (
          <div className="page-loading" aria-busy="true">
            <div className="skeleton skeleton--line skeleton--short" />
            <div className="skeleton skeleton--line skeleton--hero" />
            <div className="skeleton skeleton--line" />
          </div>
        ) : null}

        {status === 'error' ? (
          <div className="data-error" role="alert">
            <p className="data-error__title">{t('loadError')}</p>
            <p>{error}</p>
            <button className="button button--small" type="button" onClick={retry}>
              {t('retry')}
            </button>
          </div>
        ) : null}

        {status === 'success' ? (
          <>
            <section className="section">
              <SectionHeading
                eyebrow={t('ideaLabel')}
                title={t('ideaTitle')}
              />
              <div className="prose">
                <p>{t('ideaP1')}</p>
                <p>{t('ideaP2')}</p>
              </div>
            </section>

            <section className="section">
              <SectionHeading
                eyebrow={t('scopeLabel')}
                title={t('scopeTitle')}
              />
              <div className="prose">
                <p>{t('scopeP1')}</p>
                <p>{t('scopeP2')}</p>
              </div>
            </section>

            <section className="section">
              <SectionHeading
                eyebrow={t('dataLabel')}
                title={t('dataTitle')}
                description={t('dataDescription')}
              />
              <div className="layer-grid">
                <article className="layer-card">
                  <span className="layer-card__index">01</span>
                  <h3>{t('stellarTitle')}</h3>
                  <p>{t('stellarBody')}</p>
                  <p className="layer-card__meta">
                    {fill(t('stellarMeta'), {
                      constellations: data.constellations.constellations.length,
                      vertices: data.constellations.counts.zodiacVertices,
                    })}
                  </p>
                </article>
                <article className="layer-card">
                  <span className="layer-card__index">02</span>
                  <h3>{t('figuresTitle')}</h3>
                  <p>{t('figuresBody')}</p>
                  <p className="layer-card__meta">
                    {fill(t('figuresMeta'), {
                      constellations: data.constellations.constellations.length,
                      connections: data.constellations.counts.zodiacSegments,
                    })}
                  </p>
                </article>
                <article className="layer-card">
                  <span className="layer-card__index">03</span>
                  <h3>{t('mythsTitle')}</h3>
                  <p>{t('mythsBody')}</p>
                </article>
              </div>
            </section>

            <section id="sources-credits" className="section">
              <SectionHeading
                eyebrow={t('sourcesLabel')}
                title={t('sourcesTitle')}
                description={t('sourcesDescription')}
              />
              <ul className="source-list">
                {data.sources.sources.map((source) => (
                  <li className="source-item" key={source.id}>
                    <div className="source-item__main">
                      <p className="source-item__type">
                        {sourceTypeLabel(source.type, language)}
                      </p>
                      <h3>
                        <a href={source.url} target="_blank" rel="noreferrer">
                          {source.title} <span aria-hidden="true">↗</span>
                        </a>
                      </h3>
                      <p className="source-item__author">{source.author}</p>
                      {source.locator ? (
                        <p className="source-item__meta">{source.locator}</p>
                      ) : null}
                      {source.version ? (
                        <p className="source-item__meta">
                          {fill(t('versionLabel'), { version: source.version })}
                        </p>
                      ) : null}
                      <p className="source-item__rights">
                        <span className="source-item__rights-label">
                          {t('licenseLabel')}
                        </span>
                        {source.rights}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </>
        ) : null}
      </div>
    </main>
  );
}
