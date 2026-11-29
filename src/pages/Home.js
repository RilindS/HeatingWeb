import { Link } from 'react-router-dom';
import { IMAGES } from '../data/images';
import { PROCESS, PROJECT_HIGHLIGHTS, SERVICES } from '../data/services';
import { ROUTES, SITE } from '../data/site';
import usePageMeta from '../hooks/usePageMeta';
import Button from '../components/ui/Button';
import CtaBand from '../components/ui/CtaBand';
import Gallery from '../components/ui/Gallery';
import Icon from '../components/ui/Icon';
import Photo from '../components/ui/Photo';
import Reveal from '../components/ui/Reveal';
import SectionHead from '../components/ui/SectionHead';
import '../styles/home.css';

const TRUST = [
  { icon: 'award', title: 'Meisterbetrieb', text: 'Installateur & Heizungsbauer' },
  { icon: 'flame', title: 'Heizung · Sanitär · Klima', text: 'Alles aus einer Hand' },
  { icon: 'shield', title: 'Kostenlose Erstberatung', text: 'Individuell und unverbindlich' },
  { icon: 'pin', title: 'Region Reutlingen', text: 'Pfullingen und Umgebung' },
];

const ABOUT_POINTS = [
  'Hochqualifizierte Fachleute, die sich leidenschaftlich für ihre Arbeit engagieren',
  'Individuelle Beratung und maßgeschneiderte Lösungen',
  'Neubau, Renovierung und Wartung aus einer Hand',
];

export default function Home() {
  usePageMeta({
    title: 'Firma Simnica | Heizung, Sanitär & Klimatechnik in Reutlingen',
    description:
      'Firma Simnica – zuverlässiger Partner für Heizungs-, Sanitär- und Klimatechnik in Reutlingen und Pfullingen. Neubau, Renovierung und Wartung. Kostenlose Erstberatung.',
    path: '/',
  });

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__grid container">
          <div className="hero__copy">
            <p className="eyebrow eyebrow--light hero__in" style={{ '--i': 0 }}>
              Firma Simnica · Reutlingen
            </p>
            <h1 id="hero-title" className="hero__title hero__in" style={{ '--i': 1 }}>
              Zuverlässiger Partner für Heizungs-, Sanitär- und Klimatechnik
            </h1>
            <p className="hero__lead hero__in" style={{ '--i': 2 }}>
              Ob Neubauten, Renovierungen oder Wartungsarbeiten – maßgeschneiderte Lösungen im Bereich Heizungs-,
              Sanitär- und Klimatechnik.
            </p>
            <div className="hero__actions hero__in" style={{ '--i': 3 }}>
              <Button to={ROUTES.contact} size="lg" icon="arrow" iconAfter>
                Kostenlose Erstberatung
              </Button>
              <Button to={ROUTES.services} variant="outline-light" size="lg">
                Dienstleistungen
              </Button>
            </div>
            <a className="hero__phone hero__in" style={{ '--i': 4 }} href={SITE.phoneHref}>
              <Icon name="phone" size={18} />
              <span>
                Direkt anrufen <strong>{SITE.phone}</strong>
              </span>
            </a>
          </div>

          <figure className="hero__media hero__in" style={{ '--i': 2 }}>
            <Photo image={IMAGES.technikraum} priority sizes="(min-width: 992px) 38vw, 100vw" className="hero__photo" />
            <figcaption className="hero__badge">
              <img src="/logo192.png" width="48" height="48" alt="" />
              <span>
                <strong>Meisterbetrieb</strong>
                Heizung · Sanitär · Klimatechnik
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="trust" aria-label="Qualität auf einen Blick">
        <ul className="container trust__list">
          {TRUST.map((t) => (
            <li key={t.title} className="trust__item">
              <Icon name={t.icon} size={26} />
              <p>
                <strong>{t.title}</strong>
                <span>{t.text}</span>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="services-title">
        <div className="container">
          <Reveal>
            <SectionHead id="services-title" eyebrow="Leistungen" title="Unsere Dienstleistungen" />
          </Reveal>
          <ul className="tiles">
            {SERVICES.map((s, i) => (
              <Reveal as="li" key={s.id} className="tiles__item" delay={i * 90}>
                <Link to={s.to} className="tile">
                  <Photo image={s.cover} sizes="(min-width: 992px) 380px, 100vw" className="tile__img" />
                  <span className="tile__shade" aria-hidden="true" />
                  <span className="tile__number" aria-hidden="true">
                    {s.number}
                  </span>
                  <span className="tile__body">
                    <Icon name={s.icon} size={26} />
                    <h3>{s.title}</h3>
                    <p>{s.teaser}</p>
                    <span className="tile__more">
                      Mehr erfahren <Icon name="arrow" size={18} />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--paper" aria-labelledby="about-title">
        <div className="container about">
          <Reveal className="about__media">
            <Photo image={IMAGES.team} sizes="(min-width: 992px) 560px, 100vw" className="about__photo" />
            <span className="about__frame" aria-hidden="true" />
          </Reveal>
          <Reveal className="about__copy" delay={100}>
            <p className="eyebrow">Unternehmen</p>
            <h2 id="about-title">Über uns</h2>
            <p>Firma Simnica ist Ihr Experte für die Wartung und Reparatur von Heizungs- und Sanitäranlagen.</p>
            <ul className="checklist">
              {ABOUT_POINTS.map((p) => (
                <li key={p}>
                  <Icon name="check" size={18} />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <Button to={ROUTES.about} variant="dark" icon="arrow" iconAfter>
              Erfahren Sie mehr
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="process-title">
        <div className="container">
          <Reveal>
            <SectionHead id="process-title" eyebrow="Ablauf" title="Von der Beratung bis zur Wartung" align="center" />
          </Reveal>
          <ol className="process">
            {PROCESS.map((step, i) => (
              <Reveal as="li" key={step.title} className="process__step" delay={i * 80}>
                <span className="process__no" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="projects-title">
        <div className="container">
          <Reveal>
            <SectionHead id="projects-title" eyebrow="Referenzen" title="Aus unseren Projekten" light>
              Einblicke in Installationen, Bäder und Heizungsanlagen – Bild antippen zum Vergrößern.
            </SectionHead>
          </Reveal>
          <Gallery images={PROJECT_HIGHLIGHTS} label="Ausgewählte Projekte" />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
