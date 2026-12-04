const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/GLTFLoader-nBVbhmug.js","assets/three.module-BX2Vlr8r.js","assets/DRACOLoader-BILnF03L.js","assets/OrbitControls-B17Ynsio.js","assets/RoomEnvironment-CF2xcRsF.js"])))=>i.map(i=>d[i]);
import{r as t,j as e,a as _e,w as ze,b as Te}from"./jsx-runtime-CFh6JGtC.js";import{_ as Z,u as Le,g as z,S as de,p as Be}from"./projects-DK9ZCmZk.js";function De(){t.useEffect(()=>{const a=document.createElement("style");return a.id="fs-cursor-override",a.textContent=`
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
    `,document.head.appendChild(a),document.body.classList.add("fs-page-active"),()=>{a.remove(),document.body.classList.remove("fs-page-active")}},[])}function Fe(){const[a,h]=t.useState("enter");return t.useEffect(()=>{const m=setTimeout(()=>h("visible"),80);return()=>clearTimeout(m)},[]),{phase:a,exit:m=>{h("exit"),setTimeout(m,700)}}}function Oe(a){t.useEffect(()=>{const h=a.current;if(!h)return;const o=h.getContext("2d");if(!o)return;let m=0,b=0;const r={r:0,g:200,b:255},v={r:255,g:107,b:53},T=120;let n=[],s=0;function c(){m=h.width=window.innerWidth,b=h.height=window.innerHeight}c(),window.addEventListener("resize",c,{passive:!0});function f(l,d){return Math.random()*(d-l)+l}n=Array.from({length:T},()=>({x:f(0,m),y:f(0,b),r:f(.5,2.2),vy:f(.015,.1),vx:f(-.03,.03),alpha:f(.06,.45),pulse:f(0,Math.PI*2),ps:f(.003,.012),tint:Math.random()<.1?v:r}));function u(){o.clearRect(0,0,m,b),n.forEach(l=>{l.pulse+=l.ps;const d=l.alpha*(.5+.5*Math.sin(l.pulse));o.beginPath(),o.arc(l.x,l.y,l.r,0,Math.PI*2),o.fillStyle=`rgba(${l.tint.r},${l.tint.g},${l.tint.b},${d})`,o.fill(),l.x+=l.vx,l.y-=l.vy,l.y<-4&&(l.y=b+4,l.x=f(0,m)),l.x<-4&&(l.x=m+4),l.x>m+4&&(l.x=-4)}),s=requestAnimationFrame(u)}return u(),()=>{cancelAnimationFrame(s),window.removeEventListener("resize",c)}},[a])}function Ie(){t.useEffect(()=>{const a=document.querySelectorAll(".fs-reveal");if(!a.length)return;const h=new IntersectionObserver(o=>o.forEach(m=>{m.isIntersecting&&(m.target.classList.add("fs-revealed"),h.unobserve(m.target))}),{threshold:.12,rootMargin:"0px 0px -60px 0px"});return a.forEach(o=>h.observe(o)),()=>h.disconnect()},[])}function Ve({text:a,className:h=""}){return e.jsx("span",{className:`fs-glitch ${h}`,"data-text":a,children:a})}function He({src:a,onClose:h}){return t.useEffect(()=>{const o=m=>{m.key==="Escape"&&h()};return document.addEventListener("keydown",o),()=>document.removeEventListener("keydown",o)},[h]),e.jsxs("div",{className:"fs-lightbox",onClick:h,children:[e.jsx("button",{className:"fs-lightbox__close",onClick:h,children:"✕"}),e.jsxs("div",{className:"fs-lightbox__frame",onClick:o=>o.stopPropagation(),children:[e.jsx("div",{className:"fs-lightbox__scan"}),e.jsx("img",{src:a,alt:"Screenshot",className:"fs-lightbox__img"}),e.jsx("div",{className:"fs-lightbox__corner fs-lightbox__corner--tl"}),e.jsx("div",{className:"fs-lightbox__corner fs-lightbox__corner--tr"}),e.jsx("div",{className:"fs-lightbox__corner fs-lightbox__corner--bl"}),e.jsx("div",{className:"fs-lightbox__corner fs-lightbox__corner--br"})]})]})}function Ue(){const a=t.useRef(null),[h,o]=t.useState(null),{phase:m}=Fe();De(),Oe(a),Ie();const b=["https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5NDQ3MS5wbmc=/original/RVvsqd.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MTk2MC5wbmc=/original/G5mEIZ.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MTkyNy5wbmc=/original/tQvQJg.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MzI4OS5wbmc=/original/nxHC5y.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MzI5Mi5wbmc=/original/rW0scz.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MzI5My5wbmc=/original/NJ7BSU.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MzI4OC5wbmc=/original/q2KVKO.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MzI5MC5wbmc=/original/kZKuG9.png"],r=[{num:"01",title:"Boss Fight Programming",icon:"⬡",tags:["C#","Unity","Boss AI","UI System"],desc:"Designed and implemented the entire boss encounter system — multi-phase AI state machines, attack logic, and in-game UI for boss health & phase indicators."},{num:"02",title:"Boss VFX Artist",icon:"◈",tags:["VFX Graph","Shader Graph"],desc:"Created all visual effects for the boss fight — portal summons, slam shockwaves, laser beams, projectile effects, hit reactions, and death VFX."}],v=[{initials:"RFK",name:"Robbani Fadhillah Kafura",role:"Game Designer · Programmer",isMe:!1},{initials:"RF",name:"Reno Febriyanto",role:"Programmer · VFX Artist",isMe:!0},{initials:"AFK",name:"Adinda Fadilla Kirana Dewi",role:"Game Artist 2D",isMe:!1},{initials:"PP",name:"Putu Pande",role:"Game Artist 2D",isMe:!1}],T=[{value:"2D",label:"Art Style"},{value:"∞",label:"Time Loops"},{value:"4",label:"Team Members"},{value:"HTML5",label:"Platform"}];return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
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
      `}),e.jsxs("div",{"data-page":"forbidden-space",children:[e.jsx("canvas",{ref:a,className:"fs-canvas"}),e.jsx("div",{className:"fs-scanlines"}),e.jsx("div",{className:"fs-grid-bg"}),e.jsx("div",{className:"fs-top-glow"}),e.jsxs("nav",{className:"fs-nav",children:[e.jsxs("a",{href:"/",className:"fs-nav__back",children:[e.jsx("span",{className:"fs-nav__back-arrow",children:"←"}),"Back to Portfolio"]}),e.jsxs("div",{className:"fs-nav__center",children:[e.jsx("span",{className:"fs-nav__badge",children:"Game"}),e.jsx("span",{className:"fs-nav__title",children:"Forbidden Space"})]}),e.jsx("a",{href:"https://wubblyduby.itch.io/forbidden-space",target:"_blank",rel:"noopener noreferrer",className:"fs-nav__cta",children:"Play on itch.io ↗"})]}),e.jsx("div",{className:`fs-wrapper phase-${m}`,children:e.jsxs("div",{className:"fs-content",children:[e.jsxs("section",{className:"fs-hero",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"fs-hero__tags",children:[e.jsx("span",{className:"fs-hero__tag fs-hero__tag--cyan",children:"ROGUELIKE · 2D · SHOOTER"}),e.jsx("span",{className:"fs-hero__tag fs-hero__tag--orange",children:"Unity"}),e.jsx("span",{className:"fs-hero__tag fs-hero__tag--neutral",children:"Released · 2026"})]}),e.jsxs("h1",{className:"fs-hero__heading",children:[e.jsx("span",{className:"fs-hero__heading-line1",children:e.jsx(Ve,{text:"FORBIDDEN"})}),e.jsx("span",{className:"fs-hero__heading-line2",children:"SPACE"})]}),e.jsx("p",{className:"fs-hero__tagline",children:"A cosmic time-loop roguelike where death resets the universe."}),e.jsxs("div",{className:"fs-hero__role-row",children:[e.jsx("span",{className:"fs-dot"}),e.jsx("span",{className:"fs-hero__role-label",children:"My Role"}),e.jsx("span",{className:"fs-hero__role-value",children:"Programmer · VFX Artist"})]}),e.jsxs("div",{className:"fs-hero__cta",children:[e.jsx("a",{href:"https://wubblyduby.itch.io/forbidden-space",target:"_blank",rel:"noopener noreferrer",className:"fs-btn-primary",children:"Play Free on itch.io ↗"}),e.jsx("a",{href:"#overview",className:"fs-btn-outline",children:"Case Study ↓"})]})]}),e.jsxs("div",{className:"fs-hero__img-wrap",children:[e.jsx("img",{src:"/Assets/project/game/ForbiddenSpace/ForbiddenSpacePreview.png",alt:"Forbidden Space Preview",className:"fs-hero__img",onError:n=>{n.target.style.opacity="0"}}),e.jsx("div",{className:"fs-corner fs-corner--tl"}),e.jsx("div",{className:"fs-corner fs-corner--tr"}),e.jsx("div",{className:"fs-corner fs-corner--bl"}),e.jsx("div",{className:"fs-corner fs-corner--br"})]})]}),e.jsx("div",{className:"fs-h-line"}),e.jsx("section",{className:"fs-section fs-section--dark",id:"overview",children:e.jsxs("div",{className:"fs-container",children:[e.jsx("p",{className:"fs-eyebrow fs-reveal",children:"01 — Story"}),e.jsxs("div",{className:"fs-story-grid",children:[e.jsxs("div",{className:"fs-reveal fs-delay-1",children:[e.jsx("h2",{className:"fs-story__heading",children:"Trapped in a Cosmic Loop"}),e.jsxs("p",{className:"fs-story__p",children:["In a remote corner of the universe lies a mysterious place known as"," ",e.jsx("em",{children:'"The Forbidden Space."'})," It is the domain of a four-dimensional extraterrestrial being capable of manipulating time itself."]}),e.jsxs("p",{className:"fs-story__p",children:["Players take control of a spacecraft named"," ",e.jsx("strong",{children:'J4-RW0 — "Jarwo"'})," — who accidentally enters The Forbidden Space. Trapped within, Jarwo becomes nothing more than a plaything for the powerful entity, which endlessly resets and repeats time."]})]}),e.jsx("div",{className:"fs-stats-grid fs-reveal fs-delay-2",children:T.map(n=>e.jsxs("div",{className:"fs-stat",children:[e.jsx("div",{className:"fs-stat__val",children:n.value}),e.jsx("div",{className:"fs-stat__label",children:n.label})]},n.label))})]})]})}),e.jsx("div",{className:"fs-h-line"}),e.jsx("section",{className:"fs-section fs-section--darker",children:e.jsxs("div",{className:"fs-container",children:[e.jsx("p",{className:"fs-eyebrow fs-reveal",children:"02 — Gameplay"}),e.jsxs("div",{className:"fs-video-wrap fs-reveal fs-delay-1",children:[e.jsx("div",{className:"fs-video-frame",children:e.jsx("iframe",{src:"https://www.youtube.com/embed/jWMfVkl7hZA",title:"Forbidden Space Gameplay",allow:"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",allowFullScreen:!0})}),e.jsx("p",{className:"fs-video-caption",children:"Gameplay Trailer — Forbidden Space · 2026"})]})]})}),e.jsx("div",{className:"fs-h-line"}),e.jsx("section",{className:"fs-section fs-section--dark",children:e.jsxs("div",{className:"fs-container",children:[e.jsx("p",{className:"fs-eyebrow fs-reveal",children:"03 — Screenshots"}),e.jsx("div",{className:"fs-gallery fs-reveal fs-delay-1",children:b.map((n,s)=>e.jsx("div",{className:`fs-gallery__item${s===0||s===3?" fs-gallery__item--tall":""}`,onClick:()=>o(n),children:e.jsx("img",{src:n,alt:`Screenshot ${s+1}`,loading:"lazy"})},s))})]})}),e.jsx("div",{className:"fs-h-line"}),e.jsx("section",{className:"fs-section fs-section--darker",children:e.jsxs("div",{className:"fs-container",children:[e.jsx("p",{className:"fs-eyebrow fs-reveal",children:"04 — My Contribution"}),e.jsx("div",{className:"fs-contrib-grid",children:r.map(n=>e.jsxs("div",{className:"fs-contrib-card fs-reveal fs-delay-1",children:[e.jsx("div",{className:"fs-contrib-card__num",children:n.num}),e.jsx("span",{className:"fs-contrib-card__icon",children:n.icon}),e.jsx("h3",{className:"fs-contrib-card__title",children:n.title}),e.jsx("p",{className:"fs-contrib-card__desc",children:n.desc}),e.jsx("div",{className:"fs-contrib-card__tags",children:n.tags.map(s=>e.jsx("span",{className:"fs-contrib-tag",children:s},s))})]},n.num))})]})}),e.jsx("div",{className:"fs-h-line"}),e.jsx("section",{className:"fs-section fs-section--dark",children:e.jsxs("div",{className:"fs-container",children:[e.jsx("p",{className:"fs-eyebrow fs-reveal",children:"05 — Team"}),e.jsx("div",{className:"fs-team-grid fs-reveal fs-delay-1",children:v.map(n=>e.jsxs("div",{className:`fs-team-card${n.isMe?" fs-team-card--me":""}`,children:[e.jsx("div",{className:`fs-team-card__avatar${n.isMe?" fs-team-card__avatar--me":" fs-team-card__avatar--other"}`,children:n.initials}),e.jsxs("div",{children:[e.jsx("div",{className:"fs-team-card__name",children:n.name}),e.jsx("div",{className:"fs-team-card__role",children:n.role})]}),n.isMe&&e.jsx("span",{className:"fs-team-card__you",children:"You"})]},n.initials))})]})}),e.jsxs("div",{className:"fs-cta",children:[e.jsx("p",{className:"fs-cta__tagline fs-reveal",children:"The loop awaits."}),e.jsxs("h2",{className:"fs-cta__heading fs-reveal fs-delay-1",children:["Ready to enter",e.jsx("br",{}),"The Forbidden Space?"]}),e.jsxs("div",{className:"fs-cta__buttons fs-reveal fs-delay-2",children:[e.jsx("a",{href:"https://wubblyduby.itch.io/forbidden-space",target:"_blank",rel:"noopener noreferrer",className:"fs-btn-primary",children:"Play Free Now — itch.io ↗"}),e.jsx("a",{href:"/",className:"fs-btn-outline",children:"← Back to Portfolio"})]})]}),e.jsx("footer",{className:"fs-footer",children:e.jsxs("div",{className:"fs-footer__inner",children:[e.jsx("span",{className:"fs-footer__copy",children:"© 2026 Reno Febriyanto"}),e.jsx("div",{className:"fs-footer__links",children:[["GitHub","https://github.com/RenoFebriyanto"],["itch.io","https://catmounth.itch.io"],["LinkedIn","https://linkedin.com/in/renofebriyanto/"]].map(([n,s])=>e.jsx("a",{href:s,target:"_blank",rel:"noopener noreferrer",className:"fs-footer__link",children:n},n))})]})})]})}),h&&e.jsx(He,{src:h,onClose:()=>o(null)})]})]})}const Ge=650,We=800;function he(a){return a.scrollTop<=4}function ue(a){return a.scrollTop+a.clientHeight>=a.scrollHeight-8}function ie(a){return a.scrollHeight>a.clientHeight+8}function ke(a,h){let o=a instanceof HTMLElement?a:null;for(;o&&o!==h;){const m=window.getComputedStyle(o).overflowY;if((m==="auto"||m==="scroll")&&ie(o))return o;o=o.parentElement}return h}function $e({panels:a,enterEvent:h="sectionenter",leaveEvent:o="sectionleave",leaveDelay:m,transitionDuration:b=Ge,navCooldown:r=We}){const[v,T]=t.useState(0),n=t.useRef(!1),s=t.useRef(0),c=t.useRef(null),f=t.useRef(0),u=t.useRef(new Map),l=t.useRef(new Map),d=t.useRef(a);t.useEffect(()=>{d.current=a},[a]);const k=t.useCallback(g=>u.current.get(g),[]),S=(g,i)=>{g.dataset.visible=i?"true":"false"},_=t.useCallback((g,i)=>{const y=d.current;if(g<0||g>=y.length)return;const w=performance.now();if(n.current||w-s.current<r)return;const C=f.current;if(g===C)return;n.current=!0,s.current=w;const N=i??(g>C?"next":"prev");c.current=N;const E=y[C],L=y[g],j=k(E.id),p=k(L.id);if(!j||!p){n.current=!1;return}l.current.set(E.id,j.scrollTop);const G=N==="next"?"-8%":"8%",J=N==="next"?"8%":"-8%";window.dispatchEvent(new CustomEvent(o,{detail:{id:E.id,direction:N}}));const $=()=>{j.style.transition=`transform ${b}ms cubic-bezier(0.4,0,1,1), opacity ${b*.75}ms ease`,j.style.transform=`translateY(${G})`,j.style.opacity="0",j.style.pointerEvents="none",p.style.transition="none",p.style.transform=`translateY(${J})`,p.style.opacity="0",p.style.pointerEvents="none",S(p,!0),L.scrollable&&(p.scrollTop=l.current.get(L.id)??0),p.getBoundingClientRect(),p.style.transition=`transform ${b}ms cubic-bezier(0.16,1,0.3,1), opacity ${b}ms ease`,p.style.transform="translateY(0)",p.style.opacity="1",f.current=g,T(g),window.dispatchEvent(new CustomEvent(h,{detail:{id:L.id,direction:N}})),setTimeout(()=>{S(j,!1),j.style.cssText="",p.style.transition="",p.style.pointerEvents="",n.current=!1},b+60)},q=Math.max(0,m?.(E.id)??0);q===0?$():window.setTimeout($,q)},[k,h,o,m,b,r]),x=t.useCallback(()=>_(f.current+1,"next"),[_]),A=t.useCallback(()=>_(f.current-1,"prev"),[_]),P=t.useCallback((g,i)=>{const y=d.current;i?(u.current.set(g,i),S(i,g===y[0]?.id)):u.current.delete(g)},[]);return t.useEffect(()=>{let g=0,i=0;const y=w=>{if(w.defaultPrevented)return;if(n.current){w.preventDefault();return}const C=f.current,N=k(d.current[C].id),E=N?ke(w.target,N):null;if(!(w.target instanceof Element&&w.target.closest("[data-horizontal-projects]"))&&E&&ie(E)&&(w.deltaY>0&&!ue(E)||w.deltaY<0&&!he(E)))return;w.preventDefault();const j=performance.now();if(j-s.current<r)return;const p=w.deltaY>0?"next":"prev";c.current&&p!==c.current&&j-s.current<350||(g+=w.deltaY,window.clearTimeout(i),i=window.setTimeout(()=>{g=0},220),!(Math.abs(g)<45)&&(g=0,p==="next"?x():A()))};return window.addEventListener("wheel",y,{passive:!1}),()=>{window.clearTimeout(i),window.removeEventListener("wheel",y)}},[x,A,k,r]),t.useEffect(()=>{let g=0,i=null;const y=C=>{g=C.touches[0].clientY,i=C.target},w=C=>{if(C.defaultPrevented||n.current)return;const N=g-C.changedTouches[0].clientY,E=performance.now();if(Math.abs(N)<60||E-s.current<r)return;const L=f.current,j=k(d.current[L].id),p=j?ke(i,j):null;if(N>0){if(L>=d.current.length-1||p&&ie(p)&&!ue(p))return;x()}else{if(L<=0||p&&ie(p)&&!he(p))return;A()}};return window.addEventListener("touchstart",y,{passive:!0}),window.addEventListener("touchend",w,{passive:!0}),()=>{window.removeEventListener("touchstart",y),window.removeEventListener("touchend",w)}},[x,A,k,r]),t.useEffect(()=>{const g=i=>{const y=document.activeElement?.tagName?.toLowerCase();if(y==="input"||y==="textarea")return;const w=performance.now();if(n.current||w-s.current<r)return;const C=f.current,N=d.current[C],E=k(N.id),L=!!(E&&N.scrollable&&ie(E));if(i.key==="ArrowDown"||i.key==="PageDown"){if(L&&!ue(E))return;i.preventDefault(),C<d.current.length-1&&x()}else if(i.key==="ArrowUp"||i.key==="PageUp"){if(L&&!he(E))return;i.preventDefault(),C>0&&A()}else i.key==="Home"?(i.preventDefault(),_(0,"prev")):i.key==="End"&&(i.preventDefault(),_(d.current.length-1,"next"))};return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[x,A,_,k]),{currentIdx:v,goTo:_,next:x,prev:A,registerPanel:P}}const me="projectenter",xe="projectleave";function qe(a){return $e({panels:a,enterEvent:me,leaveEvent:xe})}const Ye="/models/Biograph.glb",Je=.0025,pe=.007,Se=.88;function Xe(){const a=t.useRef(null),h=t.useRef(null),o=t.useRef(!1),[m,b]=t.useState(!1);return t.useEffect(()=>{const r=a.current,v=h.current;if(!r||!v||o.current)return;o.current=!0;const T=r,n=v;let s=!1,c=null,f=null,u=null,l=null,d=null,k=null,S=!1,_={x:0,y:0},x={x:0,y:0};async function A(){const P=await Z(()=>import("./three.module-BX2Vlr8r.js"),[]);if(s)return;const{GLTFLoader:g}=await Z(async()=>{const{GLTFLoader:R}=await import("./GLTFLoader-nBVbhmug.js");return{GLTFLoader:R}},__vite__mapDeps([0,1]));if(s)return;c=new P.WebGLRenderer({canvas:n,antialias:!0,alpha:!0}),c.setPixelRatio(Math.min(window.devicePixelRatio,2)),c.setClearColor(0,0),c.outputColorSpace=P.SRGBColorSpace,c.toneMapping=P.ACESFilmicToneMapping,c.toneMappingExposure=1.15,f=new P.Scene,u=new P.PerspectiveCamera(35,1,.1,100),u.position.set(0,0,6),f.add(new P.AmbientLight(16777215,.55));const i=new P.DirectionalLight(16774112,1.6);i.position.set(3,4,3),f.add(i);const y=new P.DirectionalLight(8962303,.4);y.position.set(-3,-1,2),f.add(y);const w=new P.DirectionalLight(13209899,.5);w.position.set(0,1,-4),f.add(w);function C(){if(!c||!u)return;const R=T.clientWidth,I=T.clientHeight||R;c.setSize(R,I,!1),u.aspect=R/(I||1),u.updateProjectionMatrix()}k=new ResizeObserver(C),k.observe(T),C();function N(R,I=1.4){const W=new P.Box3().setFromObject(R),H=W.getSize(new P.Vector3),X=Math.max(H.x,H.y,H.z);if(!isFinite(X)||X<=0)return;const K=W.getCenter(new P.Vector3);R.position.sub(K);const Q=u.fov*Math.PI/180,le=X/2/Math.tan(Q/2),B=le/u.aspect,ae=I*Math.max(le,B);u.position.set(0,0,ae),u.near=ae/100,u.far=ae*100,u.updateProjectionMatrix()}new g().load(Ye,R=>{if(s)return;const I=R.scene;I.traverse(W=>{if(!W.isMesh||!W.material)return;const H=W.material;H.map&&(H.map.colorSpace=P.SRGBColorSpace),H.needsUpdate=!0}),N(I),f.add(I),l=I,b(!0)},void 0,R=>{console.warn("[BiographViewer] GLB load failed:",R),b(!0)});function E(){s||(d=requestAnimationFrame(E),l&&(x.x*=Se,x.y*=Se,S||(Math.abs(x.y)<5e-4?l.rotation.y+=Je:(l.rotation.y+=x.y,l.rotation.x+=x.x))),c.render(f,u))}E();const L=R=>{S=!0,_={x:R.clientX,y:R.clientY},x={x:0,y:0},n.style.cursor="grabbing"},j=R=>{!S||!l||(x.y=(R.clientX-_.x)*pe,x.x=(R.clientY-_.y)*pe,l.rotation.y+=x.y,l.rotation.x+=x.x,_={x:R.clientX,y:R.clientY})},p=()=>{S=!1,n.style.cursor="grab"};n.addEventListener("mousedown",L),window.addEventListener("mousemove",j),window.addEventListener("mouseup",p);let G={x:0,y:0};const J=R=>{S=!0,G={x:R.touches[0].clientX,y:R.touches[0].clientY},x={x:0,y:0}},$=R=>{!S||!l||(x.y=(R.touches[0].clientX-G.x)*pe,x.x=(R.touches[0].clientY-G.y)*pe,l.rotation.y+=x.y,l.rotation.x+=x.x,G={x:R.touches[0].clientX,y:R.touches[0].clientY})},q=()=>{S=!1};n.addEventListener("touchstart",J,{passive:!0}),n.addEventListener("touchmove",$,{passive:!0}),n.addEventListener("touchend",q),T.__bhCleanup=()=>{n.removeEventListener("mousedown",L),window.removeEventListener("mousemove",j),window.removeEventListener("mouseup",p),n.removeEventListener("touchstart",J),n.removeEventListener("touchmove",$),n.removeEventListener("touchend",q)}}return A(),()=>{s=!0,o.current=!1,d!==null&&cancelAnimationFrame(d),k?.disconnect(),T.__bhCleanup?.(),c&&(c.dispose(),c=null)}},[]),e.jsxs("div",{ref:a,className:"bh-viewer-canvas-wrap",children:[e.jsx("div",{className:"bh-viewer-grid","aria-hidden":"true"}),e.jsx("canvas",{ref:h,"aria-hidden":"true",style:{cursor:"grab"}}),e.jsx("div",{className:"bh-viewer-corner tl","aria-hidden":"true"}),e.jsx("div",{className:"bh-viewer-corner tr","aria-hidden":"true"}),e.jsx("div",{className:"bh-viewer-corner bl","aria-hidden":"true"}),e.jsx("div",{className:"bh-viewer-corner br","aria-hidden":"true"}),e.jsxs("div",{className:`bh-viewer-loading${m?" hidden":""}`,children:[e.jsx("div",{className:"bh-viewer-ring"}),e.jsx("span",{className:"bh-viewer-loading-text",children:"Loading model…"})]})]})}const Re=[{id:"bh-hero",label:"Hero",scrollable:!1},{id:"bh-overview",label:"Overview",scrollable:!1},{id:"bh-gallery",label:"Gallery",scrollable:!0},{id:"bh-bts",label:"Process",scrollable:!0},{id:"bh-viewer",label:"3D View",scrollable:!0},{id:"bh-specs",label:"Specs",scrollable:!0}],O={eyebrow:"Case Study — 3D Art",titleLine1:"Biograph",titleLine2:"Horizon",sub:"A cinematic medical-equipment render exploring material studies, studio lighting, and procedural texturing — fully modeled and rendered in Blender Cycles.",heroImage:"/Assets/images/BiographHorizon.png",meta:[{label:"Year",value:"2025"},{label:"Software",value:"Blender / Cycles"},{label:"Role",value:"3D Artist"},{label:"Category",value:"Product / Hard Surface"}],overview:{heading:'A Study in <span class="gold">Light</span> &amp; Material.',text:"Biograph Horizon explores how studio-grade lighting and PBR material work can elevate a hard-surface medical scanner into something cinematic — built from reference, sculpted detail, and procedural texturing.",stats:[{num:4,suffix:"K",label:"Render Resolution"},{num:3,suffix:"",label:"Material Studies"},{num:6,suffix:"+",label:"Render Passes"},{num:1,suffix:"",label:"Final Hero Shot"}]},gallery:[{src:"/Assets/images/BiographHorizon.png",angle:"Front",desc:"Hero angle — primary render",size:"main"},{src:"/Assets/project/3d/Biograph/side-01.jpg",angle:"Side",desc:"Side profile study",size:"side"},{src:"/Assets/project/3d/Biograph/detail-01.jpg",angle:"Detail",desc:"Close-up panel detail",size:"side"}],wireframe:[{src:"/Assets/project/3d/Biograph/wireframe-01.jpg",angle:"Wireframe",desc:"Topology overview"},{src:"/Assets/project/3d/Biograph/clay-01.jpg",angle:"Clay Render",desc:"Clay / AO pass"}],specs:[{icon:"◆",title:"Modeling",rows:[{key:"Polygon Count",val:"TBD"},{key:"Topology",val:"Quad-based hard surface"},{key:"Modeling Method",val:"Box modeling + Boolean"}]},{icon:"✦",title:"Texturing",rows:[{key:"Texture Resolution",val:"TBD"},{key:"Material Count",val:"TBD"},{key:"Workflow",val:"Substance Painter → Cycles"}]},{icon:"◐",title:"Lighting",rows:[{key:"Render Engine",val:"Cycles"},{key:"Light Setup",val:"Studio 3-point + HDRI"},{key:"Samples",val:"TBD"}]},{icon:"▣",title:"Render",rows:[{key:"Resolution",val:"4K"},{key:"Render Time",val:"TBD"},{key:"Denoiser",val:"OptiX / OIDN"}]}],tools:[{name:"Blender",role:"Modeling & Render"},{name:"Cycles",role:"Render Engine"},{name:"Substance Painter",role:"Texturing"},{name:"Photoshop",role:"Post-Process"}],process:[{title:"Reference & Concept",desc:"Gathering reference imagery and breaking down the scanner’s form language before blocking."},{title:"Modeling & Topology",desc:"Hard-surface modeling with clean quad topology, prioritizing silhouette and panel detail."},{title:"Texturing & Materials",desc:"PBR material authoring in Substance Painter — metal, plastic, and glass studies."},{title:"Lighting & Render",desc:"Studio lighting setup in Cycles, fine-tuned for a clinical yet cinematic mood."}]};function re({id:a,scrollable:h=!1,onRegister:o,children:m}){const b=t.useRef(null);return t.useEffect(()=>(o(a,b.current),()=>o(a,null)),[a,o]),e.jsx("div",{ref:b,className:`bh-panel${h?" bh-panel--scroll":""}`,"data-panel-id":a,children:m})}function Ze(){const a=t.useRef(null),{currentIdx:h,goTo:o,registerPanel:m}=qe(Re);t.useEffect(()=>{const r=document.body,v=document.documentElement,T=r.style.overflow,n=v.style.height,s=v.style.overflow;return r.style.overflow="hidden",v.style.height="100%",v.style.overflow="hidden",()=>{r.style.overflow=T,v.style.height=n,v.style.overflow=s}},[]),t.useEffect(()=>{const r=document.title;return document.title="Biograph Horizon — Reno Febri",()=>{document.title=r}},[]),Le(()=>{const r=n=>{const{id:s}=n.detail,c=a.current?.querySelector(`[data-panel-id="${s}"]`);if(!c)return;if(document.querySelector(".bh-nav")?.classList.toggle("scrolled",s!=="bh-hero"),s==="bh-hero"){const u=c.querySelector(".bh-hero-parallax"),l=c.querySelector(".bh-hero-eyebrow"),d=Array.from(c.querySelectorAll(".bh-hero-title-line span")),k=c.querySelector(".bh-hero-sub"),S=c.querySelector(".bh-hero-meta"),_=c.querySelector(".bh-hero-scroll");u&&(z.killTweensOf(u),z.to(u,{yPercent:-4,duration:20,ease:"sine.inOut",yoyo:!0,repeat:-1}));const x=z.timeline({defaults:{ease:"power3.out"},delay:.1});l&&(z.set(l,{y:24,autoAlpha:0}),x.to(l,{y:0,autoAlpha:1,duration:.7})),d.length>0&&(c.querySelectorAll(".bh-hero-title-line").forEach(A=>{A.style.overflow="visible"}),z.set(d,{yPercent:105,autoAlpha:0}),x.to(d,{yPercent:0,autoAlpha:1,duration:.9,stagger:.14,onComplete:()=>{c.querySelectorAll(".bh-hero-title-line").forEach(A=>{A.style.overflow=""})}},"-=0.4")),k&&(z.set(k,{y:20,autoAlpha:0}),x.to(k,{y:0,autoAlpha:1,duration:.7},"-=0.5")),S&&(z.set(S,{y:16,autoAlpha:0}),x.to(S,{y:0,autoAlpha:1,duration:.65},"-=0.45")),_&&(z.set(_,{y:8,autoAlpha:0}),x.to(_,{y:0,autoAlpha:1,duration:.5,ease:"power2.out"},"-=0.2"));return}if(s==="bh-overview"){z.timeline({defaults:{ease:"power3.out"}}).from(c.querySelector(".bh-overview-text"),{y:32,autoAlpha:0,duration:.85}).from(c.querySelectorAll(".bh-stat"),{y:24,autoAlpha:0,duration:.65,stagger:.1},"-=0.5").call(()=>{c.querySelectorAll(".bh-stat-num").forEach(u=>{const l=parseFloat(u.dataset.val??"0"),d=u.dataset.suffix??"";if(isNaN(l))return;const k={val:0};z.to(k,{val:l,duration:1.4,ease:"power2.out",onUpdate(){u.textContent=`${Math.round(k.val)}${d}`}})})});return}const f=c.querySelectorAll(".bh-anim");f.length&&(z.set(f,{clearProps:"all"}),z.from(f,{y:28,autoAlpha:0,duration:.75,stagger:.1,ease:"power3.out",delay:.1}))},v=n=>{const{id:s}=n.detail;if(s==="bh-hero"){const c=a.current?.querySelector(`[data-panel-id="${s}"]`);if(c){const f=c.querySelector(".bh-hero-parallax");f&&z.killTweensOf(f)}}},T=setTimeout(()=>{window.dispatchEvent(new CustomEvent(me,{detail:{id:"bh-hero"}}))},80);return window.addEventListener(me,r),window.addEventListener(xe,v),()=>{clearTimeout(T),window.removeEventListener(me,r),window.removeEventListener(xe,v)}},{scope:a});const b=r=>{r.target.style.opacity="0"};return e.jsxs("div",{"data-page":"biograph-horizon",children:[e.jsxs("nav",{className:"bh-nav",children:[e.jsxs(_e,{to:"/",className:"bh-nav-back",children:[e.jsx("span",{className:"bh-nav-back-arrow",children:"←"})," Back to Portfolio"]}),e.jsx("span",{className:"bh-nav-label",children:"3D Art / Case Study"})]}),e.jsx("nav",{className:"bh-dot-nav","aria-label":"Section navigation",children:Re.map((r,v)=>e.jsx("button",{className:`bh-dot${v===h?" active":""}`,onClick:()=>o(v),title:r.label,"aria-label":`Go to ${r.label}`},r.id))}),e.jsxs("div",{className:"bh-page",ref:a,children:[e.jsx(re,{id:"bh-hero",onRegister:m,children:e.jsxs("section",{className:"bh-hero",children:[e.jsxs("div",{className:"bh-hero-parallax",children:[e.jsx("img",{src:O.heroImage,alt:"Biograph Horizon — full render",className:"bh-hero-bg",onError:b}),e.jsx("div",{className:"bh-hero-vignette","aria-hidden":"true"}),e.jsx("div",{className:"bh-hero-scanlines","aria-hidden":"true"})]}),e.jsxs("div",{className:"bh-hero-content",children:[e.jsxs("div",{className:"bh-hero-eyebrow",children:[e.jsx("span",{className:"bh-hero-eyebrow-line"}),e.jsx("span",{className:"bh-hero-eyebrow-text",children:O.eyebrow})]}),e.jsxs("h1",{className:"bh-hero-title",children:[e.jsx("span",{className:"bh-hero-title-line",children:e.jsx("span",{children:O.titleLine1})}),e.jsx("span",{className:"bh-hero-title-line",children:e.jsx("span",{className:"gold",children:O.titleLine2})})]}),e.jsx("p",{className:"bh-hero-sub",children:O.sub}),e.jsx("div",{className:"bh-hero-meta",children:O.meta.map((r,v)=>e.jsxs("div",{style:{display:"contents"},children:[v>0&&e.jsx("div",{className:"bh-meta-divider"}),e.jsxs("div",{className:"bh-meta-item",children:[e.jsx("span",{className:"bh-meta-label",children:r.label}),e.jsx("span",{className:"bh-meta-value",children:r.value})]})]},r.label))})]}),e.jsxs("div",{className:"bh-hero-scroll",role:"button",tabIndex:0,"aria-label":"Next section",onClick:()=>o(1),onKeyDown:r=>r.key==="Enter"&&o(1),children:[e.jsx("span",{className:"bh-hero-scroll-text",children:"Scroll"}),e.jsx("div",{className:"bh-hero-scroll-line"})]})]})}),e.jsx(re,{id:"bh-overview",onRegister:m,children:e.jsxs("section",{className:"bh-overview",children:[e.jsxs("div",{className:"bh-overview-text",children:[e.jsx("h2",{dangerouslySetInnerHTML:{__html:O.overview.heading}}),e.jsx("p",{children:O.overview.text})]}),e.jsx("div",{className:"bh-overview-stats",children:O.overview.stats.map(r=>e.jsxs("div",{className:"bh-stat",children:[e.jsxs("div",{className:"bh-stat-num","data-val":String(r.num),"data-suffix":r.suffix,children:[r.num,r.suffix]}),e.jsx("div",{className:"bh-stat-label",children:r.label})]},r.label))})]})}),e.jsx(re,{id:"bh-gallery",scrollable:!0,onRegister:m,children:e.jsxs("section",{className:"bh-gallery",children:[e.jsxs("div",{className:"bh-section-label bh-anim",children:[e.jsx("span",{className:"bh-section-num",children:"01"}),e.jsx("span",{className:"bh-section-line"}),e.jsx("span",{className:"bh-section-text",children:"Gallery"})]}),e.jsx("div",{className:"bh-gallery-grid",children:O.gallery.map(r=>e.jsxs("div",{className:`bh-gallery-item bh-gallery-item--${r.size} bh-anim`,children:[e.jsx("img",{src:r.src,alt:r.desc,loading:"lazy",draggable:!1,onError:b}),e.jsxs("div",{className:"bh-gallery-caption",children:[e.jsx("div",{className:"bh-gallery-caption-angle",children:r.angle}),e.jsx("div",{className:"bh-gallery-caption-desc",children:r.desc})]})]},r.src))})]})}),e.jsx(re,{id:"bh-bts",scrollable:!0,onRegister:m,children:e.jsxs("section",{className:"bh-gallery",children:[e.jsxs("div",{className:"bh-section-label bh-anim",children:[e.jsx("span",{className:"bh-section-num",children:"02"}),e.jsx("span",{className:"bh-section-line"}),e.jsx("span",{className:"bh-section-text",children:"Behind the Scenes"})]}),e.jsx("div",{className:"bh-gallery-grid",children:O.wireframe.map(r=>e.jsxs("div",{className:"bh-gallery-item bh-gallery-item--side bh-anim",children:[e.jsx("img",{src:r.src,alt:r.desc,loading:"lazy",draggable:!1,onError:b}),e.jsxs("div",{className:"bh-gallery-caption",children:[e.jsx("div",{className:"bh-gallery-caption-angle",children:r.angle}),e.jsx("div",{className:"bh-gallery-caption-desc",children:r.desc})]})]},r.src))})]})}),e.jsx(re,{id:"bh-viewer",scrollable:!0,onRegister:m,children:e.jsxs("section",{className:"bh-viewer",children:[e.jsxs("div",{className:"bh-viewer-header bh-anim",children:[e.jsxs("h2",{className:"bh-viewer-title",children:["Interactive ",e.jsx("span",{className:"gold",children:"3D Viewer"})]}),e.jsxs("div",{className:"bh-viewer-hint",children:[e.jsx("span",{className:"bh-viewer-hint-dot"}),"Drag to rotate"]})]}),e.jsx("div",{className:"bh-anim",children:e.jsx(Xe,{})})]})}),e.jsxs(re,{id:"bh-specs",scrollable:!0,onRegister:m,children:[e.jsxs("section",{className:"bh-specs",children:[e.jsxs("div",{className:"bh-section-label bh-anim",children:[e.jsx("span",{className:"bh-section-num",children:"03"}),e.jsx("span",{className:"bh-section-line"}),e.jsx("span",{className:"bh-section-text",children:"Technical Breakdown"})]}),e.jsx("div",{className:"bh-specs-grid",children:O.specs.map(r=>e.jsxs("div",{className:"bh-spec-block bh-anim",children:[e.jsx("div",{className:"bh-spec-icon",children:r.icon}),e.jsx("div",{className:"bh-spec-title",children:r.title}),e.jsx("div",{className:"bh-spec-rows",children:r.rows.map(v=>e.jsxs("div",{className:"bh-spec-row",children:[e.jsx("span",{className:"bh-spec-key",children:v.key}),e.jsx("span",{className:`bh-spec-val${v.val==="TBD"?" gold":""}`,children:v.val})]},v.key))})]},r.title))})]}),e.jsxs("section",{className:"bh-tools",children:[e.jsxs("div",{className:"bh-section-label bh-anim",children:[e.jsx("span",{className:"bh-section-num",children:"04"}),e.jsx("span",{className:"bh-section-line"}),e.jsx("span",{className:"bh-section-text",children:"Tools Used"})]}),e.jsx("div",{className:"bh-tools-grid",children:O.tools.map(r=>e.jsxs("div",{className:"bh-tool-chip bh-anim",children:[e.jsx("span",{className:"bh-tool-chip-dot"}),e.jsx("span",{className:"bh-tool-name",children:r.name}),e.jsx("span",{className:"bh-tool-chip-divider"}),e.jsx("span",{className:"bh-tool-role",children:r.role})]},r.name))})]}),e.jsxs("section",{className:"bh-process",children:[e.jsxs("div",{className:"bh-section-label bh-anim",children:[e.jsx("span",{className:"bh-section-num",children:"05"}),e.jsx("span",{className:"bh-section-line"}),e.jsx("span",{className:"bh-section-text",children:"Process"})]}),e.jsx("div",{className:"bh-process-steps",children:O.process.map((r,v)=>e.jsxs("div",{className:"bh-step bh-anim",children:[e.jsx("span",{className:"bh-step-num",children:String(v+1).padStart(2,"0")}),e.jsx("div",{className:"bh-step-title",children:r.title}),e.jsx("p",{className:"bh-step-desc",children:r.desc})]},r.title))})]}),e.jsxs("footer",{className:"bh-footer bh-anim",children:[e.jsxs("p",{className:"bh-footer-copy",children:["© ",new Date().getFullYear()," Reno Febri —"," ",e.jsx("span",{children:"Biograph Horizon"})]}),e.jsx(_e,{to:"/",className:"bh-back-btn",children:"← Back to Portfolio"})]})]})]})]})}const oe=[{id:1,title:"Mercedes-AMG Black Series",category:"Custom Cover · Production",spec:"Full Body + Mirror Pockets",description:"Complete custom car cover pattern & production decals tailored for the Mercedes-AMG Black Series — engineered for accurate panel cutting, seam alignment, and client-ready print output.",productionImage:"/Assets/project/design/veloura/veloura-cover-preview.svg",assets:[{name:"Pattern Cut (PDF)",type:"pdf",url:"/Assets/project/design/veloura/amg-black-series-pattern.pdf"},{name:"AMG Black Series",type:"logo",url:"/Assets/project/design/veloura/amg-black-series-logo.png",thumb:"/Assets/project/design/veloura/amg-black-series-logo.png"},{name:"Mercedes-Benz Emblem",type:"logo",url:"/Assets/project/design/veloura/mercedes-star-logo.png",thumb:"/Assets/project/design/veloura/mercedes-star-logo.png"}]}],Ke=["Automotive Patterning","Panel Cut Layout","Decal & Emblem Placement","Print-Ready Files","Client Production"],Qe=[{label:"Client",value:"Veloura Car Cover"},{label:"Focus",value:"Pattern & Print Design"},{label:"Deliverable",value:"Cutting Pattern & Decals"},{label:"Status",value:"Completed · Production Ready"}];function es(){const[a,h]=t.useState(!1),o=t.useRef(null),m=t.useRef(null),b=t.useRef(null),r=t.useRef(null),v=t.useRef(null);t.useEffect(()=>{const s=m.current,c=b.current,f=r.current;if(!s||!c||!f)return;const u=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let l=null,d=null,k=-1;const S=()=>Math.max(0,f.scrollWidth-c.clientWidth),_=()=>{const A=S();if(k!==-1&&Math.abs(A-k)<=4)return;k=A,l?.kill(),d?.kill(),l=null,d=null,z.set(f,{x:0}),v.current&&z.set(v.current,{scaleX:0});const P=oe.length>1&&A>24&&!u;if(h(P),!P){de.sort(),de.refresh();return}d=z.to(f,{x:()=>-S(),ease:"none",scrollTrigger:{trigger:s,start:"top top",end:()=>`+=${S()}`,pin:!0,scrub:.8,anticipatePin:1,invalidateOnRefresh:!0,onUpdate:g=>{v.current&&z.set(v.current,{scaleX:g.progress})}}}),l=d.scrollTrigger??null,de.sort(),de.refresh()};_();const x=new ResizeObserver(()=>{_()});return x.observe(c),x.observe(f),()=>{x.disconnect(),l?.kill(),d?.kill()}},[]),t.useEffect(()=>{const s=o.current;if(!s)return;const c=window.matchMedia("(prefers-reduced-motion: reduce)").matches,f=window.matchMedia("(hover: none), (pointer: coarse)").matches;if(c)return;const u=[],l=z.context(()=>{const d=[],k=(i,y)=>{const w=i.querySelector(".section-kicker"),C=i.querySelector(".section-title-xl"),N=i.querySelector(".section-lead, .veloura-designs-header-right");w&&y.fromTo(w,{x:-28,autoAlpha:0},{x:0,autoAlpha:1,duration:.55},0),C&&y.fromTo(C,{x:-36,y:14,autoAlpha:0},{x:0,y:0,autoAlpha:1,duration:.72},.08),N&&y.fromTo(N,{x:36,autoAlpha:0},{x:0,autoAlpha:1,duration:.68},.14)},S=s.querySelector("#veloura-overview");if(S){const i=z.timeline({paused:!0,defaults:{ease:"power3.out",duration:.7}});k(S,i);const y=S.querySelectorAll(".veloura-copy"),w=S.querySelectorAll(".about-cap-pill"),C=S.querySelector(".veloura-spec-card"),N=S.querySelectorAll(".about-meta-row");y.length&&i.fromTo(y,{x:-30,autoAlpha:0},{x:0,autoAlpha:1,duration:.65,stagger:.12},.2),w.length&&i.fromTo(w,{y:16,scale:.9,autoAlpha:0},{y:0,scale:1,autoAlpha:1,duration:.48,stagger:.055},.34),C&&i.fromTo(C,{x:44,scale:.96,autoAlpha:0},{x:0,scale:1,autoAlpha:1,duration:.78},.22),N.length&&i.fromTo(N,{x:18,autoAlpha:0},{x:0,autoAlpha:1,duration:.42,stagger:.05},.42),d.push({section:S,tl:i,shown:!1})}const _=s.querySelector("#veloura-designs");if(_){const i=z.timeline({paused:!0,defaults:{ease:"power3.out",duration:.7}});k(_,i);const y=_.querySelector(".veloura-track--single .veloura-design-card"),w=_.querySelectorAll(".veloura-track--single .veloura-decal-chip");y&&i.fromTo(y,{y:28,scale:.96,autoAlpha:0},{y:0,scale:1,autoAlpha:1,duration:.7},.22),w.length&&i.fromTo(w,{y:12,scale:.92,autoAlpha:0},{y:0,scale:1,autoAlpha:1,duration:.45,stagger:.06},.42),d.push({section:_,tl:i,shown:!1})}const x=s.querySelector(".veloura-footer");if(x){const i=z.timeline({paused:!0,defaults:{ease:"power3.out",duration:.6}});i.fromTo(x,{y:18,autoAlpha:0},{y:0,autoAlpha:1},0),d.push({section:x,tl:i,shown:!1})}let A=0;const P=()=>{A=0;const i=window.innerHeight||1;d.forEach(y=>{const w=y.section.getBoundingClientRect(),C=w.top<=i*.88&&w.bottom>i*.08,N=w.bottom<=0||w.top>=i;!y.shown&&C?(y.shown=!0,y.tl.restart()):y.shown&&N&&(y.shown=!1,y.tl.pause(0))})},g=()=>{A||(A=window.requestAnimationFrame(P))};P(),window.addEventListener("scroll",g,{passive:!0}),window.addEventListener("resize",g),u.push(()=>{window.removeEventListener("scroll",g),window.removeEventListener("resize",g),A&&window.cancelAnimationFrame(A)})},o);return f||s.querySelectorAll(".veloura-spec-card, .veloura-design-card").forEach(d=>{const k=z.quickTo(d,"rotationX",{duration:.35,ease:"power3.out"}),S=z.quickTo(d,"rotationY",{duration:.35,ease:"power3.out"}),_=()=>{d.style.willChange="transform",z.set(d,{transformPerspective:900})},x=P=>{if(P.pointerType==="touch")return;const g=d.getBoundingClientRect(),i=(P.clientX-g.left)/g.width-.5,y=(P.clientY-g.top)/g.height-.5;k(-y*5),S(i*5)},A=()=>{k(0),S(0),window.setTimeout(()=>{d.style.willChange="auto"},350)};d.addEventListener("pointerenter",_),d.addEventListener("pointermove",x),d.addEventListener("pointerleave",A),u.push(()=>{d.removeEventListener("pointerenter",_),d.removeEventListener("pointermove",x),d.removeEventListener("pointerleave",A)})}),()=>{l.revert(),u.forEach(d=>d())}},[]);const T=s=>{document.getElementById(s)?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"})},n=oe.length<=1;return e.jsxs("div",{className:"veloura-page",ref:o,children:[e.jsxs("header",{className:"vexo-nav scrolled veloura-nav",children:[e.jsx("div",{className:"vexo-nav-left",children:e.jsx("a",{href:"/#projects",className:"vexo-nav-link veloura-back-link",children:"← Back to Portfolio"})}),e.jsx("div",{className:"vexo-nav-notch",children:e.jsx("a",{href:"/",className:"vexo-brand-link","aria-label":"Home",children:e.jsx("img",{src:"/Assets/icons/logo/favicon.svg",alt:"Reno Logo",className:"vexo-brand-logo"})})}),e.jsx("div",{className:"vexo-nav-right",children:e.jsxs("div",{className:"vexo-nav-actions",children:[e.jsx("button",{type:"button",className:"vexo-nav-link",onClick:()=>T("veloura-overview"),children:"Overview"}),e.jsx("button",{type:"button",className:"vexo-nav-cta",onClick:()=>T("veloura-designs"),children:"Designs"})]})})]}),e.jsxs("main",{className:"veloura-main",children:[e.jsx("section",{className:"veloura-overview",id:"veloura-overview",children:e.jsxs("div",{className:"container",children:[e.jsxs("div",{className:"section-header-row",children:[e.jsxs("div",{children:[e.jsx("span",{className:"section-kicker",children:"01 — Veloura Cover"}),e.jsxs("h1",{className:"section-title-xl",children:["Veloura",e.jsx("br",{}),"Car Cover."]})]}),e.jsx("p",{className:"section-lead",children:"Tailored automotive cover pattern & graphic design produced for Veloura and delivered to clients."})]}),e.jsxs("div",{className:"veloura-overview-grid",children:[e.jsxs("div",{className:"veloura-overview-left",children:[e.jsxs("div",{className:"veloura-copy-stack",children:[e.jsxs("p",{className:"veloura-copy",children:[e.jsx("strong",{children:"Veloura"})," is a custom car cover brand focused on tailored vehicle protection and clean automotive aesthetics. Every cover is built from vehicle-specific body panels so the silhouette, mirror pockets, and seams fit accurately during manufacturing."]}),e.jsxs("p",{className:"veloura-copy",children:["My role in this project is designing the ",e.jsx("strong",{children:"production cutting patterns"})," ","and ",e.jsx("strong",{children:"brand decal layouts"})," — turning each car's proportions into clean, print-ready files ready to be cut, printed, and delivered to the client."]})]}),e.jsx("div",{className:"about-capabilities",children:Ke.map(s=>e.jsx("span",{className:"about-cap-pill",children:s},s))})]}),e.jsxs("aside",{className:"about-card veloura-spec-card",children:[e.jsx("div",{className:"veloura-spec-preview",children:e.jsx("img",{src:"/Assets/project/design/veloura/veloura-cover-preview.svg",alt:"Veloura Car Cover Pattern Preview",draggable:!1})}),e.jsx("div",{className:"about-meta-list",children:Qe.map(s=>e.jsxs("div",{className:"about-meta-row",children:[e.jsx("span",{className:"about-meta-key",children:s.label}),e.jsx("span",{className:"about-meta-val",children:s.value})]},s.label))})]})]})]})}),e.jsxs("section",{className:`veloura-designs${a?" veloura-designs--pinned":""}`,id:"veloura-designs",ref:m,children:[e.jsx("div",{className:"container",children:e.jsxs("div",{className:"section-header-row",children:[e.jsxs("div",{children:[e.jsx("span",{className:"section-kicker",children:"02 — Designs Created"}),e.jsxs("h2",{className:"section-title-xl",children:["Cover",e.jsx("br",{}),"Designs."]})]}),e.jsxs("div",{className:"veloura-designs-header-right",children:[e.jsxs("p",{className:"section-lead",children:[oe.length," ",oe.length===1?"design":"designs",a?" — scroll down to slide.":"."]}),a&&e.jsx("div",{className:"veloura-progress-track","aria-hidden":"true",children:e.jsx("div",{className:"veloura-progress-fill",ref:v})})]})]})}),e.jsx("div",{className:"veloura-viewport",ref:b,children:e.jsx("div",{className:`veloura-track${n?" veloura-track--single":""}`,ref:r,children:oe.map((s,c)=>{const f=String(c+1).padStart(2,"0");return e.jsxs("article",{className:"veloura-design-card",children:[e.jsxs("div",{className:"veloura-design-media",children:[e.jsx("span",{className:"veloura-design-num",children:f}),e.jsx("img",{src:s.productionImage,alt:`${s.title} production preview`,className:"veloura-design-prod-img",loading:"lazy",draggable:!1})]}),e.jsxs("div",{className:"veloura-design-body",children:[e.jsxs("div",{className:"veloura-design-meta",children:[e.jsx("span",{children:s.category}),e.jsx("span",{children:s.spec})]}),e.jsx("h3",{className:"veloura-design-title",children:s.title}),e.jsx("p",{className:"veloura-design-desc",children:s.description}),s.assets.length>0&&e.jsxs("div",{className:"veloura-decal-strip",children:[e.jsx("span",{className:"veloura-decal-label",children:"Integrated Decals & Files"}),e.jsx("div",{className:"veloura-decal-list",children:s.assets.map(u=>e.jsxs("a",{href:u.url,target:"_blank",rel:"noopener noreferrer",className:"veloura-decal-chip",title:`Open ${u.name}`,children:[u.thumb?e.jsx("img",{src:u.thumb,alt:u.name,className:"veloura-decal-thumb",draggable:!1}):e.jsx("span",{className:"veloura-decal-badge",children:u.type.toUpperCase()}),e.jsx("span",{children:u.name})]},u.name))})]})]})]},s.id)})})})]}),e.jsx("footer",{className:"veloura-footer",children:e.jsx("div",{className:"container",children:e.jsxs("div",{className:"footer-bottom veloura-footer-bottom",children:[e.jsx("a",{href:"/#projects",className:"veloura-footer-link",children:"← Back to Selected Work"}),e.jsx("span",{children:"Veloura Car Cover · Client Design"}),e.jsx("button",{type:"button",className:"footer-back-top",onClick:()=>T("veloura-overview"),children:"↑ Back to top"})]})})})]})]})}const ss="/models/3dswordmediavalmodel/SwordMediaval.glb";function rs({mode:a,onModeChange:h,onStatsReady:o}){const m=t.useRef(null),b=t.useRef(null),r=t.useRef(a),v=t.useRef(null),T=t.useRef(null),n=t.useRef(null),s=t.useRef(!0),c=t.useRef(null),[f,u]=t.useState(0),[l,d]=t.useState(!1),[k,S]=t.useState(null),[_,x]=t.useState(!0);t.useEffect(()=>{r.current=a,v.current?.(a)},[a]),t.useEffect(()=>{s.current=_,c.current&&(c.current.autoRotate=_)},[_]),t.useEffect(()=>{const i=m.current,y=b.current;if(!i||!y)return;const w=i,C=y;let N=!1,E=null,L=null,j=null,p=null,G=null,J=null,$=null,q=null;const R=new Map,I=[];let W=null,H=null,X=null,K=null,Q=null;async function le(){const B=await Z(()=>import("./three.module-BX2Vlr8r.js"),[]);if(N)return;const{GLTFLoader:ae}=await Z(async()=>{const{GLTFLoader:M}=await import("./GLTFLoader-nBVbhmug.js");return{GLTFLoader:M}},__vite__mapDeps([0,1]));if(N)return;const{DRACOLoader:Ee}=await Z(async()=>{const{DRACOLoader:M}=await import("./DRACOLoader-BILnF03L.js");return{DRACOLoader:M}},__vite__mapDeps([2,1]));if(N)return;const{OrbitControls:Me}=await Z(async()=>{const{OrbitControls:M}=await import("./OrbitControls-B17Ynsio.js");return{OrbitControls:M}},__vite__mapDeps([3,1]));if(N)return;const{RoomEnvironment:Ce}=await Z(async()=>{const{RoomEnvironment:M}=await import("./RoomEnvironment-CF2xcRsF.js");return{RoomEnvironment:M}},__vite__mapDeps([4,1]));if(N)return;E=new B.WebGLRenderer({canvas:C,antialias:!0,alpha:!0,powerPreference:"high-performance"}),E.setPixelRatio(Math.min(window.devicePixelRatio,2)),E.setClearColor(0,0),E.outputColorSpace=B.SRGBColorSpace,E.toneMapping=B.ACESFilmicToneMapping,E.toneMappingExposure=.92,L=new B.Scene,G=new B.PMREMGenerator(E),J=G.fromScene(new Ce,.04),L.environment=J.texture,L.environmentIntensity=.65,j=new B.PerspectiveCamera(36,1,.01,2e3),j.position.set(2.4,1.2,3.2);const Ae=new B.HemisphereLight(16054265,7041664,.45);L.add(Ae);const ge=new B.DirectionalLight(16777215,1.45);ge.position.set(4,6,5),L.add(ge);const ve=new B.DirectionalLight(13622499,.55);ve.position.set(-5,2,3),L.add(ve);const be=new B.DirectionalLight(3892981,.45);be.position.set(0,3,-5),L.add(be),p=new Me(j,C),p.enableDamping=!0,p.dampingFactor=.06,p.enablePan=!0,p.screenSpacePanning=!0,p.rotateSpeed=.85,p.zoomSpeed=.95,p.autoRotate=s.current,p.autoRotateSpeed=1.35,c.current=p,W=new B.MeshStandardMaterial({color:13949150,roughness:.78,metalness:.04}),H=new B.MeshStandardMaterial({color:15660022,roughness:.92,metalness:0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),X=new B.MeshBasicMaterial({color:855569,wireframe:!0,transparent:!0,opacity:.55});function ye(M){R.size!==0&&(I.forEach(D=>{D.visible=M==="wireframe"}),R.forEach((D,V)=>{M==="textured"?V.material=D:M==="clay"?V.material=W:V.material=H}))}v.current=ye;function we(){if(!E||!j)return;const M=w.clientWidth,D=w.clientHeight||Math.round(M*.68);E.setSize(M,D,!1),j.aspect=M/(D||1),j.updateProjectionMatrix()}q=new ResizeObserver(we),q.observe(w),we();function Pe(M){const D=new B.Box3().setFromObject(M),V=D.getSize(new B.Vector3),U=Math.max(V.x,V.y,V.z);if(!isFinite(U)||U<=0)return;const ne=D.getCenter(new B.Vector3);M.position.sub(ne);const fe=j.fov*Math.PI/180,F=U/2/Math.tan(fe/2),ee=F/Math.max(j.aspect,.5),se=1.28*Math.max(F,ee);Q=new B.Vector3(0,0,0),K=new B.Vector3(se*.62,se*.28,se*.78),j.position.copy(K),j.near=Math.max(.001,se/200),j.far=se*100,j.updateProjectionMatrix(),p.target.copy(Q),p.minDistance=U*.25,p.maxDistance=U*3.8,p.update()}T.current=M=>{if(!j||!p)return;const D=j.position.clone().sub(p.target),V=D.length(),U=Math.min(p.maxDistance||100,Math.max(p.minDistance||.1,V*M));D.setLength(U),j.position.copy(p.target).add(D),p.update()},n.current=()=>{!j||!p||!K||!Q||(j.position.copy(K),p.target.copy(Q),p.update())};const te=new Ee;te.setDecoderPath("/draco/");const je=new ae;je.setDRACOLoader(te),je.load(ss,M=>{if(N){te.dispose();return}const D=M.scene;let V=0,U=0;const ne=[];D.traverse(F=>{F.isMesh&&ne.push(F)});const fe=ne.length;ne.forEach(F=>{const ee=F.geometry;if(ee){const Y=ee.attributes?.position;Y&&(V+=Y.count),ee.index?U+=Math.round(ee.index.count/3):Y&&(U+=Math.round(Y.count/3))}(Array.isArray(F.material)?F.material:[F.material]).forEach(Y=>{Y&&(Y.map&&(Y.map.colorSpace=B.SRGBColorSpace),Y.needsUpdate=!0)}),R.set(F,F.material);const ce=new B.Mesh(F.geometry,X);ce.visible=r.current==="wireframe",ce.raycast=()=>{},F.add(ce),I.push(ce)}),Pe(D),L.add(D),ye(r.current),o?.({vertices:V,triangles:U,meshes:fe}),u(100),d(!0),te.dispose()},M=>{N||M.lengthComputable&&M.total>0&&u(Math.min(99,Math.round(M.loaded/M.total*100)))},M=>{if(N)return;console.warn("[SwordViewer] GLB load failed:",M);const D=M?.message?` (${M.message})`:"";S(`Could not load 3D GLB model${D}.`),d(!0),te.dispose()});function Ne(){N||($=requestAnimationFrame(Ne),p?.update(),E?.render(L,j))}Ne()}return le(),()=>{N=!0,$!==null&&cancelAnimationFrame($),q?.disconnect(),p?.dispose(),J?.dispose(),G?.dispose(),W?.dispose(),H?.dispose(),X?.dispose(),E?.dispose()}},[o]);const A=t.useCallback(()=>T.current?.(.78),[]),P=t.useCallback(()=>T.current?.(1.28),[]),g=t.useCallback(()=>n.current?.(),[]);return e.jsxs("div",{className:"sword-viewer-card bento-card",ref:m,children:[e.jsxs("div",{className:"sword-viewer-topbar",children:[e.jsx("div",{className:"sword-mode-group",role:"tablist","aria-label":"3D Render Mode",children:[{id:"textured",label:"Render"},{id:"clay",label:"Clay Render"},{id:"wireframe",label:"Wireframe"}].map(i=>e.jsx("button",{type:"button",role:"tab","aria-selected":a===i.id,className:`sword-mode-btn${a===i.id?" active":""}`,onClick:()=>h?.(i.id),children:i.label},i.id))}),e.jsxs("div",{className:"sword-viewer-actions",children:[e.jsx("button",{type:"button",className:`sword-ctrl-btn${_?" active":""}`,onClick:()=>x(i=>!i),title:"Toggle Auto-Rotate","aria-label":"Toggle Auto-Rotate",children:"↻ Auto"}),e.jsx("button",{type:"button",className:"sword-ctrl-btn",onClick:A,title:"Zoom In","aria-label":"Zoom In",children:"+"}),e.jsx("button",{type:"button",className:"sword-ctrl-btn",onClick:P,title:"Zoom Out","aria-label":"Zoom Out",children:"−"}),e.jsx("button",{type:"button",className:"sword-ctrl-btn",onClick:g,title:"Reset Camera","aria-label":"Reset Camera",children:"Reset"})]})]}),e.jsx("canvas",{ref:b,className:"sword-viewer-canvas"}),!l&&e.jsxs("div",{className:"sword-viewer-loading",children:[e.jsxs("div",{className:"sword-loading-label",children:["LOADING 3D GLB MODEL ",f>0?`· ${f}%`:"..."]}),e.jsx("div",{className:"sword-loading-bar",children:e.jsx("div",{className:"sword-loading-fill",style:{width:`${Math.max(12,f)}%`}})})]}),k&&e.jsx("div",{className:"sword-viewer-error",children:e.jsx("p",{children:k})}),e.jsxs("div",{className:"sword-viewer-footer",children:[e.jsx("span",{className:"sword-viewer-hint",children:"Drag to rotate · Scroll or + / − to zoom · Right-drag to pan"}),e.jsxs("span",{className:"sword-viewer-badge",children:[a==="textured"&&"Render · PBR Texture",a==="clay"&&"Clay Render · Blender",a==="wireframe"&&"Wireframe · Topology"]})]})]})}const as=[{label:"Software",value:"Blender"},{label:"Format",value:"GLB (.glb)"},{label:"Category",value:"3D Art · Weapon Prop"},{label:"Status",value:"Completed"}],ts=["Hard-Surface Modeling","PBR Texturing","Blender Clay Pass","Wireframe Topology","Interactive 3D GLB"],ns=[{id:"textured",num:"01",title:"Render",subtitle:"3D Textured Viewport",desc:"Interactive 3D view with full PBR textures — brushed steel blade reflections, forged crossguard, and worn grip."},{id:"clay",num:"02",title:"Clay Render",subtitle:"Blender Clay Viewport",desc:"Interactive 3D view with matte studio clay material to inspect pure form, bevels, and silhouette."},{id:"wireframe",num:"03",title:"Wireframe",subtitle:"Topology Viewport",desc:"Interactive 3D view displaying clean mesh wireframe, edge flow, and polygon density."}],os=[{num:"01",title:"Blockout & Proportions",desc:"Established historical longsword silhouette — balancing blade length, central fuller, crossguard span, grip, and pommel counterweight."},{num:"02",title:"Modeling & Clay Check",desc:"Refined hard-surface bevels and edge loops in Blender, validating surface shading and light falloff through clay render passes."},{num:"03",title:"UV & PBR Texturing",desc:"Unwrapped clean UV islands and authored PBR roughness, metallic, and normal detail for worn steel and wrapped leather."},{num:"04",title:"Wireframe & Final Render",desc:"Verified topology cleanliness in wireframe mode before composing studio lighting for the final Cycles render and FBX export."}];function is(){const a=t.useRef(null),[h,o]=t.useState("textured"),[m,b]=t.useState("3d"),[r,v]=t.useState(null),T=t.useCallback(s=>{v(s)},[]);t.useEffect(()=>{const s=document.title;return document.title="3D Medieval Sword — Reno Febri",()=>{document.title=s}},[]),t.useEffect(()=>{const s=a.current;if(!s)return;const c=window.matchMedia("(prefers-reduced-motion: reduce)").matches,f=z.context(()=>{c||z.from(".sword-hero-reveal",{y:20,opacity:0,duration:.7,stagger:.08,ease:"power3.out",clearProps:"transform,opacity"})},s);return()=>f.revert()},[]);const n=s=>{document.getElementById(s)?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"})};return e.jsxs("div",{className:"sword-page",ref:a,children:[e.jsxs("header",{className:"vexo-nav scrolled sword-nav",children:[e.jsx("div",{className:"vexo-nav-left",children:e.jsx("a",{href:"/#projects",className:"vexo-nav-link sword-back-link",children:"← Back to Portfolio"})}),e.jsx("div",{className:"vexo-nav-notch",children:e.jsx("a",{href:"/",className:"vexo-brand-link","aria-label":"Home",children:e.jsx("img",{src:"/Assets/icons/logo/favicon.svg",alt:"Reno Logo",className:"vexo-brand-logo"})})}),e.jsx("div",{className:"vexo-nav-right",children:e.jsxs("div",{className:"vexo-nav-actions",children:[e.jsx("button",{type:"button",className:"vexo-nav-link",onClick:()=>n("sword-overview"),children:"Overview"}),e.jsx("button",{type:"button",className:"vexo-nav-link",onClick:()=>n("sword-process"),children:"Process"}),e.jsx("button",{type:"button",className:"vexo-nav-cta",onClick:()=>n("sword-inspector"),children:"3D Inspector"})]})})]}),e.jsxs("main",{className:"sword-main",children:[e.jsx("section",{className:"sword-overview",id:"sword-overview",children:e.jsxs("div",{className:"container",children:[e.jsxs("div",{className:"section-header-row sword-hero-reveal",children:[e.jsxs("div",{children:[e.jsx("span",{className:"section-kicker",children:"01 — 3D Art · Weapon Asset"}),e.jsxs("h1",{className:"section-title-xl",children:["3D Medieval",e.jsx("br",{}),"Sword."]})]}),e.jsx("p",{className:"section-lead",children:"A game-ready medieval longsword crafted in Blender — combining crisp hard-surface topology, PBR material definition, and an interactive 3D FBX inspector."})]}),e.jsxs("div",{className:"sword-overview-grid",children:[e.jsxs("div",{className:"sword-overview-left sword-hero-reveal",children:[e.jsxs("div",{className:"sword-copy-stack",children:[e.jsxs("p",{className:"sword-copy",children:[e.jsx("strong",{children:"Medieval Sword"})," is a 3D weapon prop study focused on silhouette readability, balanced proportions, and believable material contrast between the forged steel blade, crossguard, leather-wrapped grip, and counterweighted pommel."]}),e.jsxs("p",{className:"sword-copy",children:["Modeled and rendered in ",e.jsx("strong",{children:"Blender"}),", every stage of the pipeline is open for inspection below — switch seamlessly between the"," ",e.jsx("strong",{children:"Textured PBR"})," view, ",e.jsx("strong",{children:"Blender Clay"})," pass, and"," ",e.jsx("strong",{children:"Wireframe"})," topology while rotating and zooming into the live"," ",e.jsx("code",{children:".glb"})," mesh."]})]}),e.jsx("div",{className:"sword-chip-row",children:ts.map(s=>e.jsx("span",{className:"sword-chip",children:s},s))}),e.jsx("div",{className:"sword-meta-grid",children:as.map(s=>e.jsxs("div",{className:"sword-meta-card bento-card",children:[e.jsx("span",{className:"sword-meta-label",children:s.label}),e.jsx("span",{className:"sword-meta-value",children:s.value})]},s.label))}),e.jsxs("div",{className:"sword-cta-row",children:[e.jsx("button",{type:"button",className:"btn-primary",onClick:()=>n("sword-inspector"),children:"Open 3D Inspector ↓"}),e.jsx("button",{type:"button",className:"btn-secondary",onClick:()=>{b("render"),n("sword-inspector")},children:"View Blender Render"})]})]}),e.jsxs("div",{className:"sword-render-card bento-card sword-hero-reveal",children:[e.jsx("div",{className:"sword-render-preview",children:e.jsx("img",{src:"/Assets/images/3dswordmediaval/3DSwordMediavalRender.png",alt:"3D Medieval Sword Final Textured Render",draggable:!1})}),e.jsxs("div",{className:"sword-render-caption",children:[e.jsxs("div",{children:[e.jsx("span",{className:"sword-caption-kicker",children:"Final Render · Textured"}),e.jsx("p",{className:"sword-caption-title",children:"Blender Cycles / Studio Lighting"})]}),e.jsx("span",{className:"sword-caption-badge",children:"PBR"})]})]})]})]})}),e.jsx("section",{className:"sword-inspector",id:"sword-inspector",children:e.jsxs("div",{className:"container",children:[e.jsxs("div",{className:"section-header-row",children:[e.jsxs("div",{children:[e.jsx("span",{className:"section-kicker",children:"02 — Interactive Viewport"}),e.jsxs("h2",{className:"section-title-xl",children:["3D & Render",e.jsx("br",{}),"Inspector."]})]}),e.jsxs("div",{className:"sword-source-toggle",role:"group","aria-label":"Viewport Source",children:[e.jsx("button",{type:"button",className:`sword-source-btn${m==="3d"?" active":""}`,onClick:()=>b("3d"),children:"Interactive 3D (.GLB)"}),e.jsx("button",{type:"button",className:`sword-source-btn${m==="render"?" active":""}`,onClick:()=>b("render"),children:"Blender Textured Render"})]})]}),e.jsx("div",{className:"sword-pass-grid",children:ns.map(s=>{const c=m==="3d"&&h===s.id;return e.jsxs("button",{type:"button",className:`sword-pass-card bento-card${c?" active":""}`,onClick:()=>{b("3d"),o(s.id)},children:[e.jsxs("div",{className:"sword-pass-top",children:[e.jsx("span",{className:"sword-pass-num",children:s.num}),e.jsx("span",{className:"sword-pass-sub",children:s.subtitle})]}),e.jsx("h3",{className:"sword-pass-title",children:s.title}),e.jsx("p",{className:"sword-pass-desc",children:s.desc})]},s.id)})}),m==="3d"?e.jsx(rs,{mode:h,onModeChange:o,onStatsReady:T}):e.jsxs("div",{className:"sword-static-render bento-card",children:[e.jsxs("div",{className:"sword-static-topbar",children:[e.jsx("span",{className:"sword-caption-kicker",children:"Blender Render · With Texture"}),e.jsx("button",{type:"button",className:"sword-ctrl-btn",onClick:()=>b("3d"),children:"Switch to Interactive 3D →"})]}),e.jsx("div",{className:"sword-static-img-wrap",children:e.jsx("img",{src:"/Assets/images/3dswordmediaval/3DSwordMediavalRender.png",alt:"3D Medieval Sword Render with Texture",draggable:!1})})]}),e.jsxs("div",{className:"sword-telemetry-grid",children:[e.jsxs("div",{className:"sword-telemetry-card bento-card",children:[e.jsx("span",{className:"sword-meta-label",children:"Vertices"}),e.jsx("span",{className:"sword-telemetry-val",children:r?r.vertices.toLocaleString():"—"})]}),e.jsxs("div",{className:"sword-telemetry-card bento-card",children:[e.jsx("span",{className:"sword-meta-label",children:"Triangles"}),e.jsx("span",{className:"sword-telemetry-val",children:r?r.triangles.toLocaleString():"—"})]}),e.jsxs("div",{className:"sword-telemetry-card bento-card",children:[e.jsx("span",{className:"sword-meta-label",children:"Mesh Objects"}),e.jsx("span",{className:"sword-telemetry-val",children:r?r.meshes:"—"})]}),e.jsxs("div",{className:"sword-telemetry-card bento-card",children:[e.jsx("span",{className:"sword-meta-label",children:"Source File"}),e.jsx("span",{className:"sword-telemetry-val",children:"SwordMediaval.glb"})]})]})]})}),e.jsx("section",{className:"sword-process",id:"sword-process",children:e.jsxs("div",{className:"container",children:[e.jsxs("div",{className:"section-header-row",children:[e.jsxs("div",{children:[e.jsx("span",{className:"section-kicker",children:"03 — Blender Pipeline"}),e.jsxs("h2",{className:"section-title-xl",children:["Creation",e.jsx("br",{}),"Process."]})]}),e.jsx("p",{className:"section-lead",children:"From initial silhouette blockout to clay validation, topology checks, and final textured rendering in Blender."})]}),e.jsx("div",{className:"sword-process-grid",children:os.map(s=>e.jsxs("article",{className:"sword-process-card bento-card",children:[e.jsx("span",{className:"sword-process-num",children:s.num}),e.jsx("h3",{className:"sword-process-title",children:s.title}),e.jsx("p",{className:"sword-process-desc",children:s.desc})]},s.num))})]})})]}),e.jsx("footer",{className:"sword-footer",children:e.jsxs("div",{className:"container sword-footer-inner",children:[e.jsxs("p",{className:"sword-footer-copy",children:["© ",new Date().getFullYear()," Reno Febri — ",e.jsx("span",{children:"3D Medieval Sword"})]}),e.jsx("a",{href:"/#projects",className:"btn-secondary",children:"← Back to Portfolio"})]})})]})}const ls={"forbidden-space":Ue,biographhorizon:Ze,"veloura-cover":es,"sword-mediaval":is},ps=ze(function(){const{slug:h}=Te(),o=Be.find(b=>b.slug===h);if(!o)return e.jsxs("div",{style:{padding:"120px 40px",textAlign:"center",fontFamily:"var(--font-mono)"},children:[e.jsx("p",{style:{color:"var(--text-muted)",fontSize:"0.8rem",letterSpacing:"0.1em"},children:"PROJECT NOT FOUND"}),e.jsx("a",{href:"/",style:{color:"var(--accent-primary)",marginTop:"24px",display:"inline-block"},children:"← Back to Portfolio"})]});const m=h?ls[h]:void 0;return m?e.jsx(m,{}):e.jsxs("div",{style:{padding:"120px 40px 60px",maxWidth:"800px",margin:"0 auto"},children:[e.jsx("a",{href:"/",style:{fontFamily:"var(--font-mono)",fontSize:"0.75rem",letterSpacing:"0.08em",color:"var(--color-text-muted)",display:"flex",alignItems:"center",gap:"8px",marginBottom:"40px",transition:"color 0.2s"},children:"← Back to Portfolio"}),e.jsx("p",{style:{fontFamily:"var(--font-mono)",fontSize:"0.7rem",letterSpacing:"0.12em",color:"var(--accent-primary)",marginBottom:"12px"},children:o.categoryLabel.toUpperCase()}),e.jsx("h1",{style:{fontFamily:"var(--font-display)",fontSize:"clamp(3rem, 8vw, 6rem)",fontWeight:800,textTransform:"uppercase",lineHeight:.95,marginBottom:"32px",color:"var(--text-primary)"},children:o.title}),e.jsx("p",{style:{fontSize:"1.1rem",fontWeight:300,lineHeight:1.75,color:"var(--text-secondary)",marginBottom:"40px"},children:o.description}),e.jsx("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap",marginBottom:"48px"},children:o.tags.map(b=>e.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:"0.7rem",letterSpacing:"0.08em",color:"var(--color-text-muted)",background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)",padding:"4px 12px",borderRadius:"3px"},children:b},b))}),e.jsxs("div",{style:{display:"flex",gap:"16px",flexWrap:"wrap"},children:[o.link&&e.jsx("a",{href:o.link,target:"_blank",rel:"noopener noreferrer",className:"btn-primary",children:"View Project ↗"}),o.itchLink&&e.jsx("a",{href:o.itchLink,target:"_blank",rel:"noopener noreferrer",className:"btn-primary",children:"Play on itch.io ↗"}),o.githubLink&&e.jsx("a",{href:o.githubLink,target:"_blank",rel:"noopener noreferrer",className:"btn-secondary",children:"GitHub →"})]})]})});export{ps as default};
