import { useEffect } from 'react';
import { gsap, ScrollTrigger } from '~/utils/gsap';

/**
 * Attaches replayable, multi-directional GSAP choreography to every section.
 * Uses bounding-rect visibility tracking so pinned sections (#projects, #certificates)
 * never reset mid-slideshow and only reset once scrolled completely off-screen.
 */
export function useSectionAnimations() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    const cleanups: Array<() => void> = [];

    if (reducedMotion) {
      document.querySelectorAll<HTMLElement>('.reveal').forEach(el => {
        gsap.set(el, { clearProps: 'all', autoAlpha: 1, x: 0, y: 0, scale: 1 });
        el.classList.add('visible');
      });
      return;
    }

    // Let GSAP own all .reveal transitions without CSS transition interference
    document.querySelectorAll<HTMLElement>('.reveal').forEach(el => {
      el.classList.add('scroll-reveal-driven', 'visible');
    });

    const ctx = gsap.context(() => {
      const sectionEntries: Array<{
        section: HTMLElement;
        tl: gsap.core.Timeline;
        shown: boolean;
      }> = [];

      const bindReplayableSection = (
        sectionSelector: string,
        buildTimeline: (section: HTMLElement, tl: gsap.core.Timeline) => void,
      ) => {
        const section = document.querySelector<HTMLElement>(sectionSelector);
        if (!section) return;

        const tl = gsap.timeline({
          paused: true,
          defaults: { ease: 'power3.out', duration: 0.7 },
        });
        buildTimeline(section, tl);
        sectionEntries.push({ section, tl, shown: false });
      };

      const addHeaderChoreography = (section: HTMLElement, tl: gsap.core.Timeline) => {
        const headerRow = section.querySelector<HTMLElement>('.section-header-row');
        const kicker = section.querySelector<HTMLElement>('.section-kicker');
        const title = section.querySelector<HTMLElement>('.section-title-xl');
        const lead = section.querySelector<HTMLElement>(
          '.section-lead, .projects-header-right, .certificates-header-right',
        );

        if (headerRow) gsap.set(headerRow, { autoAlpha: 1, y: 0, scale: 1 });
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

      // 1. ABOUT — bio & chips from left, stats staggered up, portrait card from right
      bindReplayableSection('#about', (section, tl) => {
        addHeaderChoreography(section, tl);

        const bios = section.querySelectorAll<HTMLElement>('.about-bio');
        const capWrap = section.querySelector<HTMLElement>('.about-capabilities');
        const caps = section.querySelectorAll<HTMLElement>('.about-cap-pill');
        const statsWrap = section.querySelector<HTMLElement>('.about-stats-row');
        const stats = section.querySelectorAll<HTMLElement>('.stat-block');
        const card = section.querySelector<HTMLElement>('.about-card');
        const metaRows = section.querySelectorAll<HTMLElement>('.about-meta-row');

        if (capWrap) gsap.set(capWrap, { autoAlpha: 1, y: 0, scale: 1 });
        if (statsWrap) gsap.set(statsWrap, { autoAlpha: 1, y: 0, scale: 1 });

        if (bios.length) {
          tl.fromTo(
            bios,
            { x: -30, autoAlpha: 0 },
            { x: 0, autoAlpha: 1, duration: 0.65, stagger: 0.12 },
            0.2,
          );
        }
        if (caps.length) {
          tl.fromTo(
            caps,
            { y: 18, scale: 0.9, autoAlpha: 0 },
            { y: 0, scale: 1, autoAlpha: 1, duration: 0.48, stagger: 0.055 },
            0.34,
          );
        }
        if (stats.length) {
          tl.fromTo(
            stats,
            { y: 24, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.55, stagger: 0.08 },
            0.44,
          );
        }
        if (card) {
          tl.fromTo(
            card,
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
      });

      // 2. PROJECTS — header left/right + filter buttons staggered in
      bindReplayableSection('#projects', (section, tl) => {
        addHeaderChoreography(section, tl);

        const filterWrap = section.querySelector<HTMLElement>('.projects-filter');
        const filterBtns = section.querySelectorAll<HTMLElement>('.projects-filter .filter-btn');
        if (filterWrap) gsap.set(filterWrap, { autoAlpha: 1, y: 0, scale: 1 });

        if (filterBtns.length) {
          tl.fromTo(
            filterBtns,
            { y: 16, scale: 0.9, autoAlpha: 0 },
            { y: 0, scale: 1, autoAlpha: 1, duration: 0.45, stagger: 0.055 },
            0.22,
          );
        }
      });

      // 3. CERTIFICATES — header left/right + single card reveal when not pinned
      bindReplayableSection('#certificates', (section, tl) => {
        addHeaderChoreography(section, tl);

        const singleCard = section.querySelector<HTMLElement>(
          '.certificates-track--single .certificate-card',
        );
        if (singleCard) {
          tl.fromTo(
            singleCard,
            { y: 30, scale: 0.96, autoAlpha: 0 },
            { y: 0, scale: 1, autoAlpha: 1, duration: 0.7 },
            0.24,
          );
        }
      });

      // 4. SKILLS — filter toolbar + floating software icon stage + exploring pills
      bindReplayableSection('#skills', (section, tl) => {
        addHeaderChoreography(section, tl);

        const toolbar = section.querySelector<HTMLElement>('.skills-toolbar');
        if (toolbar) {
          tl.fromTo(
            toolbar,
            { y: 18, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.45 },
            0.18,
          );
        }

        const stage = section.querySelector<HTMLElement>('.skills-icon-stage');
        if (stage) {
          tl.fromTo(
            stage,
            { y: 24, scale: 0.98, autoAlpha: 0 },
            { y: 0, scale: 1, autoAlpha: 1, duration: 0.55 },
            0.24,
          );
        }

        const iconItems = section.querySelectorAll<HTMLElement>('.skill-icon-item');
        if (iconItems.length) {
          tl.fromTo(
            iconItems,
            { y: 22, scale: 0.88, autoAlpha: 0 },
            { y: 0, scale: 1, autoAlpha: 1, duration: 0.48, stagger: 0.035, ease: 'power3.out' },
            0.32,
          );
        }

        const exploring = section.querySelector<HTMLElement>('.skills-exploring');
        const pills = section.querySelectorAll<HTMLElement>('.skills-exploring-pill');
        if (exploring) {
          tl.fromTo(
            exploring,
            { y: 24, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.6 },
            0.48,
          );
        }
        if (pills.length) {
          tl.fromTo(
            pills,
            { scale: 0.88, y: 10, autoAlpha: 0 },
            { scale: 1, y: 0, autoAlpha: 1, duration: 0.42, stagger: 0.06 },
            0.58,
          );
        }
      });

      // 5. CONTACT — left info + staggered socials, right form + staggered fields + footer
      bindReplayableSection('#contact', (section, tl) => {
        addHeaderChoreography(section, tl);

        const info = section.querySelector<HTMLElement>('.contact-info');
        const socials = section.querySelectorAll<HTMLElement>('.contact-socials .social-link');
        const formWrap = section.querySelector<HTMLElement>('.contact-form-wrap');
        const formFields = section.querySelectorAll<HTMLElement>(
          '.contact-form .form-group, .contact-form .form-submit',
        );
        const footer = section.querySelector<HTMLElement>('.footer-bottom');

        if (info) {
          tl.fromTo(info, { x: -34, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.68 }, 0.2);
        }
        if (socials.length) {
          tl.fromTo(
            socials,
            { x: -22, autoAlpha: 0 },
            { x: 0, autoAlpha: 1, duration: 0.48, stagger: 0.075 },
            0.32,
          );
        }
        if (formWrap) {
          tl.fromTo(
            formWrap,
            { x: 36, autoAlpha: 0 },
            { x: 0, autoAlpha: 1, duration: 0.72 },
            0.22,
          );
        }
        if (formFields.length) {
          tl.fromTo(
            formFields,
            { y: 16, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.45, stagger: 0.06 },
            0.36,
          );
        }
        if (footer) {
          tl.fromTo(
            footer,
            { y: 18, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.55 },
            0.52,
          );
        }
      });

      // Evaluate section visibility directly via bounding rects so pinned sections
      // (#projects, #certificates) never reset while still visible on screen.
      let rafId = 0;
      const updateSectionVisibility = () => {
        rafId = 0;
        const vh = window.innerHeight || 1;
        sectionEntries.forEach(entry => {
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
        rafId = window.requestAnimationFrame(updateSectionVisibility);
      };

      updateSectionVisibility();
      window.addEventListener('scroll', onScrollOrResize, { passive: true });
      window.addEventListener('resize', onScrollOrResize);
      cleanups.push(() => {
        window.removeEventListener('scroll', onScrollOrResize);
        window.removeEventListener('resize', onScrollOrResize);
        if (rafId) window.cancelAnimationFrame(rafId);
      });

      // Spatial scroll parallax on Hero 3D centerpiece & About portrait card
      const heroCenterpiece = document.querySelector<HTMLElement>('.hero-centerpiece');
      if (heroCenterpiece) {
        gsap.to(heroCenterpiece, {
          y: 48,
          scale: 0.94,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }

      const aboutPhoto = document.querySelector<HTMLElement>('.about-photo');
      if (aboutPhoto) {
        gsap.fromTo(
          aboutPhoto,
          { yPercent: -5, scale: 1.06 },
          {
            yPercent: 5,
            scale: 1.06,
            ease: 'none',
            scrollTrigger: {
              trigger: '.about-photo-frame',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          },
        );
      }
    });

    // Weightless 3D spatial tilt on hover (desktop pointer only)
    if (!isCoarsePointer) {
      const tiltSelector = '.project-card, .skill-group, .about-card';
      const attachTilt = (card: HTMLElement) => {
        if (card.dataset.tiltBound === '1') return;
        card.dataset.tiltBound = '1';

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
          rx(-ny * 6);
          ry(nx * 6);
        };

        const onLeave = () => {
          rx(0);
          ry(0);
          window.setTimeout(() => {
            card.style.willChange = 'auto';
          }, 350);
        };

        card.addEventListener('pointerenter', onEnter);
        card.addEventListener('pointermove', onMove);
        card.addEventListener('pointerleave', onLeave);

        cleanups.push(() => {
          card.removeEventListener('pointerenter', onEnter);
          card.removeEventListener('pointermove', onMove);
          card.removeEventListener('pointerleave', onLeave);
          delete card.dataset.tiltBound;
        });
      };

      document.querySelectorAll<HTMLElement>(tiltSelector).forEach(attachTilt);

      const grid = document.getElementById('projects-grid');
      if (grid) {
        const observer = new MutationObserver(() => {
          grid.querySelectorAll<HTMLElement>('.project-card').forEach(attachTilt);
        });
        observer.observe(grid, { childList: true });
        cleanups.push(() => observer.disconnect());
      }
    }

    return () => {
      ctx.revert();
      cleanups.forEach(fn => fn());
      ScrollTrigger.refresh();
    };
  }, []);
}
