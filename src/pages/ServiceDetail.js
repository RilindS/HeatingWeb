import { Link, Navigate } from 'react-router-dom';
import { SERVICES } from '../data/services';
import { ROUTES } from '../data/site';
import usePageMeta from '../hooks/usePageMeta';
import CtaBand from '../components/ui/CtaBand';
import Gallery from '../components/ui/Gallery';
import Icon from '../components/ui/Icon';
import PageHead from '../components/ui/PageHead';
import Reveal from '../components/ui/Reveal';
import '../styles/pages.css';

const META = {
  heizung: 'Heizungsanlagen für Neubau und Sanierung: Wärmepumpen, Fußbodenheizung und Wartung. Firma Simnica in Reutlingen und Pfullingen.',
  sanitaer: 'Planung und Montage von Badezimmern und Sanitäranlagen. Firma Simnica – Ihr zuverlässiger Partner in Reutlingen und Pfullingen.',
  wartung: 'Wartung und Reparatur von Heizungs- und Sanitäranlagen. Regelmäßig geprüft, zuverlässig betrieben – Firma Simnica in Reutlingen.',
};

/** One template for Heizung, Sanitär and Wartung – content comes from data/services.js. */
export default function ServiceDetail({ id }) {
  const service = SERVICES.find((s) => s.id === id);
  const others = SERVICES.filter((s) => s.id !== id);

  usePageMeta({
    title: `${service?.title ?? ''} | Firma Simnica – Reutlingen & Pfullingen`,
    description: META[id] ?? '',
    path: service?.to ?? '/',
  });

  if (!service) return <Navigate to={ROUTES.services} replace />;

  return (
    <>
      <PageHead
        eyebrow="Dienstleistung"
        title={service.title}
        crumbs={[{ label: 'Dienstleistungen', to: ROUTES.services }, { label: service.title }]}
      >
        {service.lead}
      </PageHead>

      <section className="section" aria-label={`${service.title} – Projektbilder`}>
        <div className="container">
          <Reveal className="detail-intro">
            <p>{service.description}</p>
          </Reveal>
          <Gallery images={service.gallery} label={`${service.title} – Projektbilder`} />
        </div>
      </section>

      <section className="section section--paper" aria-label="Weitere Leistungen">
        <div className="container">
          <ul className="more">
            {others.map((s) => (
              <li key={s.id}>
                <Link to={s.to} className="more__link">
                  <Icon name={s.icon} size={26} />
                  <span>
                    <small>Weitere Leistung</small>
                    {s.title}
                  </span>
                  <Icon name="arrow" size={20} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
