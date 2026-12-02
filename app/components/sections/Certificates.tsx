import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '~/utils/gsap';
import { certificates as CERTIFICATES } from '~/data/certificates';

export function Certificates() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [isScrollable, setIsScrollable] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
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

      const canPin = CERTIFICATES.length > 1 && distance > 24 && !reducedMotion;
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

  const isSingle = CERTIFICATES.length <= 1;

  return (
    <section
      className={`certificates${isScrollable ? ' certificates--pinned' : ''}`}
      id="certificates"
      ref={sectionRef}
    >
      <div className="container">
        <div className="section-header-row reveal">
          <div>
            <span className="section-kicker">03 — Certificates</span>
            <h2 className="section-title-xl">Honors &amp;<br />Certs.</h2>
          </div>
          <div className="certificates-header-right">
            <p className="section-lead">
              {CERTIFICATES.length} {CERTIFICATES.length === 1 ? 'certificate' : 'certificates'}
              {isScrollable ? ' — scroll down to browse horizontally.' : '.'}
            </p>
            {isScrollable && (
              <div className="certificates-progress-track" aria-hidden="true">
                <div className="certificates-progress-fill" ref={progressRef} />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Full-bleed horizontal viewport (unbounded left-to-right screen flow) */}
      <div className="certificates-viewport" ref={viewportRef}>
        <div
          className={`certificates-track${isSingle ? ' certificates-track--single' : ''}`}
          ref={trackRef}
        >
          {CERTIFICATES.map((cert, index) => {
            const num = String(index + 1).padStart(2, '0');
            return (
              <article key={cert.id} className="certificate-card reveal">
                <div className="certificate-media">
                  <span className="certificate-num">{num}</span>
                  {cert.previewImage ? (
                    <img
                      src={cert.previewImage}
                      alt={cert.title}
                      className="certificate-img"
                      loading="lazy"
                      draggable={false}
                    />
                  ) : cert.pdfUrl ? (
                    <iframe
                      src={`${cert.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
                      title={cert.title}
                      className="certificate-pdf-frame"
                      loading="lazy"
                    />
                  ) : null}
                </div>

                <div className="certificate-body">
                  <div className="certificate-meta">
                    <span className="certificate-category">{cert.category}</span>
                    <span className="certificate-date">{cert.date}</span>
                  </div>

                  <h3 className="certificate-title">{cert.title}</h3>
                  <p className="certificate-issuer">Issued by {cert.issuer}</p>
                  <p className="certificate-desc">{cert.description}</p>

                  {cert.credentialId && (
                    <span className="certificate-id">ID: {cert.credentialId}</span>
                  )}

                  {cert.pdfUrl && (
                    <div className="certificate-footer">
                      <a
                        href={cert.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="certificate-link"
                      >
                        View Certificate <span className="certificate-link-arrow" aria-hidden="true">→</span>
                      </a>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
