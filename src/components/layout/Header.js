import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS, SITE, ROUTES } from '../../data/site';
import Icon from '../ui/Icon';
import '../../styles/header.css';

const SCROLL_THRESHOLD = 24;

export default function Header() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setScrolled(window.scrollY > SCROLL_THRESHOLD));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    document.body.classList.toggle('is-locked', menuOpen);
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('is-locked');
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const isActive = (item) => item.match.includes(pathname);
  const solid = scrolled || menuOpen;

  return (
    <header className={`site-header ${solid ? 'is-solid' : ''} ${menuOpen ? 'is-open' : ''}`}>
      <div className="container site-header__bar">
        <Link to={ROUTES.home} className="brand" aria-label="Firma Simnica – Zur Startseite">
          <img className="brand__mark" src="/logo192.png" width="44" height="44" alt="" />
          <span className="brand__text">
            <span className="brand__name">Simnica</span>
            <span className="brand__sub">Meisterbetrieb · SHK</span>
          </span>
        </Link>

        <nav className="nav" id="main-nav" aria-label="Hauptnavigation">
          <ul className="nav__list">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={`nav__link ${isActive(item) ? 'is-active' : ''}`} aria-current={isActive(item) ? 'page' : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="nav__actions">
            <a className="nav__phone" href={SITE.phoneHref}>
              <Icon name="phone" size={18} />
              <span>{SITE.phone}</span>
            </a>
            <a className="nav__whatsapp" aria-label="WhatsApp" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={18} />
              <span>WhatsApp</span>
            </a>
          </div>
        </nav>

        <a className="header-call" href={SITE.phoneHref} aria-label={`Anrufen: ${SITE.phone}`}>
          <Icon name="phone" size={20} />
        </a>
        <button
          type="button"
          className="burger"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
