import { useRef } from 'react';
import { gsap, useGSAP } from '~/utils/gsap';
import { Hero3D } from '~/components/ui/Hero3D';

interface Props {
  scrollTo: (index: number) => void;
}

export function Hero({ scrollTo }: Props) {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hero-top-block .hero-heading',   { y: 60, opacity: 0, duration: 0.9 }, 0.1)
      .from('.hero-top-block .hero-cta-row',   { y: 30, opacity: 0, duration: 0.7 }, 0.4)
      .from('.hero-centerpiece',               { scale: 0.9, opacity: 0, duration: 1.1, ease: 'power2.out' }, 0.2)
      .from('.hero-bottom-bar',                { y: 24, opacity: 0, duration: 0.7 }, 0.5);
  }, { scope: heroRef });

  return (
    <section className="hero" id="hero" ref={heroRef}>
      <div className="hero-stage">

        {/* Top content block */}
        <div className="hero-top-block">
          <div className="hero-status-badge">
            <span className="hero-status-dot" />
            <span>Open for opportunities</span>
          </div>

          <h1 className="hero-heading">
            I'M RENO<br />
            <span className="hero-heading-outline">FEBRIYANTO.</span>
          </h1>

          <div className="hero-cta-row">
            <button
              className="pill-btn pill-btn--dark"
              onClick={() => scrollTo(2)}
            >
              View Projects →
            </button>
            <button
              className="pill-btn pill-btn--light"
              onClick={() => scrollTo(1)}
            >
              About Me →
            </button>
          </div>
        </div>

        {/* Center 3D sphere */}
        <div className="hero-centerpiece">
          <div className="hero-3d-wrap">
            <Hero3D />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="hero-bottom-bar">
          <div className="hero-meta-left">
            <div className="hero-avatar-stack">
              <div className="hero-avatar-item">
                <img
                  src="/Assets/images/Me1.jpeg"
                  alt="Reno Febriyanto"
                  onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
              </div>
            </div>
            <p className="hero-blurb">
              Building immersive experiences at the intersection of<br />
              game tech, real-time 3D, and interactive web.
            </p>
          </div>

          <a
            href="#projects"
            className="hero-reel-card"
            onClick={e => { e.preventDefault(); scrollTo(2); }}
          >
            <img
              className="hero-reel-img"
              src="/Assets/images/WataswaraProject.jpeg"
              alt="Latest work"
              onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
            />
            <div className="hero-reel-play">▶</div>
            <span className="hero-reel-label">Latest Work</span>
          </a>
        </div>

      </div>
    </section>
  );
}
