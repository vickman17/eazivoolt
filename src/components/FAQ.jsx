import Reveal from './Reveal';

/**
 * Accessible FAQ accordion built on native <details>/<summary>.
 * Answers are always present in the DOM (good for crawlers and the
 * matching FAQPage structured data emitted by src/data/seo.js).
 */
export default function FAQ({
  items,
  eyebrow = 'FAQ',
  title = 'Frequently asked questions',
  className = '',
}) {
  if (!items || items.length === 0) return null;

  return (
    <Reveal className={`faq ${className}`}>
      <div className="faq__head">
        {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
        <h2>{title}</h2>
      </div>
      <div className="faq__list">
        {items.map((item) => (
          <details className="faq__item" key={item.q}>
            <summary>
              <span>{item.q}</span>
              <span className="faq__icon" aria-hidden="true">
                +
              </span>
            </summary>
            <div className="faq__answer">
              <p>{item.a}</p>
            </div>
          </details>
        ))}
      </div>
    </Reveal>
  );
}
