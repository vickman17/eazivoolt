import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { mediaSrcSet, MEDIA_SIZES_FULL } from '../data/site';

/**
 * Consistent dark page header used across all inner pages.
 * breadcrumb: array of { label, to } — last item renders as current page.
 * `image` may be a still image or a video URL (rendered muted + looping).
 */
const VIDEO_RE = /\.(mp4|webm|mov|m4v|ogv|ogg)(\?|#|$)/i;

export default function PageHeader({ eyebrow, title, description, image, breadcrumb = [] }) {
  const video = typeof image === 'string' && VIDEO_RE.test(image);
  return (
    <header className="page-header">
      {image ? (
        <div className="page-header__bg" aria-hidden="true">
          {video ? (
            <video src={image} autoPlay muted loop playsInline />
          ) : (
            <img src={image} srcSet={mediaSrcSet(image)} sizes={MEDIA_SIZES_FULL} alt="" loading="eager" />
          )}
        </div>
      ) : null}
      <div className="container">
        <div className="page-header__inner">
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          <h1>{title}</h1>
          {description ? <p>{description}</p> : null}
          {breadcrumb.length > 0 ? (
            <nav className="breadcrumb" aria-label="Breadcrumb">
              {breadcrumb.map((crumb, i) => {
                const isLast = i === breadcrumb.length - 1;
                return (
                  <Fragment key={crumb.label}>
                    {isLast || !crumb.to ? <span>{crumb.label}</span> : <Link to={crumb.to}>{crumb.label}</Link>}
                    {!isLast ? <ChevronRight size={14} aria-hidden="true" /> : null}
                  </Fragment>
                );
              })}
            </nav>
          ) : null}
        </div>
      </div>
    </header>
  );
}
