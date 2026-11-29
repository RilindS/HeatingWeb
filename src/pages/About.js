import { IMAGES } from '../data/images';
import { ROUTES } from '../data/site';
import usePageMeta from '../hooks/usePageMeta';
import Button from '../components/ui/Button';
import CtaBand from '../components/ui/CtaBand';
import Icon from '../components/ui/Icon';
import PageHead from '../components/ui/PageHead';
import Photo from '../components/ui/Photo';
import Reveal from '../components/ui/Reveal';
import '../styles/pages.css';

const FACTS = [
  { icon: 'award', label: 'Berufsbezeichnung', value: 'Installateur und Heizungsbaumeister' },
  { icon: 'shield', label: 'Zuständige Kammer', value: 'Handwerkskammer Reutlingen' },
  { icon: 'wrench', label: 'Leistungen', value: 'Heizung, Sanitär, Klimatechnik, Wartung' },
];

export default function About() {
  usePageMeta({
    title: 'Über uns | Firma Simnica – Heizung & Sanitär in Reutlingen',
    description:
      'Firma Simnica: hochqualifizierte Fachleute für effiziente Heizlösungen. Individuelle Beratung und maßgeschneiderte Lösungen – kontaktieren Sie uns für ein unverbindliches Beratungsgespräch.',
    path: ROUTES.about,
  });

  return (
    <>
      <PageHead eyebrow="Firma Simnica" title="Über uns" crumbs={[{ label: 'Über uns' }]}>
        Ihr zuverlässiger Partner für effiziente Heizlösungen.
      </PageHead>

      <section className="section">
        <div className="container split">
          <Reveal className="split__copy">
            <h2>Individuelle Beratung. Maßgeschneiderte Lösungen.</h2>
            <p>
              Willkommen bei Firma SIMNICA – Ihrem zuverlässigen Partner für effiziente Heizlösungen! Bei mir finden Sie
              die passende Lösung für Ihr Heizsystem. Firma Simnica besteht aus hochqualifizierten Fachleuten, die sich
              leidenschaftlich für ihre Arbeit engagieren. Ich lege großen Wert auf individuelle Beratung und
              maßgeschneiderte Lösungen, die genau auf Ihre Bedürfnisse abgestimmt sind.
            </p>
            <p>
              Kontaktieren Sie mich gerne für ein unverbindliches Beratungsgespräch. Ich freue mich darauf, Ihnen mit Rat
              und Tat zur Seite zu stehen!
            </p>
            <Button to={ROUTES.contact} icon="arrow" iconAfter>
              Beratungsgespräch vereinbaren
            </Button>
          </Reveal>
          <Reveal className="split__media" delay={100}>
            <Photo image={IMAGES.team} sizes="(min-width: 992px) 560px, 100vw" className="split__photo" priority />
          </Reveal>
        </div>
      </section>

      <section className="section section--paper" aria-label="Fakten zum Betrieb">
        <div className="container">
          <ul className="facts">
            {FACTS.map((f, i) => (
              <Reveal as="li" key={f.label} className="facts__item" delay={i * 80}>
                <Icon name={f.icon} size={28} />
                <p>
                  <span>{f.label}</span>
                  <strong>{f.value}</strong>
                </p>
              </Reveal>
            ))}
          </ul>
          <Reveal className="logo-card">
            <Photo image={IMAGES.logo} sizes="(min-width: 768px) 480px, 80vw" />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
