const startYear  = 2023;
const startMonth = 1;

function resolveYearsActive() {
  const start     = new Date(startYear, startMonth - 1, 1);
  const diffYears = (Date.now() - start.getTime()) / (1000 * 60 * 60 * 24 * 365.25);
  return diffYears.toFixed(1);
}

const ABOUT = {
  name:  'Reno Febri',
  role:  'Game Tech & 3D Creator',
  photo: '/Assets/images/Me1.jpeg',
  capabilities: [
    { num: '01', title: 'Game Systems',     detail: 'Unity, C#, gameplay & AI' },
    { num: '02', title: '3D & Lookdev',     detail: 'Blender modeling, Cycles & PBR' },
    { num: '03', title: 'Shaders & VFX',    detail: 'VFX Graph, Shader Graph & GLSL' },
    { num: '04', title: 'Interactive Web',  detail: 'Three.js, GSAP & UI/UX design' },
  ],
  meta: [
    { label: 'Based in',   value: 'Indonesia'            },
    { label: 'Focus',      value: 'Game Tech / 3D'       },
    { label: 'Engine',     value: 'Unity & Godot'        },
    { label: '3D Suite',   value: 'Blender'              },
    { label: 'Active',     value: 'Since 2023'           },
  ],
  stats: [
    { num: 'YEARS_ACTIVE',  accent: '+', label: 'Years Active' },
    { num: 'PROJECT_COUNT', accent: '+', label: 'Projects'     },
    { num: '5',             accent: '+', label: 'Game Builds'  },
    { num: '∞',             accent: '',  label: 'Ideas Left'   },
  ],
};

function resolveStatNum(num: string): string {
  if (num === 'YEARS_ACTIVE')  return resolveYearsActive();
  if (num === 'PROJECT_COUNT') return '6';
  return num;
}

export function About() {
  return (
    <section className="about" id="about">
      <div className="container">

        <div className="section-header-row reveal">
          <div>
            <span className="section-kicker">01 — About</span>
            <h2 className="section-title-xl">About Me</h2>
          </div>
          <p className="section-lead">
            Game Tech creator &amp; 3D artist building immersive real-time experiences
            at the intersection of technology and art.
          </p>
        </div>

        <div className="about-grid">
          {/* Left column: editorial bio + structured capabilities + stats */}
          <div className="about-left">
            <div className="about-bio-stack">
              <p className="about-bio reveal">
                I&apos;m <strong>Reno Febri</strong> — a Game Tech creator and 3D artist based in Indonesia.
                I work at the intersection of real-time rendering, game systems, and interactive web,
                building things that are both technically solid and visually striking.
              </p>
              <p className="about-bio reveal">
                My workflow spans from <strong>concept and 3D modeling in Blender</strong> to{' '}
                <strong>game logic and visual effects programming</strong>, through to polished interactive
                web experiences. I care deeply about craft — every project is an opportunity to
                push the boundary between technology and art.
              </p>
            </div>

            <div className="about-capabilities-grid reveal">
              {ABOUT.capabilities.map(cap => (
                <div key={cap.num} className="about-cap-item">
                  <span className="about-cap-num">{cap.num}</span>
                  <div className="about-cap-text">
                    <span className="about-cap-title">{cap.title}</span>
                    <span className="about-cap-detail">{cap.detail}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="about-stats-row reveal">
              {ABOUT.stats.map(s => (
                <div key={s.label} className="stat-block">
                  <div className="stat-num">
                    {resolveStatNum(s.num)}
                    {s.accent && <span className="stat-accent">{s.accent}</span>}
                  </div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right card: portrait + editorial index */}
          <aside className="about-card reveal">
            <div className="about-photo-frame">
              <img
                className="about-photo"
                src={ABOUT.photo}
                alt={ABOUT.name}
                draggable={false}
                onError={e => { (e.target as HTMLImageElement).style.opacity = '0.2'; }}
              />
            </div>
            <div className="about-meta-list">
              <div className="about-meta-row about-meta-name-row">
                <span className="about-meta-name">{ABOUT.name}</span>
                <span className="about-meta-role">{ABOUT.role}</span>
              </div>
              {ABOUT.meta.map(row => (
                <div key={row.label} className="about-meta-row">
                  <span className="about-meta-key">{row.label}</span>
                  <span className="about-meta-val">{row.value}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>

      </div>
    </section>
  );
}
