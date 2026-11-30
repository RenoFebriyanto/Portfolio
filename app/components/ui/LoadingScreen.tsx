import { useEffect, useRef, useState } from 'react';

/**
 * Loading screen with 3-phase SVG draw animation:
 *  Phase 1 – Stroke paths draw themselves (outline appears)
 *  Phase 2 – White fill wipes top→bottom inside the logo
 *  Phase 3 – Full logo solid, screen fades out revealing Hero
 */
export function LoadingScreen() {
  const overlayRef  = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'draw' | 'fill' | 'done' | 'hidden'>('draw');

  useEffect(() => {
    // Skip on reduced motion – just hide instantly
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('hidden');
      document.body.style.overflow = '';
      return;
    }

    // Prevent scroll while loading
    document.body.style.overflow = 'hidden';

    // Phase 1→2: stroke draw (CSS handles 1.2s), then trigger fill
    const t1 = window.setTimeout(() => setPhase('fill'),  1300);
    // Phase 2→3: fill wipe (CSS 0.8s), then logo solid
    const t2 = window.setTimeout(() => setPhase('done'),  2200);
    // Phase 3→hidden: overlay fades out (CSS 0.6s)
    const t3 = window.setTimeout(() => {
      setPhase('hidden');
      document.body.style.overflow = '';
    }, 3000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      document.body.style.overflow = '';
    };
  }, []);

  if (phase === 'hidden') return null;

  return (
    <div
      ref={overlayRef}
      className={`loader-overlay loader-overlay--${phase}`}
      aria-hidden="true"
    >
      <div className="loader-logo-wrap">
        {/* ── SVG: outline stroke paths (Phase 1) ── */}
        <svg
          className="loader-svg loader-svg--stroke"
          viewBox="10.5 9.3 28 29.2"
          xmlns="http://www.w3.org/2000/svg"
          overflow="hidden"
          aria-hidden="true"
        >
          <defs>
            <clipPath id="loader-stroke-clip">
              <rect x="10.5" y="9.3" width="28" height="29.2" />
            </clipPath>
          </defs>
          <g clipPath="url(#loader-stroke-clip)">
            {/* I-bar left column */}
            <path
              className="loader-path loader-path--1"
              d="M11 10V24 38H22V24 10H11Z"
              fill="none"
              stroke="rgba(255,255,255,0.9)"
              strokeWidth="0.45"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* R stem + bowl */}
            <path
              className="loader-path loader-path--2"
              d="M25 10V24 38H38c0-6-1-9-6-11 9-3 8-19-7-17Z"
              fill="none"
              stroke="rgba(255,255,255,0.9)"
              strokeWidth="0.45"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>

        {/* ── SVG: solid fill logo (Phase 2+3) ── */}
        <svg
          className="loader-svg loader-svg--fill"
          viewBox="10.5 9.3 28 29.2"
          xmlns="http://www.w3.org/2000/svg"
          overflow="hidden"
          aria-hidden="true"
        >
          {/* I */}
          <path
            d="M11 10V24 38H22V24 10H11Z"
            fill="#FFFFFF"
          />
          {/* R */}
          <path
            d="M25 10V24 38H38c0-6-1-9-6-11 9-3 8-19-7-17Z"
            fill="#FFFFFF"
          />
        </svg>

        {/* Phase 2 – animated wipe overlay (top→bottom white fill) */}
        <div className="loader-wipe" aria-hidden="true" />
      </div>

      {/* Percentage / progress dots (subtle) */}
      <div className="loader-dots" aria-hidden="true">
        <span className="loader-dot loader-dot--1" />
        <span className="loader-dot loader-dot--2" />
        <span className="loader-dot loader-dot--3" />
      </div>
    </div>
  );
}
