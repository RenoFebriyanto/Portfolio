import { useState, useEffect } from "react";

const NAV_LEFT = [
  { label: "About",        id: "about"        },
  { label: "Projects",     id: "projects"     },
  { label: "Certificates", id: "certificates" },
  { label: "Skills",       id: "skills"       },
];

const SECTION_IDS = ["hero", "about", "projects", "certificates", "skills", "contact"];

export default function Nav() {
  const [scrolled,   setScrolled]   = useState(false);
  const [currentId,  setCurrentId]  = useState("hero");
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onEnter = (e: Event) => {
      const id = (e as CustomEvent).detail?.id as string;
      setCurrentId(id ?? "hero");
      setScrolled(id !== "hero");
    };
    window.addEventListener("sectionenter", onEnter);
    return () => window.removeEventListener("sectionenter", onEnter);
  }, []);

  const navigateTo = (id: string) => {
    const nav = (window as unknown as Record<string, { goTo?: (i: number) => void }>).PageNav;
    const idx = SECTION_IDS.indexOf(id);
    if (nav?.goTo && idx !== -1) nav.goTo(idx);
    setDrawerOpen(false);
  };

  return (
    <>
      <nav className={`vexo-nav${scrolled ? " scrolled" : ""}`} id="nav">
        {/* Left links */}
        <div className="vexo-nav-left">
          {NAV_LEFT.map(sec => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className={`vexo-nav-link${currentId === sec.id ? " active" : ""}`}
              onClick={e => { e.preventDefault(); navigateTo(sec.id); }}
            >
              {sec.label}
            </a>
          ))}
        </div>

        {/* Center brand logo */}
        <div className="vexo-nav-notch">
          <a
            href="/"
            className="vexo-brand-link"
            aria-label="Home"
            onClick={e => { e.preventDefault(); navigateTo("hero"); }}
          >
            <img
              src="/Assets/icons/logo/favicon.svg"
              alt="Reno Logo"
              className="vexo-brand-logo"
            />
          </a>
        </div>

        {/* Right actions */}
        <div className="vexo-nav-right">
          <div className="vexo-nav-actions">
            <a
              href="#contact"
              className="vexo-nav-cta pill-btn pill-btn--dark"
              onClick={e => { e.preventDefault(); navigateTo("contact"); }}
            >
              Contact
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className={`vexo-mobile-toggle${drawerOpen ? " open" : ""}`}
            aria-label="Toggle menu"
            onClick={() => setDrawerOpen(o => !o)}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Mobile drawer overlay */}
      {drawerOpen && (
        <div className="vexo-mobile-drawer" role="dialog" aria-modal="true">
          <div className="vexo-mobile-drawer-links">
            {[...NAV_LEFT, { label: "Contact", id: "contact" }].map(sec => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className={`vexo-mobile-drawer-link${currentId === sec.id ? " active" : ""}`}
                onClick={e => { e.preventDefault(); navigateTo(sec.id); }}
              >
                {sec.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
