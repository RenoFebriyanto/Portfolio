import { useEffect, useRef, useState } from 'react';

/**
 * Loading screen – 3-phase SVG logo reveal:
 *  1. "draw"  → outline strokes draw themselves
 *  2. "fill"  → white colour wipes top→bottom inside the logo shape
 *  3. "done"  → full white logo, overlay fades out → hero visible
 */
export function LoadingScreen() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'draw' | 'fill' | 'done' | 'hidden'>('draw');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('hidden');
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const t1 = window.setTimeout(() => setPhase('fill'), 1300);
    const t2 = window.setTimeout(() => setPhase('done'), 2200);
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
        {/* Phase 1 — SVG stroke-draw animation (outline only) */}
        <svg
          className="loader-svg-stroke"
          viewBox="9 8 31 32"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            className="loader-draw loader-draw--left"
            d="M11 10V24 38H22V24 10H11Z"
            fill="none"
            stroke="rgba(255,255,255,0.88)"
            strokeWidth="0.45"
            strokeLinejoin="miter"
          />
          <path
            className="loader-draw loader-draw--right"
            d="M25 10V24 38H38c0-6-1-9-6-11 9-3 8-19-7-17Z"
            fill="none"
            stroke="rgba(255,255,255,0.88)"
            strokeWidth="0.45"
            strokeLinejoin="miter"
          />
        </svg>

        {/* Phase 2+3 — Matching SVG fill wiped top→bottom via CSS mask (no box overlay) */}
        <svg
          className="loader-svg-fill"
          viewBox="9 8 31 32"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M11 10V24 38H22V24 10H11Z"
            fill="#FFFFFF"
          />
          <path
            d="M25 10V24 38H38c0-6-1-9-6-11 9-3 8-19-7-17Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      {/* Loading dots */}
      <div className="loader-dots" aria-hidden="true">
        <span className="loader-dot" />
        <span className="loader-dot" />
        <span className="loader-dot" />
      </div>
    </div>
  );
}
