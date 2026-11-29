import { Link } from 'react-router-dom';
import { SERVICES } from '../../data/services';
import { SITE, ROUTES } from '../../data/site';
import Icon from '../ui/Icon';
import '../../styles/footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link to={ROUTES.home} className="brand brand--footer" aria-label="Firma Simnica – Zur Startseite">
              <img className="brand__mark" src="/logo192.png" width="44" height="44" alt="" loading="lazy" />
              <span className="brand__text">
                <span className="brand__name">Simnica</span>
                <span className="brand__sub">Meisterbetrieb · SHK</span>
              </span>
            </Link>
            <p>Firma Simnica ist Ihr Experte für die Wartung und Reparatur von Heizungs- und Sanitäranlagen.</p>
          </div>

          <nav aria-label="Leistungen">
            <h2 className="site-footer__title">Leistungen</h2>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link to={s.to}>{s.title}</Link>
                </li>
              ))}
              <li>
                <Link to={ROUTES.about}>Über uns</Link>
              </li>
            </ul>
          </nav>

          <address className="site-footer__contact">
            <h2 className="site-footer__title">Kontakt</h2>
            <ul>
              <li>
                <Icon name="pin" size={18} />
                <a href={SITE.mapUrl} target="_blank" rel="noopener noreferrer">
                  {SITE.address.street}
                  <br />
                  {SITE.address.zip} {SITE.address.city}
                </a>
              </li>
              <li>
                <Icon name="phone" size={18} />
                <a href={SITE.phoneHref}>{SITE.phone}</a>
              </li>
              <li>
                <Icon name="mail" size={18} />
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
            </ul>
          </address>

          <div>
            <h2 className="site-footer__title">Folgen &amp; schreiben</h2>
            <ul className="site-footer__social">
              <li>
                <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" size={18} /> WhatsApp
                </a>
              </li>
              <li>
                <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">
                  <Icon name="instagram" size={18} /> Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__legal">
          <p>&copy; {new Date().getFullYear()} Firma Simnica · Alle Rechte vorbehalten</p>
          <ul>
            <li>
              <Link to={ROUTES.imprint}>Impressum</Link>
            </li>
            <li>
              <Link to={ROUTES.privacy}>Datenschutz</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
