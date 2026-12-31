import { useEffect, useRef, useState } from 'react';
import { MapInfoPanel } from '../components/map/MapInfoPanel';
import { ConstellationDetail } from '../components/detail/ConstellationDetail';
import { ZodiacMap } from '../components/map/ZodiacMap';
import { loadDetailData } from '../data/loaders';
import { useAsyncData } from '../hooks/useAsyncData';
import { useLanguage } from '../i18n/LanguageContext';
import { useCopy } from '../i18n/ui';

function MapLoading() {
  const t = useCopy();
  return (
    <div className="map-loading" aria-busy="true">
      <div className="skeleton skeleton--map" />
      <p>{t('loadingMap')}</p>
    </div>
  );
}

export function MapPage() {
  const t = useCopy();
  const { language } = useLanguage();
  const { status, data, error, retry } = useAsyncData(loadDetailData);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const detailsRef = useRef<HTMLElement | null>(null);

  const profiles = data?.constellations.constellations ?? [];
  const selectedProfile =
    profiles.find((profile) => profile.id === selectedId) ?? null;

  const selectedEditorial = selectedProfile
    ? data?.editorial.constellations[selectedProfile.id] ?? null
    : null;

  const liveMessage = selectedProfile
    ? language === 'zh-Hans'
      ? `已选星座：${selectedProfile.iau.nameZh}`
      : `Selected constellation: ${selectedProfile.iau.name}`
    : '';

  useEffect(() => {
    if (!selectedId) {
      return;
    }
    const target = detailsRef.current;
    if (!target) {
      return;
    }
    const reduceMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const frame = window.requestAnimationFrame(() => {
      target.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [selectedId]);

  return (
    <main id="main" className="page map-page">
      <div className="container">
        <header className="map-page__header">
          <div className="map-page__intro">
            <p className="eyebrow">{t('mapEyebrow')}</p>
            <h1>{t('mapTitle')}</h1>
            <p className="lede">{t('mapLede')}</p>
          </div>
          <div className="map-page__tools">
            <div className="map-page__meta">
              <span className="chip">{t('mapMetaEpoch')}</span>
              <span className="chip">
                {status === 'success'
                  ? `${data.stars.counts.stars.toLocaleString('en-US')} ${t('hygStars')}`
                  : t('mapMetaAtlas')}
              </span>
            </div>
          </div>
        </header>

        <p className="sr-only" aria-live="polite">
          {liveMessage}
        </p>

        <div className="map-layout">
          <div className="map-stage-panel">
            {status === 'loading' ? <MapLoading /> : null}
            {status === 'error' ? (
              <div className="data-error map-error" role="alert">
                <p className="data-error__title">{t('mapLoadError')}</p>
                <p>{error}</p>
                <button className="button button--small" type="button" onClick={retry}>
                  {t('tryAgain')}
                </button>
              </div>
            ) : null}
            {status === 'success' ? (
              <ZodiacMap
                constellations={data.constellations.constellations}
                stars={data.stars.stars}
                selectedId={selectedId}
                onSelect={setSelectedId}
              />
            ) : null}
          </div>

          <MapInfoPanel
            profile={selectedProfile}
            profiles={profiles}
            onClear={() => setSelectedId(null)}
          />
        </div>

        {status === 'success' && selectedProfile && selectedEditorial ? (
          <section
            ref={detailsRef}
            id="constellation-details"
            className="map-details"
            aria-label={t('selected')}
          >
            <ConstellationDetail profile={selectedProfile} data={data} mode="inline" />
          </section>
        ) : null}

      </div>
    </main>
  );
}
