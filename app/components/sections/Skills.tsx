const SKILLS_DATA = [
  {
    key: 'game', icon: '/Assets/icons/TechGame.png', title: 'Game Dev',
    skills: [
      { name: 'Unity',          level: 85, label: 'Advanced'     },
      { name: 'C#',             level: 80, label: 'Advanced'     },
      { name: 'Visual Effects', level: 60, label: 'Intermediate' },
      { name: 'Shader Graph',   level: 40, label: 'Beginner'     },
    ],
  },
  {
    key: 'art', icon: '/Assets/icons/Tech3D.png', title: '3D & Art',
    skills: [
      { name: 'Blender',           level: 78, label: 'Advanced'     },
      { name: 'Substance Painter', level: 62, label: 'Intermediate' },
      { name: 'Aseprite',          level: 72, label: 'Intermediate' },
    ],
  },
  {
    key: 'code', icon: '/Assets/icons/TechCode.png', title: 'Code & Web',
    skills: [
      { name: 'JavaScript', level: 58, label: 'Advanced'     },
      { name: 'HTML / CSS', level: 85, label: 'Advanced'     },
      { name: 'Three.js',   level: 60, label: 'Intermediate' },
      { name: 'GLSL',       level: 55, label: 'Intermediate' },
      { name: 'GSAP',       level: 65, label: 'Intermediate' },
    ],
  },
  {
    key: 'tools', icon: '/Assets/icons/TechTools.png', title: 'Tools',
    skills: [
      { name: 'Git / GitHub', level: 80, label: 'Intermediate' },
      { name: 'Figma',        level: 66, label: 'Intermediate' },
      { name: 'VS Code',      level: 90, label: 'Advanced'     },
    ],
  },
];

const LEARNING = ['Unreal Engine 5', 'Visual Effects', '3D Animation'];

export function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="container">

        <div className="section-header-row reveal">
          <div>
            <span className="section-kicker">04 — Skills</span>
            <h2 className="section-title-xl">Tech &amp;<br />Tools.</h2>
          </div>
          <p className="section-lead">
            The tools and technologies I work with — from game engines and 3D software
            to shaders and interactive web.
          </p>
        </div>

        {/* Skills bento grid */}
        <div className="skills-grid">
          {SKILLS_DATA.map((group, i) => {
            const indexNum = String(i + 1).padStart(2, '0');
            return (
              <div
                key={group.key}
                className={`skill-group reveal reveal-delay-${Math.min(i + 1, 4)}`}
              >
                <div className="skill-group-head">
                  <div className="skill-group-brand">
                    <div className="skill-group-icon">
                      <img
                        src={group.icon}
                        alt={group.title}
                        className="skill-group-icon-img"
                        onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
                      />
                    </div>
                    <div className="skill-group-titles">
                      <span className="skill-group-index">{indexNum}</span>
                      <span className="skill-group-title">{group.title}</span>
                    </div>
                  </div>
                  <span className="skill-group-count">{group.skills.length} tools</span>
                </div>

                <div className="skill-rows">
                  {group.skills.map(skill => {
                    const isAdvanced = skill.level >= 75;
                    return (
                      <div key={skill.name} className="skill-row">
                        <div className="skill-row-top">
                          <span className="skill-name">{skill.name}</span>
                          <div className="skill-row-meta">
                            <span className="skill-percent">{skill.level}%</span>
                            <span className={`skill-tier${isAdvanced ? ' skill-tier--advanced' : ''}`}>
                              {skill.label}
                            </span>
                          </div>
                        </div>
                        <div className="skill-bar-track" aria-hidden="true">
                          <div
                            className={`skill-bar-fill${isAdvanced ? ' skill-bar-fill--advanced' : ''}`}
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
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
              <span key={item} className="skills-exploring-pill">{item}</span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
