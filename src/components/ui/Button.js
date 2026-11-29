import { Link } from 'react-router-dom';
import Icon from './Icon';

/**
 * One button primitive for links, router links and real buttons.
 * variant: primary (heat red) | dark | outline | outline-light | link
 */
export default function Button({
  to,
  href,
  variant = 'primary',
  size = 'md',
  icon,
  iconAfter = false,
  className = '',
  children,
  ...rest
}) {
  const cls = `btn btn--${variant} btn--${size} ${className}`.trim();
  const content = (
    <>
      {icon && !iconAfter && <Icon name={icon} size={18} />}
      <span>{children}</span>
      {icon && iconAfter && <Icon name={icon} size={18} className="btn__arrow" />}
    </>
  );

  if (to) return <Link to={to} className={cls} {...rest}>{content}</Link>;
  if (href) {
    const external = /^https?:/.test(href);
    return (
      <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {content}
      </a>
    );
  }
  return <button type="button" className={cls} {...rest}>{content}</button>;
}
