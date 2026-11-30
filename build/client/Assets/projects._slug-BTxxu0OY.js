const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/GLTFLoader-nBVbhmug.js","assets/three.module-BX2Vlr8r.js"])))=>i.map(i=>d[i]);
import{r as d,j as e,a as Q,w as ie,b as le}from"./jsx-runtime-CFh6JGtC.js";import{_ as ee,u as ce,g as L,p as de}from"./projects-CoU0HCNW.js";function fe(){d.useEffect(()=>{const t=document.createElement("style");return t.id="fs-cursor-override",t.textContent=`
      [data-page="forbidden-space"] ~ * .cursor-dot,
      body.fs-page-active .cursor-dot {
        background: #00c8ff !important;
        box-shadow: 0 0 8px #00c8ff, 0 0 16px rgba(0,200,255,0.4) !important;
      }
      body.fs-page-active .cursor-ring {
        border-color: #00c8ff !important;
      }
      body.fs-page-active.cursor-hover .cursor-ring {
        border-color: #00c8ff !important;
        background: rgba(0,200,255,0.08) !important;
        width: 56px !important;
        height: 56px !important;
      }
      body.fs-page-active .cursor-dot { background: #00c8ff !important; }
    `,document.head.appendChild(t),document.body.classList.add("fs-page-active"),()=>{t.remove(),document.body.classList.remove("fs-page-active")}},[])}function pe(){const[t,o]=d.useState("enter");return d.useEffect(()=>{const i=setTimeout(()=>o("visible"),80);return()=>clearTimeout(i)},[]),{phase:t,exit:i=>{o("exit"),setTimeout(i,700)}}}function he(t){d.useEffect(()=>{const o=t.current;if(!o)return;const a=o.getContext("2d");if(!a)return;let i=0,m=0;const s={r:0,g:200,b:255},p={r:255,g:107,b:53},M=120;let r=[],c=0;function l(){i=o.width=window.innerWidth,m=o.height=window.innerHeight}l(),window.addEventListener("resize",l,{passive:!0});function f(n,y){return Math.random()*(y-n)+n}r=Array.from({length:M},()=>({x:f(0,i),y:f(0,m),r:f(.5,2.2),vy:f(.015,.1),vx:f(-.03,.03),alpha:f(.06,.45),pulse:f(0,Math.PI*2),ps:f(.003,.012),tint:Math.random()<.1?p:s}));function u(){a.clearRect(0,0,i,m),r.forEach(n=>{n.pulse+=n.ps;const y=n.alpha*(.5+.5*Math.sin(n.pulse));a.beginPath(),a.arc(n.x,n.y,n.r,0,Math.PI*2),a.fillStyle=`rgba(${n.tint.r},${n.tint.g},${n.tint.b},${y})`,a.fill(),n.x+=n.vx,n.y-=n.vy,n.y<-4&&(n.y=m+4,n.x=f(0,i)),n.x<-4&&(n.x=i+4),n.x>i+4&&(n.x=-4)}),c=requestAnimationFrame(u)}return u(),()=>{cancelAnimationFrame(c),window.removeEventListener("resize",l)}},[t])}function me(){d.useEffect(()=>{const t=document.querySelectorAll(".fs-reveal");if(!t.length)return;const o=new IntersectionObserver(a=>a.forEach(i=>{i.isIntersecting&&(i.target.classList.add("fs-revealed"),o.unobserve(i.target))}),{threshold:.12,rootMargin:"0px 0px -60px 0px"});return t.forEach(a=>o.observe(a)),()=>o.disconnect()},[])}function xe({text:t,className:o=""}){return e.jsx("span",{className:`fs-glitch ${o}`,"data-text":t,children:t})}function ge({src:t,onClose:o}){return d.useEffect(()=>{const a=i=>{i.key==="Escape"&&o()};return document.addEventListener("keydown",a),()=>document.removeEventListener("keydown",a)},[o]),e.jsxs("div",{className:"fs-lightbox",onClick:o,children:[e.jsx("button",{className:"fs-lightbox__close",onClick:o,children:"✕"}),e.jsxs("div",{className:"fs-lightbox__frame",onClick:a=>a.stopPropagation(),children:[e.jsx("div",{className:"fs-lightbox__scan"}),e.jsx("img",{src:t,alt:"Screenshot",className:"fs-lightbox__img"}),e.jsx("div",{className:"fs-lightbox__corner fs-lightbox__corner--tl"}),e.jsx("div",{className:"fs-lightbox__corner fs-lightbox__corner--tr"}),e.jsx("div",{className:"fs-lightbox__corner fs-lightbox__corner--bl"}),e.jsx("div",{className:"fs-lightbox__corner fs-lightbox__corner--br"})]})]})}function be(){const t=d.useRef(null),[o,a]=d.useState(null),{phase:i}=pe();fe(),he(t),me();const m=["https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5NDQ3MS5wbmc=/original/RVvsqd.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MTk2MC5wbmc=/original/G5mEIZ.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MTkyNy5wbmc=/original/tQvQJg.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MzI4OS5wbmc=/original/nxHC5y.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MzI5Mi5wbmc=/original/rW0scz.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MzI5My5wbmc=/original/NJ7BSU.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MzI4OC5wbmc=/original/q2KVKO.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MzI5MC5wbmc=/original/kZKuG9.png"],s=[{num:"01",title:"Boss Fight Programming",icon:"⬡",tags:["C#","Unity","Boss AI","UI System"],desc:"Designed and implemented the entire boss encounter system — multi-phase AI state machines, attack logic, and in-game UI for boss health & phase indicators."},{num:"02",title:"Boss VFX Artist",icon:"◈",tags:["VFX Graph","Shader Graph"],desc:"Created all visual effects for the boss fight — portal summons, slam shockwaves, laser beams, projectile effects, hit reactions, and death VFX."}],p=[{initials:"RFK",name:"Robbani Fadhillah Kafura",role:"Game Designer · Programmer",isMe:!1},{initials:"RF",name:"Reno Febriyanto",role:"Programmer · VFX Artist",isMe:!0},{initials:"AFK",name:"Adinda Fadilla Kirana Dewi",role:"Game Artist 2D",isMe:!1},{initials:"PP",name:"Putu Pande",role:"Game Artist 2D",isMe:!1}],M=[{value:"2D",label:"Art Style"},{value:"∞",label:"Time Loops"},{value:"4",label:"Team Members"},{value:"HTML5",label:"Platform"}];return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        /* ── Token Layer ── */
        [data-page="forbidden-space"] {
          --fs-void:        #010b0f;
          --fs-deep:        #011218;
          --fs-dark:        #021820;
          --fs-panel:       #041e28;
          --fs-panel-hi:    #062633;
          --fs-border:      rgba(0,200,255,0.10);
          --fs-border-hi:   rgba(0,200,255,0.28);
          --fs-cyan:        #00c8ff;
          --fs-cyan-dim:    rgba(0,200,255,0.12);
          --fs-cyan-glow:   rgba(0,200,255,0.35);
          --fs-cyan-hard:   rgba(0,200,255,0.70);
          --fs-orange:      #FF6B35;
          --fs-orange-dim:  rgba(255,107,53,0.12);
          --fs-text:        #cce8f0;
          --fs-text-2:      #6da8b8;
          --fs-text-3:      #2e5a68;
          --fs-ease:        cubic-bezier(0.16,1,0.3,1);
        }

        /* ── Page-enter / exit transition ── */
        .fs-wrapper {
          opacity: 0;
          transform: translateY(18px);
          transition:
            opacity   0.65s var(--fs-ease),
            transform 0.65s var(--fs-ease);
        }
        .fs-wrapper.phase-visible {
          opacity: 1;
          transform: translateY(0);
        }
        .fs-wrapper.phase-exit {
          opacity: 0;
          transform: translateY(-18px);
          transition:
            opacity   0.45s ease,
            transform 0.45s ease;
        }

        /* ── Scanline overlay ── */
        .fs-scanlines {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 1;
          background-image: repeating-linear-gradient(
            0deg, transparent, transparent 2px,
            rgba(0,0,0,0.018) 2px, rgba(0,0,0,0.018) 4px
          );
        }

        /* ── Particle canvas ── */
        .fs-canvas {
          position: fixed;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          opacity: 0.55;
        }

        /* ── Grid background ── */
        .fs-grid-bg {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          background-image:
            linear-gradient(rgba(0,200,255,0.024) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,200,255,0.024) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse 90% 70% at 50% 0%, rgba(0,0,0,0.7) 0%, transparent 75%);
        }

        /* ── Top glow ── */
        .fs-top-glow {
          position: fixed;
          top: -300px;
          left: 50%;
          transform: translateX(-50%);
          width: 900px;
          height: 700px;
          border-radius: 50%;
          background: radial-gradient(ellipse, rgba(0,200,255,0.055) 0%, transparent 65%);
          pointer-events: none;
          z-index: 0;
        }

        /* ── Nav ── */
        .fs-nav {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px 48px;
          border-bottom: 1px solid rgba(0,200,255,0.05);
          background: linear-gradient(to bottom, rgba(1,11,15,0.96) 0%, transparent 100%);
          backdrop-filter: blur(12px);
        }
        .fs-nav__back {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.72rem;
          letter-spacing: 0.1em;
          color: var(--fs-text-2);
          text-decoration: none;
          transition: color 0.2s;
        }
        .fs-nav__back:hover { color: var(--fs-cyan); }
        .fs-nav__back-arrow {
          display: inline-block;
          transition: transform 0.2s;
        }
        .fs-nav__back:hover .fs-nav__back-arrow { transform: translateX(-3px); }
        .fs-nav__center {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .fs-nav__badge {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.6rem;
          letter-spacing: 0.14em;
          padding: 4px 10px;
          background: rgba(0,200,255,0.08);
          border: 1px solid rgba(0,200,255,0.28);
          border-radius: 3px;
          color: var(--fs-cyan);
          text-transform: uppercase;
        }
        .fs-nav__title {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 1rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          color: var(--fs-text);
          text-transform: uppercase;
        }
        .fs-nav__cta {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.7rem;
          letter-spacing: 0.08em;
          color: var(--fs-cyan);
          border: 1px solid rgba(0,200,255,0.18);
          padding: 8px 18px;
          border-radius: 4px;
          text-decoration: none;
          transition: background 0.2s, border-color 0.2s;
        }
        .fs-nav__cta:hover {
          background: rgba(0,200,255,0.08);
          border-color: rgba(0,200,255,0.4);
        }

        /* ── Content wrapper ── */
        .fs-content {
          position: relative;
          z-index: 2;
          background: var(--fs-void);
          min-height: 100vh;
          color: var(--fs-text);
          overflow: hidden;
        }

        /* ── Hero ── */
        .fs-hero {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          padding: 140px 80px 100px;
          gap: 72px;
          position: relative;
        }
        .fs-hero__tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 28px;
        }
        .fs-hero__tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.62rem;
          letter-spacing: 0.12em;
          padding: 5px 12px;
          border-radius: 3px;
          text-transform: uppercase;
        }
        .fs-hero__tag--cyan {
          background: rgba(0,200,255,0.08);
          border: 1px solid rgba(0,200,255,0.3);
          color: var(--fs-cyan);
        }
        .fs-hero__tag--orange {
          background: rgba(255,107,53,0.08);
          border: 1px solid rgba(255,107,53,0.3);
          color: var(--fs-orange);
        }
        .fs-hero__tag--neutral {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          color: var(--fs-text-2);
        }
        .fs-hero__heading {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: clamp(72px, 10vw, 130px);
          font-weight: 800;
          line-height: 0.9;
          letter-spacing: -0.01em;
          text-transform: uppercase;
          margin-bottom: 28px;
        }
        .fs-hero__heading-line1 {
          display: block;
          color: var(--fs-text);
        }
        .fs-hero__heading-line2 {
          display: block;
          color: transparent;
          -webkit-text-stroke: 2px var(--fs-cyan);
          text-shadow:
            0 0 40px rgba(0,200,255,0.5),
            0 0 80px rgba(0,200,255,0.2);
        }
        .fs-hero__tagline {
          font-size: 1.05rem;
          color: var(--fs-text-2);
          max-width: 400px;
          margin-bottom: 20px;
          font-style: italic;
          line-height: 1.7;
        }
        .fs-hero__role-row {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 44px;
        }
        .fs-hero__role-label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.62rem;
          letter-spacing: 0.14em;
          color: var(--fs-text-3);
          text-transform: uppercase;
        }
        .fs-hero__role-value {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.78rem;
          color: var(--fs-cyan);
          letter-spacing: 0.04em;
        }
        .fs-hero__cta {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }
        .fs-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 13px 30px;
          background: var(--fs-cyan);
          color: #010b0f;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.78rem;
          letter-spacing: 0.06em;
          font-weight: 600;
          border-radius: 4px;
          text-decoration: none;
          transition: transform 0.2s, box-shadow 0.2s;
          text-transform: uppercase;
        }
        .fs-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 32px rgba(0,200,255,0.3);
        }
        .fs-btn-outline {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 13px 30px;
          border: 1px solid var(--fs-border-hi);
          color: var(--fs-text-2);
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.78rem;
          letter-spacing: 0.06em;
          border-radius: 4px;
          text-decoration: none;
          transition: border-color 0.2s, color 0.2s, transform 0.2s;
          text-transform: uppercase;
        }
        .fs-btn-outline:hover {
          border-color: var(--fs-cyan);
          color: var(--fs-cyan);
          transform: translateY(-2px);
        }

        /* ── Hero image panel ── */
        .fs-hero__img-wrap {
          position: relative;
          border-radius: 6px;
          overflow: hidden;
          border: 1px solid var(--fs-border-hi);
          box-shadow:
            0 0 0 1px rgba(0,200,255,0.06),
            0 40px 80px rgba(0,0,0,0.6),
            0 0 60px rgba(0,200,255,0.08);
        }
        .fs-hero__img-wrap::before {
          content: '';
          position: absolute;
          top: 0; left: -100%;
          width: 60%;
          height: 100%;
          background: linear-gradient(105deg, transparent, rgba(0,200,255,0.06) 45%, rgba(0,200,255,0.12) 50%, rgba(0,200,255,0.06) 55%, transparent);
          pointer-events: none;
          animation: fs-shimmer 4s ease-in-out 1s infinite;
          z-index: 2;
        }
        @keyframes fs-shimmer { to { left: 140%; } }
        .fs-hero__img-wrap::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(0,200,255,0.06) 0%, transparent 50%);
          pointer-events: none;
          z-index: 1;
        }
        .fs-hero__img {
          width: 100%;
          display: block;
          position: relative;
          z-index: 0;
        }
        /* Corner brackets */
        .fs-hero__img-wrap .fs-corner { position: absolute; width: 16px; height: 16px; z-index: 3; }
        .fs-hero__img-wrap .fs-corner--tl { top: 8px;  left: 8px;  border-top: 1.5px solid var(--fs-cyan); border-left: 1.5px solid var(--fs-cyan); }
        .fs-hero__img-wrap .fs-corner--tr { top: 8px;  right: 8px; border-top: 1.5px solid var(--fs-cyan); border-right: 1.5px solid var(--fs-cyan); }
        .fs-hero__img-wrap .fs-corner--bl { bottom: 8px; left: 8px;  border-bottom: 1.5px solid var(--fs-cyan); border-left: 1.5px solid var(--fs-cyan); }
        .fs-hero__img-wrap .fs-corner--br { bottom: 8px; right: 8px; border-bottom: 1.5px solid var(--fs-cyan); border-right: 1.5px solid var(--fs-cyan); }

        /* ── Glitch text ── */
        .fs-glitch {
          position: relative;
          display: inline-block;
        }
        .fs-glitch::before,
        .fs-glitch::after {
          content: attr(data-text);
          position: absolute;
          top: 0; left: 0;
          width: 100%;
          height: 100%;
          clip-path: polygon(0 0, 100% 0, 100% 35%, 0 35%);
        }
        .fs-glitch::before {
          color: var(--fs-cyan);
          animation: fs-glitch-top 6s infinite linear;
          opacity: 0;
        }
        .fs-glitch::after {
          color: var(--fs-orange);
          clip-path: polygon(0 65%, 100% 65%, 100% 100%, 0 100%);
          animation: fs-glitch-bot 6s infinite linear;
          opacity: 0;
        }
        @keyframes fs-glitch-top {
          0%,93%,95.5%,100% { transform: translate(0); opacity: 0; }
          94%   { transform: translate(-3px, 1px); opacity: 0.7; }
          95%   { transform: translate(3px, -1px); opacity: 0.7; }
        }
        @keyframes fs-glitch-bot {
          0%,93%,95.5%,100% { transform: translate(0); opacity: 0; }
          94%   { transform: translate(3px, 1px);  opacity: 0.7; }
          95%   { transform: translate(-3px,-1px); opacity: 0.7; }
        }

        /* ── Section layout ── */
        .fs-section {
          padding: 110px 0;
          position: relative;
          z-index: 2;
        }
        .fs-section--dark {
          background: linear-gradient(to bottom, var(--fs-void), var(--fs-dark));
        }
        .fs-section--darker {
          background: linear-gradient(to bottom, var(--fs-dark), var(--fs-deep));
        }
        .fs-container {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 64px;
        }
        .fs-eyebrow {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.65rem;
          letter-spacing: 0.18em;
          color: var(--fs-cyan);
          opacity: 0.7;
          text-transform: uppercase;
          margin-bottom: 28px;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .fs-eyebrow::before {
          content: '';
          display: block;
          width: 24px;
          height: 1px;
          background: var(--fs-cyan);
          opacity: 0.5;
        }

        /* ── Story section ── */
        .fs-story-grid {
          display: grid;
          grid-template-columns: 1.3fr 1fr;
          gap: 64px;
          align-items: start;
        }
        .fs-story__heading {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: clamp(2rem, 4vw, 3.2rem);
          font-weight: 700;
          line-height: 1.05;
          margin-bottom: 36px;
          color: var(--fs-text);
        }
        .fs-story__p {
          color: var(--fs-text-2);
          line-height: 1.8;
          margin-bottom: 18px;
          font-size: 0.95rem;
        }
        .fs-story__p em { color: var(--fs-cyan); font-style: normal; }
        .fs-story__p strong { color: var(--fs-text); font-weight: 500; }

        /* Stats grid */
        .fs-stats-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2px;
          border: 1px solid var(--fs-border);
          border-radius: 6px;
          overflow: hidden;
        }
        .fs-stat {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 32px 20px;
          background: var(--fs-panel);
          text-align: center;
          transition: background 0.2s;
        }
        .fs-stat:hover { background: var(--fs-panel-hi); }
        .fs-stat__val {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 2.4rem;
          font-weight: 800;
          color: var(--fs-cyan);
          line-height: 1;
          margin-bottom: 8px;
        }
        .fs-stat__label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.62rem;
          letter-spacing: 0.1em;
          color: var(--fs-text-2);
          text-transform: uppercase;
        }

        /* ── Video embed ── */
        .fs-video-wrap {
          max-width: 800px;
        }
        .fs-video-frame {
          position: relative;
          padding-bottom: 56.25%;
          height: 0;
          border-radius: 6px;
          overflow: hidden;
          border: 1px solid var(--fs-border-hi);
          box-shadow:
            0 0 0 1px rgba(0,200,255,0.04),
            0 32px 80px rgba(0,0,0,0.5);
        }
        .fs-video-frame iframe {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          border: none;
        }
        .fs-video-caption {
          margin-top: 14px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.68rem;
          letter-spacing: 0.08em;
          color: var(--fs-text-3);
        }

        /* ── Screenshots gallery ── */
        .fs-gallery {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 6px;
        }
        .fs-gallery__item {
          position: relative;
          overflow: hidden;
          border-radius: 4px;
          border: 1px solid var(--fs-border);
          cursor: zoom-in;
          background: var(--fs-panel);
        }
        .fs-gallery__item--tall {
          grid-row: span 2;
        }
        .fs-gallery__item::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(0,200,255,0.06) 0%, transparent 50%);
          opacity: 0;
          transition: opacity 0.3s;
          pointer-events: none;
        }
        .fs-gallery__item:hover::after { opacity: 1; }
        .fs-gallery__item:hover { border-color: rgba(0,200,255,0.25); }
        .fs-gallery__item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }
        .fs-gallery__item:hover img { transform: scale(1.04); }
        /* Zoom icon */
        .fs-gallery__item::before {
          content: '⊕';
          position: absolute;
          top: 10px;
          right: 12px;
          font-size: 1rem;
          color: var(--fs-cyan);
          opacity: 0;
          z-index: 2;
          transition: opacity 0.2s;
        }
        .fs-gallery__item:hover::before { opacity: 0.7; }

        /* ── Lightbox ── */
        .fs-lightbox {
          position: fixed;
          inset: 0;
          background: rgba(1,11,15,0.96);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: fs-lb-in 0.25s ease forwards;
        }
        @keyframes fs-lb-in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        .fs-lightbox__close {
          position: absolute;
          top: 28px;
          right: 36px;
          background: none;
          border: none;
          font-size: 1.4rem;
          color: var(--fs-text-2);
          cursor: pointer;
          transition: color 0.2s;
          font-family: monospace;
        }
        .fs-lightbox__close:hover { color: var(--fs-cyan); }
        .fs-lightbox__frame {
          position: relative;
          max-width: 90vw;
          max-height: 90vh;
          border-radius: 4px;
          overflow: hidden;
          animation: fs-lb-scale 0.3s var(--fs-ease, cubic-bezier(0.16,1,0.3,1)) forwards;
        }
        @keyframes fs-lb-scale {
          from { transform: scale(0.94); opacity: 0; }
          to   { transform: scale(1); opacity: 1; }
        }
        .fs-lightbox__img {
          display: block;
          max-width: 90vw;
          max-height: 85vh;
          object-fit: contain;
          border-radius: 4px;
          border: 1px solid var(--fs-border-hi);
        }
        .fs-lightbox__scan {
          position: absolute;
          top: -4px; left: 0;
          width: 100%;
          height: 3px;
          background: linear-gradient(90deg, transparent, var(--fs-cyan), transparent);
          z-index: 3;
          opacity: 0.6;
          animation: fs-scan 2.2s linear infinite;
        }
        @keyframes fs-scan {
          from { top: -4px; }
          to   { top: 100%; }
        }
        .fs-lightbox__corner {
          position: absolute;
          width: 18px;
          height: 18px;
          z-index: 4;
        }
        .fs-lightbox__corner--tl { top: 6px;    left: 6px;   border-top: 1.5px solid var(--fs-cyan); border-left: 1.5px solid var(--fs-cyan); }
        .fs-lightbox__corner--tr { top: 6px;    right: 6px;  border-top: 1.5px solid var(--fs-cyan); border-right: 1.5px solid var(--fs-cyan); }
        .fs-lightbox__corner--bl { bottom: 6px; left: 6px;   border-bottom: 1.5px solid var(--fs-cyan); border-left: 1.5px solid var(--fs-cyan); }
        .fs-lightbox__corner--br { bottom: 6px; right: 6px;  border-bottom: 1.5px solid var(--fs-cyan); border-right: 1.5px solid var(--fs-cyan); }

        /* ── Contribution cards ── */
        .fs-contrib-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2px;
        }
        .fs-contrib-card {
          padding: 44px 40px;
          background: var(--fs-panel);
          border: 1px solid var(--fs-border);
          position: relative;
          overflow: hidden;
          transition: border-color 0.3s, background 0.3s;
        }
        .fs-contrib-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, var(--fs-cyan), transparent 60%);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .fs-contrib-card:hover { background: var(--fs-panel-hi); border-color: var(--fs-border-hi); }
        .fs-contrib-card:hover::before { opacity: 1; }

        .fs-contrib-card__num {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 5rem;
          font-weight: 800;
          color: rgba(0,200,255,0.08);
          line-height: 1;
          margin-bottom: 20px;
          user-select: none;
        }
        .fs-contrib-card__icon {
          font-size: 1.4rem;
          color: var(--fs-cyan);
          margin-bottom: 14px;
          display: block;
          opacity: 0.6;
        }
        .fs-contrib-card__title {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 1.35rem;
          font-weight: 700;
          color: var(--fs-text);
          margin-bottom: 14px;
          letter-spacing: 0.02em;
          text-transform: uppercase;
        }
        .fs-contrib-card__desc {
          font-size: 0.9rem;
          line-height: 1.75;
          color: var(--fs-text-2);
          margin-bottom: 24px;
        }
        .fs-contrib-card__tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .fs-contrib-tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.62rem;
          letter-spacing: 0.08em;
          padding: 3px 10px;
          background: rgba(0,200,255,0.08);
          border: 1px solid rgba(0,200,255,0.2);
          border-radius: 3px;
          color: var(--fs-cyan);
          text-transform: uppercase;
        }

        /* ── Team grid ── */
        .fs-team-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2px;
        }
        .fs-team-card {
          display: flex;
          align-items: center;
          gap: 18px;
          padding: 24px 32px;
          background: var(--fs-panel);
          border: 1px solid var(--fs-border);
          position: relative;
          transition: border-color 0.2s, background 0.2s;
        }
        .fs-team-card:hover {
          background: var(--fs-panel-hi);
          border-color: rgba(0,200,255,0.16);
        }
        .fs-team-card--me {
          border-color: rgba(0,200,255,0.28) !important;
        }
        .fs-team-card__avatar {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.68rem;
          letter-spacing: 0.04em;
          flex-shrink: 0;
        }
        .fs-team-card__avatar--me {
          background: rgba(0,200,255,0.12);
          border: 1px solid var(--fs-cyan);
          color: var(--fs-cyan);
        }
        .fs-team-card__avatar--other {
          background: var(--fs-dark);
          border: 1px solid var(--fs-border);
          color: var(--fs-text-2);
        }
        .fs-team-card__name {
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--fs-text);
          margin-bottom: 3px;
        }
        .fs-team-card__role {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.67rem;
          color: var(--fs-text-2);
          letter-spacing: 0.04em;
        }
        .fs-team-card__you {
          position: absolute;
          top: 12px;
          right: 16px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.58rem;
          letter-spacing: 0.12em;
          padding: 2px 8px;
          background: rgba(0,200,255,0.08);
          border: 1px solid rgba(0,200,255,0.28);
          border-radius: 3px;
          color: var(--fs-cyan);
          text-transform: uppercase;
        }

        /* ── CTA section ── */
        .fs-cta {
          text-align: center;
          padding: 120px 0;
          position: relative;
          z-index: 2;
          background: var(--fs-void);
        }
        .fs-cta::before {
          content: '';
          position: absolute;
          top: 0; left: 50%; transform: translateX(-50%);
          width: 1px;
          height: 60px;
          background: linear-gradient(to bottom, transparent, rgba(0,200,255,0.4));
        }
        .fs-cta__tagline {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.8rem;
          letter-spacing: 0.12em;
          color: var(--fs-cyan);
          margin-bottom: 18px;
          font-style: italic;
        }
        .fs-cta__heading {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: clamp(1.8rem, 4vw, 3.2rem);
          font-weight: 700;
          line-height: 1.1;
          color: var(--fs-text);
          margin-bottom: 44px;
        }
        .fs-cta__buttons {
          display: flex;
          gap: 16px;
          justify-content: center;
          flex-wrap: wrap;
        }

        /* ── Footer ── */
        .fs-footer {
          position: relative;
          z-index: 2;
          padding: 28px 0;
          border-top: 1px solid rgba(0,200,255,0.06);
          background: var(--fs-void);
        }
        .fs-footer__inner {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .fs-footer__copy {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.68rem;
          color: var(--fs-text-3);
          letter-spacing: 0.06em;
        }
        .fs-footer__links {
          display: flex;
          gap: 28px;
        }
        .fs-footer__link {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.68rem;
          color: var(--fs-text-2);
          text-decoration: none;
          letter-spacing: 0.06em;
          transition: color 0.2s;
        }
        .fs-footer__link:hover { color: var(--fs-cyan); }

        /* ── Reveal animation ── */
        .fs-reveal {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.7s var(--fs-ease, cubic-bezier(0.16,1,0.3,1)),
                      transform 0.7s var(--fs-ease, cubic-bezier(0.16,1,0.3,1));
        }
        .fs-reveal.fs-revealed {
          opacity: 1;
          transform: translateY(0);
        }
        .fs-reveal.fs-delay-1 { transition-delay: 0.1s; }
        .fs-reveal.fs-delay-2 { transition-delay: 0.2s; }
        .fs-reveal.fs-delay-3 { transition-delay: 0.3s; }

        /* ── Decorative animated line ── */
        .fs-h-line {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(0,200,255,0.3) 30%, rgba(0,200,255,0.3) 70%, transparent);
          margin: 0;
        }

        /* ── Pulsing dot ── */
        .fs-dot {
          display: inline-block;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--fs-cyan);
          box-shadow: 0 0 8px rgba(0,200,255,0.6);
          animation: fs-pulse 2.5s ease-in-out infinite;
        }
        @keyframes fs-pulse {
          0%,100% { opacity: 1; transform: scale(1); }
          50%      { opacity: 0.4; transform: scale(0.75); }
        }

        /* ── Responsive ── */
        @media (max-width: 960px) {
          .fs-hero { grid-template-columns: 1fr; padding: 120px 40px 80px; }
          .fs-story-grid { grid-template-columns: 1fr; gap: 48px; }
          .fs-contrib-grid { grid-template-columns: 1fr; }
          .fs-team-grid { grid-template-columns: 1fr; }
          .fs-container { padding: 0 32px; }
          .fs-footer__inner { padding: 0 32px; }
          .fs-nav { padding: 16px 24px; }
          .fs-nav__title { display: none; }
        }
        @media (max-width: 600px) {
          .fs-gallery { grid-template-columns: repeat(2, 1fr); }
          .fs-gallery__item--tall { grid-row: span 1; }
          .fs-hero__heading { font-size: clamp(52px, 14vw, 90px); }
        }
      `}),e.jsxs("div",{"data-page":"forbidden-space",children:[e.jsx("canvas",{ref:t,className:"fs-canvas"}),e.jsx("div",{className:"fs-scanlines"}),e.jsx("div",{className:"fs-grid-bg"}),e.jsx("div",{className:"fs-top-glow"}),e.jsxs("nav",{className:"fs-nav",children:[e.jsxs("a",{href:"/",className:"fs-nav__back",children:[e.jsx("span",{className:"fs-nav__back-arrow",children:"←"}),"Back to Portfolio"]}),e.jsxs("div",{className:"fs-nav__center",children:[e.jsx("span",{className:"fs-nav__badge",children:"Game"}),e.jsx("span",{className:"fs-nav__title",children:"Forbidden Space"})]}),e.jsx("a",{href:"https://wubblyduby.itch.io/forbidden-space",target:"_blank",rel:"noopener noreferrer",className:"fs-nav__cta",children:"Play on itch.io ↗"})]}),e.jsx("div",{className:`fs-wrapper phase-${i}`,children:e.jsxs("div",{className:"fs-content",children:[e.jsxs("section",{className:"fs-hero",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"fs-hero__tags",children:[e.jsx("span",{className:"fs-hero__tag fs-hero__tag--cyan",children:"ROGUELIKE · 2D · SHOOTER"}),e.jsx("span",{className:"fs-hero__tag fs-hero__tag--orange",children:"Unity"}),e.jsx("span",{className:"fs-hero__tag fs-hero__tag--neutral",children:"Released · 2026"})]}),e.jsxs("h1",{className:"fs-hero__heading",children:[e.jsx("span",{className:"fs-hero__heading-line1",children:e.jsx(xe,{text:"FORBIDDEN"})}),e.jsx("span",{className:"fs-hero__heading-line2",children:"SPACE"})]}),e.jsx("p",{className:"fs-hero__tagline",children:"A cosmic time-loop roguelike where death resets the universe."}),e.jsxs("div",{className:"fs-hero__role-row",children:[e.jsx("span",{className:"fs-dot"}),e.jsx("span",{className:"fs-hero__role-label",children:"My Role"}),e.jsx("span",{className:"fs-hero__role-value",children:"Programmer · VFX Artist"})]}),e.jsxs("div",{className:"fs-hero__cta",children:[e.jsx("a",{href:"https://wubblyduby.itch.io/forbidden-space",target:"_blank",rel:"noopener noreferrer",className:"fs-btn-primary",children:"Play Free on itch.io ↗"}),e.jsx("a",{href:"#overview",className:"fs-btn-outline",children:"Case Study ↓"})]})]}),e.jsxs("div",{className:"fs-hero__img-wrap",children:[e.jsx("img",{src:"/Assets/project/game/ForbiddenSpace/ForbiddenSpacePreview.png",alt:"Forbidden Space Preview",className:"fs-hero__img",onError:r=>{r.target.style.opacity="0"}}),e.jsx("div",{className:"fs-corner fs-corner--tl"}),e.jsx("div",{className:"fs-corner fs-corner--tr"}),e.jsx("div",{className:"fs-corner fs-corner--bl"}),e.jsx("div",{className:"fs-corner fs-corner--br"})]})]}),e.jsx("div",{className:"fs-h-line"}),e.jsx("section",{className:"fs-section fs-section--dark",id:"overview",children:e.jsxs("div",{className:"fs-container",children:[e.jsx("p",{className:"fs-eyebrow fs-reveal",children:"01 — Story"}),e.jsxs("div",{className:"fs-story-grid",children:[e.jsxs("div",{className:"fs-reveal fs-delay-1",children:[e.jsx("h2",{className:"fs-story__heading",children:"Trapped in a Cosmic Loop"}),e.jsxs("p",{className:"fs-story__p",children:["In a remote corner of the universe lies a mysterious place known as"," ",e.jsx("em",{children:'"The Forbidden Space."'})," It is the domain of a four-dimensional extraterrestrial being capable of manipulating time itself."]}),e.jsxs("p",{className:"fs-story__p",children:["Players take control of a spacecraft named"," ",e.jsx("strong",{children:'J4-RW0 — "Jarwo"'})," — who accidentally enters The Forbidden Space. Trapped within, Jarwo becomes nothing more than a plaything for the powerful entity, which endlessly resets and repeats time."]})]}),e.jsx("div",{className:"fs-stats-grid fs-reveal fs-delay-2",children:M.map(r=>e.jsxs("div",{className:"fs-stat",children:[e.jsx("div",{className:"fs-stat__val",children:r.value}),e.jsx("div",{className:"fs-stat__label",children:r.label})]},r.label))})]})]})}),e.jsx("div",{className:"fs-h-line"}),e.jsx("section",{className:"fs-section fs-section--darker",children:e.jsxs("div",{className:"fs-container",children:[e.jsx("p",{className:"fs-eyebrow fs-reveal",children:"02 — Gameplay"}),e.jsxs("div",{className:"fs-video-wrap fs-reveal fs-delay-1",children:[e.jsx("div",{className:"fs-video-frame",children:e.jsx("iframe",{src:"https://www.youtube.com/embed/jWMfVkl7hZA",title:"Forbidden Space Gameplay",allow:"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",allowFullScreen:!0})}),e.jsx("p",{className:"fs-video-caption",children:"Gameplay Trailer — Forbidden Space · 2026"})]})]})}),e.jsx("div",{className:"fs-h-line"}),e.jsx("section",{className:"fs-section fs-section--dark",children:e.jsxs("div",{className:"fs-container",children:[e.jsx("p",{className:"fs-eyebrow fs-reveal",children:"03 — Screenshots"}),e.jsx("div",{className:"fs-gallery fs-reveal fs-delay-1",children:m.map((r,c)=>e.jsx("div",{className:`fs-gallery__item${c===0||c===3?" fs-gallery__item--tall":""}`,onClick:()=>a(r),children:e.jsx("img",{src:r,alt:`Screenshot ${c+1}`,loading:"lazy"})},c))})]})}),e.jsx("div",{className:"fs-h-line"}),e.jsx("section",{className:"fs-section fs-section--darker",children:e.jsxs("div",{className:"fs-container",children:[e.jsx("p",{className:"fs-eyebrow fs-reveal",children:"04 — My Contribution"}),e.jsx("div",{className:"fs-contrib-grid",children:s.map(r=>e.jsxs("div",{className:"fs-contrib-card fs-reveal fs-delay-1",children:[e.jsx("div",{className:"fs-contrib-card__num",children:r.num}),e.jsx("span",{className:"fs-contrib-card__icon",children:r.icon}),e.jsx("h3",{className:"fs-contrib-card__title",children:r.title}),e.jsx("p",{className:"fs-contrib-card__desc",children:r.desc}),e.jsx("div",{className:"fs-contrib-card__tags",children:r.tags.map(c=>e.jsx("span",{className:"fs-contrib-tag",children:c},c))})]},r.num))})]})}),e.jsx("div",{className:"fs-h-line"}),e.jsx("section",{className:"fs-section fs-section--dark",children:e.jsxs("div",{className:"fs-container",children:[e.jsx("p",{className:"fs-eyebrow fs-reveal",children:"05 — Team"}),e.jsx("div",{className:"fs-team-grid fs-reveal fs-delay-1",children:p.map(r=>e.jsxs("div",{className:`fs-team-card${r.isMe?" fs-team-card--me":""}`,children:[e.jsx("div",{className:`fs-team-card__avatar${r.isMe?" fs-team-card__avatar--me":" fs-team-card__avatar--other"}`,children:r.initials}),e.jsxs("div",{children:[e.jsx("div",{className:"fs-team-card__name",children:r.name}),e.jsx("div",{className:"fs-team-card__role",children:r.role})]}),r.isMe&&e.jsx("span",{className:"fs-team-card__you",children:"You"})]},r.initials))})]})}),e.jsxs("div",{className:"fs-cta",children:[e.jsx("p",{className:"fs-cta__tagline fs-reveal",children:"The loop awaits."}),e.jsxs("h2",{className:"fs-cta__heading fs-reveal fs-delay-1",children:["Ready to enter",e.jsx("br",{}),"The Forbidden Space?"]}),e.jsxs("div",{className:"fs-cta__buttons fs-reveal fs-delay-2",children:[e.jsx("a",{href:"https://wubblyduby.itch.io/forbidden-space",target:"_blank",rel:"noopener noreferrer",className:"fs-btn-primary",children:"Play Free Now — itch.io ↗"}),e.jsx("a",{href:"/",className:"fs-btn-outline",children:"← Back to Portfolio"})]})]}),e.jsx("footer",{className:"fs-footer",children:e.jsxs("div",{className:"fs-footer__inner",children:[e.jsx("span",{className:"fs-footer__copy",children:"© 2026 Reno Febriyanto"}),e.jsx("div",{className:"fs-footer__links",children:[["GitHub","https://github.com/RenoFebriyanto"],["itch.io","https://catmounth.itch.io"],["LinkedIn","https://linkedin.com/in/renofebriyanto/"]].map(([r,c])=>e.jsx("a",{href:c,target:"_blank",rel:"noopener noreferrer",className:"fs-footer__link",children:r},r))})]})})]})}),o&&e.jsx(ge,{src:o,onClose:()=>a(null)})]})]})}const ue=650,ve=800;function V(t){return t.scrollTop<=4}function X(t){return t.scrollTop+t.clientHeight>=t.scrollHeight-8}function I(t){return t.scrollHeight>t.clientHeight+8}function se(t,o){let a=t instanceof HTMLElement?t:null;for(;a&&a!==o;){const i=window.getComputedStyle(a).overflowY;if((i==="auto"||i==="scroll")&&I(a))return a;a=a.parentElement}return o}function ye({panels:t,enterEvent:o="sectionenter",leaveEvent:a="sectionleave",leaveDelay:i,transitionDuration:m=ue,navCooldown:s=ve}){const[p,M]=d.useState(0),r=d.useRef(!1),c=d.useRef(0),l=d.useRef(null),f=d.useRef(0),u=d.useRef(new Map),n=d.useRef(new Map),y=d.useRef(t);d.useEffect(()=>{y.current=t},[t]);const _=d.useCallback(x=>u.current.get(x),[]),T=(x,g)=>{x.dataset.visible=g?"true":"false"},k=d.useCallback((x,g)=>{const S=y.current;if(x<0||x>=S.length)return;const w=performance.now();if(r.current||w-c.current<s)return;const N=f.current;if(x===N)return;r.current=!0,c.current=w;const E=g??(x>N?"next":"prev");l.current=E;const j=S[N],R=S[x],z=_(j.id),v=_(R.id);if(!z||!v){r.current=!1;return}n.current.set(j.id,z.scrollTop);const F=E==="next"?"-8%":"8%",Y=E==="next"?"8%":"-8%";window.dispatchEvent(new CustomEvent(a,{detail:{id:j.id,direction:E}}));const O=()=>{z.style.transition=`transform ${m}ms cubic-bezier(0.4,0,1,1), opacity ${m*.75}ms ease`,z.style.transform=`translateY(${F})`,z.style.opacity="0",z.style.pointerEvents="none",v.style.transition="none",v.style.transform=`translateY(${Y})`,v.style.opacity="0",v.style.pointerEvents="none",T(v,!0),R.scrollable&&(v.scrollTop=n.current.get(R.id)??0),v.getBoundingClientRect(),v.style.transition=`transform ${m}ms cubic-bezier(0.16,1,0.3,1), opacity ${m}ms ease`,v.style.transform="translateY(0)",v.style.opacity="1",f.current=x,M(x),window.dispatchEvent(new CustomEvent(o,{detail:{id:R.id,direction:E}})),setTimeout(()=>{T(z,!1),z.style.cssText="",v.style.transition="",v.style.pointerEvents="",r.current=!1},m+60)},G=Math.max(0,i?.(j.id)??0);G===0?O():window.setTimeout(O,G)},[_,o,a,i,m,s]),h=d.useCallback(()=>k(f.current+1,"next"),[k]),A=d.useCallback(()=>k(f.current-1,"prev"),[k]),P=d.useCallback((x,g)=>{const S=y.current;g?(u.current.set(x,g),T(g,x===S[0]?.id)):u.current.delete(x)},[]);return d.useEffect(()=>{let x=0,g=0;const S=w=>{if(w.defaultPrevented)return;if(r.current){w.preventDefault();return}const N=f.current,E=_(y.current[N].id),j=E?se(w.target,E):null;if(!(w.target instanceof Element&&w.target.closest("[data-horizontal-projects]"))&&j&&I(j)&&(w.deltaY>0&&!X(j)||w.deltaY<0&&!V(j)))return;w.preventDefault();const z=performance.now();if(z-c.current<s)return;const v=w.deltaY>0?"next":"prev";l.current&&v!==l.current&&z-c.current<350||(x+=w.deltaY,window.clearTimeout(g),g=window.setTimeout(()=>{x=0},220),!(Math.abs(x)<45)&&(x=0,v==="next"?h():A()))};return window.addEventListener("wheel",S,{passive:!1}),()=>{window.clearTimeout(g),window.removeEventListener("wheel",S)}},[h,A,_,s]),d.useEffect(()=>{let x=0,g=null;const S=N=>{x=N.touches[0].clientY,g=N.target},w=N=>{if(N.defaultPrevented||r.current)return;const E=x-N.changedTouches[0].clientY,j=performance.now();if(Math.abs(E)<60||j-c.current<s)return;const R=f.current,z=_(y.current[R].id),v=z?se(g,z):null;if(E>0){if(R>=y.current.length-1||v&&I(v)&&!X(v))return;h()}else{if(R<=0||v&&I(v)&&!V(v))return;A()}};return window.addEventListener("touchstart",S,{passive:!0}),window.addEventListener("touchend",w,{passive:!0}),()=>{window.removeEventListener("touchstart",S),window.removeEventListener("touchend",w)}},[h,A,_,s]),d.useEffect(()=>{const x=g=>{const S=document.activeElement?.tagName?.toLowerCase();if(S==="input"||S==="textarea")return;const w=performance.now();if(r.current||w-c.current<s)return;const N=f.current,E=y.current[N],j=_(E.id),R=!!(j&&E.scrollable&&I(j));if(g.key==="ArrowDown"||g.key==="PageDown"){if(R&&!X(j))return;g.preventDefault(),N<y.current.length-1&&h()}else if(g.key==="ArrowUp"||g.key==="PageUp"){if(R&&!V(j))return;g.preventDefault(),N>0&&A()}else g.key==="Home"?(g.preventDefault(),k(0,"prev")):g.key==="End"&&(g.preventDefault(),k(y.current.length-1,"next"))};return window.addEventListener("keydown",x),()=>window.removeEventListener("keydown",x)},[h,A,k,_]),{currentIdx:p,goTo:k,next:h,prev:A,registerPanel:P}}const $="projectenter",K="projectleave";function we(t){return ye({panels:t,enterEvent:$,leaveEvent:K})}const _e="/models/Biograph.glb",je=.0025,J=.007,re=.88;function Ne(){const t=d.useRef(null),o=d.useRef(null),a=d.useRef(!1),[i,m]=d.useState(!1);return d.useEffect(()=>{const s=t.current,p=o.current;if(!s||!p||a.current)return;a.current=!0;const M=s,r=p;let c=!1,l=null,f=null,u=null,n=null,y=null,_=null,T=!1,k={x:0,y:0},h={x:0,y:0};async function A(){const P=await ee(()=>import("./three.module-BX2Vlr8r.js"),[]);if(c)return;const{GLTFLoader:x}=await ee(async()=>{const{GLTFLoader:b}=await import("./GLTFLoader-nBVbhmug.js");return{GLTFLoader:b}},__vite__mapDeps([0,1]));if(c)return;l=new P.WebGLRenderer({canvas:r,antialias:!0,alpha:!0}),l.setPixelRatio(Math.min(window.devicePixelRatio,2)),l.setClearColor(0,0),l.outputColorSpace=P.SRGBColorSpace,l.toneMapping=P.ACESFilmicToneMapping,l.toneMappingExposure=1.15,f=new P.Scene,u=new P.PerspectiveCamera(35,1,.1,100),u.position.set(0,0,6),f.add(new P.AmbientLight(16777215,.55));const g=new P.DirectionalLight(16774112,1.6);g.position.set(3,4,3),f.add(g);const S=new P.DirectionalLight(8962303,.4);S.position.set(-3,-1,2),f.add(S);const w=new P.DirectionalLight(13209899,.5);w.position.set(0,1,-4),f.add(w);function N(){if(!l||!u)return;const b=M.clientWidth,C=M.clientHeight||b;l.setSize(b,C,!1),u.aspect=b/(C||1),u.updateProjectionMatrix()}_=new ResizeObserver(N),_.observe(M),N();function E(b,C=1.4){const U=new P.Box3().setFromObject(b),D=U.getSize(new P.Vector3),W=Math.max(D.x,D.y,D.z);if(!isFinite(W)||W<=0)return;const te=U.getCenter(new P.Vector3);b.position.sub(te);const ne=u.fov*Math.PI/180,Z=W/2/Math.tan(ne/2),oe=Z/u.aspect,q=C*Math.max(Z,oe);u.position.set(0,0,q),u.near=q/100,u.far=q*100,u.updateProjectionMatrix()}new x().load(_e,b=>{if(c)return;const C=b.scene;C.traverse(U=>{if(!U.isMesh||!U.material)return;const D=U.material;D.map&&(D.map.colorSpace=P.SRGBColorSpace),D.needsUpdate=!0}),E(C),f.add(C),n=C,m(!0)},void 0,b=>{console.warn("[BiographViewer] GLB load failed:",b),m(!0)});function j(){c||(y=requestAnimationFrame(j),n&&(h.x*=re,h.y*=re,T||(Math.abs(h.y)<5e-4?n.rotation.y+=je:(n.rotation.y+=h.y,n.rotation.x+=h.x))),l.render(f,u))}j();const R=b=>{T=!0,k={x:b.clientX,y:b.clientY},h={x:0,y:0},r.style.cursor="grabbing"},z=b=>{!T||!n||(h.y=(b.clientX-k.x)*J,h.x=(b.clientY-k.y)*J,n.rotation.y+=h.y,n.rotation.x+=h.x,k={x:b.clientX,y:b.clientY})},v=()=>{T=!1,r.style.cursor="grab"};r.addEventListener("mousedown",R),window.addEventListener("mousemove",z),window.addEventListener("mouseup",v);let F={x:0,y:0};const Y=b=>{T=!0,F={x:b.touches[0].clientX,y:b.touches[0].clientY},h={x:0,y:0}},O=b=>{!T||!n||(h.y=(b.touches[0].clientX-F.x)*J,h.x=(b.touches[0].clientY-F.y)*J,n.rotation.y+=h.y,n.rotation.x+=h.x,F={x:b.touches[0].clientX,y:b.touches[0].clientY})},G=()=>{T=!1};r.addEventListener("touchstart",Y,{passive:!0}),r.addEventListener("touchmove",O,{passive:!0}),r.addEventListener("touchend",G),M.__bhCleanup=()=>{r.removeEventListener("mousedown",R),window.removeEventListener("mousemove",z),window.removeEventListener("mouseup",v),r.removeEventListener("touchstart",Y),r.removeEventListener("touchmove",O),r.removeEventListener("touchend",G)}}return A(),()=>{c=!0,a.current=!1,y!==null&&cancelAnimationFrame(y),_?.disconnect(),M.__bhCleanup?.(),l&&(l.dispose(),l=null)}},[]),e.jsxs("div",{ref:t,className:"bh-viewer-canvas-wrap",children:[e.jsx("div",{className:"bh-viewer-grid","aria-hidden":"true"}),e.jsx("canvas",{ref:o,"aria-hidden":"true",style:{cursor:"grab"}}),e.jsx("div",{className:"bh-viewer-corner tl","aria-hidden":"true"}),e.jsx("div",{className:"bh-viewer-corner tr","aria-hidden":"true"}),e.jsx("div",{className:"bh-viewer-corner bl","aria-hidden":"true"}),e.jsx("div",{className:"bh-viewer-corner br","aria-hidden":"true"}),e.jsxs("div",{className:`bh-viewer-loading${i?" hidden":""}`,children:[e.jsx("div",{className:"bh-viewer-ring"}),e.jsx("span",{className:"bh-viewer-loading-text",children:"Loading model…"})]})]})}const ae=[{id:"bh-hero",label:"Hero",scrollable:!1},{id:"bh-overview",label:"Overview",scrollable:!1},{id:"bh-gallery",label:"Gallery",scrollable:!0},{id:"bh-bts",label:"Process",scrollable:!0},{id:"bh-viewer",label:"3D View",scrollable:!0},{id:"bh-specs",label:"Specs",scrollable:!0}],B={eyebrow:"Case Study — 3D Art",titleLine1:"Biograph",titleLine2:"Horizon",sub:"A cinematic medical-equipment render exploring material studies, studio lighting, and procedural texturing — fully modeled and rendered in Blender Cycles.",heroImage:"/Assets/images/BiographHorizon.png",meta:[{label:"Year",value:"2025"},{label:"Software",value:"Blender / Cycles"},{label:"Role",value:"3D Artist"},{label:"Category",value:"Product / Hard Surface"}],overview:{heading:'A Study in <span class="gold">Light</span> &amp; Material.',text:"Biograph Horizon explores how studio-grade lighting and PBR material work can elevate a hard-surface medical scanner into something cinematic — built from reference, sculpted detail, and procedural texturing.",stats:[{num:4,suffix:"K",label:"Render Resolution"},{num:3,suffix:"",label:"Material Studies"},{num:6,suffix:"+",label:"Render Passes"},{num:1,suffix:"",label:"Final Hero Shot"}]},gallery:[{src:"/Assets/images/BiographHorizon.png",angle:"Front",desc:"Hero angle — primary render",size:"main"},{src:"/Assets/project/3d/Biograph/side-01.jpg",angle:"Side",desc:"Side profile study",size:"side"},{src:"/Assets/project/3d/Biograph/detail-01.jpg",angle:"Detail",desc:"Close-up panel detail",size:"side"}],wireframe:[{src:"/Assets/project/3d/Biograph/wireframe-01.jpg",angle:"Wireframe",desc:"Topology overview"},{src:"/Assets/project/3d/Biograph/clay-01.jpg",angle:"Clay Render",desc:"Clay / AO pass"}],specs:[{icon:"◆",title:"Modeling",rows:[{key:"Polygon Count",val:"TBD"},{key:"Topology",val:"Quad-based hard surface"},{key:"Modeling Method",val:"Box modeling + Boolean"}]},{icon:"✦",title:"Texturing",rows:[{key:"Texture Resolution",val:"TBD"},{key:"Material Count",val:"TBD"},{key:"Workflow",val:"Substance Painter → Cycles"}]},{icon:"◐",title:"Lighting",rows:[{key:"Render Engine",val:"Cycles"},{key:"Light Setup",val:"Studio 3-point + HDRI"},{key:"Samples",val:"TBD"}]},{icon:"▣",title:"Render",rows:[{key:"Resolution",val:"4K"},{key:"Render Time",val:"TBD"},{key:"Denoiser",val:"OptiX / OIDN"}]}],tools:[{name:"Blender",role:"Modeling & Render"},{name:"Cycles",role:"Render Engine"},{name:"Substance Painter",role:"Texturing"},{name:"Photoshop",role:"Post-Process"}],process:[{title:"Reference & Concept",desc:"Gathering reference imagery and breaking down the scanner’s form language before blocking."},{title:"Modeling & Topology",desc:"Hard-surface modeling with clean quad topology, prioritizing silhouette and panel detail."},{title:"Texturing & Materials",desc:"PBR material authoring in Substance Painter — metal, plastic, and glass studies."},{title:"Lighting & Render",desc:"Studio lighting setup in Cycles, fine-tuned for a clinical yet cinematic mood."}]};function H({id:t,scrollable:o=!1,onRegister:a,children:i}){const m=d.useRef(null);return d.useEffect(()=>(a(t,m.current),()=>a(t,null)),[t,a]),e.jsx("div",{ref:m,className:`bh-panel${o?" bh-panel--scroll":""}`,"data-panel-id":t,children:i})}function ke(){const t=d.useRef(null),{currentIdx:o,goTo:a,registerPanel:i}=we(ae);d.useEffect(()=>{const s=document.body,p=document.documentElement,M=s.style.overflow,r=p.style.height,c=p.style.overflow;return s.style.overflow="hidden",p.style.height="100%",p.style.overflow="hidden",()=>{s.style.overflow=M,p.style.height=r,p.style.overflow=c}},[]),d.useEffect(()=>{const s=document.title;return document.title="Biograph Horizon — Reno Febri",()=>{document.title=s}},[]),ce(()=>{const s=r=>{const{id:c}=r.detail,l=t.current?.querySelector(`[data-panel-id="${c}"]`);if(!l)return;if(document.querySelector(".bh-nav")?.classList.toggle("scrolled",c!=="bh-hero"),c==="bh-hero"){const u=l.querySelector(".bh-hero-parallax"),n=l.querySelector(".bh-hero-eyebrow"),y=Array.from(l.querySelectorAll(".bh-hero-title-line span")),_=l.querySelector(".bh-hero-sub"),T=l.querySelector(".bh-hero-meta"),k=l.querySelector(".bh-hero-scroll");u&&(L.killTweensOf(u),L.to(u,{yPercent:-4,duration:20,ease:"sine.inOut",yoyo:!0,repeat:-1}));const h=L.timeline({defaults:{ease:"power3.out"},delay:.1});n&&(L.set(n,{y:24,autoAlpha:0}),h.to(n,{y:0,autoAlpha:1,duration:.7})),y.length>0&&(l.querySelectorAll(".bh-hero-title-line").forEach(A=>{A.style.overflow="visible"}),L.set(y,{yPercent:105,autoAlpha:0}),h.to(y,{yPercent:0,autoAlpha:1,duration:.9,stagger:.14,onComplete:()=>{l.querySelectorAll(".bh-hero-title-line").forEach(A=>{A.style.overflow=""})}},"-=0.4")),_&&(L.set(_,{y:20,autoAlpha:0}),h.to(_,{y:0,autoAlpha:1,duration:.7},"-=0.5")),T&&(L.set(T,{y:16,autoAlpha:0}),h.to(T,{y:0,autoAlpha:1,duration:.65},"-=0.45")),k&&(L.set(k,{y:8,autoAlpha:0}),h.to(k,{y:0,autoAlpha:1,duration:.5,ease:"power2.out"},"-=0.2"));return}if(c==="bh-overview"){L.timeline({defaults:{ease:"power3.out"}}).from(l.querySelector(".bh-overview-text"),{y:32,autoAlpha:0,duration:.85}).from(l.querySelectorAll(".bh-stat"),{y:24,autoAlpha:0,duration:.65,stagger:.1},"-=0.5").call(()=>{l.querySelectorAll(".bh-stat-num").forEach(u=>{const n=parseFloat(u.dataset.val??"0"),y=u.dataset.suffix??"";if(isNaN(n))return;const _={val:0};L.to(_,{val:n,duration:1.4,ease:"power2.out",onUpdate(){u.textContent=`${Math.round(_.val)}${y}`}})})});return}const f=l.querySelectorAll(".bh-anim");f.length&&(L.set(f,{clearProps:"all"}),L.from(f,{y:28,autoAlpha:0,duration:.75,stagger:.1,ease:"power3.out",delay:.1}))},p=r=>{const{id:c}=r.detail;if(c==="bh-hero"){const l=t.current?.querySelector(`[data-panel-id="${c}"]`);if(l){const f=l.querySelector(".bh-hero-parallax");f&&L.killTweensOf(f)}}},M=setTimeout(()=>{window.dispatchEvent(new CustomEvent($,{detail:{id:"bh-hero"}}))},80);return window.addEventListener($,s),window.addEventListener(K,p),()=>{clearTimeout(M),window.removeEventListener($,s),window.removeEventListener(K,p)}},{scope:t});const m=s=>{s.target.style.opacity="0"};return e.jsxs("div",{"data-page":"biograph-horizon",children:[e.jsxs("nav",{className:"bh-nav",children:[e.jsxs(Q,{to:"/",className:"bh-nav-back",children:[e.jsx("span",{className:"bh-nav-back-arrow",children:"←"})," Back to Portfolio"]}),e.jsx("span",{className:"bh-nav-label",children:"3D Art / Case Study"})]}),e.jsx("nav",{className:"bh-dot-nav","aria-label":"Section navigation",children:ae.map((s,p)=>e.jsx("button",{className:`bh-dot${p===o?" active":""}`,onClick:()=>a(p),title:s.label,"aria-label":`Go to ${s.label}`},s.id))}),e.jsxs("div",{className:"bh-page",ref:t,children:[e.jsx(H,{id:"bh-hero",onRegister:i,children:e.jsxs("section",{className:"bh-hero",children:[e.jsxs("div",{className:"bh-hero-parallax",children:[e.jsx("img",{src:B.heroImage,alt:"Biograph Horizon — full render",className:"bh-hero-bg",onError:m}),e.jsx("div",{className:"bh-hero-vignette","aria-hidden":"true"}),e.jsx("div",{className:"bh-hero-scanlines","aria-hidden":"true"})]}),e.jsxs("div",{className:"bh-hero-content",children:[e.jsxs("div",{className:"bh-hero-eyebrow",children:[e.jsx("span",{className:"bh-hero-eyebrow-line"}),e.jsx("span",{className:"bh-hero-eyebrow-text",children:B.eyebrow})]}),e.jsxs("h1",{className:"bh-hero-title",children:[e.jsx("span",{className:"bh-hero-title-line",children:e.jsx("span",{children:B.titleLine1})}),e.jsx("span",{className:"bh-hero-title-line",children:e.jsx("span",{className:"gold",children:B.titleLine2})})]}),e.jsx("p",{className:"bh-hero-sub",children:B.sub}),e.jsx("div",{className:"bh-hero-meta",children:B.meta.map((s,p)=>e.jsxs("div",{style:{display:"contents"},children:[p>0&&e.jsx("div",{className:"bh-meta-divider"}),e.jsxs("div",{className:"bh-meta-item",children:[e.jsx("span",{className:"bh-meta-label",children:s.label}),e.jsx("span",{className:"bh-meta-value",children:s.value})]})]},s.label))})]}),e.jsxs("div",{className:"bh-hero-scroll",role:"button",tabIndex:0,"aria-label":"Next section",onClick:()=>a(1),onKeyDown:s=>s.key==="Enter"&&a(1),children:[e.jsx("span",{className:"bh-hero-scroll-text",children:"Scroll"}),e.jsx("div",{className:"bh-hero-scroll-line"})]})]})}),e.jsx(H,{id:"bh-overview",onRegister:i,children:e.jsxs("section",{className:"bh-overview",children:[e.jsxs("div",{className:"bh-overview-text",children:[e.jsx("h2",{dangerouslySetInnerHTML:{__html:B.overview.heading}}),e.jsx("p",{children:B.overview.text})]}),e.jsx("div",{className:"bh-overview-stats",children:B.overview.stats.map(s=>e.jsxs("div",{className:"bh-stat",children:[e.jsxs("div",{className:"bh-stat-num","data-val":String(s.num),"data-suffix":s.suffix,children:[s.num,s.suffix]}),e.jsx("div",{className:"bh-stat-label",children:s.label})]},s.label))})]})}),e.jsx(H,{id:"bh-gallery",scrollable:!0,onRegister:i,children:e.jsxs("section",{className:"bh-gallery",children:[e.jsxs("div",{className:"bh-section-label bh-anim",children:[e.jsx("span",{className:"bh-section-num",children:"01"}),e.jsx("span",{className:"bh-section-line"}),e.jsx("span",{className:"bh-section-text",children:"Gallery"})]}),e.jsx("div",{className:"bh-gallery-grid",children:B.gallery.map(s=>e.jsxs("div",{className:`bh-gallery-item bh-gallery-item--${s.size} bh-anim`,children:[e.jsx("img",{src:s.src,alt:s.desc,loading:"lazy",draggable:!1,onError:m}),e.jsxs("div",{className:"bh-gallery-caption",children:[e.jsx("div",{className:"bh-gallery-caption-angle",children:s.angle}),e.jsx("div",{className:"bh-gallery-caption-desc",children:s.desc})]})]},s.src))})]})}),e.jsx(H,{id:"bh-bts",scrollable:!0,onRegister:i,children:e.jsxs("section",{className:"bh-gallery",children:[e.jsxs("div",{className:"bh-section-label bh-anim",children:[e.jsx("span",{className:"bh-section-num",children:"02"}),e.jsx("span",{className:"bh-section-line"}),e.jsx("span",{className:"bh-section-text",children:"Behind the Scenes"})]}),e.jsx("div",{className:"bh-gallery-grid",children:B.wireframe.map(s=>e.jsxs("div",{className:"bh-gallery-item bh-gallery-item--side bh-anim",children:[e.jsx("img",{src:s.src,alt:s.desc,loading:"lazy",draggable:!1,onError:m}),e.jsxs("div",{className:"bh-gallery-caption",children:[e.jsx("div",{className:"bh-gallery-caption-angle",children:s.angle}),e.jsx("div",{className:"bh-gallery-caption-desc",children:s.desc})]})]},s.src))})]})}),e.jsx(H,{id:"bh-viewer",scrollable:!0,onRegister:i,children:e.jsxs("section",{className:"bh-viewer",children:[e.jsxs("div",{className:"bh-viewer-header bh-anim",children:[e.jsxs("h2",{className:"bh-viewer-title",children:["Interactive ",e.jsx("span",{className:"gold",children:"3D Viewer"})]}),e.jsxs("div",{className:"bh-viewer-hint",children:[e.jsx("span",{className:"bh-viewer-hint-dot"}),"Drag to rotate"]})]}),e.jsx("div",{className:"bh-anim",children:e.jsx(Ne,{})})]})}),e.jsxs(H,{id:"bh-specs",scrollable:!0,onRegister:i,children:[e.jsxs("section",{className:"bh-specs",children:[e.jsxs("div",{className:"bh-section-label bh-anim",children:[e.jsx("span",{className:"bh-section-num",children:"03"}),e.jsx("span",{className:"bh-section-line"}),e.jsx("span",{className:"bh-section-text",children:"Technical Breakdown"})]}),e.jsx("div",{className:"bh-specs-grid",children:B.specs.map(s=>e.jsxs("div",{className:"bh-spec-block bh-anim",children:[e.jsx("div",{className:"bh-spec-icon",children:s.icon}),e.jsx("div",{className:"bh-spec-title",children:s.title}),e.jsx("div",{className:"bh-spec-rows",children:s.rows.map(p=>e.jsxs("div",{className:"bh-spec-row",children:[e.jsx("span",{className:"bh-spec-key",children:p.key}),e.jsx("span",{className:`bh-spec-val${p.val==="TBD"?" gold":""}`,children:p.val})]},p.key))})]},s.title))})]}),e.jsxs("section",{className:"bh-tools",children:[e.jsxs("div",{className:"bh-section-label bh-anim",children:[e.jsx("span",{className:"bh-section-num",children:"04"}),e.jsx("span",{className:"bh-section-line"}),e.jsx("span",{className:"bh-section-text",children:"Tools Used"})]}),e.jsx("div",{className:"bh-tools-grid",children:B.tools.map(s=>e.jsxs("div",{className:"bh-tool-chip bh-anim",children:[e.jsx("span",{className:"bh-tool-chip-dot"}),e.jsx("span",{className:"bh-tool-name",children:s.name}),e.jsx("span",{className:"bh-tool-chip-divider"}),e.jsx("span",{className:"bh-tool-role",children:s.role})]},s.name))})]}),e.jsxs("section",{className:"bh-process",children:[e.jsxs("div",{className:"bh-section-label bh-anim",children:[e.jsx("span",{className:"bh-section-num",children:"05"}),e.jsx("span",{className:"bh-section-line"}),e.jsx("span",{className:"bh-section-text",children:"Process"})]}),e.jsx("div",{className:"bh-process-steps",children:B.process.map((s,p)=>e.jsxs("div",{className:"bh-step bh-anim",children:[e.jsx("span",{className:"bh-step-num",children:String(p+1).padStart(2,"0")}),e.jsx("div",{className:"bh-step-title",children:s.title}),e.jsx("p",{className:"bh-step-desc",children:s.desc})]},s.title))})]}),e.jsxs("footer",{className:"bh-footer bh-anim",children:[e.jsxs("p",{className:"bh-footer-copy",children:["© ",new Date().getFullYear()," Reno Febri —"," ",e.jsx("span",{children:"Biograph Horizon"})]}),e.jsx(Q,{to:"/",className:"bh-back-btn",children:"← Back to Portfolio"})]})]})]})]})}const Se={"forbidden-space":be,biographhorizon:ke},Me=ie(function(){const{slug:o}=le(),a=de.find(m=>m.slug===o);if(!a)return e.jsxs("div",{style:{padding:"120px 40px",textAlign:"center",fontFamily:"var(--font-mono)"},children:[e.jsx("p",{style:{color:"var(--text-muted)",fontSize:"0.8rem",letterSpacing:"0.1em"},children:"PROJECT NOT FOUND"}),e.jsx("a",{href:"/",style:{color:"var(--accent-primary)",marginTop:"24px",display:"inline-block"},children:"← Back to Portfolio"})]});const i=o?Se[o]:void 0;return i?e.jsx(i,{}):e.jsxs("div",{style:{padding:"120px 40px 60px",maxWidth:"800px",margin:"0 auto"},children:[e.jsx("a",{href:"/",style:{fontFamily:"var(--font-mono)",fontSize:"0.75rem",letterSpacing:"0.08em",color:"var(--color-text-muted)",display:"flex",alignItems:"center",gap:"8px",marginBottom:"40px",transition:"color 0.2s"},children:"← Back to Portfolio"}),e.jsx("p",{style:{fontFamily:"var(--font-mono)",fontSize:"0.7rem",letterSpacing:"0.12em",color:"var(--accent-primary)",marginBottom:"12px"},children:a.categoryLabel.toUpperCase()}),e.jsx("h1",{style:{fontFamily:"var(--font-display)",fontSize:"clamp(3rem, 8vw, 6rem)",fontWeight:800,textTransform:"uppercase",lineHeight:.95,marginBottom:"32px",color:"var(--text-primary)"},children:a.title}),e.jsx("p",{style:{fontSize:"1.1rem",fontWeight:300,lineHeight:1.75,color:"var(--text-secondary)",marginBottom:"40px"},children:a.description}),e.jsx("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap",marginBottom:"48px"},children:a.tags.map(m=>e.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:"0.7rem",letterSpacing:"0.08em",color:"var(--color-text-muted)",background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)",padding:"4px 12px",borderRadius:"3px"},children:m},m))}),e.jsxs("div",{style:{display:"flex",gap:"16px",flexWrap:"wrap"},children:[a.link&&e.jsx("a",{href:a.link,target:"_blank",rel:"noopener noreferrer",className:"btn-primary",children:"View Project ↗"}),a.itchLink&&e.jsx("a",{href:a.itchLink,target:"_blank",rel:"noopener noreferrer",className:"btn-primary",children:"Play on itch.io ↗"}),a.githubLink&&e.jsx("a",{href:a.githubLink,target:"_blank",rel:"noopener noreferrer",className:"btn-secondary",children:"GitHub →"})]})]})});export{Me as default};
