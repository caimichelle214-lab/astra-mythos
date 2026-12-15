import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <main id="main" className="page">
      <div className="container empty-state">
        <p className="eyebrow">Lost between stars</p>
        <h1>Page not found</h1>
        <p>
          The page you requested is not available. The twelve zodiac profiles
          and the project introduction are available from the homepage.
        </p>
        <div className="button-row">
          <Link className="button" to="/">
            Return to homepage <span aria-hidden="true">→</span>
          </Link>
          <Link className="button button--ghost" to="/about">
            About the Project
          </Link>
        </div>
      </div>
    </main>
  );
}
