import { useEffect } from 'react';

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page not found | Bhavya Sailor';
  }, []);

  return (
    <main className="not-found">
      <div className="nf-inner">
        <div className="nf-row" aria-hidden="true">
          <i style={{ background: 'var(--red)' }} />
          <i style={{ background: 'var(--orange)' }} />
          <i style={{ background: 'var(--yellow)' }} />
        </div>
        <h1>This page isn't here</h1>
        <p>The link may be mistyped or the page may have moved. Everything lives on the home page.</p>
        <a className="btn btn-primary" href="/">Back to the portfolio</a>
      </div>
    </main>
  );
}
