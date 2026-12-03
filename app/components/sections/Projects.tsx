import { useState, useCallback, useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '~/utils/gsap';
import { ProjectCard } from '~/components/sections/ProjectCard';
import { projects as PROJECTS } from '~/data/projects';
import type { Project } from '~/data/projects';

export type { Project };

const CATEGORIES = [
  { key: 'all',    label: 'All'            },
  { key: 'design', label: 'Design'         },
  { key: 'game',   label: 'Game Dev'       },
  { key: '3d',     label: '3D Art'         },
  { key: 'vfx',    label: 'Visual Effects' },
  { key: 'web',    label: 'Web'            },
  { key: 'app',    label: 'Application'    },
];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [isScrollable, setIsScrollable] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const handleFilter = useCallback((key: string) => {
    setActiveFilter(key);
  }, []);

  const visibleProjects = activeFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeFilter);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let st: ScrollTrigger | null = null;
    let tween: gsap.core.Tween | null = null;
    let lastDistance = -1;

    const getScrollDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

    const setupHorizontalScroll = () => {
      const distance = getScrollDistance();
      if (lastDistance !== -1 && Math.abs(distance - lastDistance) <= 4) return;
      lastDistance = distance;

      st?.kill();
      tween?.kill();
      st = null;
      tween = null;
      gsap.set(track, { x: 0 });
      if (progressRef.current) {
        gsap.set(progressRef.current, { scaleX: 0 });
      }

      const canPin = visibleProjects.length > 1 && distance > 24 && !reducedMotion;
      setIsScrollable(canPin);

      if (!canPin) {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
        return;
      }

      tween = gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getScrollDistance()}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: self => {
            if (progressRef.current) {
              gsap.set(progressRef.current, { scaleX: self.progress });
            }
          },
        },
      });
      st = tween.scrollTrigger ?? null;
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };

    setupHorizontalScroll();

    const resizeObserver = new ResizeObserver(() => {
      setupHorizontalScroll();
    });
    resizeObserver.observe(viewport);
    resizeObserver.observe(track);

    return () => {
      resizeObserver.disconnect();
      st?.kill();
      tween?.kill();
    };
  }, [activeFilter, visibleProjects.length]);

  const isSingle = visibleProjects.length <= 1;

  return (
    <section
      className={`projects${isScrollable ? ' projects--pinned' : ''}`}
      id="projects"
      ref={sectionRef}
    >
      <div className="container">
        <div className="section-header-row reveal">
          <div>
            <span className="section-kicker">02 — Projects</span>
            <h2 className="section-title-xl">Selected<br />Work.</h2>
          </div>
          <div className="projects-header-right">
            <p className="section-lead">
              Showing <span id="project-visible-count">{visibleProjects.length}</span>{' '}
              {visibleProjects.length === 1 ? 'project' : 'projects'}
              {isScrollable ? ' — scroll down to slide.' : '.'}
            </p>
            {isScrollable && (
              <div className="projects-progress-track" aria-hidden="true">
                <div className="projects-progress-fill" ref={progressRef} />
              </div>
            )}
          </div>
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
      </div>

      {/* Full-bleed horizontal slideshow viewport (right → left) */}
      <div className="projects-viewport" ref={viewportRef}>
        <div
          className={`projects-track${isSingle ? ' projects-track--single' : ''}`}
          id="projects-grid"
          ref={trackRef}
        >
          {visibleProjects.map(proj => (
            <ProjectCard key={proj.id} project={proj} />
          ))}
        </div>
      </div>
    </section>
  );
}
