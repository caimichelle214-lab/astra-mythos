import { Link } from 'react-router-dom';
import { pickBilingual, useLanguage } from '../../i18n/LanguageContext';
import { glossaryConstellationName } from '../../lib/glossary';
import { useCopy } from '../../i18n/ui';
import type { ConstellationProfile } from '../../types/data';

interface MapInfoPanelProps {
  profile: ConstellationProfile | null;
  profiles: ConstellationProfile[];
  onClear: () => void;
}

export function MapInfoPanel({ profile, profiles, onClear }: MapInfoPanelProps) {
  const t = useCopy();
  const { language } = useLanguage();
  const otherLanguage = language === 'en' ? 'zh-Hans' : 'en';

  return (
    <aside className="map-info" aria-label={t('selected')}>
      {profile ? (
        <>
          <div className="map-info__topline">
            <button
              type="button"
              className="map-info__close"
              aria-label={t('clearSelection')}
              title={t('clearSelection')}
              onClick={onClear}
            >
              ×
            </button>
          </div>

          <div className="map-info__names" lang={language}>
            <h2>
              {language === 'zh-Hans' ? profile.iau.nameZh : profile.iau.name}
            </h2>
            <p className="map-info__secondary-name">
              {language === 'zh-Hans' ? profile.iau.name : profile.iau.nameZh}
            </p>
          </div>
          <p className="map-info__epithet">{profile.iau.englishName}</p>

          <div className="map-info__summaries">
            <p className="map-info__summary" lang={language}>
              {pickBilingual(profile.mythology.summary, language)}
            </p>
            <p className="map-info__translation" lang={otherLanguage}>
              {pickBilingual(profile.mythology.summary, otherLanguage)}
            </p>
          </div>

          <dl className="map-info__stats">
            <div>
              <dt>{t('hygStars')}</dt>
              <dd>{profile.astronomy.region.starCountHyg.toLocaleString('en-US')}</dd>
            </div>
            <div>
              <dt>{t('brightStars')}</dt>
              <dd>
                {profile.astronomy.region.starsBrighterThan6.toLocaleString('en-US')}
              </dd>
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

          <Link className="button button--small map-info__link" to={profile.route}>
            {t('openProfile')} <span aria-hidden="true">→</span>
          </Link>
        </>
      ) : (
        <div className="map-info__empty">
          <h2>{t('selectPrompt')}</h2>
          <p>{t('selectHint')}</p>
        </div>
      )}

      <div className="map-index">
        <p className="eyebrow">{t('constellationIndex')}</p>
        <div className="map-index__grid">
          {profiles.map((item) => (
            <Link
              key={item.id}
              className={`map-index__button${
                profile?.id === item.id ? ' is-active' : ''
              }`}
              to={item.route}
              aria-current={profile?.id === item.id ? 'page' : undefined}
            >
              {glossaryConstellationName(
                item.id,
                language,
                language === 'zh-Hans' ? item.iau.nameZh : item.iau.name,
              )}
            </Link>
          ))}
        </div>
      </div>

    </aside>
  );
}
