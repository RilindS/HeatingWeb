export default function SectionHead({ id, eyebrow, title, children, align = 'left', as: Tag = 'h2', light = false }) {
  return (
    <header className={`section-head section-head--${align} ${light ? 'is-light' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag id={id} className="section-head__title">{title}</Tag>
      {children && <p className="section-head__lead">{children}</p>}
    </header>
  );
}
