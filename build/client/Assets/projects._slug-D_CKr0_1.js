const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/GLTFLoader-nBVbhmug.js","assets/three.module-BX2Vlr8r.js"])))=>i.map(i=>d[i]);
import{r as d,j as e,a as se,w as ce,b as de}from"./jsx-runtime-CFh6JGtC.js";import{_ as re,u as fe,g as C,S as Y,p as pe}from"./projects-DHWD6kMs.js";function he(){d.useEffect(()=>{const t=document.createElement("style");return t.id="fs-cursor-override",t.textContent=`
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
    `,document.head.appendChild(t),document.body.classList.add("fs-page-active"),()=>{t.remove(),document.body.classList.remove("fs-page-active")}},[])}function me(){const[t,f]=d.useState("enter");return d.useEffect(()=>{const i=setTimeout(()=>f("visible"),80);return()=>clearTimeout(i)},[]),{phase:t,exit:i=>{f("exit"),setTimeout(i,700)}}}function xe(t){d.useEffect(()=>{const f=t.current;if(!f)return;const a=f.getContext("2d");if(!a)return;let i=0,x=0;const r={r:0,g:200,b:255},p={r:255,g:107,b:53},z=120;let s=[],l=0;function o(){i=f.width=window.innerWidth,x=f.height=window.innerHeight}o(),window.addEventListener("resize",o,{passive:!0});function c(n,v){return Math.random()*(v-n)+n}s=Array.from({length:z},()=>({x:c(0,i),y:c(0,x),r:c(.5,2.2),vy:c(.015,.1),vx:c(-.03,.03),alpha:c(.06,.45),pulse:c(0,Math.PI*2),ps:c(.003,.012),tint:Math.random()<.1?p:r}));function m(){a.clearRect(0,0,i,x),s.forEach(n=>{n.pulse+=n.ps;const v=n.alpha*(.5+.5*Math.sin(n.pulse));a.beginPath(),a.arc(n.x,n.y,n.r,0,Math.PI*2),a.fillStyle=`rgba(${n.tint.r},${n.tint.g},${n.tint.b},${v})`,a.fill(),n.x+=n.vx,n.y-=n.vy,n.y<-4&&(n.y=x+4,n.x=c(0,i)),n.x<-4&&(n.x=i+4),n.x>i+4&&(n.x=-4)}),l=requestAnimationFrame(m)}return m(),()=>{cancelAnimationFrame(l),window.removeEventListener("resize",o)}},[t])}function ge(){d.useEffect(()=>{const t=document.querySelectorAll(".fs-reveal");if(!t.length)return;const f=new IntersectionObserver(a=>a.forEach(i=>{i.isIntersecting&&(i.target.classList.add("fs-revealed"),f.unobserve(i.target))}),{threshold:.12,rootMargin:"0px 0px -60px 0px"});return t.forEach(a=>f.observe(a)),()=>f.disconnect()},[])}function ue({text:t,className:f=""}){return e.jsx("span",{className:`fs-glitch ${f}`,"data-text":t,children:t})}function be({src:t,onClose:f}){return d.useEffect(()=>{const a=i=>{i.key==="Escape"&&f()};return document.addEventListener("keydown",a),()=>document.removeEventListener("keydown",a)},[f]),e.jsxs("div",{className:"fs-lightbox",onClick:f,children:[e.jsx("button",{className:"fs-lightbox__close",onClick:f,children:"✕"}),e.jsxs("div",{className:"fs-lightbox__frame",onClick:a=>a.stopPropagation(),children:[e.jsx("div",{className:"fs-lightbox__scan"}),e.jsx("img",{src:t,alt:"Screenshot",className:"fs-lightbox__img"}),e.jsx("div",{className:"fs-lightbox__corner fs-lightbox__corner--tl"}),e.jsx("div",{className:"fs-lightbox__corner fs-lightbox__corner--tr"}),e.jsx("div",{className:"fs-lightbox__corner fs-lightbox__corner--bl"}),e.jsx("div",{className:"fs-lightbox__corner fs-lightbox__corner--br"})]})]})}function ve(){const t=d.useRef(null),[f,a]=d.useState(null),{phase:i}=me();he(),xe(t),ge();const x=["https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5NDQ3MS5wbmc=/original/RVvsqd.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MTk2MC5wbmc=/original/G5mEIZ.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MTkyNy5wbmc=/original/tQvQJg.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MzI4OS5wbmc=/original/nxHC5y.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MzI5Mi5wbmc=/original/rW0scz.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MzI5My5wbmc=/original/NJ7BSU.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MzI4OC5wbmc=/original/q2KVKO.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MzI5MC5wbmc=/original/kZKuG9.png"],r=[{num:"01",title:"Boss Fight Programming",icon:"⬡",tags:["C#","Unity","Boss AI","UI System"],desc:"Designed and implemented the entire boss encounter system — multi-phase AI state machines, attack logic, and in-game UI for boss health & phase indicators."},{num:"02",title:"Boss VFX Artist",icon:"◈",tags:["VFX Graph","Shader Graph"],desc:"Created all visual effects for the boss fight — portal summons, slam shockwaves, laser beams, projectile effects, hit reactions, and death VFX."}],p=[{initials:"RFK",name:"Robbani Fadhillah Kafura",role:"Game Designer · Programmer",isMe:!1},{initials:"RF",name:"Reno Febriyanto",role:"Programmer · VFX Artist",isMe:!0},{initials:"AFK",name:"Adinda Fadilla Kirana Dewi",role:"Game Artist 2D",isMe:!1},{initials:"PP",name:"Putu Pande",role:"Game Artist 2D",isMe:!1}],z=[{value:"2D",label:"Art Style"},{value:"∞",label:"Time Loops"},{value:"4",label:"Team Members"},{value:"HTML5",label:"Platform"}];return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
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
      `}),e.jsxs("div",{"data-page":"forbidden-space",children:[e.jsx("canvas",{ref:t,className:"fs-canvas"}),e.jsx("div",{className:"fs-scanlines"}),e.jsx("div",{className:"fs-grid-bg"}),e.jsx("div",{className:"fs-top-glow"}),e.jsxs("nav",{className:"fs-nav",children:[e.jsxs("a",{href:"/",className:"fs-nav__back",children:[e.jsx("span",{className:"fs-nav__back-arrow",children:"←"}),"Back to Portfolio"]}),e.jsxs("div",{className:"fs-nav__center",children:[e.jsx("span",{className:"fs-nav__badge",children:"Game"}),e.jsx("span",{className:"fs-nav__title",children:"Forbidden Space"})]}),e.jsx("a",{href:"https://wubblyduby.itch.io/forbidden-space",target:"_blank",rel:"noopener noreferrer",className:"fs-nav__cta",children:"Play on itch.io ↗"})]}),e.jsx("div",{className:`fs-wrapper phase-${i}`,children:e.jsxs("div",{className:"fs-content",children:[e.jsxs("section",{className:"fs-hero",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"fs-hero__tags",children:[e.jsx("span",{className:"fs-hero__tag fs-hero__tag--cyan",children:"ROGUELIKE · 2D · SHOOTER"}),e.jsx("span",{className:"fs-hero__tag fs-hero__tag--orange",children:"Unity"}),e.jsx("span",{className:"fs-hero__tag fs-hero__tag--neutral",children:"Released · 2026"})]}),e.jsxs("h1",{className:"fs-hero__heading",children:[e.jsx("span",{className:"fs-hero__heading-line1",children:e.jsx(ue,{text:"FORBIDDEN"})}),e.jsx("span",{className:"fs-hero__heading-line2",children:"SPACE"})]}),e.jsx("p",{className:"fs-hero__tagline",children:"A cosmic time-loop roguelike where death resets the universe."}),e.jsxs("div",{className:"fs-hero__role-row",children:[e.jsx("span",{className:"fs-dot"}),e.jsx("span",{className:"fs-hero__role-label",children:"My Role"}),e.jsx("span",{className:"fs-hero__role-value",children:"Programmer · VFX Artist"})]}),e.jsxs("div",{className:"fs-hero__cta",children:[e.jsx("a",{href:"https://wubblyduby.itch.io/forbidden-space",target:"_blank",rel:"noopener noreferrer",className:"fs-btn-primary",children:"Play Free on itch.io ↗"}),e.jsx("a",{href:"#overview",className:"fs-btn-outline",children:"Case Study ↓"})]})]}),e.jsxs("div",{className:"fs-hero__img-wrap",children:[e.jsx("img",{src:"/Assets/project/game/ForbiddenSpace/ForbiddenSpacePreview.png",alt:"Forbidden Space Preview",className:"fs-hero__img",onError:s=>{s.target.style.opacity="0"}}),e.jsx("div",{className:"fs-corner fs-corner--tl"}),e.jsx("div",{className:"fs-corner fs-corner--tr"}),e.jsx("div",{className:"fs-corner fs-corner--bl"}),e.jsx("div",{className:"fs-corner fs-corner--br"})]})]}),e.jsx("div",{className:"fs-h-line"}),e.jsx("section",{className:"fs-section fs-section--dark",id:"overview",children:e.jsxs("div",{className:"fs-container",children:[e.jsx("p",{className:"fs-eyebrow fs-reveal",children:"01 — Story"}),e.jsxs("div",{className:"fs-story-grid",children:[e.jsxs("div",{className:"fs-reveal fs-delay-1",children:[e.jsx("h2",{className:"fs-story__heading",children:"Trapped in a Cosmic Loop"}),e.jsxs("p",{className:"fs-story__p",children:["In a remote corner of the universe lies a mysterious place known as"," ",e.jsx("em",{children:'"The Forbidden Space."'})," It is the domain of a four-dimensional extraterrestrial being capable of manipulating time itself."]}),e.jsxs("p",{className:"fs-story__p",children:["Players take control of a spacecraft named"," ",e.jsx("strong",{children:'J4-RW0 — "Jarwo"'})," — who accidentally enters The Forbidden Space. Trapped within, Jarwo becomes nothing more than a plaything for the powerful entity, which endlessly resets and repeats time."]})]}),e.jsx("div",{className:"fs-stats-grid fs-reveal fs-delay-2",children:z.map(s=>e.jsxs("div",{className:"fs-stat",children:[e.jsx("div",{className:"fs-stat__val",children:s.value}),e.jsx("div",{className:"fs-stat__label",children:s.label})]},s.label))})]})]})}),e.jsx("div",{className:"fs-h-line"}),e.jsx("section",{className:"fs-section fs-section--darker",children:e.jsxs("div",{className:"fs-container",children:[e.jsx("p",{className:"fs-eyebrow fs-reveal",children:"02 — Gameplay"}),e.jsxs("div",{className:"fs-video-wrap fs-reveal fs-delay-1",children:[e.jsx("div",{className:"fs-video-frame",children:e.jsx("iframe",{src:"https://www.youtube.com/embed/jWMfVkl7hZA",title:"Forbidden Space Gameplay",allow:"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",allowFullScreen:!0})}),e.jsx("p",{className:"fs-video-caption",children:"Gameplay Trailer — Forbidden Space · 2026"})]})]})}),e.jsx("div",{className:"fs-h-line"}),e.jsx("section",{className:"fs-section fs-section--dark",children:e.jsxs("div",{className:"fs-container",children:[e.jsx("p",{className:"fs-eyebrow fs-reveal",children:"03 — Screenshots"}),e.jsx("div",{className:"fs-gallery fs-reveal fs-delay-1",children:x.map((s,l)=>e.jsx("div",{className:`fs-gallery__item${l===0||l===3?" fs-gallery__item--tall":""}`,onClick:()=>a(s),children:e.jsx("img",{src:s,alt:`Screenshot ${l+1}`,loading:"lazy"})},l))})]})}),e.jsx("div",{className:"fs-h-line"}),e.jsx("section",{className:"fs-section fs-section--darker",children:e.jsxs("div",{className:"fs-container",children:[e.jsx("p",{className:"fs-eyebrow fs-reveal",children:"04 — My Contribution"}),e.jsx("div",{className:"fs-contrib-grid",children:r.map(s=>e.jsxs("div",{className:"fs-contrib-card fs-reveal fs-delay-1",children:[e.jsx("div",{className:"fs-contrib-card__num",children:s.num}),e.jsx("span",{className:"fs-contrib-card__icon",children:s.icon}),e.jsx("h3",{className:"fs-contrib-card__title",children:s.title}),e.jsx("p",{className:"fs-contrib-card__desc",children:s.desc}),e.jsx("div",{className:"fs-contrib-card__tags",children:s.tags.map(l=>e.jsx("span",{className:"fs-contrib-tag",children:l},l))})]},s.num))})]})}),e.jsx("div",{className:"fs-h-line"}),e.jsx("section",{className:"fs-section fs-section--dark",children:e.jsxs("div",{className:"fs-container",children:[e.jsx("p",{className:"fs-eyebrow fs-reveal",children:"05 — Team"}),e.jsx("div",{className:"fs-team-grid fs-reveal fs-delay-1",children:p.map(s=>e.jsxs("div",{className:`fs-team-card${s.isMe?" fs-team-card--me":""}`,children:[e.jsx("div",{className:`fs-team-card__avatar${s.isMe?" fs-team-card__avatar--me":" fs-team-card__avatar--other"}`,children:s.initials}),e.jsxs("div",{children:[e.jsx("div",{className:"fs-team-card__name",children:s.name}),e.jsx("div",{className:"fs-team-card__role",children:s.role})]}),s.isMe&&e.jsx("span",{className:"fs-team-card__you",children:"You"})]},s.initials))})]})}),e.jsxs("div",{className:"fs-cta",children:[e.jsx("p",{className:"fs-cta__tagline fs-reveal",children:"The loop awaits."}),e.jsxs("h2",{className:"fs-cta__heading fs-reveal fs-delay-1",children:["Ready to enter",e.jsx("br",{}),"The Forbidden Space?"]}),e.jsxs("div",{className:"fs-cta__buttons fs-reveal fs-delay-2",children:[e.jsx("a",{href:"https://wubblyduby.itch.io/forbidden-space",target:"_blank",rel:"noopener noreferrer",className:"fs-btn-primary",children:"Play Free Now — itch.io ↗"}),e.jsx("a",{href:"/",className:"fs-btn-outline",children:"← Back to Portfolio"})]})]}),e.jsx("footer",{className:"fs-footer",children:e.jsxs("div",{className:"fs-footer__inner",children:[e.jsx("span",{className:"fs-footer__copy",children:"© 2026 Reno Febriyanto"}),e.jsx("div",{className:"fs-footer__links",children:[["GitHub","https://github.com/RenoFebriyanto"],["itch.io","https://catmounth.itch.io"],["LinkedIn","https://linkedin.com/in/renofebriyanto/"]].map(([s,l])=>e.jsx("a",{href:l,target:"_blank",rel:"noopener noreferrer",className:"fs-footer__link",children:s},s))})]})})]})}),f&&e.jsx(be,{src:f,onClose:()=>a(null)})]})]})}const ye=650,je=800;function K(t){return t.scrollTop<=4}function Z(t){return t.scrollTop+t.clientHeight>=t.scrollHeight-8}function V(t){return t.scrollHeight>t.clientHeight+8}function ae(t,f){let a=t instanceof HTMLElement?t:null;for(;a&&a!==f;){const i=window.getComputedStyle(a).overflowY;if((i==="auto"||i==="scroll")&&V(a))return a;a=a.parentElement}return f}function we({panels:t,enterEvent:f="sectionenter",leaveEvent:a="sectionleave",leaveDelay:i,transitionDuration:x=ye,navCooldown:r=je}){const[p,z]=d.useState(0),s=d.useRef(!1),l=d.useRef(0),o=d.useRef(null),c=d.useRef(0),m=d.useRef(new Map),n=d.useRef(new Map),v=d.useRef(t);d.useEffect(()=>{v.current=t},[t]);const j=d.useCallback(g=>m.current.get(g),[]),k=(g,u)=>{g.dataset.visible=u?"true":"false"},w=d.useCallback((g,u)=>{const P=v.current;if(g<0||g>=P.length)return;const N=performance.now();if(s.current||N-l.current<r)return;const S=c.current;if(g===S)return;s.current=!0,l.current=N;const T=u??(g>S?"next":"prev");o.current=T;const _=P[S],A=P[g],M=j(_.id),y=j(A.id);if(!M||!y){s.current=!1;return}n.current.set(_.id,M.scrollTop);const F=T==="next"?"-8%":"8%",$=T==="next"?"8%":"-8%";window.dispatchEvent(new CustomEvent(a,{detail:{id:_.id,direction:T}}));const O=()=>{M.style.transition=`transform ${x}ms cubic-bezier(0.4,0,1,1), opacity ${x*.75}ms ease`,M.style.transform=`translateY(${F})`,M.style.opacity="0",M.style.pointerEvents="none",y.style.transition="none",y.style.transform=`translateY(${$})`,y.style.opacity="0",y.style.pointerEvents="none",k(y,!0),A.scrollable&&(y.scrollTop=n.current.get(A.id)??0),y.getBoundingClientRect(),y.style.transition=`transform ${x}ms cubic-bezier(0.16,1,0.3,1), opacity ${x}ms ease`,y.style.transform="translateY(0)",y.style.opacity="1",c.current=g,z(g),window.dispatchEvent(new CustomEvent(f,{detail:{id:A.id,direction:T}})),setTimeout(()=>{k(M,!1),M.style.cssText="",y.style.transition="",y.style.pointerEvents="",s.current=!1},x+60)},G=Math.max(0,i?.(_.id)??0);G===0?O():window.setTimeout(O,G)},[j,f,a,i,x,r]),h=d.useCallback(()=>w(c.current+1,"next"),[w]),R=d.useCallback(()=>w(c.current-1,"prev"),[w]),E=d.useCallback((g,u)=>{const P=v.current;u?(m.current.set(g,u),k(u,g===P[0]?.id)):m.current.delete(g)},[]);return d.useEffect(()=>{let g=0,u=0;const P=N=>{if(N.defaultPrevented)return;if(s.current){N.preventDefault();return}const S=c.current,T=j(v.current[S].id),_=T?ae(N.target,T):null;if(!(N.target instanceof Element&&N.target.closest("[data-horizontal-projects]"))&&_&&V(_)&&(N.deltaY>0&&!Z(_)||N.deltaY<0&&!K(_)))return;N.preventDefault();const M=performance.now();if(M-l.current<r)return;const y=N.deltaY>0?"next":"prev";o.current&&y!==o.current&&M-l.current<350||(g+=N.deltaY,window.clearTimeout(u),u=window.setTimeout(()=>{g=0},220),!(Math.abs(g)<45)&&(g=0,y==="next"?h():R()))};return window.addEventListener("wheel",P,{passive:!1}),()=>{window.clearTimeout(u),window.removeEventListener("wheel",P)}},[h,R,j,r]),d.useEffect(()=>{let g=0,u=null;const P=S=>{g=S.touches[0].clientY,u=S.target},N=S=>{if(S.defaultPrevented||s.current)return;const T=g-S.changedTouches[0].clientY,_=performance.now();if(Math.abs(T)<60||_-l.current<r)return;const A=c.current,M=j(v.current[A].id),y=M?ae(u,M):null;if(T>0){if(A>=v.current.length-1||y&&V(y)&&!Z(y))return;h()}else{if(A<=0||y&&V(y)&&!K(y))return;R()}};return window.addEventListener("touchstart",P,{passive:!0}),window.addEventListener("touchend",N,{passive:!0}),()=>{window.removeEventListener("touchstart",P),window.removeEventListener("touchend",N)}},[h,R,j,r]),d.useEffect(()=>{const g=u=>{const P=document.activeElement?.tagName?.toLowerCase();if(P==="input"||P==="textarea")return;const N=performance.now();if(s.current||N-l.current<r)return;const S=c.current,T=v.current[S],_=j(T.id),A=!!(_&&T.scrollable&&V(_));if(u.key==="ArrowDown"||u.key==="PageDown"){if(A&&!Z(_))return;u.preventDefault(),S<v.current.length-1&&h()}else if(u.key==="ArrowUp"||u.key==="PageUp"){if(A&&!K(_))return;u.preventDefault(),S>0&&R()}else u.key==="Home"?(u.preventDefault(),w(0,"prev")):u.key==="End"&&(u.preventDefault(),w(v.current.length-1,"next"))};return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[h,R,w,j]),{currentIdx:p,goTo:w,next:h,prev:R,registerPanel:E}}const J="projectenter",Q="projectleave";function Ne(t){return we({panels:t,enterEvent:J,leaveEvent:Q})}const _e="/models/Biograph.glb",ke=.0025,W=.007,te=.88;function Se(){const t=d.useRef(null),f=d.useRef(null),a=d.useRef(!1),[i,x]=d.useState(!1);return d.useEffect(()=>{const r=t.current,p=f.current;if(!r||!p||a.current)return;a.current=!0;const z=r,s=p;let l=!1,o=null,c=null,m=null,n=null,v=null,j=null,k=!1,w={x:0,y:0},h={x:0,y:0};async function R(){const E=await re(()=>import("./three.module-BX2Vlr8r.js"),[]);if(l)return;const{GLTFLoader:g}=await re(async()=>{const{GLTFLoader:b}=await import("./GLTFLoader-nBVbhmug.js");return{GLTFLoader:b}},__vite__mapDeps([0,1]));if(l)return;o=new E.WebGLRenderer({canvas:s,antialias:!0,alpha:!0}),o.setPixelRatio(Math.min(window.devicePixelRatio,2)),o.setClearColor(0,0),o.outputColorSpace=E.SRGBColorSpace,o.toneMapping=E.ACESFilmicToneMapping,o.toneMappingExposure=1.15,c=new E.Scene,m=new E.PerspectiveCamera(35,1,.1,100),m.position.set(0,0,6),c.add(new E.AmbientLight(16777215,.55));const u=new E.DirectionalLight(16774112,1.6);u.position.set(3,4,3),c.add(u);const P=new E.DirectionalLight(8962303,.4);P.position.set(-3,-1,2),c.add(P);const N=new E.DirectionalLight(13209899,.5);N.position.set(0,1,-4),c.add(N);function S(){if(!o||!m)return;const b=z.clientWidth,L=z.clientHeight||b;o.setSize(b,L,!1),m.aspect=b/(L||1),m.updateProjectionMatrix()}j=new ResizeObserver(S),j.observe(z),S();function T(b,L=1.4){const U=new E.Box3().setFromObject(b),D=U.getSize(new E.Vector3),q=Math.max(D.x,D.y,D.z);if(!isFinite(q)||q<=0)return;const oe=U.getCenter(new E.Vector3);b.position.sub(oe);const ie=m.fov*Math.PI/180,ee=q/2/Math.tan(ie/2),le=ee/m.aspect,X=L*Math.max(ee,le);m.position.set(0,0,X),m.near=X/100,m.far=X*100,m.updateProjectionMatrix()}new g().load(_e,b=>{if(l)return;const L=b.scene;L.traverse(U=>{if(!U.isMesh||!U.material)return;const D=U.material;D.map&&(D.map.colorSpace=E.SRGBColorSpace),D.needsUpdate=!0}),T(L),c.add(L),n=L,x(!0)},void 0,b=>{console.warn("[BiographViewer] GLB load failed:",b),x(!0)});function _(){l||(v=requestAnimationFrame(_),n&&(h.x*=te,h.y*=te,k||(Math.abs(h.y)<5e-4?n.rotation.y+=ke:(n.rotation.y+=h.y,n.rotation.x+=h.x))),o.render(c,m))}_();const A=b=>{k=!0,w={x:b.clientX,y:b.clientY},h={x:0,y:0},s.style.cursor="grabbing"},M=b=>{!k||!n||(h.y=(b.clientX-w.x)*W,h.x=(b.clientY-w.y)*W,n.rotation.y+=h.y,n.rotation.x+=h.x,w={x:b.clientX,y:b.clientY})},y=()=>{k=!1,s.style.cursor="grab"};s.addEventListener("mousedown",A),window.addEventListener("mousemove",M),window.addEventListener("mouseup",y);let F={x:0,y:0};const $=b=>{k=!0,F={x:b.touches[0].clientX,y:b.touches[0].clientY},h={x:0,y:0}},O=b=>{!k||!n||(h.y=(b.touches[0].clientX-F.x)*W,h.x=(b.touches[0].clientY-F.y)*W,n.rotation.y+=h.y,n.rotation.x+=h.x,F={x:b.touches[0].clientX,y:b.touches[0].clientY})},G=()=>{k=!1};s.addEventListener("touchstart",$,{passive:!0}),s.addEventListener("touchmove",O,{passive:!0}),s.addEventListener("touchend",G),z.__bhCleanup=()=>{s.removeEventListener("mousedown",A),window.removeEventListener("mousemove",M),window.removeEventListener("mouseup",y),s.removeEventListener("touchstart",$),s.removeEventListener("touchmove",O),s.removeEventListener("touchend",G)}}return R(),()=>{l=!0,a.current=!1,v!==null&&cancelAnimationFrame(v),j?.disconnect(),z.__bhCleanup?.(),o&&(o.dispose(),o=null)}},[]),e.jsxs("div",{ref:t,className:"bh-viewer-canvas-wrap",children:[e.jsx("div",{className:"bh-viewer-grid","aria-hidden":"true"}),e.jsx("canvas",{ref:f,"aria-hidden":"true",style:{cursor:"grab"}}),e.jsx("div",{className:"bh-viewer-corner tl","aria-hidden":"true"}),e.jsx("div",{className:"bh-viewer-corner tr","aria-hidden":"true"}),e.jsx("div",{className:"bh-viewer-corner bl","aria-hidden":"true"}),e.jsx("div",{className:"bh-viewer-corner br","aria-hidden":"true"}),e.jsxs("div",{className:`bh-viewer-loading${i?" hidden":""}`,children:[e.jsx("div",{className:"bh-viewer-ring"}),e.jsx("span",{className:"bh-viewer-loading-text",children:"Loading model…"})]})]})}const ne=[{id:"bh-hero",label:"Hero",scrollable:!1},{id:"bh-overview",label:"Overview",scrollable:!1},{id:"bh-gallery",label:"Gallery",scrollable:!0},{id:"bh-bts",label:"Process",scrollable:!0},{id:"bh-viewer",label:"3D View",scrollable:!0},{id:"bh-specs",label:"Specs",scrollable:!0}],B={eyebrow:"Case Study — 3D Art",titleLine1:"Biograph",titleLine2:"Horizon",sub:"A cinematic medical-equipment render exploring material studies, studio lighting, and procedural texturing — fully modeled and rendered in Blender Cycles.",heroImage:"/Assets/images/BiographHorizon.png",meta:[{label:"Year",value:"2025"},{label:"Software",value:"Blender / Cycles"},{label:"Role",value:"3D Artist"},{label:"Category",value:"Product / Hard Surface"}],overview:{heading:'A Study in <span class="gold">Light</span> &amp; Material.',text:"Biograph Horizon explores how studio-grade lighting and PBR material work can elevate a hard-surface medical scanner into something cinematic — built from reference, sculpted detail, and procedural texturing.",stats:[{num:4,suffix:"K",label:"Render Resolution"},{num:3,suffix:"",label:"Material Studies"},{num:6,suffix:"+",label:"Render Passes"},{num:1,suffix:"",label:"Final Hero Shot"}]},gallery:[{src:"/Assets/images/BiographHorizon.png",angle:"Front",desc:"Hero angle — primary render",size:"main"},{src:"/Assets/project/3d/Biograph/side-01.jpg",angle:"Side",desc:"Side profile study",size:"side"},{src:"/Assets/project/3d/Biograph/detail-01.jpg",angle:"Detail",desc:"Close-up panel detail",size:"side"}],wireframe:[{src:"/Assets/project/3d/Biograph/wireframe-01.jpg",angle:"Wireframe",desc:"Topology overview"},{src:"/Assets/project/3d/Biograph/clay-01.jpg",angle:"Clay Render",desc:"Clay / AO pass"}],specs:[{icon:"◆",title:"Modeling",rows:[{key:"Polygon Count",val:"TBD"},{key:"Topology",val:"Quad-based hard surface"},{key:"Modeling Method",val:"Box modeling + Boolean"}]},{icon:"✦",title:"Texturing",rows:[{key:"Texture Resolution",val:"TBD"},{key:"Material Count",val:"TBD"},{key:"Workflow",val:"Substance Painter → Cycles"}]},{icon:"◐",title:"Lighting",rows:[{key:"Render Engine",val:"Cycles"},{key:"Light Setup",val:"Studio 3-point + HDRI"},{key:"Samples",val:"TBD"}]},{icon:"▣",title:"Render",rows:[{key:"Resolution",val:"4K"},{key:"Render Time",val:"TBD"},{key:"Denoiser",val:"OptiX / OIDN"}]}],tools:[{name:"Blender",role:"Modeling & Render"},{name:"Cycles",role:"Render Engine"},{name:"Substance Painter",role:"Texturing"},{name:"Photoshop",role:"Post-Process"}],process:[{title:"Reference & Concept",desc:"Gathering reference imagery and breaking down the scanner’s form language before blocking."},{title:"Modeling & Topology",desc:"Hard-surface modeling with clean quad topology, prioritizing silhouette and panel detail."},{title:"Texturing & Materials",desc:"PBR material authoring in Substance Painter — metal, plastic, and glass studies."},{title:"Lighting & Render",desc:"Studio lighting setup in Cycles, fine-tuned for a clinical yet cinematic mood."}]};function H({id:t,scrollable:f=!1,onRegister:a,children:i}){const x=d.useRef(null);return d.useEffect(()=>(a(t,x.current),()=>a(t,null)),[t,a]),e.jsx("div",{ref:x,className:`bh-panel${f?" bh-panel--scroll":""}`,"data-panel-id":t,children:i})}function ze(){const t=d.useRef(null),{currentIdx:f,goTo:a,registerPanel:i}=Ne(ne);d.useEffect(()=>{const r=document.body,p=document.documentElement,z=r.style.overflow,s=p.style.height,l=p.style.overflow;return r.style.overflow="hidden",p.style.height="100%",p.style.overflow="hidden",()=>{r.style.overflow=z,p.style.height=s,p.style.overflow=l}},[]),d.useEffect(()=>{const r=document.title;return document.title="Biograph Horizon — Reno Febri",()=>{document.title=r}},[]),fe(()=>{const r=s=>{const{id:l}=s.detail,o=t.current?.querySelector(`[data-panel-id="${l}"]`);if(!o)return;if(document.querySelector(".bh-nav")?.classList.toggle("scrolled",l!=="bh-hero"),l==="bh-hero"){const m=o.querySelector(".bh-hero-parallax"),n=o.querySelector(".bh-hero-eyebrow"),v=Array.from(o.querySelectorAll(".bh-hero-title-line span")),j=o.querySelector(".bh-hero-sub"),k=o.querySelector(".bh-hero-meta"),w=o.querySelector(".bh-hero-scroll");m&&(C.killTweensOf(m),C.to(m,{yPercent:-4,duration:20,ease:"sine.inOut",yoyo:!0,repeat:-1}));const h=C.timeline({defaults:{ease:"power3.out"},delay:.1});n&&(C.set(n,{y:24,autoAlpha:0}),h.to(n,{y:0,autoAlpha:1,duration:.7})),v.length>0&&(o.querySelectorAll(".bh-hero-title-line").forEach(R=>{R.style.overflow="visible"}),C.set(v,{yPercent:105,autoAlpha:0}),h.to(v,{yPercent:0,autoAlpha:1,duration:.9,stagger:.14,onComplete:()=>{o.querySelectorAll(".bh-hero-title-line").forEach(R=>{R.style.overflow=""})}},"-=0.4")),j&&(C.set(j,{y:20,autoAlpha:0}),h.to(j,{y:0,autoAlpha:1,duration:.7},"-=0.5")),k&&(C.set(k,{y:16,autoAlpha:0}),h.to(k,{y:0,autoAlpha:1,duration:.65},"-=0.45")),w&&(C.set(w,{y:8,autoAlpha:0}),h.to(w,{y:0,autoAlpha:1,duration:.5,ease:"power2.out"},"-=0.2"));return}if(l==="bh-overview"){C.timeline({defaults:{ease:"power3.out"}}).from(o.querySelector(".bh-overview-text"),{y:32,autoAlpha:0,duration:.85}).from(o.querySelectorAll(".bh-stat"),{y:24,autoAlpha:0,duration:.65,stagger:.1},"-=0.5").call(()=>{o.querySelectorAll(".bh-stat-num").forEach(m=>{const n=parseFloat(m.dataset.val??"0"),v=m.dataset.suffix??"";if(isNaN(n))return;const j={val:0};C.to(j,{val:n,duration:1.4,ease:"power2.out",onUpdate(){m.textContent=`${Math.round(j.val)}${v}`}})})});return}const c=o.querySelectorAll(".bh-anim");c.length&&(C.set(c,{clearProps:"all"}),C.from(c,{y:28,autoAlpha:0,duration:.75,stagger:.1,ease:"power3.out",delay:.1}))},p=s=>{const{id:l}=s.detail;if(l==="bh-hero"){const o=t.current?.querySelector(`[data-panel-id="${l}"]`);if(o){const c=o.querySelector(".bh-hero-parallax");c&&C.killTweensOf(c)}}},z=setTimeout(()=>{window.dispatchEvent(new CustomEvent(J,{detail:{id:"bh-hero"}}))},80);return window.addEventListener(J,r),window.addEventListener(Q,p),()=>{clearTimeout(z),window.removeEventListener(J,r),window.removeEventListener(Q,p)}},{scope:t});const x=r=>{r.target.style.opacity="0"};return e.jsxs("div",{"data-page":"biograph-horizon",children:[e.jsxs("nav",{className:"bh-nav",children:[e.jsxs(se,{to:"/",className:"bh-nav-back",children:[e.jsx("span",{className:"bh-nav-back-arrow",children:"←"})," Back to Portfolio"]}),e.jsx("span",{className:"bh-nav-label",children:"3D Art / Case Study"})]}),e.jsx("nav",{className:"bh-dot-nav","aria-label":"Section navigation",children:ne.map((r,p)=>e.jsx("button",{className:`bh-dot${p===f?" active":""}`,onClick:()=>a(p),title:r.label,"aria-label":`Go to ${r.label}`},r.id))}),e.jsxs("div",{className:"bh-page",ref:t,children:[e.jsx(H,{id:"bh-hero",onRegister:i,children:e.jsxs("section",{className:"bh-hero",children:[e.jsxs("div",{className:"bh-hero-parallax",children:[e.jsx("img",{src:B.heroImage,alt:"Biograph Horizon — full render",className:"bh-hero-bg",onError:x}),e.jsx("div",{className:"bh-hero-vignette","aria-hidden":"true"}),e.jsx("div",{className:"bh-hero-scanlines","aria-hidden":"true"})]}),e.jsxs("div",{className:"bh-hero-content",children:[e.jsxs("div",{className:"bh-hero-eyebrow",children:[e.jsx("span",{className:"bh-hero-eyebrow-line"}),e.jsx("span",{className:"bh-hero-eyebrow-text",children:B.eyebrow})]}),e.jsxs("h1",{className:"bh-hero-title",children:[e.jsx("span",{className:"bh-hero-title-line",children:e.jsx("span",{children:B.titleLine1})}),e.jsx("span",{className:"bh-hero-title-line",children:e.jsx("span",{className:"gold",children:B.titleLine2})})]}),e.jsx("p",{className:"bh-hero-sub",children:B.sub}),e.jsx("div",{className:"bh-hero-meta",children:B.meta.map((r,p)=>e.jsxs("div",{style:{display:"contents"},children:[p>0&&e.jsx("div",{className:"bh-meta-divider"}),e.jsxs("div",{className:"bh-meta-item",children:[e.jsx("span",{className:"bh-meta-label",children:r.label}),e.jsx("span",{className:"bh-meta-value",children:r.value})]})]},r.label))})]}),e.jsxs("div",{className:"bh-hero-scroll",role:"button",tabIndex:0,"aria-label":"Next section",onClick:()=>a(1),onKeyDown:r=>r.key==="Enter"&&a(1),children:[e.jsx("span",{className:"bh-hero-scroll-text",children:"Scroll"}),e.jsx("div",{className:"bh-hero-scroll-line"})]})]})}),e.jsx(H,{id:"bh-overview",onRegister:i,children:e.jsxs("section",{className:"bh-overview",children:[e.jsxs("div",{className:"bh-overview-text",children:[e.jsx("h2",{dangerouslySetInnerHTML:{__html:B.overview.heading}}),e.jsx("p",{children:B.overview.text})]}),e.jsx("div",{className:"bh-overview-stats",children:B.overview.stats.map(r=>e.jsxs("div",{className:"bh-stat",children:[e.jsxs("div",{className:"bh-stat-num","data-val":String(r.num),"data-suffix":r.suffix,children:[r.num,r.suffix]}),e.jsx("div",{className:"bh-stat-label",children:r.label})]},r.label))})]})}),e.jsx(H,{id:"bh-gallery",scrollable:!0,onRegister:i,children:e.jsxs("section",{className:"bh-gallery",children:[e.jsxs("div",{className:"bh-section-label bh-anim",children:[e.jsx("span",{className:"bh-section-num",children:"01"}),e.jsx("span",{className:"bh-section-line"}),e.jsx("span",{className:"bh-section-text",children:"Gallery"})]}),e.jsx("div",{className:"bh-gallery-grid",children:B.gallery.map(r=>e.jsxs("div",{className:`bh-gallery-item bh-gallery-item--${r.size} bh-anim`,children:[e.jsx("img",{src:r.src,alt:r.desc,loading:"lazy",draggable:!1,onError:x}),e.jsxs("div",{className:"bh-gallery-caption",children:[e.jsx("div",{className:"bh-gallery-caption-angle",children:r.angle}),e.jsx("div",{className:"bh-gallery-caption-desc",children:r.desc})]})]},r.src))})]})}),e.jsx(H,{id:"bh-bts",scrollable:!0,onRegister:i,children:e.jsxs("section",{className:"bh-gallery",children:[e.jsxs("div",{className:"bh-section-label bh-anim",children:[e.jsx("span",{className:"bh-section-num",children:"02"}),e.jsx("span",{className:"bh-section-line"}),e.jsx("span",{className:"bh-section-text",children:"Behind the Scenes"})]}),e.jsx("div",{className:"bh-gallery-grid",children:B.wireframe.map(r=>e.jsxs("div",{className:"bh-gallery-item bh-gallery-item--side bh-anim",children:[e.jsx("img",{src:r.src,alt:r.desc,loading:"lazy",draggable:!1,onError:x}),e.jsxs("div",{className:"bh-gallery-caption",children:[e.jsx("div",{className:"bh-gallery-caption-angle",children:r.angle}),e.jsx("div",{className:"bh-gallery-caption-desc",children:r.desc})]})]},r.src))})]})}),e.jsx(H,{id:"bh-viewer",scrollable:!0,onRegister:i,children:e.jsxs("section",{className:"bh-viewer",children:[e.jsxs("div",{className:"bh-viewer-header bh-anim",children:[e.jsxs("h2",{className:"bh-viewer-title",children:["Interactive ",e.jsx("span",{className:"gold",children:"3D Viewer"})]}),e.jsxs("div",{className:"bh-viewer-hint",children:[e.jsx("span",{className:"bh-viewer-hint-dot"}),"Drag to rotate"]})]}),e.jsx("div",{className:"bh-anim",children:e.jsx(Se,{})})]})}),e.jsxs(H,{id:"bh-specs",scrollable:!0,onRegister:i,children:[e.jsxs("section",{className:"bh-specs",children:[e.jsxs("div",{className:"bh-section-label bh-anim",children:[e.jsx("span",{className:"bh-section-num",children:"03"}),e.jsx("span",{className:"bh-section-line"}),e.jsx("span",{className:"bh-section-text",children:"Technical Breakdown"})]}),e.jsx("div",{className:"bh-specs-grid",children:B.specs.map(r=>e.jsxs("div",{className:"bh-spec-block bh-anim",children:[e.jsx("div",{className:"bh-spec-icon",children:r.icon}),e.jsx("div",{className:"bh-spec-title",children:r.title}),e.jsx("div",{className:"bh-spec-rows",children:r.rows.map(p=>e.jsxs("div",{className:"bh-spec-row",children:[e.jsx("span",{className:"bh-spec-key",children:p.key}),e.jsx("span",{className:`bh-spec-val${p.val==="TBD"?" gold":""}`,children:p.val})]},p.key))})]},r.title))})]}),e.jsxs("section",{className:"bh-tools",children:[e.jsxs("div",{className:"bh-section-label bh-anim",children:[e.jsx("span",{className:"bh-section-num",children:"04"}),e.jsx("span",{className:"bh-section-line"}),e.jsx("span",{className:"bh-section-text",children:"Tools Used"})]}),e.jsx("div",{className:"bh-tools-grid",children:B.tools.map(r=>e.jsxs("div",{className:"bh-tool-chip bh-anim",children:[e.jsx("span",{className:"bh-tool-chip-dot"}),e.jsx("span",{className:"bh-tool-name",children:r.name}),e.jsx("span",{className:"bh-tool-chip-divider"}),e.jsx("span",{className:"bh-tool-role",children:r.role})]},r.name))})]}),e.jsxs("section",{className:"bh-process",children:[e.jsxs("div",{className:"bh-section-label bh-anim",children:[e.jsx("span",{className:"bh-section-num",children:"05"}),e.jsx("span",{className:"bh-section-line"}),e.jsx("span",{className:"bh-section-text",children:"Process"})]}),e.jsx("div",{className:"bh-process-steps",children:B.process.map((r,p)=>e.jsxs("div",{className:"bh-step bh-anim",children:[e.jsx("span",{className:"bh-step-num",children:String(p+1).padStart(2,"0")}),e.jsx("div",{className:"bh-step-title",children:r.title}),e.jsx("p",{className:"bh-step-desc",children:r.desc})]},r.title))})]}),e.jsxs("footer",{className:"bh-footer bh-anim",children:[e.jsxs("p",{className:"bh-footer-copy",children:["© ",new Date().getFullYear()," Reno Febri —"," ",e.jsx("span",{children:"Biograph Horizon"})]}),e.jsx(se,{to:"/",className:"bh-back-btn",children:"← Back to Portfolio"})]})]})]})]})}const I=[{id:1,title:"Mercedes-AMG Black Series",category:"Custom Cover Pattern · Production",spec:"Full Body + Mirror Pockets",description:"Complete car cover cutting pattern engineered for the Mercedes-AMG Black Series — mapping hood, roof, left and right body flanks, rear trim, and mirror pockets with integrated Mercedes-Benz star and AMG Black Series decal placements ready for print and production.",pdfUrl:"/Assets/project/design/veloura/amg-black-series-pattern.pdf",decals:[{name:"AMG Black Series",src:"/Assets/project/design/veloura/amg-black-series-logo.png"},{name:"Mercedes-Benz Emblem",src:"/Assets/project/design/veloura/mercedes-star-logo.png"}]}],Ee=["Automotive Patterning","Panel Cut Layout","Decal & Emblem Placement","Print-Ready Files","Client Production"],Pe=[{label:"Client",value:"Veloura Car Cover"},{label:"Focus",value:"Pattern & Print Design"},{label:"Deliverable",value:"Cutting Pattern & Decals"},{label:"Status",value:"Completed · Production Ready"}];function Me(){const[t,f]=d.useState(!1),a=d.useRef(null),i=d.useRef(null),x=d.useRef(null),r=d.useRef(null);d.useEffect(()=>{const s=a.current,l=i.current,o=x.current;if(!s||!l||!o)return;const c=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let m=null,n=null,v=-1;const j=()=>Math.max(0,o.scrollWidth-l.clientWidth),k=()=>{const h=j();if(v!==-1&&Math.abs(h-v)<=4)return;v=h,m?.kill(),n?.kill(),m=null,n=null,C.set(o,{x:0}),r.current&&C.set(r.current,{scaleX:0});const R=I.length>1&&h>24&&!c;if(f(R),!R){Y.sort(),Y.refresh();return}n=C.to(o,{x:()=>-j(),ease:"none",scrollTrigger:{trigger:s,start:"top top",end:()=>`+=${j()}`,pin:!0,scrub:.8,anticipatePin:1,invalidateOnRefresh:!0,onUpdate:E=>{r.current&&C.set(r.current,{scaleX:E.progress})}}}),m=n.scrollTrigger??null,Y.sort(),Y.refresh()};k();const w=new ResizeObserver(()=>{k()});return w.observe(l),w.observe(o),()=>{w.disconnect(),m?.kill(),n?.kill()}},[]);const p=s=>{document.getElementById(s)?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"})},z=I.length<=1;return e.jsxs("div",{className:"veloura-page",children:[e.jsxs("header",{className:"vexo-nav scrolled veloura-nav",children:[e.jsx("div",{className:"vexo-nav-left",children:e.jsx("a",{href:"/#projects",className:"vexo-nav-link veloura-back-link",children:"← Back to Portfolio"})}),e.jsx("div",{className:"vexo-nav-notch",children:e.jsx("a",{href:"/",className:"vexo-brand-link","aria-label":"Home",children:e.jsx("img",{src:"/Assets/icons/logo/favicon.svg",alt:"Reno Logo",className:"vexo-brand-logo"})})}),e.jsx("div",{className:"vexo-nav-right",children:e.jsxs("div",{className:"vexo-nav-actions",children:[e.jsx("button",{type:"button",className:"vexo-nav-link",onClick:()=>p("veloura-overview"),children:"Overview"}),e.jsx("button",{type:"button",className:"vexo-nav-cta",onClick:()=>p("veloura-designs"),children:"Designs"})]})})]}),e.jsxs("main",{className:"veloura-main",children:[e.jsx("section",{className:"veloura-overview",id:"veloura-overview",children:e.jsxs("div",{className:"container",children:[e.jsxs("div",{className:"section-header-row",children:[e.jsxs("div",{children:[e.jsx("span",{className:"section-kicker",children:"01 — Veloura Cover"}),e.jsxs("h1",{className:"section-title-xl",children:["Veloura",e.jsx("br",{}),"Car Cover."]})]}),e.jsx("p",{className:"section-lead",children:"Tailored automotive cover pattern & graphic design produced for Veloura and delivered to clients."})]}),e.jsxs("div",{className:"veloura-overview-grid",children:[e.jsxs("div",{className:"veloura-overview-left",children:[e.jsxs("div",{className:"veloura-copy-stack",children:[e.jsxs("p",{className:"veloura-copy",children:[e.jsx("strong",{children:"Veloura"})," is a custom car cover brand focused on tailored vehicle protection and clean automotive aesthetics. Every cover is built from vehicle-specific body panels so the silhouette, mirror pockets, and seams fit accurately during manufacturing."]}),e.jsxs("p",{className:"veloura-copy",children:["My role in this project is designing the ",e.jsx("strong",{children:"production cutting patterns"})," ","and ",e.jsx("strong",{children:"brand decal layouts"})," — turning each car's proportions into clean, print-ready files ready to be cut, printed, and delivered to the client."]})]}),e.jsx("div",{className:"about-capabilities",children:Ee.map(s=>e.jsx("span",{className:"about-cap-pill",children:s},s))})]}),e.jsxs("aside",{className:"about-card veloura-spec-card",children:[e.jsx("div",{className:"veloura-spec-preview",children:e.jsx("img",{src:"/Assets/project/design/veloura/veloura-cover-preview.svg",alt:"Veloura Car Cover Pattern Preview",draggable:!1})}),e.jsx("div",{className:"about-meta-list",children:Pe.map(s=>e.jsxs("div",{className:"about-meta-row",children:[e.jsx("span",{className:"about-meta-key",children:s.label}),e.jsx("span",{className:"about-meta-val",children:s.value})]},s.label))})]})]})]})}),e.jsxs("section",{className:`veloura-designs${t?" veloura-designs--pinned":""}`,id:"veloura-designs",ref:a,children:[e.jsx("div",{className:"container",children:e.jsxs("div",{className:"section-header-row",children:[e.jsxs("div",{children:[e.jsx("span",{className:"section-kicker",children:"02 — Designs Created"}),e.jsxs("h2",{className:"section-title-xl",children:["Cover",e.jsx("br",{}),"Designs."]})]}),e.jsxs("div",{className:"veloura-designs-header-right",children:[e.jsxs("p",{className:"section-lead",children:[I.length," ",I.length===1?"design":"designs",t?" — scroll down to slide.":"."]}),t&&e.jsx("div",{className:"veloura-progress-track","aria-hidden":"true",children:e.jsx("div",{className:"veloura-progress-fill",ref:r})})]})]})}),e.jsx("div",{className:"veloura-viewport",ref:i,children:e.jsx("div",{className:`veloura-track${z?" veloura-track--single":""}`,ref:x,children:I.map((s,l)=>{const o=String(l+1).padStart(2,"0");return e.jsxs("article",{className:"veloura-design-card",children:[e.jsxs("div",{className:"veloura-design-media",children:[e.jsx("span",{className:"veloura-design-num",children:o}),e.jsx("iframe",{src:`${s.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`,title:s.title,className:"veloura-design-pdf",loading:"lazy"})]}),e.jsxs("div",{className:"veloura-design-body",children:[e.jsxs("div",{className:"veloura-design-meta",children:[e.jsx("span",{children:s.category}),e.jsx("span",{children:s.spec})]}),e.jsx("h3",{className:"veloura-design-title",children:s.title}),e.jsx("p",{className:"veloura-design-desc",children:s.description}),s.decals.length>0&&e.jsxs("div",{className:"veloura-decal-strip",children:[e.jsx("span",{className:"veloura-decal-label",children:"Integrated Decals"}),e.jsx("div",{className:"veloura-decal-list",children:s.decals.map(c=>e.jsxs("a",{href:c.src,target:"_blank",rel:"noopener noreferrer",className:"veloura-decal-chip",title:`View ${c.name}`,children:[e.jsx("img",{src:c.src,alt:c.name,className:"veloura-decal-thumb",draggable:!1}),e.jsx("span",{children:c.name})]},c.name))})]}),e.jsx("div",{className:"veloura-design-footer",children:e.jsxs("a",{href:s.pdfUrl,target:"_blank",rel:"noopener noreferrer",className:"veloura-design-link",children:["Open Pattern PDF"," ",e.jsx("span",{className:"veloura-design-arrow","aria-hidden":"true",children:"→"})]})})]})]},s.id)})})})]}),e.jsx("footer",{className:"veloura-footer",children:e.jsx("div",{className:"container",children:e.jsxs("div",{className:"footer-bottom veloura-footer-bottom",children:[e.jsx("a",{href:"/#projects",className:"veloura-footer-link",children:"← Back to Selected Work"}),e.jsx("span",{children:"Veloura Car Cover · Client Design"}),e.jsx("button",{type:"button",className:"footer-back-top",onClick:()=>p("veloura-overview"),children:"↑ Back to top"})]})})})]})]})}const Ce={"forbidden-space":ve,biographhorizon:ze,"veloura-cover":Me},Ae=ce(function(){const{slug:f}=de(),a=pe.find(x=>x.slug===f);if(!a)return e.jsxs("div",{style:{padding:"120px 40px",textAlign:"center",fontFamily:"var(--font-mono)"},children:[e.jsx("p",{style:{color:"var(--text-muted)",fontSize:"0.8rem",letterSpacing:"0.1em"},children:"PROJECT NOT FOUND"}),e.jsx("a",{href:"/",style:{color:"var(--accent-primary)",marginTop:"24px",display:"inline-block"},children:"← Back to Portfolio"})]});const i=f?Ce[f]:void 0;return i?e.jsx(i,{}):e.jsxs("div",{style:{padding:"120px 40px 60px",maxWidth:"800px",margin:"0 auto"},children:[e.jsx("a",{href:"/",style:{fontFamily:"var(--font-mono)",fontSize:"0.75rem",letterSpacing:"0.08em",color:"var(--color-text-muted)",display:"flex",alignItems:"center",gap:"8px",marginBottom:"40px",transition:"color 0.2s"},children:"← Back to Portfolio"}),e.jsx("p",{style:{fontFamily:"var(--font-mono)",fontSize:"0.7rem",letterSpacing:"0.12em",color:"var(--accent-primary)",marginBottom:"12px"},children:a.categoryLabel.toUpperCase()}),e.jsx("h1",{style:{fontFamily:"var(--font-display)",fontSize:"clamp(3rem, 8vw, 6rem)",fontWeight:800,textTransform:"uppercase",lineHeight:.95,marginBottom:"32px",color:"var(--text-primary)"},children:a.title}),e.jsx("p",{style:{fontSize:"1.1rem",fontWeight:300,lineHeight:1.75,color:"var(--text-secondary)",marginBottom:"40px"},children:a.description}),e.jsx("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap",marginBottom:"48px"},children:a.tags.map(x=>e.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:"0.7rem",letterSpacing:"0.08em",color:"var(--color-text-muted)",background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)",padding:"4px 12px",borderRadius:"3px"},children:x},x))}),e.jsxs("div",{style:{display:"flex",gap:"16px",flexWrap:"wrap"},children:[a.link&&e.jsx("a",{href:a.link,target:"_blank",rel:"noopener noreferrer",className:"btn-primary",children:"View Project ↗"}),a.itchLink&&e.jsx("a",{href:a.itchLink,target:"_blank",rel:"noopener noreferrer",className:"btn-primary",children:"Play on itch.io ↗"}),a.githubLink&&e.jsx("a",{href:a.githubLink,target:"_blank",rel:"noopener noreferrer",className:"btn-secondary",children:"GitHub →"})]})]})});export{Ae as default};
