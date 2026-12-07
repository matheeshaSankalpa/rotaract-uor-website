import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Image } from './ui';
export const statusLabels = { ongoing: 'Ongoing', completed: 'Completed', upcoming: 'Upcoming' };
export default function ProjectCard({ project, wide = false }) {
  return (
    <article className={`project-card ${wide ? 'wide' : ''}`}>
      <Link to={`/projects/${project.slug}`} className="project-image-link">
        <span className="sr-only">Explore {project.title}.</span>
        <div className="project-image">
          {project.coverImage ? (
            <Image
              src={project.coverImage}
              alt={project.imageAlt || `${project.title} project visual`}
            />
          ) : (
            <div className={`project-art art-${project.avenue}`}>
              <span aria-hidden="true">
                {project.monogram ||
                  project.title
                    .split(' ')
                    .map((x) => x[0])
                    .slice(0, 2)
                    .join('')}
              </span>
              <small aria-hidden="true">ROTARACT · RUHUNA</small>
            </div>
          )}
          <span className={`status status-${project.status}`}>{statusLabels[project.status]}</span>
          <span className="image-plus">
            <Plus size={24} />
          </span>
        </div>
      </Link>
      <div className="project-meta">
        <span>{project.avenueName}</span>
        {project.dateLabel && <span>{project.dateLabel}</span>}
      </div>
      <h3>
        <Link to={`/projects/${project.slug}`}>{project.title}</Link>
      </h3>
      <p>{project.summary}</p>
    </article>
  );
}
