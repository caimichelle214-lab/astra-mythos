import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { useSiteCopy } from './i18n/site';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { Starfield } from './components/Starfield';
import { HomePage } from './pages/HomePage';
import { AstronomyLabPage } from './pages/AstronomyLabPage';
import { MapPage } from './pages/MapPage';
import { ConstellationPage } from './pages/ConstellationPage';
import { MythologyPage } from './pages/MythologyPage';
import { ConnectionsPage } from './pages/ConnectionsPage';
import { AboutPage } from './pages/AboutPage';
import { ZodiacCardsPage } from './pages/ZodiacCardsPage';
import { NotFoundPage } from './pages/NotFoundPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    let cancelled = false;
    let attempts = 0;
    const targetId = hash.slice(1);

    const scrollToTarget = () => {
      if (cancelled) {
        return;
      }
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      if (attempts < 12) {
        attempts += 1;
        window.setTimeout(scrollToTarget, 80);
      }
    };

    scrollToTarget();
    return () => {
      cancelled = true;
    };
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const location = useLocation();
  const t = useSiteCopy();
  const hideFooter = location.pathname === '/';

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        {t('skip')}
      </a>
      <div className="cosmos-glow" aria-hidden="true" />
      <Starfield />
      <SiteHeader />
      <ScrollManager />
      <div className="site-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/constellations/:id" element={<ConstellationPage />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/mythology" element={<MythologyPage />} />
          <Route path="/connections" element={<ConnectionsPage />} />
          <Route path="/astronomy-lab" element={<AstronomyLabPage />} />
          <Route path="/zodiac-cards" element={<ZodiacCardsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
      {hideFooter ? null : <SiteFooter />}
    </div>
  );
}
