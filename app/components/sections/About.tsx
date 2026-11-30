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
  photo: 'Assets/images/Me1.jpeg',
  bio: [
    `I'm <strong>Reno Febri</strong> — a Game Tech creator and 3D artist based in Indonesia.
     I work at the intersection of real-time rendering, game systems, and interactive web,
     building things that are both technically solid and visually striking.`,
    `My workflow spans from <strong>concept and 3D modeling in Blender</strong> to
     <strong>game logic and visual effects programming</strong>, through to polished interactive
     web experiences. I care deeply about craft — every project is an opportunity to
     push the boundary between technology and art.`,
  ],
  chips: [
    'Game Development', '3D Modeling & Art', 'Shader Graph',
    'Interactive Web', '2D Art & UI Design', 'Visual Effects Graph',
  ],
  meta: [
    { label: 'Based in', value: 'Indonesia'      },
    { label: 'Focus',    value: 'Game Tech / 3D' },
    { label: 'Engine',   value: 'Unity'           },
    { label: '3D Tool',  value: 'Blender'         },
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
            <h2 className="section-title-xl">Reno<br />Febriyanto.</h2>
          </div>
          <p className="section-lead">
            Game Tech creator & 3D artist building immersive real-time experiences
            at the intersection of technology and art.
          </p>
        </div>

        <div className="about-grid">
          {/* Left column: bio + chips + stats */}
          <div className="about-left">
            <div className="about-bio-stack">
              {ABOUT.bio.map((text, i) => (
                <p key={i} className="about-bio reveal" dangerouslySetInnerHTML={{ __html: text }} />
              ))}
            </div>

            <div className="about-capabilities reveal">
              {ABOUT.chips.map(chip => (
                <span key={chip} className="about-cap-pill">{chip}</span>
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

          {/* Right card: photo + meta */}
          <div className="about-card reveal">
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
              <div className="about-meta-row">
                <span className="about-meta-key">Status</span>
                <span className="about-meta-val about-meta-available">
                  <span className="about-status-dot" /> Open for work
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
