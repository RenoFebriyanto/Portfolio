import { useRef, useState } from 'react';
import { gsap, useGSAP } from '~/utils/gsap';

interface SoftwareSkill {
  id: string;
  name: string;
  short: string;
  category: 'Game Dev' | '3D & Art' | 'Code & Web' | 'Tools';
  icon: string;
  level: number;
  label: 'Beginner' | 'Intermediate' | 'Advanced';
  summary: string;
}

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

// Organic Lissajous drift presets per icon so they wander smoothly in all directions
const DRIFT_PRESETS = [
  { x: 16, y: -14, rot: 4, dx: 4.1, dy: 3.3 },
  { x: -18, y: 12, rot: -5, dx: 3.6, dy: 4.4 },
  { x: 14, y: 16, rot: 3.5, dx: 4.5, dy: 3.1 },
  { x: -14, y: -16, rot: -4, dx: 3.8, dy: 3.9 },
  { x: 20, y: -10, rot: 5, dx: 4.8, dy: 3.5 },
];

export function Skills() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [brokenIcons, setBrokenIcons] = useState<Record<string, boolean>>({});

  const constellationRef = useRef<HTMLDivElement>(null);
  const driftTweensRef = useRef<Map<string, gsap.core.Tween[]>>(new Map());

  useGSAP(
    () => {
      const container = constellationRef.current;
      if (!container) return;

      driftTweensRef.current.forEach(list => list.forEach(t => t.kill()));
      driftTweensRef.current.clear();

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReducedMotion) return;

      const items = Array.from(container.querySelectorAll<HTMLElement>('.skill-icon-item'));

      items.forEach((item, idx) => {
        const driftEl = item.querySelector<HTMLElement>('.skill-icon-drift');
        const id = item.dataset.skillId;
        if (!driftEl || !id) return;

        const preset = DRIFT_PRESETS[idx % DRIFT_PRESETS.length];
        const phaseDelay = (idx % 7) * 0.28;

        // Start from an organic offset so icons don't move in lockstep
        gsap.set(driftEl, {
          x: -preset.x * 0.4,
          y: -preset.y * 0.4,
          rotation: -preset.rot * 0.3,
        });

        const tweenX = gsap.to(driftEl, {
          x: preset.x,
          duration: preset.dx,
          delay: phaseDelay,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        const tweenY = gsap.to(driftEl, {
          y: preset.y,
          rotation: preset.rot,
          duration: preset.dy,
          delay: phaseDelay * 0.7,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        driftTweensRef.current.set(id, [tweenX, tweenY]);
      });

      return () => {
        driftTweensRef.current.forEach(list => list.forEach(t => t.kill()));
        driftTweensRef.current.clear();
      };
    },
    { scope: constellationRef },
  );

  const handlePauseIcon = (id: string, visualEl: HTMLElement | null) => {
    setHoveredId(id);
    const tweens = driftTweensRef.current.get(id);
    tweens?.forEach(t => t.pause());

    if (
      visualEl &&
      typeof window !== 'undefined' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      gsap.to(visualEl, {
        scale: 1.18,
        y: -4,
        duration: 0.28,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }
  };

  const handleResumeIcon = (id: string, visualEl: HTMLElement | null) => {
    setHoveredId(prev => (prev === id ? null : prev));
    const tweens = driftTweensRef.current.get(id);

    if (
      visualEl &&
      typeof window !== 'undefined' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      gsap.to(visualEl, {
        scale: 1,
        y: 0,
        duration: 0.32,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }
    tweens?.forEach(t => t.resume());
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
            Hover any floating software icon to pause it and see my proficiency — from game
            engines and 3D tools to shaders and interactive web.
          </p>
        </div>

        {/* Borderless, box-free floating constellation */}
        <div className="skills-constellation" ref={constellationRef}>
          {SOFTWARE_SKILLS.map((skill, idx) => {
            const isHovered = hoveredId === skill.id;
            const isAdvanced = skill.level >= 75;
            const isBroken = Boolean(brokenIcons[skill.id]);

            return (
              <div
                key={skill.id}
                data-skill-id={skill.id}
                className={`skill-icon-item${isHovered ? ' is-hovered' : ''}`}
                style={{ '--stagger-y': `${(idx % 3) * 10}px` } as React.CSSProperties}
                onMouseLeave={e =>
                  handleResumeIcon(
                    skill.id,
                    e.currentTarget.querySelector('.skill-icon-visual'),
                  )
                }
              >
                <div className="skill-icon-drift">
                  <button
                    type="button"
                    className="skill-icon-trigger"
                    aria-label={`${skill.name} — ${skill.level}% (${skill.label})`}
                    onMouseEnter={e =>
                      handlePauseIcon(
                        skill.id,
                        e.currentTarget.querySelector('.skill-icon-visual'),
                      )
                    }
                    onFocus={e =>
                      handlePauseIcon(
                        skill.id,
                        e.currentTarget.querySelector('.skill-icon-visual'),
                      )
                    }
                    onBlur={e =>
                      handleResumeIcon(
                        skill.id,
                        e.currentTarget.querySelector('.skill-icon-visual'),
                      )
                    }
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
                    <span className="skill-icon-name">{skill.name}</span>
                  </button>

                  {/* Modern floating glassmorphic proficiency readout */}
                  <div
                    className={`skill-detail-popover${isHovered ? ' is-visible' : ''}`}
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
                          style={{ width: isHovered ? `${skill.level}%` : '0%' }}
                        />
                      </div>
                    </div>

                    <p className="skill-popover-summary">{skill.summary}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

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
