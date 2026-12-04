import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Icon from '../Icon';

/** Solution / service card linking to the dedicated solution page. */
export default function SolutionCard({ solution, dark = false }) {
  return (
    <Link
      to={`/solutions/${solution.slug}`}
      className={`card ${dark ? 'card--dark' : ''}`}
      aria-label={`Learn more about ${solution.title}`}
    >
      <span className="card-icon">
        <Icon name={solution.icon} size={26} />
      </span>
      <h3>{solution.title}</h3>
      <p>{solution.summary}</p>
      <span className="btn btn--link" style={{ marginTop: 22 }}>
        Learn more
        <ArrowRight size={17} aria-hidden="true" />
      </span>
    </Link>
  );
}
