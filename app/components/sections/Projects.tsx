import { useState, useCallback } from 'react';
import { ProjectCard } from '~/components/sections/ProjectCard';
import { projects as PROJECTS } from '~/data/projects';
import type { Project } from '~/data/projects';

export type { Project };

const CATEGORIES = [
  { key: 'all',  label: 'All'            },
  { key: 'game', label: 'Game Dev'       },
  { key: '3d',   label: '3D Art'         },
  { key: 'vfx',  label: 'Visual Effects' },
  { key: 'web',  label: 'Web'            },
  { key: 'app',  label: 'Application'    },
];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const handleFilter = useCallback((key: string) => {
    setActiveFilter(key);
  }, []);

  const visibleProjects = activeFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeFilter);

  return (
    <section className="projects" id="projects">
      <div className="container">

        <div className="section-header-row reveal">
          <div>
            <span className="section-kicker">02 — Projects</span>
            <h2 className="section-title-xl">Selected<br />Work.</h2>
          </div>
          <p className="section-lead" aria-live="polite">
            Showing <strong id="project-visible-count">{visibleProjects.length}</strong>{' '}
            {visibleProjects.length === 1 ? 'project' : 'projects'}
            {activeFilter !== 'all' ? ` in ${CATEGORIES.find(c => c.key === activeFilter)?.label}` : ''}.
          </p>
        </div>

        {/* Filter bar */}
        <div className="projects-filter reveal" role="group" aria-label="Filter projects by category">
          {CATEGORIES.map(cat => {
            const count = cat.key === 'all'
              ? PROJECTS.length
              : PROJECTS.filter(p => p.category === cat.key).length;
            if (cat.key !== 'all' && count === 0) return null;
            return (
              <button
                key={cat.key}
                type="button"
                className={`filter-btn${activeFilter === cat.key ? ' active' : ''}`}
                data-filter={cat.key}
                aria-pressed={activeFilter === cat.key}
                onClick={() => handleFilter(cat.key)}
              >
                <span>{cat.label}</span>
                <span className="filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Project grid */}
        <div className="projects-grid" id="projects-grid">
          {visibleProjects.map((proj, index) => (
            <ProjectCard
              key={proj.id}
              project={proj}
              index={index}
              isFiltered={activeFilter !== 'all'}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
