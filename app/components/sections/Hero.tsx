import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from '~/utils/gsap';
import { Hero3D } from '~/components/ui/Hero3D';

interface Props {
  scrollTo: (index: number) => void;
}

const ROLES = ['Game Developer', '3D Artist', 'Designer', '2D Artist', 'Programmer'];

export function Hero({ scrollTo }: Props) {
  const heroRef = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const interval = window.setInterval(() => {
      setRoleIndex(index => (index + 1) % ROLES.length);
    }, 2600);

    return () => window.clearInterval(interval);
  }, []);

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hero-top-block .hero-heading',   { y: 48, opacity: 0, duration: 0.85 }, 0.1)
      .from('.hero-top-block .hero-role',      { y: 20, opacity: 0, duration: 0.65 }, 0.25)
      .from('.hero-top-block .hero-cta-row',   { y: 24, opacity: 0, duration: 0.65 }, 0.35)
      .from('.hero-centerpiece',               { scale: 0.9, opacity: 0, duration: 1.0, ease: 'power2.out' }, 0.2)
      .from('.hero-bottom-bar',                { y: 20, opacity: 0, duration: 0.65 }, 0.45);
  }, { scope: heroRef });

  return (
    <section className="hero" id="hero" ref={heroRef}>
      <div className="hero-stage">

        {/* Top content block */}
        <div className="hero-top-block">
          <h1 className="hero-heading">
            I&apos;M RENO<br />
            <span className="hero-heading-outline">FEBRIYANTO.</span>
          </h1>

          <p className="hero-role" aria-label={`I'm a ${ROLES[roleIndex]}`}>
            I&apos;m a <span key={ROLES[roleIndex]} className="hero-role-word">{ROLES[roleIndex]}</span>
          </p>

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
