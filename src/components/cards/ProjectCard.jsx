import { MapPin, LayoutGrid, Calendar, ImageOff } from 'lucide-react';
import Reveal from '../Reveal';

/**
 * Project card. Renders an honest placeholder state when the entry has
 * no real content yet (`project.placeholder === true`).
 */
export default function ProjectCard({ project, delay }) {
  const isPlaceholder = project.placeholder || !project.image;

  return (
    <Reveal className={`project-card ${isPlaceholder ? 'project-card--placeholder' : ''}`} delay={delay}>
      <div className="project-card__media">
        {isPlaceholder ? (
          <div className="project-card__ph-icon">
            <ImageOff size={30} strokeWidth={1.6} aria-hidden="true" />
            <span>Awaiting project photos</span>
          </div>
        ) : (
          <img src={project.image} alt={project.title} loading="lazy" />
        )}
      </div>
      <div className="project-card__body">
        <span className="project-card__cat">{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="project-card__meta">
          <span>
            <MapPin size={15} aria-hidden="true" />
            {project.location}
          </span>
          <span>
            <LayoutGrid size={15} aria-hidden="true" />
            {project.scope}
          </span>
          <span>
            <Calendar size={15} aria-hidden="true" />
            {project.year}
          </span>
        </div>
      </div>
    </Reveal>
  );
}
