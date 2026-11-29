import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../data/site';
import '../../styles/cookie.css';

const KEY = 'cookiesAccepted';

const read = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};

/** Non-blocking notice (the site only uses technically necessary storage). Choice persists in localStorage. */
export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setVisible(read() === null), 800);
    return () => window.clearTimeout(id);
  }, []);

  const decide = (value) => {
    try {
      localStorage.setItem(KEY, String(value));
    } catch {
      /* storage unavailable – banner simply closes for this visit */
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside className="cookie" role="dialog" aria-modal="false" aria-labelledby="cookie-title">
      <h2 id="cookie-title" className="cookie__title">
        Wir nutzen Cookies
      </h2>
      <p>
        Simnica verwendet nur technisch notwendige Cookies auf dieser Website. Mehr dazu in unserer{' '}
        <Link to={ROUTES.privacy}>Datenschutzerklärung</Link>.
      </p>
      <div className="cookie__actions">
        <button type="button" className="btn btn--primary btn--sm" onClick={() => decide(true)}>
          <span>Akzeptieren</span>
        </button>
        <button type="button" className="btn btn--outline btn--sm" onClick={() => decide(false)}>
          <span>Ablehnen</span>
        </button>
      </div>
    </aside>
  );
}
