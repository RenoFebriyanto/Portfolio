import type { Project } from '~/data/projects';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const num = String(project.id).padStart(2, '0');
  const hasLink = !!(project.link ?? project.itchLink ?? project.detailPath);
  const linkHref = project.link ?? project.itchLink ?? project.detailPath ?? '#';
  const isExternal = hasLink && (linkHref.startsWith('http') || linkHref.startsWith('//'));
  const linkLabel = project.link
    ? 'View Project'
    : project.itchLink
    ? 'Play on itch.io'
    : project.detailPath
    ? 'View Project'
    : 'Coming Soon';

  const imgSrc = project.previewImage
    ? (project.previewImage.startsWith('/') ? project.previewImage : `/${project.previewImage}`)
    : null;

  return (
    <article
      className="project-card"
      data-project-id={project.id}
      data-category={project.category}
      tabIndex={0}
    >
      {/* Resting state: clean project image only */}
      {imgSrc ? (
        <img
          className="project-preview-img"
          src={imgSrc}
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

      {/* Hover / focus overlay: description + view project button */}
      <div className="project-hover-overlay">
        <div className="project-hover-top">
          <span className="project-hover-meta">
            {num} · {project.categoryLabel}
            {project.year ? ` · ${project.year}` : ''}
          </span>
          <span className={`project-status ${project.status ?? 'completed'}`}>
            {project.statusLabel}
          </span>
        </div>

        <div className="project-hover-bottom">
          <h3 className="project-title">{project.title}</h3>
          <p className="project-desc">{project.description}</p>

          <div className="project-hover-actions">
            {hasLink ? (
              <a
                href={linkHref}
                className="project-view-btn"
                {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {linkLabel} <span className="project-link-arrow" aria-hidden="true">→</span>
              </a>
            ) : (
              <span className="project-view-btn disabled">
                {linkLabel}
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
