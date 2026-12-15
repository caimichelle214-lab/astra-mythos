import { useSiteCopy } from '../i18n/site';

export function SiteFooter() {
  const t = useSiteCopy();
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__identity">
          <p className="site-footer__title">ASTRA MYTHOS</p>
          <p className="site-footer__line">{t('footerTagline')}</p>
        </div>
      </div>
    </footer>
  );
}
