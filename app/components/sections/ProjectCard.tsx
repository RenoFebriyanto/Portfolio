import { Link } from 'react-router';
import type { Project } from '~/data/projects';

interface ProjectCardProps {
  project: Project;
  index: number;
  hidden?: boolean;
}

export function ProjectCard({ project, index, hidden = false }: ProjectCardProps) {
  const num = String(project.id).padStart(2, '0');
  const hasLink = !!(project.link ?? project.itchLink ?? project.detailPath);
  const linkHref = project.link ?? project.itchLink ?? project.detailPath ?? '#';
  const isExternal = hasLink && (linkHref.startsWith('http') || linkHref.startsWith('//'));
  const linkLabel = project.link
    ? 'View Project'
    : project.itchLink
    ? 'Play on itch.io'
    : project.detailPath
    ? 'Case Study'
    : 'Coming Soon';

  return (
    <div
      className={`project-card reveal reveal-delay-${Math.min(index + 1, 5)}${hidden ? ' hidden' : ''}`}
      data-project-id={project.id}
      data-category={project.category}
    >
      <span className={`project-status ${project.status ?? 'completed'}`}>{project.statusLabel}</span>

      {/* Preview image or placeholder */}
      {project.previewImage ? (
        <img className="project-preview-img" src={project.previewImage} alt={`${project.title} preview`} loading="lazy" draggable={false} />
      ) : (
        <div className="project-preview-placeholder">
          <span className="project-preview-placeholder-num">{num}</span>
          <span className="project-preview-placeholder-cat">{project.categoryLabel}</span>
        </div>
      )}

      <div className="project-card-body">
        <div className="project-card-meta">
          <span className="project-category">{project.categoryLabel}</span>
          <span className="project-year">{(project as any).year ?? ''}</span>
        </div>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>
        <div className="project-tags">
          {project.tags.map(tag => (
            <span key={tag} className="project-tag">{tag}</span>
          ))}
        </div>
        <div className="project-card-footer">
          {hasLink ? (
            isExternal ? (
              <a href={linkHref} className="project-link" target="_blank" rel="noopener noreferrer">
                {linkLabel} <span className="project-link-arrow">→</span>
              </a>
            ) : (
              <a href={linkHref} className="project-link">
                {linkLabel} <span className="project-link-arrow">→</span>
              </a>
            )
          ) : (
            <span className="project-link disabled">
              {linkLabel} <span className="project-link-arrow">→</span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
