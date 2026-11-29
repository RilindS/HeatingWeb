import { Link } from 'react-router-dom';
import { SERVICES } from '../data/services';
import { ROUTES } from '../data/site';
import usePageMeta from '../hooks/usePageMeta';
import Button from '../components/ui/Button';
import CtaBand from '../components/ui/CtaBand';
import Gallery from '../components/ui/Gallery';
import Icon from '../components/ui/Icon';
import PageHead from '../components/ui/PageHead';
import Photo from '../components/ui/Photo';
import Reveal from '../components/ui/Reveal';
import '../styles/pages.css';

export default function Services() {
  usePageMeta({
    title: 'Dienstleistungen | Heizung, Sanitär & Wartung – Firma Simnica',
    description:
      'Heizung, Sanitär und Wartung aus einer Hand: Installation, Inspektion und Reparatur von Heizungs- und Sanitäranlagen in Reutlingen und Pfullingen.',
    path: ROUTES.services,
  });

  return (
    <>
      <PageHead eyebrow="Firma Simnica" title="Dienstleistungen" crumbs={[{ label: 'Dienstleistungen' }]}>
        Heizung, Sanitär und Wartung – sorgfältig geplant und ausgeführt.
      </PageHead>

      {SERVICES.map((s, i) => (
        <section key={s.id} className={`section service-row ${i % 2 ? 'section--paper' : ''}`} aria-labelledby={`svc-${s.id}`}>
          <div className={`container split ${i % 2 ? 'split--reverse' : ''}`}>
            <Reveal className="split__copy">
              <p className="service-row__no" aria-hidden="true">
                {s.number}
              </p>
              <h2 id={`svc-${s.id}`}>
                <Icon name={s.icon} size={30} /> {s.title}
              </h2>
              <p>{s.description}</p>
              <Button to={s.to} variant="dark" icon="arrow" iconAfter>
                Beispiele ansehen
              </Button>
            </Reveal>
            <Reveal className="split__media" delay={100}>
              <Link to={s.to} tabIndex={-1} aria-hidden="true" className="split__link">
                <Photo image={s.cover} sizes="(min-width: 992px) 540px, 100vw" className="split__photo" />
              </Link>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--dark" aria-labelledby="all-projects">
        <div className="container">
          <Reveal>
            <header className="section-head is-light">
              <p className="eyebrow">Referenzen</p>
              <h2 id="all-projects" className="section-head__title">
                Bildergalerie
              </h2>
            </header>
          </Reveal>
          <Gallery images={SERVICES.flatMap((s) => s.gallery).filter((img, i, all) => all.findIndex((x) => x.slug === img.slug) === i)} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
