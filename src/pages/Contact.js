import emailjs from 'emailjs-com';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/ui/Icon';
import PageHead from '../components/ui/PageHead';
import Reveal from '../components/ui/Reveal';
import { ROUTES, SITE } from '../data/site';
import usePageMeta from '../hooks/usePageMeta';
import '../styles/contact.css';

const EMPTY = { name: '', phone: '', email: '', message: '' };

const CHANNELS = [
  { icon: 'phone', label: 'Telefon', value: SITE.phone, href: SITE.phoneHref },
  { icon: 'whatsapp', label: 'WhatsApp', value: 'Nachricht schreiben', href: SITE.whatsapp },
  { icon: 'mail', label: 'E-Mail', value: SITE.email, href: `mailto:${SITE.email}` },
  {
    icon: 'pin',
    label: 'Adresse',
    value: `${SITE.address.street}, ${SITE.address.zip} ${SITE.address.city}`,
    href: SITE.mapUrl,
  },
  { icon: 'instagram', label: 'Instagram', value: '@simnica.shk', href: SITE.instagram },
];

export default function Contact() {
  usePageMeta({
    title: 'Kontakt | Kostenlose Erstberatung – Firma Simnica',
    description:
      'Kontaktieren Sie Firma Simnica für eine kostenlose Erstberatung zu Heizung, Sanitär und Klimatechnik – Zeppelinstrasse 27, 72793 Pfullingen.',
    path: ROUTES.contact,
  });

  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const sending = status.type === 'sending';

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'sending', text: '' });
    try {
      await emailjs.send('service_378fz3e', 'template_c2ndk4l', form, 'Ruk3976HBPcOZ8R2k');
      setForm(EMPTY);
      setStatus({ type: 'success', text: 'Vielen Dank! Ihre Nachricht wurde gesendet – wir melden uns schnellstmöglich bei Ihnen.' });
    } catch {
      setStatus({
        type: 'error',
        text: `Das Senden hat leider nicht geklappt. Bitte versuchen Sie es erneut oder rufen Sie uns an: ${SITE.phone}`,
      });
    }
  };

  return (
    <>
      <PageHead eyebrow="Kontakt" title="Kontaktieren Sie uns" crumbs={[{ label: 'Kontakt' }]}>
        Für eine kostenlose Erstberatung sind wir gerne für Sie da.
      </PageHead>

      <section className="section">
        <div className="container contact">
          <Reveal className="contact__form-wrap">
            <form className="form" onSubmit={onSubmit} noValidate={false}>
              <div className="form__row">
                <div className="field">
                  <label htmlFor="name">Name</label>
                  <input id="name" name="name" type="text" value={form.name} onChange={onChange} required autoComplete="name" />
                </div>
                <div className="field">
                  <label htmlFor="phone">Telefon</label>
                  <input id="phone" name="phone" type="tel" value={form.phone} onChange={onChange} required autoComplete="tel" />
                </div>
              </div>
              <div className="field">
                <label htmlFor="email">E-Mail</label>
                <input id="email" name="email" type="email" value={form.email} onChange={onChange} required autoComplete="email" />
              </div>
              <div className="field">
                <label htmlFor="message">Nachricht</label>
                <textarea id="message" name="message" rows="5" value={form.message} onChange={onChange} required />
              </div>
              <p className="form__note">
                Mit dem Absenden willigen Sie in die Verarbeitung Ihrer Angaben zur Bearbeitung Ihrer Anfrage ein. Details in
                unserer <Link to={ROUTES.privacy}>Datenschutzerklärung</Link>.
              </p>
              <button type="submit" className="btn btn--primary btn--lg form__submit" disabled={sending}>
                <span>{sending ? 'Wird gesendet …' : 'Nachricht senden'}</span>
                {!sending && <Icon name="arrow" size={18} className="btn__arrow" />}
              </button>
              <p className={`form__status ${status.type}`} role="status" aria-live="polite">
                {status.text}
              </p>
            </form>
          </Reveal>

          <Reveal as="aside" className="contact__aside" delay={100} aria-label="Kontaktmöglichkeiten">
            <ul className="channels">
              {CHANNELS.map((c) => (
                <li key={c.label}>
                  <a
                    className="channel"
                    href={c.href}
                    {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <span className="channel__icon">
                      <Icon name={c.icon} size={22} />
                    </span>
                    <span className="channel__text">
                      <small>{c.label}</small>
                      {c.value}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
