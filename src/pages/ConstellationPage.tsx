import { Link, useParams } from 'react-router-dom';
import { ConstellationDetail } from '../components/detail/ConstellationDetail';
import { loadDetailData } from '../data/loaders';
import { useAsyncData } from '../hooks/useAsyncData';
import { useDetailCopy } from '../i18n/detail';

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

  return (
    <main id="main" className="page detail-page">
      <div className="container">
        <ConstellationDetail profile={profile} data={data} />
      </div>
    </main>
  );
}
