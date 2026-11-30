import { Link } from 'react-router';
import type { Project } from '~/data/projects';

interface ProjectCardProps {
  project: Project;
  index: number;
  isFiltered?: boolean;
}

export function ProjectCard({ project, index, isFiltered = false }: ProjectCardProps) {
  const num = String(project.id).padStart(2, '0');
  const hasLink = !!(project.link ?? project.itchLink ?? project.detailPath);
  const linkHref = project.link ?? project.itchLink ?? project.detailPath ?? '#';
  const isExternal = hasLink && (linkHref.startsWith('http') || linkHref.startsWith('//'));
  const isInternalRoute = hasLink && !isExternal && linkHref.startsWith('/');

  const linkLabel = project.detailPath || (isInternalRoute && linkHref.startsWith('/projects/'))
    ? 'Case Study'
    : project.link
    ? 'View Project'
    : project.itchLink
    ? 'Play on itch.io'
    : 'Coming Soon';

  const previewSrc = project.previewImage
    ? (project.previewImage.startsWith('/') ? project.previewImage : `/${project.previewImage}`)
    : undefined;

  const isFeatured = Boolean(project.featured) && !isFiltered;

  return (
    <article
      className={`project-card reveal reveal-delay-${Math.min(index + 1, 5)}${isFeatured ? ' featured' : ''}`}
      data-project-id={project.id}
      data-category={project.category}
    >
      {/* Media frame */}
      <div className="project-preview">
        <span className={`project-status ${project.status ?? 'completed'}`}>
          {project.statusLabel}
        </span>

        {previewSrc ? (
          <img
            className="project-preview-img"
            src={previewSrc}
            alt={`${project.title} preview`}
            loading="lazy"
            draggable={false}
          />
        ) : (
          <div className="project-preview-placeholder">
            <span className="project-preview-placeholder-num">{num}</span>
            <span className="project-preview-placeholder-cat">{project.categoryLabel}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="project-card-body">
        <div className="project-card-meta">
          <span className="project-category">{num} · {project.categoryLabel}</span>
          {project.year && <span className="project-year">{project.year}</span>}
        </div>

        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>

        <div className="project-tags">
          {project.tags.slice(0, 4).map(tag => (
            <span key={tag} className="project-tag">{tag}</span>
          ))}
        </div>

        <div className="project-card-footer">
          {hasLink ? (
            isExternal ? (
              <a href={linkHref} className="project-link" target="_blank" rel="noopener noreferrer">
                {linkLabel} <span className="project-link-arrow" aria-hidden="true">→</span>
              </a>
            ) : (
              <Link to={linkHref} className="project-link">
                {linkLabel} <span className="project-link-arrow" aria-hidden="true">→</span>
              </Link>
            )
          ) : (
            <span className="project-link disabled" aria-disabled="true">
              {linkLabel}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
