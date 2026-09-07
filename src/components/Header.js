import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../assets/styles/Header.css';

const NAV_ITEMS = [
  { label: 'Home', path: '/weißhaupt', match: ['/', '/weißhaupt'] },
  { label: 'Über uns', path: '/notdienst', match: ['/notdienst'] },
  { label: 'Dienstleistungen', path: '/bäder', match: ['/bäder', '/heizung', '/sanitär', '/reutlingen'] },
  { label: 'Kontakt', path: '/pfullingen', match: ['/pfullingen'] },
];

const Header = ({ title }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (path) => {
    setIsMenuOpen(false);
    navigate(path);
  };

  const toggleMenu = () => {
    setIsMenuOpen((prevState) => !prevState);
  };

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isActive = (item) => item.match.includes(location.pathname);

  return (
    <header className="header_section">
      <div className="header_top">
        <div className="container-fluid">
          <div className="contact_nav">
            <a href="/" aria-label="Call us">
              <span>FIRMA SIMNICA</span>
            </a>
            <div className="header-top-links">
              <a href="tel:+4915754652558" aria-label="Call us">
                <i className="fa fa-phone" aria-hidden="true"></i>
                <span>+49 15754652558</span>
              </a>
              <a href="mailto:info@simnica-rt.de" aria-label="Email us">
                <i className="fa fa-envelope" aria-hidden="true"></i>
                <span>info@simnica-rt.de</span>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="header_bottom">
        <div className="container-fluid">
          <nav className="navbar navbar-expand-lg custom_nav-container" aria-label="Hauptnavigation">
            <button
              className="navbar-brand"
              onClick={() => handleNavigation('/weißhaupt')}
              aria-label="Zur Startseite"
            >
              <span className="brand-mark">Simnica</span>
              <span className="brand-sub">{title || 'SHK'}</span>
            </button>

            <button
              className={`navbar-toggler ${isMenuOpen ? 'is-open' : ''}`}
              type="button"
              onClick={toggleMenu}
              aria-expanded={isMenuOpen ? 'true' : 'false'}
              aria-controls="navbarSupportedContent"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon">
                <div></div>
              </span>
            </button>

            <div className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`} id="navbarSupportedContent">
              <ul className="navbar-nav ml-auto">
                {NAV_ITEMS.map((item) => (
                  <li className={`nav-item ${isActive(item) ? 'active' : ''}`} key={item.path}>
                    <button
                      className={`nav-link ${isActive(item) ? 'is-active' : ''}`}
                      onClick={() => handleNavigation(item.path)}
                      aria-current={isActive(item) ? 'page' : undefined}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
