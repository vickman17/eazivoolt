import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '../Reveal';
import { media, mediaSrcSet, MEDIA_SIZES } from '../../data/site';

/** Article card for the Insights section. */
export default function InsightCard({ insight, delay }) {
  const image = media(insight.image);
  return (
    <Reveal className="article-card" delay={delay}>
      <Link to={`/insights/${insight.slug}`} className="article-card__media" aria-label={insight.title}>
        <img src={image} srcSet={mediaSrcSet(image)} sizes={MEDIA_SIZES} alt={insight.title} loading="lazy" />
      </Link>
      <div className="article-card__body">
        <div className="article-card__meta">
          <span className="article-card__cat">{insight.category}</span>
          <span>·</span>
          <span>{insight.readTime}</span>
        </div>
        <h3>
          <Link to={`/insights/${insight.slug}`}>{insight.title}</Link>
        </h3>
        <p>{insight.excerpt}</p>
        <Link to={`/insights/${insight.slug}`} className="btn btn--link">
          Read article
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </Reveal>
  );
}
