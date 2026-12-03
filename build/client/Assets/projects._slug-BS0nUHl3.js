const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/GLTFLoader-nBVbhmug.js","assets/three.module-BX2Vlr8r.js"])))=>i.map(i=>d[i]);
import{r as c,j as e,a as se,w as ce,b as de}from"./jsx-runtime-CFh6JGtC.js";import{_ as ae,u as pe,g as M,S as Y,p as fe}from"./projects-DHWD6kMs.js";function he(){c.useEffect(()=>{const t=document.createElement("style");return t.id="fs-cursor-override",t.textContent=`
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
    `,document.head.appendChild(t),document.body.classList.add("fs-page-active"),()=>{t.remove(),document.body.classList.remove("fs-page-active")}},[])}function me(){const[t,d]=c.useState("enter");return c.useEffect(()=>{const o=setTimeout(()=>d("visible"),80);return()=>clearTimeout(o)},[]),{phase:t,exit:o=>{d("exit"),setTimeout(o,700)}}}function xe(t){c.useEffect(()=>{const d=t.current;if(!d)return;const r=d.getContext("2d");if(!r)return;let o=0,g=0;const s={r:0,g:200,b:255},h={r:255,g:107,b:53},l=120;let a=[],i=0;function p(){o=d.width=window.innerWidth,g=d.height=window.innerHeight}p(),window.addEventListener("resize",p,{passive:!0});function f(n,y){return Math.random()*(y-n)+n}a=Array.from({length:l},()=>({x:f(0,o),y:f(0,g),r:f(.5,2.2),vy:f(.015,.1),vx:f(-.03,.03),alpha:f(.06,.45),pulse:f(0,Math.PI*2),ps:f(.003,.012),tint:Math.random()<.1?h:s}));function m(){r.clearRect(0,0,o,g),a.forEach(n=>{n.pulse+=n.ps;const y=n.alpha*(.5+.5*Math.sin(n.pulse));r.beginPath(),r.arc(n.x,n.y,n.r,0,Math.PI*2),r.fillStyle=`rgba(${n.tint.r},${n.tint.g},${n.tint.b},${y})`,r.fill(),n.x+=n.vx,n.y-=n.vy,n.y<-4&&(n.y=g+4,n.x=f(0,o)),n.x<-4&&(n.x=o+4),n.x>o+4&&(n.x=-4)}),i=requestAnimationFrame(m)}return m(),()=>{cancelAnimationFrame(i),window.removeEventListener("resize",p)}},[t])}function ge(){c.useEffect(()=>{const t=document.querySelectorAll(".fs-reveal");if(!t.length)return;const d=new IntersectionObserver(r=>r.forEach(o=>{o.isIntersecting&&(o.target.classList.add("fs-revealed"),d.unobserve(o.target))}),{threshold:.12,rootMargin:"0px 0px -60px 0px"});return t.forEach(r=>d.observe(r)),()=>d.disconnect()},[])}function ue({text:t,className:d=""}){return e.jsx("span",{className:`fs-glitch ${d}`,"data-text":t,children:t})}function be({src:t,onClose:d}){return c.useEffect(()=>{const r=o=>{o.key==="Escape"&&d()};return document.addEventListener("keydown",r),()=>document.removeEventListener("keydown",r)},[d]),e.jsxs("div",{className:"fs-lightbox",onClick:d,children:[e.jsx("button",{className:"fs-lightbox__close",onClick:d,children:"✕"}),e.jsxs("div",{className:"fs-lightbox__frame",onClick:r=>r.stopPropagation(),children:[e.jsx("div",{className:"fs-lightbox__scan"}),e.jsx("img",{src:t,alt:"Screenshot",className:"fs-lightbox__img"}),e.jsx("div",{className:"fs-lightbox__corner fs-lightbox__corner--tl"}),e.jsx("div",{className:"fs-lightbox__corner fs-lightbox__corner--tr"}),e.jsx("div",{className:"fs-lightbox__corner fs-lightbox__corner--bl"}),e.jsx("div",{className:"fs-lightbox__corner fs-lightbox__corner--br"})]})]})}function ve(){const t=c.useRef(null),[d,r]=c.useState(null),{phase:o}=me();he(),xe(t),ge();const g=["https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5NDQ3MS5wbmc=/original/RVvsqd.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MTk2MC5wbmc=/original/G5mEIZ.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MTkyNy5wbmc=/original/tQvQJg.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MzI4OS5wbmc=/original/nxHC5y.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MzI5Mi5wbmc=/original/rW0scz.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MzI5My5wbmc=/original/NJ7BSU.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MzI4OC5wbmc=/original/q2KVKO.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MzI5MC5wbmc=/original/kZKuG9.png"],s=[{num:"01",title:"Boss Fight Programming",icon:"⬡",tags:["C#","Unity","Boss AI","UI System"],desc:"Designed and implemented the entire boss encounter system — multi-phase AI state machines, attack logic, and in-game UI for boss health & phase indicators."},{num:"02",title:"Boss VFX Artist",icon:"◈",tags:["VFX Graph","Shader Graph"],desc:"Created all visual effects for the boss fight — portal summons, slam shockwaves, laser beams, projectile effects, hit reactions, and death VFX."}],h=[{initials:"RFK",name:"Robbani Fadhillah Kafura",role:"Game Designer · Programmer",isMe:!1},{initials:"RF",name:"Reno Febriyanto",role:"Programmer · VFX Artist",isMe:!0},{initials:"AFK",name:"Adinda Fadilla Kirana Dewi",role:"Game Artist 2D",isMe:!1},{initials:"PP",name:"Putu Pande",role:"Game Artist 2D",isMe:!1}],l=[{value:"2D",label:"Art Style"},{value:"∞",label:"Time Loops"},{value:"4",label:"Team Members"},{value:"HTML5",label:"Platform"}];return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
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
      `}),e.jsxs("div",{"data-page":"forbidden-space",children:[e.jsx("canvas",{ref:t,className:"fs-canvas"}),e.jsx("div",{className:"fs-scanlines"}),e.jsx("div",{className:"fs-grid-bg"}),e.jsx("div",{className:"fs-top-glow"}),e.jsxs("nav",{className:"fs-nav",children:[e.jsxs("a",{href:"/",className:"fs-nav__back",children:[e.jsx("span",{className:"fs-nav__back-arrow",children:"←"}),"Back to Portfolio"]}),e.jsxs("div",{className:"fs-nav__center",children:[e.jsx("span",{className:"fs-nav__badge",children:"Game"}),e.jsx("span",{className:"fs-nav__title",children:"Forbidden Space"})]}),e.jsx("a",{href:"https://wubblyduby.itch.io/forbidden-space",target:"_blank",rel:"noopener noreferrer",className:"fs-nav__cta",children:"Play on itch.io ↗"})]}),e.jsx("div",{className:`fs-wrapper phase-${o}`,children:e.jsxs("div",{className:"fs-content",children:[e.jsxs("section",{className:"fs-hero",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"fs-hero__tags",children:[e.jsx("span",{className:"fs-hero__tag fs-hero__tag--cyan",children:"ROGUELIKE · 2D · SHOOTER"}),e.jsx("span",{className:"fs-hero__tag fs-hero__tag--orange",children:"Unity"}),e.jsx("span",{className:"fs-hero__tag fs-hero__tag--neutral",children:"Released · 2026"})]}),e.jsxs("h1",{className:"fs-hero__heading",children:[e.jsx("span",{className:"fs-hero__heading-line1",children:e.jsx(ue,{text:"FORBIDDEN"})}),e.jsx("span",{className:"fs-hero__heading-line2",children:"SPACE"})]}),e.jsx("p",{className:"fs-hero__tagline",children:"A cosmic time-loop roguelike where death resets the universe."}),e.jsxs("div",{className:"fs-hero__role-row",children:[e.jsx("span",{className:"fs-dot"}),e.jsx("span",{className:"fs-hero__role-label",children:"My Role"}),e.jsx("span",{className:"fs-hero__role-value",children:"Programmer · VFX Artist"})]}),e.jsxs("div",{className:"fs-hero__cta",children:[e.jsx("a",{href:"https://wubblyduby.itch.io/forbidden-space",target:"_blank",rel:"noopener noreferrer",className:"fs-btn-primary",children:"Play Free on itch.io ↗"}),e.jsx("a",{href:"#overview",className:"fs-btn-outline",children:"Case Study ↓"})]})]}),e.jsxs("div",{className:"fs-hero__img-wrap",children:[e.jsx("img",{src:"/Assets/project/game/ForbiddenSpace/ForbiddenSpacePreview.png",alt:"Forbidden Space Preview",className:"fs-hero__img",onError:a=>{a.target.style.opacity="0"}}),e.jsx("div",{className:"fs-corner fs-corner--tl"}),e.jsx("div",{className:"fs-corner fs-corner--tr"}),e.jsx("div",{className:"fs-corner fs-corner--bl"}),e.jsx("div",{className:"fs-corner fs-corner--br"})]})]}),e.jsx("div",{className:"fs-h-line"}),e.jsx("section",{className:"fs-section fs-section--dark",id:"overview",children:e.jsxs("div",{className:"fs-container",children:[e.jsx("p",{className:"fs-eyebrow fs-reveal",children:"01 — Story"}),e.jsxs("div",{className:"fs-story-grid",children:[e.jsxs("div",{className:"fs-reveal fs-delay-1",children:[e.jsx("h2",{className:"fs-story__heading",children:"Trapped in a Cosmic Loop"}),e.jsxs("p",{className:"fs-story__p",children:["In a remote corner of the universe lies a mysterious place known as"," ",e.jsx("em",{children:'"The Forbidden Space."'})," It is the domain of a four-dimensional extraterrestrial being capable of manipulating time itself."]}),e.jsxs("p",{className:"fs-story__p",children:["Players take control of a spacecraft named"," ",e.jsx("strong",{children:'J4-RW0 — "Jarwo"'})," — who accidentally enters The Forbidden Space. Trapped within, Jarwo becomes nothing more than a plaything for the powerful entity, which endlessly resets and repeats time."]})]}),e.jsx("div",{className:"fs-stats-grid fs-reveal fs-delay-2",children:l.map(a=>e.jsxs("div",{className:"fs-stat",children:[e.jsx("div",{className:"fs-stat__val",children:a.value}),e.jsx("div",{className:"fs-stat__label",children:a.label})]},a.label))})]})]})}),e.jsx("div",{className:"fs-h-line"}),e.jsx("section",{className:"fs-section fs-section--darker",children:e.jsxs("div",{className:"fs-container",children:[e.jsx("p",{className:"fs-eyebrow fs-reveal",children:"02 — Gameplay"}),e.jsxs("div",{className:"fs-video-wrap fs-reveal fs-delay-1",children:[e.jsx("div",{className:"fs-video-frame",children:e.jsx("iframe",{src:"https://www.youtube.com/embed/jWMfVkl7hZA",title:"Forbidden Space Gameplay",allow:"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",allowFullScreen:!0})}),e.jsx("p",{className:"fs-video-caption",children:"Gameplay Trailer — Forbidden Space · 2026"})]})]})}),e.jsx("div",{className:"fs-h-line"}),e.jsx("section",{className:"fs-section fs-section--dark",children:e.jsxs("div",{className:"fs-container",children:[e.jsx("p",{className:"fs-eyebrow fs-reveal",children:"03 — Screenshots"}),e.jsx("div",{className:"fs-gallery fs-reveal fs-delay-1",children:g.map((a,i)=>e.jsx("div",{className:`fs-gallery__item${i===0||i===3?" fs-gallery__item--tall":""}`,onClick:()=>r(a),children:e.jsx("img",{src:a,alt:`Screenshot ${i+1}`,loading:"lazy"})},i))})]})}),e.jsx("div",{className:"fs-h-line"}),e.jsx("section",{className:"fs-section fs-section--darker",children:e.jsxs("div",{className:"fs-container",children:[e.jsx("p",{className:"fs-eyebrow fs-reveal",children:"04 — My Contribution"}),e.jsx("div",{className:"fs-contrib-grid",children:s.map(a=>e.jsxs("div",{className:"fs-contrib-card fs-reveal fs-delay-1",children:[e.jsx("div",{className:"fs-contrib-card__num",children:a.num}),e.jsx("span",{className:"fs-contrib-card__icon",children:a.icon}),e.jsx("h3",{className:"fs-contrib-card__title",children:a.title}),e.jsx("p",{className:"fs-contrib-card__desc",children:a.desc}),e.jsx("div",{className:"fs-contrib-card__tags",children:a.tags.map(i=>e.jsx("span",{className:"fs-contrib-tag",children:i},i))})]},a.num))})]})}),e.jsx("div",{className:"fs-h-line"}),e.jsx("section",{className:"fs-section fs-section--dark",children:e.jsxs("div",{className:"fs-container",children:[e.jsx("p",{className:"fs-eyebrow fs-reveal",children:"05 — Team"}),e.jsx("div",{className:"fs-team-grid fs-reveal fs-delay-1",children:h.map(a=>e.jsxs("div",{className:`fs-team-card${a.isMe?" fs-team-card--me":""}`,children:[e.jsx("div",{className:`fs-team-card__avatar${a.isMe?" fs-team-card__avatar--me":" fs-team-card__avatar--other"}`,children:a.initials}),e.jsxs("div",{children:[e.jsx("div",{className:"fs-team-card__name",children:a.name}),e.jsx("div",{className:"fs-team-card__role",children:a.role})]}),a.isMe&&e.jsx("span",{className:"fs-team-card__you",children:"You"})]},a.initials))})]})}),e.jsxs("div",{className:"fs-cta",children:[e.jsx("p",{className:"fs-cta__tagline fs-reveal",children:"The loop awaits."}),e.jsxs("h2",{className:"fs-cta__heading fs-reveal fs-delay-1",children:["Ready to enter",e.jsx("br",{}),"The Forbidden Space?"]}),e.jsxs("div",{className:"fs-cta__buttons fs-reveal fs-delay-2",children:[e.jsx("a",{href:"https://wubblyduby.itch.io/forbidden-space",target:"_blank",rel:"noopener noreferrer",className:"fs-btn-primary",children:"Play Free Now — itch.io ↗"}),e.jsx("a",{href:"/",className:"fs-btn-outline",children:"← Back to Portfolio"})]})]}),e.jsx("footer",{className:"fs-footer",children:e.jsxs("div",{className:"fs-footer__inner",children:[e.jsx("span",{className:"fs-footer__copy",children:"© 2026 Reno Febriyanto"}),e.jsx("div",{className:"fs-footer__links",children:[["GitHub","https://github.com/RenoFebriyanto"],["itch.io","https://catmounth.itch.io"],["LinkedIn","https://linkedin.com/in/renofebriyanto/"]].map(([a,i])=>e.jsx("a",{href:i,target:"_blank",rel:"noopener noreferrer",className:"fs-footer__link",children:a},a))})]})})]})}),d&&e.jsx(be,{src:d,onClose:()=>r(null)})]})]})}const ye=650,je=800;function X(t){return t.scrollTop<=4}function K(t){return t.scrollTop+t.clientHeight>=t.scrollHeight-8}function V(t){return t.scrollHeight>t.clientHeight+8}function re(t,d){let r=t instanceof HTMLElement?t:null;for(;r&&r!==d;){const o=window.getComputedStyle(r).overflowY;if((o==="auto"||o==="scroll")&&V(r))return r;r=r.parentElement}return d}function we({panels:t,enterEvent:d="sectionenter",leaveEvent:r="sectionleave",leaveDelay:o,transitionDuration:g=ye,navCooldown:s=je}){const[h,l]=c.useState(0),a=c.useRef(!1),i=c.useRef(0),p=c.useRef(null),f=c.useRef(0),m=c.useRef(new Map),n=c.useRef(new Map),y=c.useRef(t);c.useEffect(()=>{y.current=t},[t]);const w=c.useCallback(u=>m.current.get(u),[]),k=(u,b)=>{u.dataset.visible=b?"true":"false"},N=c.useCallback((u,b)=>{const E=y.current;if(u<0||u>=E.length)return;const _=performance.now();if(a.current||_-i.current<s)return;const z=f.current;if(u===z)return;a.current=!0,i.current=_;const C=b??(u>z?"next":"prev");p.current=C;const S=E[z],T=E[u],P=w(S.id),j=w(T.id);if(!P||!j){a.current=!1;return}n.current.set(S.id,P.scrollTop);const F=C==="next"?"-8%":"8%",I=C==="next"?"8%":"-8%";window.dispatchEvent(new CustomEvent(r,{detail:{id:S.id,direction:C}}));const H=()=>{P.style.transition=`transform ${g}ms cubic-bezier(0.4,0,1,1), opacity ${g*.75}ms ease`,P.style.transform=`translateY(${F})`,P.style.opacity="0",P.style.pointerEvents="none",j.style.transition="none",j.style.transform=`translateY(${I})`,j.style.opacity="0",j.style.pointerEvents="none",k(j,!0),T.scrollable&&(j.scrollTop=n.current.get(T.id)??0),j.getBoundingClientRect(),j.style.transition=`transform ${g}ms cubic-bezier(0.16,1,0.3,1), opacity ${g}ms ease`,j.style.transform="translateY(0)",j.style.opacity="1",f.current=u,l(u),window.dispatchEvent(new CustomEvent(d,{detail:{id:T.id,direction:C}})),setTimeout(()=>{k(P,!1),P.style.cssText="",j.style.transition="",j.style.pointerEvents="",a.current=!1},g+60)},O=Math.max(0,o?.(S.id)??0);O===0?H():window.setTimeout(H,O)},[w,d,r,o,g,s]),x=c.useCallback(()=>N(f.current+1,"next"),[N]),R=c.useCallback(()=>N(f.current-1,"prev"),[N]),A=c.useCallback((u,b)=>{const E=y.current;b?(m.current.set(u,b),k(b,u===E[0]?.id)):m.current.delete(u)},[]);return c.useEffect(()=>{let u=0,b=0;const E=_=>{if(_.defaultPrevented)return;if(a.current){_.preventDefault();return}const z=f.current,C=w(y.current[z].id),S=C?re(_.target,C):null;if(!(_.target instanceof Element&&_.target.closest("[data-horizontal-projects]"))&&S&&V(S)&&(_.deltaY>0&&!K(S)||_.deltaY<0&&!X(S)))return;_.preventDefault();const P=performance.now();if(P-i.current<s)return;const j=_.deltaY>0?"next":"prev";p.current&&j!==p.current&&P-i.current<350||(u+=_.deltaY,window.clearTimeout(b),b=window.setTimeout(()=>{u=0},220),!(Math.abs(u)<45)&&(u=0,j==="next"?x():R()))};return window.addEventListener("wheel",E,{passive:!1}),()=>{window.clearTimeout(b),window.removeEventListener("wheel",E)}},[x,R,w,s]),c.useEffect(()=>{let u=0,b=null;const E=z=>{u=z.touches[0].clientY,b=z.target},_=z=>{if(z.defaultPrevented||a.current)return;const C=u-z.changedTouches[0].clientY,S=performance.now();if(Math.abs(C)<60||S-i.current<s)return;const T=f.current,P=w(y.current[T].id),j=P?re(b,P):null;if(C>0){if(T>=y.current.length-1||j&&V(j)&&!K(j))return;x()}else{if(T<=0||j&&V(j)&&!X(j))return;R()}};return window.addEventListener("touchstart",E,{passive:!0}),window.addEventListener("touchend",_,{passive:!0}),()=>{window.removeEventListener("touchstart",E),window.removeEventListener("touchend",_)}},[x,R,w,s]),c.useEffect(()=>{const u=b=>{const E=document.activeElement?.tagName?.toLowerCase();if(E==="input"||E==="textarea")return;const _=performance.now();if(a.current||_-i.current<s)return;const z=f.current,C=y.current[z],S=w(C.id),T=!!(S&&C.scrollable&&V(S));if(b.key==="ArrowDown"||b.key==="PageDown"){if(T&&!K(S))return;b.preventDefault(),z<y.current.length-1&&x()}else if(b.key==="ArrowUp"||b.key==="PageUp"){if(T&&!X(S))return;b.preventDefault(),z>0&&R()}else b.key==="Home"?(b.preventDefault(),N(0,"prev")):b.key==="End"&&(b.preventDefault(),N(y.current.length-1,"next"))};return window.addEventListener("keydown",u),()=>window.removeEventListener("keydown",u)},[x,R,N,w]),{currentIdx:h,goTo:N,next:x,prev:R,registerPanel:A}}const W="projectenter",Q="projectleave";function Ne(t){return we({panels:t,enterEvent:W,leaveEvent:Q})}const _e="/models/Biograph.glb",ke=.0025,$=.007,te=.88;function Se(){const t=c.useRef(null),d=c.useRef(null),r=c.useRef(!1),[o,g]=c.useState(!1);return c.useEffect(()=>{const s=t.current,h=d.current;if(!s||!h||r.current)return;r.current=!0;const l=s,a=h;let i=!1,p=null,f=null,m=null,n=null,y=null,w=null,k=!1,N={x:0,y:0},x={x:0,y:0};async function R(){const A=await ae(()=>import("./three.module-BX2Vlr8r.js"),[]);if(i)return;const{GLTFLoader:u}=await ae(async()=>{const{GLTFLoader:v}=await import("./GLTFLoader-nBVbhmug.js");return{GLTFLoader:v}},__vite__mapDeps([0,1]));if(i)return;p=new A.WebGLRenderer({canvas:a,antialias:!0,alpha:!0}),p.setPixelRatio(Math.min(window.devicePixelRatio,2)),p.setClearColor(0,0),p.outputColorSpace=A.SRGBColorSpace,p.toneMapping=A.ACESFilmicToneMapping,p.toneMappingExposure=1.15,f=new A.Scene,m=new A.PerspectiveCamera(35,1,.1,100),m.position.set(0,0,6),f.add(new A.AmbientLight(16777215,.55));const b=new A.DirectionalLight(16774112,1.6);b.position.set(3,4,3),f.add(b);const E=new A.DirectionalLight(8962303,.4);E.position.set(-3,-1,2),f.add(E);const _=new A.DirectionalLight(13209899,.5);_.position.set(0,1,-4),f.add(_);function z(){if(!p||!m)return;const v=l.clientWidth,L=l.clientHeight||v;p.setSize(v,L,!1),m.aspect=v/(L||1),m.updateProjectionMatrix()}w=new ResizeObserver(z),w.observe(l),z();function C(v,L=1.4){const U=new A.Box3().setFromObject(v),D=U.getSize(new A.Vector3),J=Math.max(D.x,D.y,D.z);if(!isFinite(J)||J<=0)return;const ie=U.getCenter(new A.Vector3);v.position.sub(ie);const oe=m.fov*Math.PI/180,ee=J/2/Math.tan(oe/2),le=ee/m.aspect,q=L*Math.max(ee,le);m.position.set(0,0,q),m.near=q/100,m.far=q*100,m.updateProjectionMatrix()}new u().load(_e,v=>{if(i)return;const L=v.scene;L.traverse(U=>{if(!U.isMesh||!U.material)return;const D=U.material;D.map&&(D.map.colorSpace=A.SRGBColorSpace),D.needsUpdate=!0}),C(L),f.add(L),n=L,g(!0)},void 0,v=>{console.warn("[BiographViewer] GLB load failed:",v),g(!0)});function S(){i||(y=requestAnimationFrame(S),n&&(x.x*=te,x.y*=te,k||(Math.abs(x.y)<5e-4?n.rotation.y+=ke:(n.rotation.y+=x.y,n.rotation.x+=x.x))),p.render(f,m))}S();const T=v=>{k=!0,N={x:v.clientX,y:v.clientY},x={x:0,y:0},a.style.cursor="grabbing"},P=v=>{!k||!n||(x.y=(v.clientX-N.x)*$,x.x=(v.clientY-N.y)*$,n.rotation.y+=x.y,n.rotation.x+=x.x,N={x:v.clientX,y:v.clientY})},j=()=>{k=!1,a.style.cursor="grab"};a.addEventListener("mousedown",T),window.addEventListener("mousemove",P),window.addEventListener("mouseup",j);let F={x:0,y:0};const I=v=>{k=!0,F={x:v.touches[0].clientX,y:v.touches[0].clientY},x={x:0,y:0}},H=v=>{!k||!n||(x.y=(v.touches[0].clientX-F.x)*$,x.x=(v.touches[0].clientY-F.y)*$,n.rotation.y+=x.y,n.rotation.x+=x.x,F={x:v.touches[0].clientX,y:v.touches[0].clientY})},O=()=>{k=!1};a.addEventListener("touchstart",I,{passive:!0}),a.addEventListener("touchmove",H,{passive:!0}),a.addEventListener("touchend",O),l.__bhCleanup=()=>{a.removeEventListener("mousedown",T),window.removeEventListener("mousemove",P),window.removeEventListener("mouseup",j),a.removeEventListener("touchstart",I),a.removeEventListener("touchmove",H),a.removeEventListener("touchend",O)}}return R(),()=>{i=!0,r.current=!1,y!==null&&cancelAnimationFrame(y),w?.disconnect(),l.__bhCleanup?.(),p&&(p.dispose(),p=null)}},[]),e.jsxs("div",{ref:t,className:"bh-viewer-canvas-wrap",children:[e.jsx("div",{className:"bh-viewer-grid","aria-hidden":"true"}),e.jsx("canvas",{ref:d,"aria-hidden":"true",style:{cursor:"grab"}}),e.jsx("div",{className:"bh-viewer-corner tl","aria-hidden":"true"}),e.jsx("div",{className:"bh-viewer-corner tr","aria-hidden":"true"}),e.jsx("div",{className:"bh-viewer-corner bl","aria-hidden":"true"}),e.jsx("div",{className:"bh-viewer-corner br","aria-hidden":"true"}),e.jsxs("div",{className:`bh-viewer-loading${o?" hidden":""}`,children:[e.jsx("div",{className:"bh-viewer-ring"}),e.jsx("span",{className:"bh-viewer-loading-text",children:"Loading model…"})]})]})}const ne=[{id:"bh-hero",label:"Hero",scrollable:!1},{id:"bh-overview",label:"Overview",scrollable:!1},{id:"bh-gallery",label:"Gallery",scrollable:!0},{id:"bh-bts",label:"Process",scrollable:!0},{id:"bh-viewer",label:"3D View",scrollable:!0},{id:"bh-specs",label:"Specs",scrollable:!0}],B={eyebrow:"Case Study — 3D Art",titleLine1:"Biograph",titleLine2:"Horizon",sub:"A cinematic medical-equipment render exploring material studies, studio lighting, and procedural texturing — fully modeled and rendered in Blender Cycles.",heroImage:"/Assets/images/BiographHorizon.png",meta:[{label:"Year",value:"2025"},{label:"Software",value:"Blender / Cycles"},{label:"Role",value:"3D Artist"},{label:"Category",value:"Product / Hard Surface"}],overview:{heading:'A Study in <span class="gold">Light</span> &amp; Material.',text:"Biograph Horizon explores how studio-grade lighting and PBR material work can elevate a hard-surface medical scanner into something cinematic — built from reference, sculpted detail, and procedural texturing.",stats:[{num:4,suffix:"K",label:"Render Resolution"},{num:3,suffix:"",label:"Material Studies"},{num:6,suffix:"+",label:"Render Passes"},{num:1,suffix:"",label:"Final Hero Shot"}]},gallery:[{src:"/Assets/images/BiographHorizon.png",angle:"Front",desc:"Hero angle — primary render",size:"main"},{src:"/Assets/project/3d/Biograph/side-01.jpg",angle:"Side",desc:"Side profile study",size:"side"},{src:"/Assets/project/3d/Biograph/detail-01.jpg",angle:"Detail",desc:"Close-up panel detail",size:"side"}],wireframe:[{src:"/Assets/project/3d/Biograph/wireframe-01.jpg",angle:"Wireframe",desc:"Topology overview"},{src:"/Assets/project/3d/Biograph/clay-01.jpg",angle:"Clay Render",desc:"Clay / AO pass"}],specs:[{icon:"◆",title:"Modeling",rows:[{key:"Polygon Count",val:"TBD"},{key:"Topology",val:"Quad-based hard surface"},{key:"Modeling Method",val:"Box modeling + Boolean"}]},{icon:"✦",title:"Texturing",rows:[{key:"Texture Resolution",val:"TBD"},{key:"Material Count",val:"TBD"},{key:"Workflow",val:"Substance Painter → Cycles"}]},{icon:"◐",title:"Lighting",rows:[{key:"Render Engine",val:"Cycles"},{key:"Light Setup",val:"Studio 3-point + HDRI"},{key:"Samples",val:"TBD"}]},{icon:"▣",title:"Render",rows:[{key:"Resolution",val:"4K"},{key:"Render Time",val:"TBD"},{key:"Denoiser",val:"OptiX / OIDN"}]}],tools:[{name:"Blender",role:"Modeling & Render"},{name:"Cycles",role:"Render Engine"},{name:"Substance Painter",role:"Texturing"},{name:"Photoshop",role:"Post-Process"}],process:[{title:"Reference & Concept",desc:"Gathering reference imagery and breaking down the scanner’s form language before blocking."},{title:"Modeling & Topology",desc:"Hard-surface modeling with clean quad topology, prioritizing silhouette and panel detail."},{title:"Texturing & Materials",desc:"PBR material authoring in Substance Painter — metal, plastic, and glass studies."},{title:"Lighting & Render",desc:"Studio lighting setup in Cycles, fine-tuned for a clinical yet cinematic mood."}]};function G({id:t,scrollable:d=!1,onRegister:r,children:o}){const g=c.useRef(null);return c.useEffect(()=>(r(t,g.current),()=>r(t,null)),[t,r]),e.jsx("div",{ref:g,className:`bh-panel${d?" bh-panel--scroll":""}`,"data-panel-id":t,children:o})}function ze(){const t=c.useRef(null),{currentIdx:d,goTo:r,registerPanel:o}=Ne(ne);c.useEffect(()=>{const s=document.body,h=document.documentElement,l=s.style.overflow,a=h.style.height,i=h.style.overflow;return s.style.overflow="hidden",h.style.height="100%",h.style.overflow="hidden",()=>{s.style.overflow=l,h.style.height=a,h.style.overflow=i}},[]),c.useEffect(()=>{const s=document.title;return document.title="Biograph Horizon — Reno Febri",()=>{document.title=s}},[]),pe(()=>{const s=a=>{const{id:i}=a.detail,p=t.current?.querySelector(`[data-panel-id="${i}"]`);if(!p)return;if(document.querySelector(".bh-nav")?.classList.toggle("scrolled",i!=="bh-hero"),i==="bh-hero"){const m=p.querySelector(".bh-hero-parallax"),n=p.querySelector(".bh-hero-eyebrow"),y=Array.from(p.querySelectorAll(".bh-hero-title-line span")),w=p.querySelector(".bh-hero-sub"),k=p.querySelector(".bh-hero-meta"),N=p.querySelector(".bh-hero-scroll");m&&(M.killTweensOf(m),M.to(m,{yPercent:-4,duration:20,ease:"sine.inOut",yoyo:!0,repeat:-1}));const x=M.timeline({defaults:{ease:"power3.out"},delay:.1});n&&(M.set(n,{y:24,autoAlpha:0}),x.to(n,{y:0,autoAlpha:1,duration:.7})),y.length>0&&(p.querySelectorAll(".bh-hero-title-line").forEach(R=>{R.style.overflow="visible"}),M.set(y,{yPercent:105,autoAlpha:0}),x.to(y,{yPercent:0,autoAlpha:1,duration:.9,stagger:.14,onComplete:()=>{p.querySelectorAll(".bh-hero-title-line").forEach(R=>{R.style.overflow=""})}},"-=0.4")),w&&(M.set(w,{y:20,autoAlpha:0}),x.to(w,{y:0,autoAlpha:1,duration:.7},"-=0.5")),k&&(M.set(k,{y:16,autoAlpha:0}),x.to(k,{y:0,autoAlpha:1,duration:.65},"-=0.45")),N&&(M.set(N,{y:8,autoAlpha:0}),x.to(N,{y:0,autoAlpha:1,duration:.5,ease:"power2.out"},"-=0.2"));return}if(i==="bh-overview"){M.timeline({defaults:{ease:"power3.out"}}).from(p.querySelector(".bh-overview-text"),{y:32,autoAlpha:0,duration:.85}).from(p.querySelectorAll(".bh-stat"),{y:24,autoAlpha:0,duration:.65,stagger:.1},"-=0.5").call(()=>{p.querySelectorAll(".bh-stat-num").forEach(m=>{const n=parseFloat(m.dataset.val??"0"),y=m.dataset.suffix??"";if(isNaN(n))return;const w={val:0};M.to(w,{val:n,duration:1.4,ease:"power2.out",onUpdate(){m.textContent=`${Math.round(w.val)}${y}`}})})});return}const f=p.querySelectorAll(".bh-anim");f.length&&(M.set(f,{clearProps:"all"}),M.from(f,{y:28,autoAlpha:0,duration:.75,stagger:.1,ease:"power3.out",delay:.1}))},h=a=>{const{id:i}=a.detail;if(i==="bh-hero"){const p=t.current?.querySelector(`[data-panel-id="${i}"]`);if(p){const f=p.querySelector(".bh-hero-parallax");f&&M.killTweensOf(f)}}},l=setTimeout(()=>{window.dispatchEvent(new CustomEvent(W,{detail:{id:"bh-hero"}}))},80);return window.addEventListener(W,s),window.addEventListener(Q,h),()=>{clearTimeout(l),window.removeEventListener(W,s),window.removeEventListener(Q,h)}},{scope:t});const g=s=>{s.target.style.opacity="0"};return e.jsxs("div",{"data-page":"biograph-horizon",children:[e.jsxs("nav",{className:"bh-nav",children:[e.jsxs(se,{to:"/",className:"bh-nav-back",children:[e.jsx("span",{className:"bh-nav-back-arrow",children:"←"})," Back to Portfolio"]}),e.jsx("span",{className:"bh-nav-label",children:"3D Art / Case Study"})]}),e.jsx("nav",{className:"bh-dot-nav","aria-label":"Section navigation",children:ne.map((s,h)=>e.jsx("button",{className:`bh-dot${h===d?" active":""}`,onClick:()=>r(h),title:s.label,"aria-label":`Go to ${s.label}`},s.id))}),e.jsxs("div",{className:"bh-page",ref:t,children:[e.jsx(G,{id:"bh-hero",onRegister:o,children:e.jsxs("section",{className:"bh-hero",children:[e.jsxs("div",{className:"bh-hero-parallax",children:[e.jsx("img",{src:B.heroImage,alt:"Biograph Horizon — full render",className:"bh-hero-bg",onError:g}),e.jsx("div",{className:"bh-hero-vignette","aria-hidden":"true"}),e.jsx("div",{className:"bh-hero-scanlines","aria-hidden":"true"})]}),e.jsxs("div",{className:"bh-hero-content",children:[e.jsxs("div",{className:"bh-hero-eyebrow",children:[e.jsx("span",{className:"bh-hero-eyebrow-line"}),e.jsx("span",{className:"bh-hero-eyebrow-text",children:B.eyebrow})]}),e.jsxs("h1",{className:"bh-hero-title",children:[e.jsx("span",{className:"bh-hero-title-line",children:e.jsx("span",{children:B.titleLine1})}),e.jsx("span",{className:"bh-hero-title-line",children:e.jsx("span",{className:"gold",children:B.titleLine2})})]}),e.jsx("p",{className:"bh-hero-sub",children:B.sub}),e.jsx("div",{className:"bh-hero-meta",children:B.meta.map((s,h)=>e.jsxs("div",{style:{display:"contents"},children:[h>0&&e.jsx("div",{className:"bh-meta-divider"}),e.jsxs("div",{className:"bh-meta-item",children:[e.jsx("span",{className:"bh-meta-label",children:s.label}),e.jsx("span",{className:"bh-meta-value",children:s.value})]})]},s.label))})]}),e.jsxs("div",{className:"bh-hero-scroll",role:"button",tabIndex:0,"aria-label":"Next section",onClick:()=>r(1),onKeyDown:s=>s.key==="Enter"&&r(1),children:[e.jsx("span",{className:"bh-hero-scroll-text",children:"Scroll"}),e.jsx("div",{className:"bh-hero-scroll-line"})]})]})}),e.jsx(G,{id:"bh-overview",onRegister:o,children:e.jsxs("section",{className:"bh-overview",children:[e.jsxs("div",{className:"bh-overview-text",children:[e.jsx("h2",{dangerouslySetInnerHTML:{__html:B.overview.heading}}),e.jsx("p",{children:B.overview.text})]}),e.jsx("div",{className:"bh-overview-stats",children:B.overview.stats.map(s=>e.jsxs("div",{className:"bh-stat",children:[e.jsxs("div",{className:"bh-stat-num","data-val":String(s.num),"data-suffix":s.suffix,children:[s.num,s.suffix]}),e.jsx("div",{className:"bh-stat-label",children:s.label})]},s.label))})]})}),e.jsx(G,{id:"bh-gallery",scrollable:!0,onRegister:o,children:e.jsxs("section",{className:"bh-gallery",children:[e.jsxs("div",{className:"bh-section-label bh-anim",children:[e.jsx("span",{className:"bh-section-num",children:"01"}),e.jsx("span",{className:"bh-section-line"}),e.jsx("span",{className:"bh-section-text",children:"Gallery"})]}),e.jsx("div",{className:"bh-gallery-grid",children:B.gallery.map(s=>e.jsxs("div",{className:`bh-gallery-item bh-gallery-item--${s.size} bh-anim`,children:[e.jsx("img",{src:s.src,alt:s.desc,loading:"lazy",draggable:!1,onError:g}),e.jsxs("div",{className:"bh-gallery-caption",children:[e.jsx("div",{className:"bh-gallery-caption-angle",children:s.angle}),e.jsx("div",{className:"bh-gallery-caption-desc",children:s.desc})]})]},s.src))})]})}),e.jsx(G,{id:"bh-bts",scrollable:!0,onRegister:o,children:e.jsxs("section",{className:"bh-gallery",children:[e.jsxs("div",{className:"bh-section-label bh-anim",children:[e.jsx("span",{className:"bh-section-num",children:"02"}),e.jsx("span",{className:"bh-section-line"}),e.jsx("span",{className:"bh-section-text",children:"Behind the Scenes"})]}),e.jsx("div",{className:"bh-gallery-grid",children:B.wireframe.map(s=>e.jsxs("div",{className:"bh-gallery-item bh-gallery-item--side bh-anim",children:[e.jsx("img",{src:s.src,alt:s.desc,loading:"lazy",draggable:!1,onError:g}),e.jsxs("div",{className:"bh-gallery-caption",children:[e.jsx("div",{className:"bh-gallery-caption-angle",children:s.angle}),e.jsx("div",{className:"bh-gallery-caption-desc",children:s.desc})]})]},s.src))})]})}),e.jsx(G,{id:"bh-viewer",scrollable:!0,onRegister:o,children:e.jsxs("section",{className:"bh-viewer",children:[e.jsxs("div",{className:"bh-viewer-header bh-anim",children:[e.jsxs("h2",{className:"bh-viewer-title",children:["Interactive ",e.jsx("span",{className:"gold",children:"3D Viewer"})]}),e.jsxs("div",{className:"bh-viewer-hint",children:[e.jsx("span",{className:"bh-viewer-hint-dot"}),"Drag to rotate"]})]}),e.jsx("div",{className:"bh-anim",children:e.jsx(Se,{})})]})}),e.jsxs(G,{id:"bh-specs",scrollable:!0,onRegister:o,children:[e.jsxs("section",{className:"bh-specs",children:[e.jsxs("div",{className:"bh-section-label bh-anim",children:[e.jsx("span",{className:"bh-section-num",children:"03"}),e.jsx("span",{className:"bh-section-line"}),e.jsx("span",{className:"bh-section-text",children:"Technical Breakdown"})]}),e.jsx("div",{className:"bh-specs-grid",children:B.specs.map(s=>e.jsxs("div",{className:"bh-spec-block bh-anim",children:[e.jsx("div",{className:"bh-spec-icon",children:s.icon}),e.jsx("div",{className:"bh-spec-title",children:s.title}),e.jsx("div",{className:"bh-spec-rows",children:s.rows.map(h=>e.jsxs("div",{className:"bh-spec-row",children:[e.jsx("span",{className:"bh-spec-key",children:h.key}),e.jsx("span",{className:`bh-spec-val${h.val==="TBD"?" gold":""}`,children:h.val})]},h.key))})]},s.title))})]}),e.jsxs("section",{className:"bh-tools",children:[e.jsxs("div",{className:"bh-section-label bh-anim",children:[e.jsx("span",{className:"bh-section-num",children:"04"}),e.jsx("span",{className:"bh-section-line"}),e.jsx("span",{className:"bh-section-text",children:"Tools Used"})]}),e.jsx("div",{className:"bh-tools-grid",children:B.tools.map(s=>e.jsxs("div",{className:"bh-tool-chip bh-anim",children:[e.jsx("span",{className:"bh-tool-chip-dot"}),e.jsx("span",{className:"bh-tool-name",children:s.name}),e.jsx("span",{className:"bh-tool-chip-divider"}),e.jsx("span",{className:"bh-tool-role",children:s.role})]},s.name))})]}),e.jsxs("section",{className:"bh-process",children:[e.jsxs("div",{className:"bh-section-label bh-anim",children:[e.jsx("span",{className:"bh-section-num",children:"05"}),e.jsx("span",{className:"bh-section-line"}),e.jsx("span",{className:"bh-section-text",children:"Process"})]}),e.jsx("div",{className:"bh-process-steps",children:B.process.map((s,h)=>e.jsxs("div",{className:"bh-step bh-anim",children:[e.jsx("span",{className:"bh-step-num",children:String(h+1).padStart(2,"0")}),e.jsx("div",{className:"bh-step-title",children:s.title}),e.jsx("p",{className:"bh-step-desc",children:s.desc})]},s.title))})]}),e.jsxs("footer",{className:"bh-footer bh-anim",children:[e.jsxs("p",{className:"bh-footer-copy",children:["© ",new Date().getFullYear()," Reno Febri —"," ",e.jsx("span",{children:"Biograph Horizon"})]}),e.jsx(se,{to:"/",className:"bh-back-btn",children:"← Back to Portfolio"})]})]})]})]})}const Z=[{id:1,title:"Mercedes-AMG Black Series — Full Cover Pattern",category:"Cutting Pattern · PDF",spec:"Multi-Panel Body & Mirror Pockets",description:"Complete production cutting template mapped across hood, roof, left/right flanks, rear trim, and mirror pockets with integrated emblem and AMG Black Series placement.",pdfUrl:"/Assets/project/design/veloura/amg-black-series-pattern.pdf",assetUrl:"/Assets/project/design/veloura/amg-black-series-pattern.pdf",ctaLabel:"Open Pattern PDF"},{id:2,title:"AMG Black Series — Panel Graphic",category:"Print Graphic · Vector",spec:"Roof & Rear Transfer Print",description:"Sharp high-contrast AMG Black Series typographic graphic prepared for clean fabric transfer printing across the center roof and rear cover panels.",imageUrl:"/Assets/project/design/veloura/amg-black-series-logo.png",assetUrl:"/Assets/project/design/veloura/amg-black-series-logo.png",ctaLabel:"View Full Graphic"},{id:3,title:"Mercedes-Benz Emblem — Front Crest",category:"Emblem Graphic · Print",spec:"Front Bumper Centerline",description:"Precision monochrome three-pointed star emblem calibrated for the front bumper panel of the custom Veloura protective car cover.",imageUrl:"/Assets/project/design/veloura/mercedes-star-logo.png",assetUrl:"/Assets/project/design/veloura/mercedes-star-logo.png",ctaLabel:"View Full Graphic"}],Ee=["Automotive Patterning","Panel Cut Layout","Print-Ready Graphics","Decal Placement","Client Production"],Pe=[{label:"Client",value:"Veloura Car Cover"},{label:"Category",value:"Pattern & Print Design"},{label:"Deliverable",value:"Cutting Pattern & Decals"},{label:"Vehicle",value:"Mercedes-AMG Black Series"},{label:"Status",value:"Completed · Production Ready"}];function Me(){const[t,d]=c.useState(!1),r=c.useRef(null),o=c.useRef(null),g=c.useRef(null),s=c.useRef(null);c.useEffect(()=>{const l=r.current,a=o.current,i=g.current;if(!l||!a||!i)return;const p=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let f=null,m=null,n=-1;const y=()=>Math.max(0,i.scrollWidth-a.clientWidth),w=()=>{const N=y();if(n!==-1&&Math.abs(N-n)<=4)return;n=N,f?.kill(),m?.kill(),f=null,m=null,M.set(i,{x:0}),s.current&&M.set(s.current,{scaleX:0});const x=Z.length>1&&N>24&&!p;if(d(x),!x){Y.sort(),Y.refresh();return}m=M.to(i,{x:()=>-y(),ease:"none",scrollTrigger:{trigger:l,start:"top top",end:()=>`+=${y()}`,pin:!0,scrub:.8,anticipatePin:1,invalidateOnRefresh:!0,onUpdate:R=>{s.current&&M.set(s.current,{scaleX:R.progress})}}}),f=m.scrollTrigger??null,Y.sort(),Y.refresh()};w();const k=new ResizeObserver(()=>{w()});return k.observe(a),k.observe(i),()=>{k.disconnect(),f?.kill(),m?.kill()}},[]);const h=l=>{document.getElementById(l)?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"})};return e.jsxs("div",{className:"veloura-page",children:[e.jsxs("header",{className:"vexo-nav scrolled veloura-nav",children:[e.jsx("div",{className:"vexo-nav-left",children:e.jsx("a",{href:"/#projects",className:"vexo-nav-link veloura-back-link",children:"← Back to Portfolio"})}),e.jsx("div",{className:"vexo-nav-notch",children:e.jsx("a",{href:"/",className:"vexo-brand-link","aria-label":"Home",children:e.jsx("img",{src:"/Assets/icons/logo/favicon.svg",alt:"Reno Logo",className:"vexo-brand-logo"})})}),e.jsx("div",{className:"vexo-nav-right",children:e.jsxs("div",{className:"vexo-nav-actions",children:[e.jsx("button",{type:"button",className:"vexo-nav-link",onClick:()=>h("veloura-overview"),children:"Overview"}),e.jsx("button",{type:"button",className:"vexo-nav-cta",onClick:()=>h("veloura-designs"),children:"Designs"})]})})]}),e.jsxs("main",{className:"veloura-main",children:[e.jsx("section",{className:"veloura-overview",id:"veloura-overview",children:e.jsxs("div",{className:"container",children:[e.jsxs("div",{className:"section-header-row",children:[e.jsxs("div",{children:[e.jsx("span",{className:"section-kicker",children:"01 — Veloura Cover"}),e.jsxs("h1",{className:"section-title-xl",children:["Veloura",e.jsx("br",{}),"Car Cover."]})]}),e.jsx("p",{className:"section-lead",children:"Custom automotive cover pattern & print-ready graphic design created for Veloura production and client delivery."})]}),e.jsxs("div",{className:"veloura-overview-grid",children:[e.jsxs("div",{className:"veloura-overview-left",children:[e.jsxs("div",{className:"veloura-copy-stack",children:[e.jsxs("p",{className:"veloura-copy",children:[e.jsx("strong",{children:"Veloura"})," is a custom automotive car cover project focused on tailored vehicle protection with clean, manufacturer-inspired branding. Each cover is engineered from vehicle-specific body panels so the fit, seams, and mirror pockets align accurately with the car's silhouette."]}),e.jsxs("p",{className:"veloura-copy",children:["In this project, I designed the ",e.jsx("strong",{children:"full cutting pattern layout"})," ","and ",e.jsx("strong",{children:"print-ready vector graphics"})," — structuring the hood, roof, side flanks, rear trim, and emblem placements into production files ready to be manufactured and delivered directly to the client."]})]}),e.jsx("div",{className:"about-capabilities",children:Ee.map(l=>e.jsx("span",{className:"about-cap-pill",children:l},l))}),e.jsxs("div",{className:"about-stats-row",children:[e.jsxs("div",{className:"stat-block",children:[e.jsxs("div",{className:"stat-num",children:["03",e.jsx("span",{className:"stat-accent",children:"+"})]}),e.jsx("div",{className:"stat-label",children:"Production Assets"})]}),e.jsxs("div",{className:"stat-block",children:[e.jsxs("div",{className:"stat-num",children:["07",e.jsx("span",{className:"stat-accent",children:"x"})]}),e.jsx("div",{className:"stat-label",children:"Cut Panels"})]}),e.jsxs("div",{className:"stat-block",children:[e.jsxs("div",{className:"stat-num",children:["100",e.jsx("span",{className:"stat-accent",children:"%"})]}),e.jsx("div",{className:"stat-label",children:"Print Ready"})]})]})]}),e.jsxs("aside",{className:"about-card veloura-spec-card",children:[e.jsx("div",{className:"veloura-spec-preview",children:e.jsx("img",{src:"/Assets/project/design/veloura/veloura-cover-preview.svg",alt:"Veloura Car Cover Pattern Preview",draggable:!1})}),e.jsx("div",{className:"about-meta-list",children:Pe.map(l=>e.jsxs("div",{className:"about-meta-row",children:[e.jsx("span",{className:"about-meta-key",children:l.label}),e.jsx("span",{className:"about-meta-val",children:l.value})]},l.label))})]})]})]})}),e.jsxs("section",{className:`veloura-designs${t?" veloura-designs--pinned":""}`,id:"veloura-designs",ref:r,children:[e.jsx("div",{className:"container",children:e.jsxs("div",{className:"section-header-row",children:[e.jsxs("div",{children:[e.jsx("span",{className:"section-kicker",children:"02 — Selected Designs"}),e.jsxs("h2",{className:"section-title-xl",children:["Pattern &",e.jsx("br",{}),"Graphics."]})]}),e.jsxs("div",{className:"veloura-designs-header-right",children:[e.jsxs("p",{className:"section-lead",children:[Z.length," production designs",t?" — scroll down to slide.":"."]}),t&&e.jsx("div",{className:"veloura-progress-track","aria-hidden":"true",children:e.jsx("div",{className:"veloura-progress-fill",ref:s})})]})]})}),e.jsx("div",{className:"veloura-viewport",ref:o,children:e.jsx("div",{className:"veloura-track",ref:g,children:Z.map((l,a)=>{const i=String(a+1).padStart(2,"0");return e.jsxs("article",{className:"veloura-design-card",children:[e.jsxs("div",{className:"veloura-design-media",children:[e.jsx("span",{className:"veloura-design-num",children:i}),l.pdfUrl?e.jsx("iframe",{src:`${l.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`,title:l.title,className:"veloura-design-pdf",loading:"lazy"}):l.imageUrl?e.jsx("img",{src:l.imageUrl,alt:l.title,className:"veloura-design-img",loading:"lazy",draggable:!1}):null]}),e.jsxs("div",{className:"veloura-design-body",children:[e.jsxs("div",{className:"veloura-design-meta",children:[e.jsx("span",{children:l.category}),e.jsx("span",{children:l.spec})]}),e.jsx("h3",{className:"veloura-design-title",children:l.title}),e.jsx("p",{className:"veloura-design-desc",children:l.description}),e.jsx("div",{className:"veloura-design-footer",children:e.jsxs("a",{href:l.assetUrl,target:"_blank",rel:"noopener noreferrer",className:"veloura-design-link",children:[l.ctaLabel," ",e.jsx("span",{className:"veloura-design-arrow","aria-hidden":"true",children:"→"})]})})]})]},l.id)})})})]}),e.jsx("footer",{className:"veloura-footer",children:e.jsx("div",{className:"container",children:e.jsxs("div",{className:"footer-bottom veloura-footer-bottom",children:[e.jsx("a",{href:"/#projects",className:"veloura-footer-link",children:"← Back to Selected Work"}),e.jsx("span",{children:"Veloura Car Cover · Client Design"}),e.jsx("button",{type:"button",className:"footer-back-top",onClick:()=>h("veloura-overview"),children:"↑ Back to top"})]})})})]})]})}const Ce={"forbidden-space":ve,biographhorizon:ze,"veloura-cover":Me},Te=ce(function(){const{slug:d}=de(),r=fe.find(g=>g.slug===d);if(!r)return e.jsxs("div",{style:{padding:"120px 40px",textAlign:"center",fontFamily:"var(--font-mono)"},children:[e.jsx("p",{style:{color:"var(--text-muted)",fontSize:"0.8rem",letterSpacing:"0.1em"},children:"PROJECT NOT FOUND"}),e.jsx("a",{href:"/",style:{color:"var(--accent-primary)",marginTop:"24px",display:"inline-block"},children:"← Back to Portfolio"})]});const o=d?Ce[d]:void 0;return o?e.jsx(o,{}):e.jsxs("div",{style:{padding:"120px 40px 60px",maxWidth:"800px",margin:"0 auto"},children:[e.jsx("a",{href:"/",style:{fontFamily:"var(--font-mono)",fontSize:"0.75rem",letterSpacing:"0.08em",color:"var(--color-text-muted)",display:"flex",alignItems:"center",gap:"8px",marginBottom:"40px",transition:"color 0.2s"},children:"← Back to Portfolio"}),e.jsx("p",{style:{fontFamily:"var(--font-mono)",fontSize:"0.7rem",letterSpacing:"0.12em",color:"var(--accent-primary)",marginBottom:"12px"},children:r.categoryLabel.toUpperCase()}),e.jsx("h1",{style:{fontFamily:"var(--font-display)",fontSize:"clamp(3rem, 8vw, 6rem)",fontWeight:800,textTransform:"uppercase",lineHeight:.95,marginBottom:"32px",color:"var(--text-primary)"},children:r.title}),e.jsx("p",{style:{fontSize:"1.1rem",fontWeight:300,lineHeight:1.75,color:"var(--text-secondary)",marginBottom:"40px"},children:r.description}),e.jsx("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap",marginBottom:"48px"},children:r.tags.map(g=>e.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:"0.7rem",letterSpacing:"0.08em",color:"var(--color-text-muted)",background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)",padding:"4px 12px",borderRadius:"3px"},children:g},g))}),e.jsxs("div",{style:{display:"flex",gap:"16px",flexWrap:"wrap"},children:[r.link&&e.jsx("a",{href:r.link,target:"_blank",rel:"noopener noreferrer",className:"btn-primary",children:"View Project ↗"}),r.itchLink&&e.jsx("a",{href:r.itchLink,target:"_blank",rel:"noopener noreferrer",className:"btn-primary",children:"Play on itch.io ↗"}),r.githubLink&&e.jsx("a",{href:r.githubLink,target:"_blank",rel:"noopener noreferrer",className:"btn-secondary",children:"GitHub →"})]})]})});export{Te as default};
