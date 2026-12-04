import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from '~/utils/gsap';
import {
  SwordViewer,
  type SwordModelStats,
  type SwordRenderMode,
} from './SwordViewer';

const SWORD_META = [
  { label: 'Software', value: 'Blender' },
  { label: 'Format', value: 'GLB (.glb)' },
  { label: 'Category', value: '3D Art · Weapon Prop' },
  { label: 'Status', value: 'Completed' },
];

const SWORD_CHIPS = [
  'Hard-Surface Modeling',
  'PBR Texturing',
  'Blender Clay Pass',
  'Wireframe Topology',
  'Interactive 3D GLB',
];

const RENDER_PASSES: {
  id: SwordRenderMode;
  num: string;
  title: string;
  subtitle: string;
  desc: string;
}[] = [
  {
    id: 'textured',
    num: '01',
    title: 'Textured Pass',
    subtitle: 'Final PBR Materials',
    desc: 'Full material study with brushed steel blade reflections, forged metallic crossguard, and textured grip.',
  },
  {
    id: 'clay',
    num: '02',
    title: 'Clay Render',
    subtitle: 'Blender Clay Process',
    desc: 'Matte studio clay pass stripping away color & textures to evaluate pure form, bevels, and silhouette.',
  },
  {
    id: 'wireframe',
    num: '03',
    title: 'Wireframe Pass',
    subtitle: 'Blender Topology',
    desc: 'Clean edge-flow and polygon density inspection across the blade fuller, guard, and hilt geometry.',
  },
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Blockout & Proportions',
    desc: 'Established historical longsword silhouette — balancing blade length, central fuller, crossguard span, grip, and pommel counterweight.',
  },
  {
    num: '02',
    title: 'Modeling & Clay Check',
    desc: 'Refined hard-surface bevels and edge loops in Blender, validating surface shading and light falloff through clay render passes.',
  },
  {
    num: '03',
    title: 'UV & PBR Texturing',
    desc: 'Unwrapped clean UV islands and authored PBR roughness, metallic, and normal detail for worn steel and wrapped leather.',
  },
  {
    num: '04',
    title: 'Wireframe & Final Render',
    desc: 'Verified topology cleanliness in wireframe mode before composing studio lighting for the final Cycles render and FBX export.',
  },
];

export function SwordMediavalDetail() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [renderMode, setRenderMode] = useState<SwordRenderMode>('textured');
  const [viewSource, setViewSource] = useState<'3d' | 'render'>('3d');
  const [stats, setStats] = useState<SwordModelStats | null>(null);

  const handleStatsReady = useCallback((nextStats: SwordModelStats) => {
    setStats(nextStats);
  }, []);

  useEffect(() => {
    const prev = document.title;
    document.title = '3D Medieval Sword — Reno Febri';
    return () => {
      document.title = prev;
    };
  }, []);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (reducedMotion) return;

      gsap.from('.sword-hero-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="sword-page" ref={pageRef}>
      {/* Top Bar matching main portfolio Nav */}
      <header className="vexo-nav scrolled sword-nav">
        <div className="vexo-nav-left">
          <a href="/#projects" className="vexo-nav-link sword-back-link">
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
              onClick={() => scrollToSection('sword-overview')}
            >
              Overview
            </button>
            <button
              type="button"
              className="vexo-nav-link"
              onClick={() => scrollToSection('sword-process')}
            >
              Process
            </button>
            <button
              type="button"
              className="vexo-nav-cta"
              onClick={() => scrollToSection('sword-inspector')}
            >
              3D Inspector
            </button>
          </div>
        </div>
      </header>

      <main className="sword-main">
        {/* ══ SECTION 01: OVERVIEW & FINAL RENDER ══ */}
        <section className="sword-overview" id="sword-overview">
          <div className="container">
            <div className="section-header-row sword-hero-reveal">
              <div>
                <span className="section-kicker">01 — 3D Art · Weapon Asset</span>
                <h1 className="section-title-xl">
                  3D Medieval<br />Sword.
                </h1>
              </div>
              <p className="section-lead">
                A game-ready medieval longsword crafted in Blender — combining crisp hard-surface
                topology, PBR material definition, and an interactive 3D FBX inspector.
              </p>
            </div>

            <div className="sword-overview-grid">
              <div className="sword-overview-left sword-hero-reveal">
                <div className="sword-copy-stack">
                  <p className="sword-copy">
                    <strong>Medieval Sword</strong> is a 3D weapon prop study focused on silhouette
                    readability, balanced proportions, and believable material contrast between the
                    forged steel blade, crossguard, leather-wrapped grip, and counterweighted pommel.
                  </p>
                  <p className="sword-copy">
                    Modeled and rendered in <strong>Blender</strong>, every stage of the pipeline is
                    open for inspection below — switch seamlessly between the{' '}
                    <strong>Textured PBR</strong> view, <strong>Blender Clay</strong> pass, and{' '}
                    <strong>Wireframe</strong> topology while rotating and zooming into the live{' '}
                    <code>.glb</code> mesh.
                  </p>
                </div>

                <div className="sword-chip-row">
                  {SWORD_CHIPS.map(chip => (
                    <span key={chip} className="sword-chip">
                      {chip}
                    </span>
                  ))}
                </div>

                <div className="sword-meta-grid">
                  {SWORD_META.map(item => (
                    <div key={item.label} className="sword-meta-card bento-card">
                      <span className="sword-meta-label">{item.label}</span>
                      <span className="sword-meta-value">{item.value}</span>
                    </div>
                  ))}
                </div>

                <div className="sword-cta-row">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => scrollToSection('sword-inspector')}
                  >
                    Open 3D Inspector ↓
                  </button>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      setViewSource('render');
                      scrollToSection('sword-inspector');
                    }}
                  >
                    View Blender Render
                  </button>
                </div>
              </div>

              <div className="sword-render-card bento-card sword-hero-reveal">
                <div className="sword-render-preview">
                  <img
                    src="/Assets/images/3dswordmediaval/3DSwordMediavalRender.png"
                    alt="3D Medieval Sword Final Textured Render"
                    draggable={false}
                  />
                </div>
                <div className="sword-render-caption">
                  <div>
                    <span className="sword-caption-kicker">Final Render · Textured</span>
                    <p className="sword-caption-title">Blender Cycles / Studio Lighting</p>
                  </div>
                  <span className="sword-caption-badge">PBR</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══ SECTION 02: INTERACTIVE 3D & RENDER PASS INSPECTOR ══ */}
        <section className="sword-inspector" id="sword-inspector">
          <div className="container">
            <div className="section-header-row">
              <div>
                <span className="section-kicker">02 — Interactive Viewport</span>
                <h2 className="section-title-xl">
                  3D &amp; Render<br />Inspector.
                </h2>
              </div>
              <div className="sword-source-toggle" role="group" aria-label="Viewport Source">
                  <button
                  type="button"
                  className={`sword-source-btn${viewSource === '3d' ? ' active' : ''}`}
                  onClick={() => setViewSource('3d')}
                >
                  Interactive 3D (.GLB)
                </button>
                <button
                  type="button"
                  className={`sword-source-btn${viewSource === 'render' ? ' active' : ''}`}
                  onClick={() => setViewSource('render')}
                >
                  Blender Textured Render
                </button>
              </div>
            </div>

            {/* Pass Cards — synced with live 3D mode */}
            <div className="sword-pass-grid">
              {RENDER_PASSES.map(pass => {
                const isActive = viewSource === '3d' && renderMode === pass.id;
                return (
                  <button
                    key={pass.id}
                    type="button"
                    className={`sword-pass-card bento-card${isActive ? ' active' : ''}`}
                    onClick={() => {
                      setViewSource('3d');
                      setRenderMode(pass.id);
                    }}
                  >
                    <div className="sword-pass-top">
                      <span className="sword-pass-num">{pass.num}</span>
                      <span className="sword-pass-sub">{pass.subtitle}</span>
                    </div>
                    <h3 className="sword-pass-title">{pass.title}</h3>
                    <p className="sword-pass-desc">{pass.desc}</p>
                  </button>
                );
              })}
            </div>

            {/* Main Viewport: Interactive FBX or High-Res Render */}
            {viewSource === '3d' ? (
              <SwordViewer
                mode={renderMode}
                onModeChange={setRenderMode}
                onStatsReady={handleStatsReady}
              />
            ) : (
              <div className="sword-static-render bento-card">
                <div className="sword-static-topbar">
                  <span className="sword-caption-kicker">
                    Blender Render · With Texture
                  </span>
                  <button
                    type="button"
                    className="sword-ctrl-btn"
                    onClick={() => setViewSource('3d')}
                  >
                    Switch to Interactive 3D →
                  </button>
                </div>
                <div className="sword-static-img-wrap">
                  <img
                    src="/Assets/images/3dswordmediaval/3DSwordMediavalRender.png"
                    alt="3D Medieval Sword Render with Texture"
                    draggable={false}
                  />
                </div>
              </div>
            )}

            {/* Live Mesh Telemetry Strip */}
            <div className="sword-telemetry-grid">
              <div className="sword-telemetry-card bento-card">
                <span className="sword-meta-label">Vertices</span>
                <span className="sword-telemetry-val">
                  {stats ? stats.vertices.toLocaleString() : '—'}
                </span>
              </div>
              <div className="sword-telemetry-card bento-card">
                <span className="sword-meta-label">Triangles</span>
                <span className="sword-telemetry-val">
                  {stats ? stats.triangles.toLocaleString() : '—'}
                </span>
              </div>
              <div className="sword-telemetry-card bento-card">
                <span className="sword-meta-label">Mesh Objects</span>
                <span className="sword-telemetry-val">
                  {stats ? stats.meshes : '—'}
                </span>
              </div>
              <div className="sword-telemetry-card bento-card">
                <span className="sword-meta-label">Source File</span>
                <span className="sword-telemetry-val">SwordMediaval.glb</span>
              </div>
            </div>
          </div>
        </section>

        {/* ══ SECTION 03: BLENDER PRODUCTION PROCESS ══ */}
        <section className="sword-process" id="sword-process">
          <div className="container">
            <div className="section-header-row">
              <div>
                <span className="section-kicker">03 — Blender Pipeline</span>
                <h2 className="section-title-xl">
                  Creation<br />Process.
                </h2>
              </div>
              <p className="section-lead">
                From initial silhouette blockout to clay validation, topology checks, and final
                textured rendering in Blender.
              </p>
            </div>

            <div className="sword-process-grid">
              {PROCESS_STEPS.map(step => (
                <article key={step.num} className="sword-process-card bento-card">
                  <span className="sword-process-num">{step.num}</span>
                  <h3 className="sword-process-title">{step.title}</h3>
                  <p className="sword-process-desc">{step.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="sword-footer">
        <div className="container sword-footer-inner">
          <p className="sword-footer-copy">
            &copy; {new Date().getFullYear()} Reno Febri — <span>3D Medieval Sword</span>
          </p>
          <a href="/#projects" className="btn-secondary">
            ← Back to Portfolio
          </a>
        </div>
      </footer>
    </div>
  );
}
