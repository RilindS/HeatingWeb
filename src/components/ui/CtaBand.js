import { SITE, ROUTES } from '../../data/site';
import Button from './Button';
import Reveal from './Reveal';

export default function CtaBand({ title = 'Für eine kostenlose Erstberatung kontaktieren Sie uns' }) {
  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <div className="container">
        <Reveal className="cta-band__inner">
          <div>
            <p className="eyebrow eyebrow--light">Kontakt</p>
            <h2 id="cta-title">{title}</h2>
            <p>
              {SITE.address.street}, {SITE.address.zip} {SITE.address.city}
            </p>
          </div>
          <div className="cta-band__actions">
            <Button href={SITE.phoneHref} icon="phone" size="lg">
              {SITE.phone}
            </Button>
            <Button to={ROUTES.contact} variant="outline-light" size="lg" icon="arrow" iconAfter>
              Nachricht senden
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
