import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '~/utils/gsap';

interface VelouraAsset {
  name: string;
  type: 'pdf' | 'image' | 'logo';
  url: string;
  thumb?: string;
}

interface VelouraDesign {
  id: number;
  title: string;
  category: string;
  spec: string;
  description: string;
  /** Image hasil produksi cover mobil */
  productionImage: string;
  /** Integrated decals & production files (PDF, logo, image, dll.) */
  assets: VelouraAsset[];
}

/* ============================================================
   VELOURA DESIGNS — 1 card per car cover design.
   Ganti `productionImage` dengan foto hasil produksi tiap project,
   dan isi `assets` dengan file PDF pattern, logo, atau image decal.
   Jika > 1 design & melebihi layar, horizontal scroll-stop aktif otomatis.
   ============================================================ */
const VELOURA_DESIGNS: VelouraDesign[] = [
  {
    id: 1,
    title: 'Mercedes-AMG Black Series',
    category: 'Custom Cover · Production',
    spec: 'Full Body + Mirror Pockets',
    description:
      'Complete custom car cover pattern & production decals tailored for the Mercedes-AMG Black Series — engineered for accurate panel cutting, seam alignment, and client-ready print output.',
    productionImage: '/Assets/project/design/veloura/veloura-cover-preview.svg',
    assets: [
      {
        name: 'Pattern Cut (PDF)',
        type: 'pdf',
        url: '/Assets/project/design/veloura/amg-black-series-pattern.pdf',
      },
      {
        name: 'AMG Black Series',
        type: 'logo',
        url: '/Assets/project/design/veloura/amg-black-series-logo.png',
        thumb: '/Assets/project/design/veloura/amg-black-series-logo.png',
      },
      {
        name: 'Mercedes-Benz Emblem',
        type: 'logo',
        url: '/Assets/project/design/veloura/mercedes-star-logo.png',
        thumb: '/Assets/project/design/veloura/mercedes-star-logo.png',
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

  const pageRef = useRef<HTMLDivElement>(null);
  const designsSectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  // Horizontal scroll-stop for Section 02 (active when > 1 design overflows)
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

  // Replayable GSAP choreography & 3D hover tilt matching homepage
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    if (reducedMotion) return;

    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      const entries: Array<{
        section: HTMLElement;
        tl: gsap.core.Timeline;
        shown: boolean;
      }> = [];

      const addHeader = (section: HTMLElement, tl: gsap.core.Timeline) => {
        const kicker = section.querySelector<HTMLElement>('.section-kicker');
        const title = section.querySelector<HTMLElement>('.section-title-xl');
        const lead = section.querySelector<HTMLElement>(
          '.section-lead, .veloura-designs-header-right',
        );
        if (kicker) {
          tl.fromTo(kicker, { x: -28, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.55 }, 0);
        }
        if (title) {
          tl.fromTo(
            title,
            { x: -36, y: 14, autoAlpha: 0 },
            { x: 0, y: 0, autoAlpha: 1, duration: 0.72 },
            0.08,
          );
        }
        if (lead) {
          tl.fromTo(lead, { x: 36, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.68 }, 0.14);
        }
      };

      // Section 01: Overview
      const overview = root.querySelector<HTMLElement>('#veloura-overview');
      if (overview) {
        const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out', duration: 0.7 } });
        addHeader(overview, tl);

        const copies = overview.querySelectorAll<HTMLElement>('.veloura-copy');
        const chips = overview.querySelectorAll<HTMLElement>('.about-cap-pill');
        const specCard = overview.querySelector<HTMLElement>('.veloura-spec-card');
        const metaRows = overview.querySelectorAll<HTMLElement>('.about-meta-row');

        if (copies.length) {
          tl.fromTo(
            copies,
            { x: -30, autoAlpha: 0 },
            { x: 0, autoAlpha: 1, duration: 0.65, stagger: 0.12 },
            0.2,
          );
        }
        if (chips.length) {
          tl.fromTo(
            chips,
            { y: 16, scale: 0.9, autoAlpha: 0 },
            { y: 0, scale: 1, autoAlpha: 1, duration: 0.48, stagger: 0.055 },
            0.34,
          );
        }
        if (specCard) {
          tl.fromTo(
            specCard,
            { x: 44, scale: 0.96, autoAlpha: 0 },
            { x: 0, scale: 1, autoAlpha: 1, duration: 0.78 },
            0.22,
          );
        }
        if (metaRows.length) {
          tl.fromTo(
            metaRows,
            { x: 18, autoAlpha: 0 },
            { x: 0, autoAlpha: 1, duration: 0.42, stagger: 0.05 },
            0.42,
          );
        }
        entries.push({ section: overview, tl, shown: false });
      }

      // Section 02: Designs
      const designs = root.querySelector<HTMLElement>('#veloura-designs');
      if (designs) {
        const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out', duration: 0.7 } });
        addHeader(designs, tl);

        const singleCard = designs.querySelector<HTMLElement>(
          '.veloura-track--single .veloura-design-card',
        );
        const decalChips = designs.querySelectorAll<HTMLElement>(
          '.veloura-track--single .veloura-decal-chip',
        );
        if (singleCard) {
          tl.fromTo(
            singleCard,
            { y: 28, scale: 0.96, autoAlpha: 0 },
            { y: 0, scale: 1, autoAlpha: 1, duration: 0.7 },
            0.22,
          );
        }
        if (decalChips.length) {
          tl.fromTo(
            decalChips,
            { y: 12, scale: 0.92, autoAlpha: 0 },
            { y: 0, scale: 1, autoAlpha: 1, duration: 0.45, stagger: 0.06 },
            0.42,
          );
        }
        entries.push({ section: designs, tl, shown: false });
      }

      // Footer
      const footer = root.querySelector<HTMLElement>('.veloura-footer');
      if (footer) {
        const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out', duration: 0.6 } });
        tl.fromTo(footer, { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1 }, 0);
        entries.push({ section: footer, tl, shown: false });
      }

      let rafId = 0;
      const updateVisibility = () => {
        rafId = 0;
        const vh = window.innerHeight || 1;
        entries.forEach(entry => {
          const rect = entry.section.getBoundingClientRect();
          const entering = rect.top <= vh * 0.88 && rect.bottom > vh * 0.08;
          const offScreen = rect.bottom <= 0 || rect.top >= vh;

          if (!entry.shown && entering) {
            entry.shown = true;
            entry.tl.restart();
          } else if (entry.shown && offScreen) {
            entry.shown = false;
            entry.tl.pause(0);
          }
        });
      };

      const onScrollOrResize = () => {
        if (rafId) return;
        rafId = window.requestAnimationFrame(updateVisibility);
      };

      updateVisibility();
      window.addEventListener('scroll', onScrollOrResize, { passive: true });
      window.addEventListener('resize', onScrollOrResize);
      cleanups.push(() => {
        window.removeEventListener('scroll', onScrollOrResize);
        window.removeEventListener('resize', onScrollOrResize);
        if (rafId) window.cancelAnimationFrame(rafId);
      });
    }, pageRef);

    // Subtle 3D spatial tilt on hover (desktop only)
    if (!isCoarsePointer) {
      root.querySelectorAll<HTMLElement>('.veloura-spec-card, .veloura-design-card').forEach(card => {
        const rx = gsap.quickTo(card, 'rotationX', { duration: 0.35, ease: 'power3.out' });
        const ry = gsap.quickTo(card, 'rotationY', { duration: 0.35, ease: 'power3.out' });

        const onEnter = () => {
          card.style.willChange = 'transform';
          gsap.set(card, { transformPerspective: 900 });
        };
        const onMove = (e: PointerEvent) => {
          if (e.pointerType === 'touch') return;
          const rect = card.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          rx(-ny * 5);
          ry(nx * 5);
        };
        const onLeave = () => {
          rx(0);
          ry(0);
          window.setTimeout(() => { card.style.willChange = 'auto'; }, 350);
        };

        card.addEventListener('pointerenter', onEnter);
        card.addEventListener('pointermove', onMove);
        card.addEventListener('pointerleave', onLeave);
        cleanups.push(() => {
          card.removeEventListener('pointerenter', onEnter);
          card.removeEventListener('pointermove', onMove);
          card.removeEventListener('pointerleave', onLeave);
        });
      });
    }

    return () => {
      ctx.revert();
      cleanups.forEach(fn => fn());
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
    <div className="veloura-page" ref={pageRef}>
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
                      <img
                        src={item.productionImage}
                        alt={`${item.title} production preview`}
                        className="veloura-design-prod-img"
                        loading="lazy"
                        draggable={false}
                      />
                    </div>

                    <div className="veloura-design-body">
                      <div className="veloura-design-meta">
                        <span>{item.category}</span>
                        <span>{item.spec}</span>
                      </div>

                      <h3 className="veloura-design-title">{item.title}</h3>
                      <p className="veloura-design-desc">{item.description}</p>

                      {item.assets.length > 0 && (
                        <div className="veloura-decal-strip">
                          <span className="veloura-decal-label">Integrated Decals &amp; Files</span>
                          <div className="veloura-decal-list">
                            {item.assets.map(asset => (
                              <a
                                key={asset.name}
                                href={asset.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="veloura-decal-chip"
                                title={`Open ${asset.name}`}
                              >
                                {asset.thumb ? (
                                  <img
                                    src={asset.thumb}
                                    alt={asset.name}
                                    className="veloura-decal-thumb"
                                    draggable={false}
                                  />
                                ) : (
                                  <span className="veloura-decal-badge">
                                    {asset.type.toUpperCase()}
                                  </span>
                                )}
                                <span>{asset.name}</span>
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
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
