import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '~/utils/gsap';

interface VelouraDesign {
  id: number;
  title: string;
  category: string;
  spec: string;
  description: string;
  imageUrl?: string;
  pdfUrl?: string;
  assetUrl: string;
  ctaLabel: string;
}

const VELOURA_DESIGNS: VelouraDesign[] = [
  {
    id: 1,
    title: 'Mercedes-AMG Black Series — Full Cover Pattern',
    category: 'Cutting Pattern · PDF',
    spec: 'Multi-Panel Body & Mirror Pockets',
    description:
      'Complete production cutting template mapped across hood, roof, left/right flanks, rear trim, and mirror pockets with integrated emblem and AMG Black Series placement.',
    pdfUrl: '/Assets/project/design/veloura/amg-black-series-pattern.pdf',
    assetUrl: '/Assets/project/design/veloura/amg-black-series-pattern.pdf',
    ctaLabel: 'Open Pattern PDF',
  },
  {
    id: 2,
    title: 'AMG Black Series — Panel Graphic',
    category: 'Print Graphic · Vector',
    spec: 'Roof & Rear Transfer Print',
    description:
      'Sharp high-contrast AMG Black Series typographic graphic prepared for clean fabric transfer printing across the center roof and rear cover panels.',
    imageUrl: '/Assets/project/design/veloura/amg-black-series-logo.png',
    assetUrl: '/Assets/project/design/veloura/amg-black-series-logo.png',
    ctaLabel: 'View Full Graphic',
  },
  {
    id: 3,
    title: 'Mercedes-Benz Emblem — Front Crest',
    category: 'Emblem Graphic · Print',
    spec: 'Front Bumper Centerline',
    description:
      'Precision monochrome three-pointed star emblem calibrated for the front bumper panel of the custom Veloura protective car cover.',
    imageUrl: '/Assets/project/design/veloura/mercedes-star-logo.png',
    assetUrl: '/Assets/project/design/veloura/mercedes-star-logo.png',
    ctaLabel: 'View Full Graphic',
  },
];

const VELOURA_CHIPS = [
  'Automotive Patterning',
  'Panel Cut Layout',
  'Print-Ready Graphics',
  'Decal Placement',
  'Client Production',
];

const VELOURA_META = [
  { label: 'Client',      value: 'Veloura Car Cover'            },
  { label: 'Category',    value: 'Pattern & Print Design'       },
  { label: 'Deliverable', value: 'Cutting Pattern & Decals'     },
  { label: 'Vehicle',     value: 'Mercedes-AMG Black Series'    },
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
        {/* Section 01: Veloura Cover Overview */}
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
                Custom automotive cover pattern &amp; print-ready graphic design created for
                Veloura production and client delivery.
              </p>
            </div>

            <div className="veloura-overview-grid">
              <div className="veloura-overview-left">
                <div className="veloura-copy-stack">
                  <p className="veloura-copy">
                    <strong>Veloura</strong> is a custom automotive car cover project focused on
                    tailored vehicle protection with clean, manufacturer-inspired branding. Each
                    cover is engineered from vehicle-specific body panels so the fit, seams, and
                    mirror pockets align accurately with the car&apos;s silhouette.
                  </p>
                  <p className="veloura-copy">
                    In this project, I designed the <strong>full cutting pattern layout</strong>{' '}
                    and <strong>print-ready vector graphics</strong> — structuring the hood, roof,
                    side flanks, rear trim, and emblem placements into production files ready to be
                    manufactured and delivered directly to the client.
                  </p>
                </div>

                <div className="about-capabilities">
                  {VELOURA_CHIPS.map(chip => (
                    <span key={chip} className="about-cap-pill">
                      {chip}
                    </span>
                  ))}
                </div>

                <div className="about-stats-row">
                  <div className="stat-block">
                    <div className="stat-num">
                      03<span className="stat-accent">+</span>
                    </div>
                    <div className="stat-label">Production Assets</div>
                  </div>
                  <div className="stat-block">
                    <div className="stat-num">
                      07<span className="stat-accent">x</span>
                    </div>
                    <div className="stat-label">Cut Panels</div>
                  </div>
                  <div className="stat-block">
                    <div className="stat-num">
                      100<span className="stat-accent">%</span>
                    </div>
                    <div className="stat-label">Print Ready</div>
                  </div>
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

        {/* Section 02: Selected Designs (Horizontal Scroll-Stop Slideshow) */}
        <section
          className={`veloura-designs${isScrollable ? ' veloura-designs--pinned' : ''}`}
          id="veloura-designs"
          ref={designsSectionRef}
        >
          <div className="container">
            <div className="section-header-row">
              <div>
                <span className="section-kicker">02 — Selected Designs</span>
                <h2 className="section-title-xl">
                  Pattern &amp;<br />Graphics.
                </h2>
              </div>
              <div className="veloura-designs-header-right">
                <p className="section-lead">
                  {VELOURA_DESIGNS.length} production designs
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
            <div className="veloura-track" ref={trackRef}>
              {VELOURA_DESIGNS.map((item, idx) => {
                const num = String(idx + 1).padStart(2, '0');
                return (
                  <article key={item.id} className="veloura-design-card">
                    <div className="veloura-design-media">
                      <span className="veloura-design-num">{num}</span>
                      {item.pdfUrl ? (
                        <iframe
                          src={`${item.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
                          title={item.title}
                          className="veloura-design-pdf"
                          loading="lazy"
                        />
                      ) : item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="veloura-design-img"
                          loading="lazy"
                          draggable={false}
                        />
                      ) : null}
                    </div>

                    <div className="veloura-design-body">
                      <div className="veloura-design-meta">
                        <span>{item.category}</span>
                        <span>{item.spec}</span>
                      </div>

                      <h3 className="veloura-design-title">{item.title}</h3>
                      <p className="veloura-design-desc">{item.description}</p>

                      <div className="veloura-design-footer">
                        <a
                          href={item.assetUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="veloura-design-link"
                        >
                          {item.ctaLabel}{' '}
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
