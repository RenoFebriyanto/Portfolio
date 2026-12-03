import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '~/utils/gsap';

interface VelouraDecal {
  name: string;
  src: string;
}

interface VelouraDesign {
  id: number;
  title: string;
  category: string;
  spec: string;
  description: string;
  pdfUrl: string;
  decals: VelouraDecal[];
}

/* ============================================================
   VELOURA DESIGNS — 1 card per car cover design.
   Tambahkan design mobil baru di sini; jika > 1 dan melebihi
   lebar layar, horizontal scroll-stop aktif otomatis.
   ============================================================ */
const VELOURA_DESIGNS: VelouraDesign[] = [
  {
    id: 1,
    title: 'Mercedes-AMG Black Series',
    category: 'Custom Cover Pattern · Production',
    spec: 'Full Body + Mirror Pockets',
    description:
      'Complete car cover cutting pattern engineered for the Mercedes-AMG Black Series — mapping hood, roof, left and right body flanks, rear trim, and mirror pockets with integrated Mercedes-Benz star and AMG Black Series decal placements ready for print and production.',
    pdfUrl: '/Assets/project/design/veloura/amg-black-series-pattern.pdf',
    decals: [
      {
        name: 'AMG Black Series',
        src: '/Assets/project/design/veloura/amg-black-series-logo.png',
      },
      {
        name: 'Mercedes-Benz Emblem',
        src: '/Assets/project/design/veloura/mercedes-star-logo.png',
      },
    ],
  },
];

const VELOURA_CHIPS = [
  'Automotive Patterning',
  'Panel Cut Layout',
  'Decal & Emblem Placement',
  'Print-Ready Files',
  'Client Production',
];

const VELOURA_META = [
  { label: 'Client',      value: 'Veloura Car Cover'            },
  { label: 'Focus',       value: 'Pattern & Print Design'       },
  { label: 'Deliverable', value: 'Cutting Pattern & Decals'     },
  { label: 'Status',      value: 'Completed · Production Ready' },
];

export function VelouraCoverDetail() {
  const [isScrollable, setIsScrollable] = useState(false);

  const designsSectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = designsSectionRef.current;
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

      const canPin = VELOURA_DESIGNS.length > 1 && distance > 24 && !reducedMotion;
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
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const isSingle = VELOURA_DESIGNS.length <= 1;

  return (
    <div className="veloura-page">
      {/* Top Bar matching main portfolio Nav */}
      <header className="vexo-nav scrolled veloura-nav">
        <div className="vexo-nav-left">
          <a href="/#projects" className="vexo-nav-link veloura-back-link">
            ← Back to Portfolio
          </a>
        </div>

        <div className="vexo-nav-notch">
          <a href="/" className="vexo-brand-link" aria-label="Home">
            <img
              src="/Assets/icons/logo/favicon.svg"
              alt="Reno Logo"
              className="vexo-brand-logo"
            />
          </a>
        </div>

        <div className="vexo-nav-right">
          <div className="vexo-nav-actions">
            <button
              type="button"
              className="vexo-nav-link"
              onClick={() => scrollToSection('veloura-overview')}
            >
              Overview
            </button>
            <button
              type="button"
              className="vexo-nav-cta"
              onClick={() => scrollToSection('veloura-designs')}
            >
              Designs
            </button>
          </div>
        </div>
      </header>

      <main className="veloura-main">
        {/* Section 01: What Veloura Is */}
        <section className="veloura-overview" id="veloura-overview">
          <div className="container">
            <div className="section-header-row">
              <div>
                <span className="section-kicker">01 — Veloura Cover</span>
                <h1 className="section-title-xl">
                  Veloura<br />Car Cover.
                </h1>
              </div>
              <p className="section-lead">
                Tailored automotive cover pattern &amp; graphic design produced for Veloura
                and delivered to clients.
              </p>
            </div>

            <div className="veloura-overview-grid">
              <div className="veloura-overview-left">
                <div className="veloura-copy-stack">
                  <p className="veloura-copy">
                    <strong>Veloura</strong> is a custom car cover brand focused on tailored
                    vehicle protection and clean automotive aesthetics. Every cover is built from
                    vehicle-specific body panels so the silhouette, mirror pockets, and seams fit
                    accurately during manufacturing.
                  </p>
                  <p className="veloura-copy">
                    My role in this project is designing the <strong>production cutting patterns</strong>{' '}
                    and <strong>brand decal layouts</strong> — turning each car&apos;s proportions into
                    clean, print-ready files ready to be cut, printed, and delivered to the client.
                  </p>
                </div>

                <div className="about-capabilities">
                  {VELOURA_CHIPS.map(chip => (
                    <span key={chip} className="about-cap-pill">
                      {chip}
                    </span>
                  ))}
                </div>
              </div>

              <aside className="about-card veloura-spec-card">
                <div className="veloura-spec-preview">
                  <img
                    src="/Assets/project/design/veloura/veloura-cover-preview.svg"
                    alt="Veloura Car Cover Pattern Preview"
                    draggable={false}
                  />
                </div>
                <div className="about-meta-list">
                  {VELOURA_META.map(row => (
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

        {/* Section 02: Designs Created (Horizontal Scroll-Stop when > 1 design) */}
        <section
          className={`veloura-designs${isScrollable ? ' veloura-designs--pinned' : ''}`}
          id="veloura-designs"
          ref={designsSectionRef}
        >
          <div className="container">
            <div className="section-header-row">
              <div>
                <span className="section-kicker">02 — Designs Created</span>
                <h2 className="section-title-xl">
                  Cover<br />Designs.
                </h2>
              </div>
              <div className="veloura-designs-header-right">
                <p className="section-lead">
                  {VELOURA_DESIGNS.length} {VELOURA_DESIGNS.length === 1 ? 'design' : 'designs'}
                  {isScrollable ? ' — scroll down to slide.' : '.'}
                </p>
                {isScrollable && (
                  <div className="veloura-progress-track" aria-hidden="true">
                    <div className="veloura-progress-fill" ref={progressRef} />
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="veloura-viewport" ref={viewportRef}>
            <div
              className={`veloura-track${isSingle ? ' veloura-track--single' : ''}`}
              ref={trackRef}
            >
              {VELOURA_DESIGNS.map((item, idx) => {
                const num = String(idx + 1).padStart(2, '0');
                return (
                  <article key={item.id} className="veloura-design-card">
                    <div className="veloura-design-media">
                      <span className="veloura-design-num">{num}</span>
                      <iframe
                        src={`${item.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
                        title={item.title}
                        className="veloura-design-pdf"
                        loading="lazy"
                      />
                    </div>

                    <div className="veloura-design-body">
                      <div className="veloura-design-meta">
                        <span>{item.category}</span>
                        <span>{item.spec}</span>
                      </div>

                      <h3 className="veloura-design-title">{item.title}</h3>
                      <p className="veloura-design-desc">{item.description}</p>

                      {item.decals.length > 0 && (
                        <div className="veloura-decal-strip">
                          <span className="veloura-decal-label">Integrated Decals</span>
                          <div className="veloura-decal-list">
                            {item.decals.map(decal => (
                              <a
                                key={decal.name}
                                href={decal.src}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="veloura-decal-chip"
                                title={`View ${decal.name}`}
                              >
                                <img
                                  src={decal.src}
                                  alt={decal.name}
                                  className="veloura-decal-thumb"
                                  draggable={false}
                                />
                                <span>{decal.name}</span>
                              </a>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="veloura-design-footer">
                        <a
                          href={item.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="veloura-design-link"
                        >
                          Open Pattern PDF{' '}
                          <span className="veloura-design-arrow" aria-hidden="true">
                            →
                          </span>
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Footer matching main portfolio */}
        <footer className="veloura-footer">
          <div className="container">
            <div className="footer-bottom veloura-footer-bottom">
              <a href="/#projects" className="veloura-footer-link">
                ← Back to Selected Work
              </a>
              <span>Veloura Car Cover · Client Design</span>
              <button
                type="button"
                className="footer-back-top"
                onClick={() => scrollToSection('veloura-overview')}
              >
                ↑ Back to top
              </button>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
