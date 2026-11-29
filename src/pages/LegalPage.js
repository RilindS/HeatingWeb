import usePageMeta from '../hooks/usePageMeta';
import PageHead from '../components/ui/PageHead';
import '../styles/legal.css';

/** Shared shell for Impressum and Datenschutz – keeps the legal text itself untouched. */
export default function LegalPage({ title, path, description, children }) {
  usePageMeta({ title: `${title} | Firma Simnica`, description, path });
  return (
    <>
      <PageHead eyebrow="Rechtliches" title={title} crumbs={[{ label: title }]} />
      <section className="section">
        <div className="container">
          <article className="legal">{children}</article>
        </div>
      </section>
    </>
  );
}
