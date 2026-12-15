import { Link } from 'react-router-dom';
import { useSiteCopy } from '../i18n/site';

export function HomePage() {
  const t = useSiteCopy();

  return (
    <main id="main" className="home-landing">
      <section className="home-landing__hero" aria-labelledby="home-title">
        <div className="home-landing__glow" aria-hidden="true" />
        <div className="home-landing__content">
          <h1 id="home-title" className="home-landing__title">
            <span>ASTRA</span>{' '}
            <span className="home-landing__title-accent">MYTHOS</span>
          </h1>
          <p className="home-landing__subtitle">An Interactive Journey Through Stars and Myths</p>
          <div className="home-landing__actions">
            <Link className="home-landing__button home-landing__button--primary" to="/map">
              {t('homeStart')}
            </Link>
            <Link className="home-landing__button home-landing__button--secondary" to="/about">
              {t('homeAbout')}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
