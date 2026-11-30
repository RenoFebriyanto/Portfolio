import { useEffect } from 'react';
import { gsap, ScrollTrigger } from '~/utils/gsap';

export function useSectionAnimations() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    const cleanups: Array<() => void> = [];

    if (reducedMotion) {
      document.querySelectorAll<HTMLElement>('.reveal').forEach(el => {
        gsap.set(el, { clearProps: 'all', autoAlpha: 1, y: 0, scale: 1 });
        el.classList.add('visible');
      });
      return;
    }

    const ctx = gsap.context(() => {
      // 1. Staggered domino entrances (0.1s stagger) for card/item groups
      const staggerGroups: Array<{ container: string; items: string; rotateX?: number }> = [
        { container: '.projects-grid',      items: '.project-card',   rotateX: 4 },
        { container: '.skills-grid',        items: '.skill-group',    rotateX: 4 },
        { container: '.about-capabilities', items: '.about-cap-pill', rotateX: 0 },
        { container: '.about-stats-row',    items: '.stat-block',     rotateX: 0 },
        { container: '.contact-socials',    items: '.social-link',    rotateX: 0 },
      ];

      const handledElements = new Set<HTMLElement>();

      staggerGroups.forEach(({ container, items, rotateX = 0 }) => {
        const containerEl = document.querySelector<HTMLElement>(container);
        if (!containerEl) return;

        const targets = Array.from(containerEl.querySelectorAll<HTMLElement>(items));
        if (targets.length === 0) return;

        targets.forEach(el => handledElements.add(el));

        gsap.set(targets, {
          autoAlpha: 0,
          y: 30,
          scale: 0.97,
          ...(rotateX ? { rotationX: rotateX, transformPerspective: 900 } : {}),
        });

        ScrollTrigger.create({
          trigger: containerEl,
          start: 'top 86%',
          once: true,
          onEnter: () => {
            gsap.to(targets, {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              rotationX: 0,
              duration: 0.72,
              stagger: 0.1,
              ease: 'power3.out',
              clearProps: 'willChange,transform',
              onComplete: () => {
                targets.forEach(el => el.classList.add('visible'));
              },
            });
          },
        });
      });

      // 2. Weightless scroll-triggered entrance for remaining .reveal elements
      document.querySelectorAll<HTMLElement>('.reveal').forEach(el => {
        if (handledElements.has(el)) return;

        gsap.set(el, { autoAlpha: 0, y: 26, scale: 0.985 });

        ScrollTrigger.create({
          trigger: el,
          start: 'top 88%',
          once: true,
          onEnter: () => {
            gsap.to(el, {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.75,
              ease: 'power3.out',
              clearProps: 'willChange,transform',
              onComplete: () => {
                el.classList.add('visible');
              },
            });
          },
        });
      });

      // 3. Spatial scroll parallax on Hero 3D centerpiece & About portrait card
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

    // 4. Weightless 3D spatial tilt on hover (desktop pointer only)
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

      // Handle filtered project cards re-mounting
      const grid = document.getElementById('projects-grid');
      if (grid) {
        const observer = new MutationObserver(() => {
          grid.querySelectorAll<HTMLElement>('.project-card').forEach(card => {
            attachTilt(card);
            if (!card.classList.contains('visible')) {
              gsap.fromTo(
                card,
                { autoAlpha: 0, y: 20, scale: 0.97 },
                {
                  autoAlpha: 1,
                  y: 0,
                  scale: 1,
                  duration: 0.45,
                  ease: 'power3.out',
                  clearProps: 'willChange,transform',
                  onComplete: () => card.classList.add('visible'),
                },
              );
            }
          });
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
