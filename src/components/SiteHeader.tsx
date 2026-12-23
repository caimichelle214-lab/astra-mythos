import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useSiteCopy } from '../i18n/site';
import { LanguageToggle } from './LanguageToggle';

const NAVIGATION = [
  { to: '/', key: 'navHome', end: true },
  { to: '/map', key: 'navMap' },
  { to: '/mythology', key: 'navArchive' },
  { to: '/connections', key: 'navConnections' },
  { to: '/astronomy-lab', key: 'navLab' },
  { to: '/zodiac-cards', key: 'navCards' },
  { to: '/about', key: 'navAbout' },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const t = useSiteCopy();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link className="brand" to="/" aria-label={t('brandHome')}>
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 48 48" role="presentation">
              <circle cx="24" cy="24" r="18" />
              <path d="M24 6l3.2 14.8L42 24l-14.8 3.2L24 42l-3.2-14.8L6 24l14.8-3.2L24 6z" />
            </svg>
          </span>
          <span className="brand__copy">
            <span className="brand__title">ASTRA MYTHOS</span>
            <span className="brand__subtitle">{t('brandTagline')}</span>
          </span>
        </Link>

        <nav
          id="site-navigation"
          className={`site-nav${open ? ' is-open' : ''}`}
          aria-label={t('primaryNav')}
        >
          {NAVIGATION.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={'end' in item ? item.end : false}
              className={({ isActive }) =>
                `site-nav__link${isActive ? ' is-active' : ''}`
              }
              onClick={() => setOpen(false)}
            >
              {t(item.key)}
            </NavLink>
          ))}
        </nav>

        <div className="site-header__actions">
          <LanguageToggle />
          <button
            className={`nav-toggle${open ? ' is-open' : ''}`}
            type="button"
            aria-label={open ? t('closeMenu') : t('openMenu')}
            aria-expanded={open}
            aria-controls="site-navigation"
            onClick={() => setOpen((current) => !current)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
