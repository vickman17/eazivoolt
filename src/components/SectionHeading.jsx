import Reveal from './Reveal';

/**
 * Consistent section heading with eyebrow, title and optional description.
 * center: centered alignment; split: title + trailing action (children) on one row.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
  split = false,
  children,
  className = '',
}) {
  if (split) {
    return (
      <div className={`section-head section-head--split ${className}`}>
        <div>
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          <h2>{title}</h2>
          {description ? <p>{description}</p> : null}
        </div>
        {children ? <div>{children}</div> : null}
      </div>
    );
  }

  return (
    <Reveal className={`section-head ${center ? 'section-head--center' : ''} ${className}`}>
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
      {children}
    </Reveal>
  );
}
