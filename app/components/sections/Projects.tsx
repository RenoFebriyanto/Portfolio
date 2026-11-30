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
          <p className="section-lead">
            Showing <span id="project-visible-count">{visibleProjects.length}</span> projects
          </p>
        </div>

        {/* Filter bar */}
        <div className="projects-filter reveal">
          {CATEGORIES.map(cat => (
            <button
              key={cat.key}
              className={`filter-btn${activeFilter === cat.key ? ' active' : ''}`}
              data-filter={cat.key}
              onClick={() => handleFilter(cat.key)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Project grid — standard CSS grid, no horizontal scroll */}
        <div className="projects-grid" id="projects-grid">
          {visibleProjects.map((proj, index) => (
            <ProjectCard
              key={proj.id}
              project={proj}
              index={index}
              hidden={false}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
