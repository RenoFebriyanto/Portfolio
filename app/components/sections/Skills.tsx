import { useRef, useState } from 'react';
import { gsap, useGSAP } from '~/utils/gsap';

type SkillCategory = 'All' | 'Game Dev' | '3D & Art' | 'Code & Web' | 'Tools';

interface SoftwareSkill {
  id: string;
  name: string;
  short: string;
  category: Exclude<SkillCategory, 'All'>;
  icon: string;
  level: number;
  label: 'Beginner' | 'Intermediate' | 'Advanced';
  summary: string;
}

const CATEGORIES: SkillCategory[] = ['All', 'Game Dev', '3D & Art', 'Code & Web', 'Tools'];

const SOFTWARE_SKILLS: SoftwareSkill[] = [
  {
    id: 'unity',
    name: 'Unity',
    short: 'UN',
    category: 'Game Dev',
    icon: '/Assets/icons/softwareskills/unity.svg',
    level: 85,
    label: 'Advanced',
    summary: 'Gameplay systems, physics, scene architecture & real-time C# workflows.',
  },
  {
    id: 'csharp',
    name: 'C#',
    short: 'C#',
    category: 'Game Dev',
    icon: '/Assets/icons/softwareskills/csharp.svg',
    level: 80,
    label: 'Advanced',
    summary: 'Modular game architecture, state machines, events & clean OOP patterns.',
  },
  {
    id: 'vfx',
    name: 'Visual Effects',
    short: 'FX',
    category: 'Game Dev',
    icon: '/Assets/icons/softwareskills/vfx.svg',
    level: 60,
    label: 'Intermediate',
    summary: 'Particle systems, impact bursts, trails & stylized combat feedback.',
  },
  {
    id: 'shader-graph',
    name: 'Shader Graph',
    short: 'SG',
    category: 'Game Dev',
    icon: '/Assets/icons/softwareskills/shader-graph.svg',
    level: 40,
    label: 'Beginner',
    summary: 'Node-based surface shaders, dissolve effects & material experimentation.',
  },
  {
    id: 'blender',
    name: 'Blender',
    short: 'BL',
    category: '3D & Art',
    icon: '/Assets/icons/softwareskills/blender.svg',
    level: 78,
    label: 'Advanced',
    summary: 'Hard-surface & stylized 3D modeling, UV unwrapping & game-ready topology.',
  },
  {
    id: 'substance-painter',
    name: 'Substance Painter',
    short: 'SP',
    category: '3D & Art',
    icon: '/Assets/icons/softwareskills/substance-painter.svg',
    level: 62,
    label: 'Intermediate',
    summary: 'PBR texturing, smart materials, edge wear & map baking for real-time engines.',
  },
  {
    id: 'aseprite',
    name: 'Aseprite',
    short: 'AS',
    category: '3D & Art',
    icon: '/Assets/icons/softwareskills/aseprite.svg',
    level: 72,
    label: 'Intermediate',
    summary: 'Pixel art sprites, tilemaps & frame-by-frame 2D game animations.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    short: 'JS',
    category: 'Code & Web',
    icon: '/Assets/icons/softwareskills/javascript.svg',
    level: 58,
    label: 'Advanced',
    summary: 'Interactive web logic, DOM orchestration & component-driven UI.',
  },
  {
    id: 'html-css',
    name: 'HTML / CSS',
    short: 'HC',
    category: 'Code & Web',
    icon: '/Assets/icons/softwareskills/html-css.svg',
    level: 85,
    label: 'Advanced',
    summary: 'Responsive editorial layouts, glassmorphism & custom CSS architecture.',
  },
  {
    id: 'threejs',
    name: 'Three.js',
    short: '3D',
    category: 'Code & Web',
    icon: '/Assets/icons/softwareskills/threejs.svg',
    level: 60,
    label: 'Intermediate',
    summary: 'Real-time WebGL scenes, lighting, camera rigs & interactive 3D canvases.',
  },
  {
    id: 'glsl',
    name: 'GLSL',
    short: 'GL',
    category: 'Code & Web',
    icon: '/Assets/icons/softwareskills/glsl.svg',
    level: 55,
    label: 'Intermediate',
    summary: 'Custom fragment & vertex shaders for procedural visuals and post-FX.',
  },
  {
    id: 'gsap',
    name: 'GSAP',
    short: 'GS',
    category: 'Code & Web',
    icon: '/Assets/icons/softwareskills/gsap.svg',
    level: 65,
    label: 'Intermediate',
    summary: 'ScrollTrigger choreography, staggered timelines & weightless micro-motion.',
  },
  {
    id: 'git-github',
    name: 'Git / GitHub',
    short: 'GT',
    category: 'Tools',
    icon: '/Assets/icons/softwareskills/git-github.svg',
    level: 80,
    label: 'Intermediate',
    summary: 'Branching workflows, version control for Unity/web & collaborative repos.',
  },
  {
    id: 'figma',
    name: 'Figma',
    short: 'FG',
    category: 'Tools',
    icon: '/Assets/icons/softwareskills/figma.svg',
    level: 66,
    label: 'Intermediate',
    summary: 'UI/UX wireframing, HUD mockups, design tokens & interactive prototypes.',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    short: 'VS',
    category: 'Tools',
    icon: '/Assets/icons/softwareskills/vscode.svg',
    level: 90,
    label: 'Advanced',
    summary: 'Primary daily IDE for C#, TypeScript, shaders & rapid debugging.',
  },
];

const LEARNING = ['Unreal Engine 5', 'Visual Effects', '3D Animation'];

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('All');
  const [activeSkillId, setActiveSkillId] = useState<string | null>(null);
  const [brokenIcons, setBrokenIcons] = useState<Record<string, boolean>>({});

  const stageRef = useRef<HTMLDivElement>(null);
  const floatTweensRef = useRef<Map<string, gsap.core.Tween>>(new Map());

  const visibleSkills =
    activeCategory === 'All'
      ? SOFTWARE_SKILLS
      : SOFTWARE_SKILLS.filter(skill => skill.category === activeCategory);

  const selectedSkill =
    visibleSkills.find(skill => skill.id === activeSkillId) ?? null;

  // Ambient weightless float + filter entrance via GSAP
  useGSAP(
    () => {
      const stage = stageRef.current;
      if (!stage) return;

      floatTweensRef.current.forEach(tween => tween.kill());
      floatTweensRef.current.clear();

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const items = Array.from(stage.querySelectorAll<HTMLElement>('.skill-icon-item'));
      if (!items.length) return;

      if (prefersReducedMotion) {
        gsap.set(items, { autoAlpha: 1, y: 0, scale: 1 });
        return;
      }

      gsap.fromTo(
        items,
        { y: 18, scale: 0.92, autoAlpha: 0 },
        {
          y: 0,
          scale: 1,
          autoAlpha: 1,
          duration: 0.45,
          stagger: 0.035,
          ease: 'power3.out',
          overwrite: 'auto',
        },
      );

      items.forEach((item, idx) => {
        const tile = item.querySelector<HTMLElement>('.skill-icon-tile');
        const id = item.dataset.skillId;
        if (!tile || !id) return;

        const amplitude = 4 + (idx % 3) * 1.5;
        const rot = idx % 2 === 0 ? 1.3 : -1.3;
        const duration = 2.6 + (idx % 4) * 0.45;
        const delay = (idx % 5) * 0.22;

        const tween = gsap.to(tile, {
          y: -amplitude,
          rotation: rot,
          duration,
          delay,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        floatTweensRef.current.set(id, tween);
      });

      return () => {
        floatTweensRef.current.forEach(tween => tween.kill());
        floatTweensRef.current.clear();
      };
    },
    { scope: stageRef, dependencies: [activeCategory] },
  );

  const handleActivate = (id: string, tileEl: HTMLElement | null) => {
    setActiveSkillId(id);
    const tween = floatTweensRef.current.get(id);
    tween?.pause();

    if (
      tileEl &&
      typeof window !== 'undefined' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      gsap.to(tileEl, {
        y: -8,
        rotation: 0,
        scale: 1.07,
        duration: 0.26,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }
  };

  const handleDeactivate = (id: string, tileEl: HTMLElement | null) => {
    setActiveSkillId(prev => (prev === id ? null : prev));
    const tween = floatTweensRef.current.get(id);

    if (
      tileEl &&
      typeof window !== 'undefined' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      gsap.to(tileEl, {
        y: 0,
        scale: 1,
        duration: 0.3,
        ease: 'power2.out',
        overwrite: 'auto',
        onComplete: () => {
          tween?.resume();
        },
      });
    } else {
      tween?.resume();
    }
  };

  return (
    <section className="skills" id="skills">
      <div className="container">
        <div className="section-header-row reveal">
          <div>
            <span className="section-kicker">04 — Skills</span>
            <h2 className="section-title-xl">
              Tech &amp;
              <br />
              Tools.
            </h2>
          </div>
          <p className="section-lead">
            Hover or tap any software icon to inspect my proficiency level — from game
            engines and 3D tools to shaders and interactive web.
          </p>
        </div>

        {/* Category filter bar */}
        <div className="skills-toolbar reveal">
          <div className="skills-filters" role="tablist" aria-label="Filter software by category">
            {CATEGORIES.map(category => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`skills-filter-pill${isActive ? ' is-active' : ''}`}
                  onClick={() => {
                    setActiveCategory(category);
                    setActiveSkillId(null);
                  }}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <span className="skills-count-badge">
            {visibleSkills.length} {visibleSkills.length === 1 ? 'tool' : 'tools'}
          </span>
        </div>

        {/* Interactive floating software icon grid */}
        <div className="skills-icon-stage" ref={stageRef}>
          {visibleSkills.map((skill, idx) => {
            const isActive = activeSkillId === skill.id;
            const isAdvanced = skill.level >= 75;
            const isBroken = Boolean(brokenIcons[skill.id]);

            return (
              <div
                key={skill.id}
                data-skill-id={skill.id}
                className={`skill-icon-item${isActive ? ' is-active' : ''}`}
                style={{ '--float-index': idx } as React.CSSProperties}
                onMouseLeave={e =>
                  handleDeactivate(
                    skill.id,
                    e.currentTarget.querySelector('.skill-icon-tile'),
                  )
                }
              >
                <button
                  type="button"
                  className="skill-icon-tile"
                  aria-label={`${skill.name} — ${skill.level}% (${skill.label})`}
                  aria-expanded={isActive}
                  onMouseEnter={e => handleActivate(skill.id, e.currentTarget)}
                  onFocus={e => handleActivate(skill.id, e.currentTarget)}
                  onBlur={e => handleDeactivate(skill.id, e.currentTarget)}
                  onClick={e => {
                    if (isActive) {
                      handleDeactivate(skill.id, e.currentTarget);
                    } else {
                      handleActivate(skill.id, e.currentTarget);
                    }
                  }}
                >
                  <span className="skill-icon-visual">
                    {!isBroken ? (
                      <img
                        src={skill.icon}
                        alt={skill.name}
                        className="skill-icon-img"
                        loading="lazy"
                        onError={() =>
                          setBrokenIcons(prev => ({ ...prev, [skill.id]: true }))
                        }
                      />
                    ) : (
                      <span className="skill-icon-fallback">{skill.short}</span>
                    )}
                  </span>
                  <span className="skill-icon-dot" aria-hidden="true" />
                </button>

                <span className="skill-icon-name">{skill.name}</span>

                {/* Glassmorphic hover/focus proficiency popover */}
                <div
                  className={`skill-detail-popover${isActive ? ' is-visible' : ''}`}
                  role="tooltip"
                >
                  <div className="skill-popover-head">
                    <div>
                      <span className="skill-popover-cat">{skill.category}</span>
                      <h3 className="skill-popover-title">{skill.name}</h3>
                    </div>
                    <span
                      className={`skill-tier${isAdvanced ? ' skill-tier--advanced' : ''}`}
                    >
                      {skill.label}
                    </span>
                  </div>

                  <div className="skill-popover-meter">
                    <div className="skill-popover-meter-top">
                      <span className="skill-popover-meter-label">Proficiency</span>
                      <span className="skill-percent">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-track" aria-hidden="true">
                      <div
                        className={`skill-bar-fill${isAdvanced ? ' skill-bar-fill--advanced' : ''}`}
                        style={{ width: isActive ? `${skill.level}%` : '0%' }}
                      />
                    </div>
                  </div>

                  <p className="skill-popover-summary">{skill.summary}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile / Touch detail inspector fallback */}
        {selectedSkill && (
          <div className="skill-mobile-inspector" aria-live="polite">
            <div className="skill-popover-head">
              <div>
                <span className="skill-popover-cat">{selectedSkill.category}</span>
                <h3 className="skill-popover-title">{selectedSkill.name}</h3>
              </div>
              <span
                className={`skill-tier${selectedSkill.level >= 75 ? ' skill-tier--advanced' : ''}`}
              >
                {selectedSkill.label} · {selectedSkill.level}%
              </span>
            </div>
            <div className="skill-bar-track" aria-hidden="true">
              <div
                className={`skill-bar-fill${selectedSkill.level >= 75 ? ' skill-bar-fill--advanced' : ''}`}
                style={{ width: `${selectedSkill.level}%` }}
              />
            </div>
            <p className="skill-popover-summary">{selectedSkill.summary}</p>
          </div>
        )}

        {/* Currently Exploring */}
        <div className="skills-exploring reveal">
          <div className="skills-exploring-head">
            <span className="skills-exploring-dot" aria-hidden="true" />
            <span className="skills-exploring-label">Currently Exploring</span>
          </div>
          <div className="skills-exploring-pills">
            {LEARNING.map(item => (
              <span key={item} className="skills-exploring-pill">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
