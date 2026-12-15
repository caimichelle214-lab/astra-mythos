import { Link } from 'react-router-dom';

interface PlaceholderPageProps {
  eyebrow: string;
  title: string;
  description: string;
  planned: string[];
  primaryAction?: {
    to: string;
    label: string;
  };
}

export function PlaceholderPage({
  eyebrow,
  title,
  description,
  planned,
  primaryAction,
}: PlaceholderPageProps) {
  return (
    <main id="main" className="page">
      <div className="container">
        <header className="page-header">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="lede">{description}</p>
        </header>

        <div className="placeholder-grid">
          <article className="panel">
            <p className="eyebrow">What is planned</p>
            <ul className="feature-list">
              {planned.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <aside className="panel panel--quiet">
            <p className="eyebrow">Explore</p>
            <p>
              Use the links below to continue through the archive.
            </p>
            <div className="button-row">
              <Link className="button button--small" to="/">
                Back to homepage
              </Link>
              {primaryAction ? (
                <Link className="button button--small button--ghost" to={primaryAction.to}>
                  {primaryAction.label} <span aria-hidden="true">→</span>
                </Link>
              ) : null}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
