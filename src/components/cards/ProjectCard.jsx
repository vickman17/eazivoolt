import { MapPin, LayoutGrid } from 'lucide-react';
import Reveal from '../Reveal';
import MediaCarousel from '../MediaCarousel';

/** Project card. Renders a media carousel from the project's `gallery`
 *  (or a single `image`) and shows the meta we have for it. */
export default function ProjectCard({ project, delay }) {
  const gallery = project.gallery?.length
    ? project.gallery
    : project.image
      ? [[project.image]]
      : null;

  return (
    <Reveal className="project-card" delay={delay}>
      {gallery ? (
        <div className="project-card__media">
          <MediaCarousel slides={gallery} alt={project.title} />
        </div>
      ) : null}
      <div className="project-card__body">
        <span className="project-card__cat">{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        {(project.location || project.scope) && (
          <div className="project-card__meta">
            {project.location ? (
              <span>
                <MapPin size={15} aria-hidden="true" />
                {project.location}
              </span>
            ) : null}
            {project.scope ? (
              <span>
                <LayoutGrid size={15} aria-hidden="true" />
                {project.scope}
              </span>
            ) : null}
          </div>
        )}
      </div>
    </Reveal>
  );
}
