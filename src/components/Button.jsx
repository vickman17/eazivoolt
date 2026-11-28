import { Link } from 'react-router-dom';

/**
 * Unified button/link component.
 * Renders <a> for external hrefs, <Link> for internal routes, <button> otherwise.
 *
 * variant: primary | gold | outline | ghost-light | link
 * size:    sm | md | lg
 */
export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  block = false,
  external = false,
  icon: IconCmp,
  iconRight = false,
  className = '',
  ...rest
}) {
  const classes = [
    'btn',
    `btn--${variant}`,
    size !== 'md' && `btn--${size}`,
    block && 'btn--block',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {IconCmp && !iconRight ? <IconCmp size={18} strokeWidth={2} aria-hidden="true" /> : null}
      <span>{children}</span>
      {IconCmp && iconRight ? <IconCmp size={18} strokeWidth={2} aria-hidden="true" /> : null}
    </>
  );

  if (href) {
    const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
    return (
      <a className={classes} href={href} {...externalProps} {...rest}>
        {content}
      </a>
    );
  }

  if (to) {
    return (
      <Link className={classes} to={to} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} type="button" {...rest}>
      {content}
    </button>
  );
}
