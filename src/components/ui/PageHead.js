import { Link } from 'react-router-dom';

/** Dark intro band for inner pages; also gives the transparent header something to sit on. */
export default function PageHead({ eyebrow, title, children, crumbs = [] }) {
  return (
    <section className="page-head">
      <div className="container">
        <nav className="crumbs" aria-label="Brotkrumen">
          <Link to="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label}>
              <span aria-hidden="true"> / </span>
              {c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
            </span>
          ))}
        </nav>
        {eyebrow && <p className="eyebrow eyebrow--light">{eyebrow}</p>}
        <h1 className="page-head__title">{title}</h1>
        {children && <p className="page-head__lead">{children}</p>}
      </div>
    </section>
  );
}
