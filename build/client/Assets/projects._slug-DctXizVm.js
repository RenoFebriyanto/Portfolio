const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/GLTFLoader-nBVbhmug.js","assets/three.module-BX2Vlr8r.js"])))=>i.map(i=>d[i]);
import{r as d,j as e,a as se,w as ce,b as de}from"./jsx-runtime-CFh6JGtC.js";import{_ as re,u as pe,g as C,S as Y,p as fe}from"./projects-DHWD6kMs.js";function he(){d.useEffect(()=>{const n=document.createElement("style");return n.id="fs-cursor-override",n.textContent=`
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
    `,document.head.appendChild(n),document.body.classList.add("fs-page-active"),()=>{n.remove(),document.body.classList.remove("fs-page-active")}},[])}function me(){const[n,m]=d.useState("enter");return d.useEffect(()=>{const h=setTimeout(()=>m("visible"),80);return()=>clearTimeout(h)},[]),{phase:n,exit:h=>{m("exit"),setTimeout(h,700)}}}function ue(n){d.useEffect(()=>{const m=n.current;if(!m)return;const a=m.getContext("2d");if(!a)return;let h=0,y=0;const s={r:0,g:200,b:255},v={r:255,g:107,b:53},T=120;let t=[],r=0;function c(){h=m.width=window.innerWidth,y=m.height=window.innerHeight}c(),window.addEventListener("resize",c,{passive:!0});function p(o,l){return Math.random()*(l-o)+o}t=Array.from({length:T},()=>({x:p(0,h),y:p(0,y),r:p(.5,2.2),vy:p(.015,.1),vx:p(-.03,.03),alpha:p(.06,.45),pulse:p(0,Math.PI*2),ps:p(.003,.012),tint:Math.random()<.1?v:s}));function f(){a.clearRect(0,0,h,y),t.forEach(o=>{o.pulse+=o.ps;const l=o.alpha*(.5+.5*Math.sin(o.pulse));a.beginPath(),a.arc(o.x,o.y,o.r,0,Math.PI*2),a.fillStyle=`rgba(${o.tint.r},${o.tint.g},${o.tint.b},${l})`,a.fill(),o.x+=o.vx,o.y-=o.vy,o.y<-4&&(o.y=y+4,o.x=p(0,h)),o.x<-4&&(o.x=h+4),o.x>h+4&&(o.x=-4)}),r=requestAnimationFrame(f)}return f(),()=>{cancelAnimationFrame(r),window.removeEventListener("resize",c)}},[n])}function ge(){d.useEffect(()=>{const n=document.querySelectorAll(".fs-reveal");if(!n.length)return;const m=new IntersectionObserver(a=>a.forEach(h=>{h.isIntersecting&&(h.target.classList.add("fs-revealed"),m.unobserve(h.target))}),{threshold:.12,rootMargin:"0px 0px -60px 0px"});return n.forEach(a=>m.observe(a)),()=>m.disconnect()},[])}function xe({text:n,className:m=""}){return e.jsx("span",{className:`fs-glitch ${m}`,"data-text":n,children:n})}function ve({src:n,onClose:m}){return d.useEffect(()=>{const a=h=>{h.key==="Escape"&&m()};return document.addEventListener("keydown",a),()=>document.removeEventListener("keydown",a)},[m]),e.jsxs("div",{className:"fs-lightbox",onClick:m,children:[e.jsx("button",{className:"fs-lightbox__close",onClick:m,children:"✕"}),e.jsxs("div",{className:"fs-lightbox__frame",onClick:a=>a.stopPropagation(),children:[e.jsx("div",{className:"fs-lightbox__scan"}),e.jsx("img",{src:n,alt:"Screenshot",className:"fs-lightbox__img"}),e.jsx("div",{className:"fs-lightbox__corner fs-lightbox__corner--tl"}),e.jsx("div",{className:"fs-lightbox__corner fs-lightbox__corner--tr"}),e.jsx("div",{className:"fs-lightbox__corner fs-lightbox__corner--bl"}),e.jsx("div",{className:"fs-lightbox__corner fs-lightbox__corner--br"})]})]})}function be(){const n=d.useRef(null),[m,a]=d.useState(null),{phase:h}=me();he(),ue(n),ge();const y=["https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5NDQ3MS5wbmc=/original/RVvsqd.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MTk2MC5wbmc=/original/G5mEIZ.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MTkyNy5wbmc=/original/tQvQJg.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MzI4OS5wbmc=/original/nxHC5y.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MzI5Mi5wbmc=/original/rW0scz.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MzI5My5wbmc=/original/NJ7BSU.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MzI4OC5wbmc=/original/q2KVKO.png","https://img.itch.zone/aW1hZ2UvNDU5NzUxNS8yNzM5MzI5MC5wbmc=/original/kZKuG9.png"],s=[{num:"01",title:"Boss Fight Programming",icon:"⬡",tags:["C#","Unity","Boss AI","UI System"],desc:"Designed and implemented the entire boss encounter system — multi-phase AI state machines, attack logic, and in-game UI for boss health & phase indicators."},{num:"02",title:"Boss VFX Artist",icon:"◈",tags:["VFX Graph","Shader Graph"],desc:"Created all visual effects for the boss fight — portal summons, slam shockwaves, laser beams, projectile effects, hit reactions, and death VFX."}],v=[{initials:"RFK",name:"Robbani Fadhillah Kafura",role:"Game Designer · Programmer",isMe:!1},{initials:"RF",name:"Reno Febriyanto",role:"Programmer · VFX Artist",isMe:!0},{initials:"AFK",name:"Adinda Fadilla Kirana Dewi",role:"Game Artist 2D",isMe:!1},{initials:"PP",name:"Putu Pande",role:"Game Artist 2D",isMe:!1}],T=[{value:"2D",label:"Art Style"},{value:"∞",label:"Time Loops"},{value:"4",label:"Team Members"},{value:"HTML5",label:"Platform"}];return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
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
      `}),e.jsxs("div",{"data-page":"forbidden-space",children:[e.jsx("canvas",{ref:n,className:"fs-canvas"}),e.jsx("div",{className:"fs-scanlines"}),e.jsx("div",{className:"fs-grid-bg"}),e.jsx("div",{className:"fs-top-glow"}),e.jsxs("nav",{className:"fs-nav",children:[e.jsxs("a",{href:"/",className:"fs-nav__back",children:[e.jsx("span",{className:"fs-nav__back-arrow",children:"←"}),"Back to Portfolio"]}),e.jsxs("div",{className:"fs-nav__center",children:[e.jsx("span",{className:"fs-nav__badge",children:"Game"}),e.jsx("span",{className:"fs-nav__title",children:"Forbidden Space"})]}),e.jsx("a",{href:"https://wubblyduby.itch.io/forbidden-space",target:"_blank",rel:"noopener noreferrer",className:"fs-nav__cta",children:"Play on itch.io ↗"})]}),e.jsx("div",{className:`fs-wrapper phase-${h}`,children:e.jsxs("div",{className:"fs-content",children:[e.jsxs("section",{className:"fs-hero",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"fs-hero__tags",children:[e.jsx("span",{className:"fs-hero__tag fs-hero__tag--cyan",children:"ROGUELIKE · 2D · SHOOTER"}),e.jsx("span",{className:"fs-hero__tag fs-hero__tag--orange",children:"Unity"}),e.jsx("span",{className:"fs-hero__tag fs-hero__tag--neutral",children:"Released · 2026"})]}),e.jsxs("h1",{className:"fs-hero__heading",children:[e.jsx("span",{className:"fs-hero__heading-line1",children:e.jsx(xe,{text:"FORBIDDEN"})}),e.jsx("span",{className:"fs-hero__heading-line2",children:"SPACE"})]}),e.jsx("p",{className:"fs-hero__tagline",children:"A cosmic time-loop roguelike where death resets the universe."}),e.jsxs("div",{className:"fs-hero__role-row",children:[e.jsx("span",{className:"fs-dot"}),e.jsx("span",{className:"fs-hero__role-label",children:"My Role"}),e.jsx("span",{className:"fs-hero__role-value",children:"Programmer · VFX Artist"})]}),e.jsxs("div",{className:"fs-hero__cta",children:[e.jsx("a",{href:"https://wubblyduby.itch.io/forbidden-space",target:"_blank",rel:"noopener noreferrer",className:"fs-btn-primary",children:"Play Free on itch.io ↗"}),e.jsx("a",{href:"#overview",className:"fs-btn-outline",children:"Case Study ↓"})]})]}),e.jsxs("div",{className:"fs-hero__img-wrap",children:[e.jsx("img",{src:"/Assets/project/game/ForbiddenSpace/ForbiddenSpacePreview.png",alt:"Forbidden Space Preview",className:"fs-hero__img",onError:t=>{t.target.style.opacity="0"}}),e.jsx("div",{className:"fs-corner fs-corner--tl"}),e.jsx("div",{className:"fs-corner fs-corner--tr"}),e.jsx("div",{className:"fs-corner fs-corner--bl"}),e.jsx("div",{className:"fs-corner fs-corner--br"})]})]}),e.jsx("div",{className:"fs-h-line"}),e.jsx("section",{className:"fs-section fs-section--dark",id:"overview",children:e.jsxs("div",{className:"fs-container",children:[e.jsx("p",{className:"fs-eyebrow fs-reveal",children:"01 — Story"}),e.jsxs("div",{className:"fs-story-grid",children:[e.jsxs("div",{className:"fs-reveal fs-delay-1",children:[e.jsx("h2",{className:"fs-story__heading",children:"Trapped in a Cosmic Loop"}),e.jsxs("p",{className:"fs-story__p",children:["In a remote corner of the universe lies a mysterious place known as"," ",e.jsx("em",{children:'"The Forbidden Space."'})," It is the domain of a four-dimensional extraterrestrial being capable of manipulating time itself."]}),e.jsxs("p",{className:"fs-story__p",children:["Players take control of a spacecraft named"," ",e.jsx("strong",{children:'J4-RW0 — "Jarwo"'})," — who accidentally enters The Forbidden Space. Trapped within, Jarwo becomes nothing more than a plaything for the powerful entity, which endlessly resets and repeats time."]})]}),e.jsx("div",{className:"fs-stats-grid fs-reveal fs-delay-2",children:T.map(t=>e.jsxs("div",{className:"fs-stat",children:[e.jsx("div",{className:"fs-stat__val",children:t.value}),e.jsx("div",{className:"fs-stat__label",children:t.label})]},t.label))})]})]})}),e.jsx("div",{className:"fs-h-line"}),e.jsx("section",{className:"fs-section fs-section--darker",children:e.jsxs("div",{className:"fs-container",children:[e.jsx("p",{className:"fs-eyebrow fs-reveal",children:"02 — Gameplay"}),e.jsxs("div",{className:"fs-video-wrap fs-reveal fs-delay-1",children:[e.jsx("div",{className:"fs-video-frame",children:e.jsx("iframe",{src:"https://www.youtube.com/embed/jWMfVkl7hZA",title:"Forbidden Space Gameplay",allow:"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",allowFullScreen:!0})}),e.jsx("p",{className:"fs-video-caption",children:"Gameplay Trailer — Forbidden Space · 2026"})]})]})}),e.jsx("div",{className:"fs-h-line"}),e.jsx("section",{className:"fs-section fs-section--dark",children:e.jsxs("div",{className:"fs-container",children:[e.jsx("p",{className:"fs-eyebrow fs-reveal",children:"03 — Screenshots"}),e.jsx("div",{className:"fs-gallery fs-reveal fs-delay-1",children:y.map((t,r)=>e.jsx("div",{className:`fs-gallery__item${r===0||r===3?" fs-gallery__item--tall":""}`,onClick:()=>a(t),children:e.jsx("img",{src:t,alt:`Screenshot ${r+1}`,loading:"lazy"})},r))})]})}),e.jsx("div",{className:"fs-h-line"}),e.jsx("section",{className:"fs-section fs-section--darker",children:e.jsxs("div",{className:"fs-container",children:[e.jsx("p",{className:"fs-eyebrow fs-reveal",children:"04 — My Contribution"}),e.jsx("div",{className:"fs-contrib-grid",children:s.map(t=>e.jsxs("div",{className:"fs-contrib-card fs-reveal fs-delay-1",children:[e.jsx("div",{className:"fs-contrib-card__num",children:t.num}),e.jsx("span",{className:"fs-contrib-card__icon",children:t.icon}),e.jsx("h3",{className:"fs-contrib-card__title",children:t.title}),e.jsx("p",{className:"fs-contrib-card__desc",children:t.desc}),e.jsx("div",{className:"fs-contrib-card__tags",children:t.tags.map(r=>e.jsx("span",{className:"fs-contrib-tag",children:r},r))})]},t.num))})]})}),e.jsx("div",{className:"fs-h-line"}),e.jsx("section",{className:"fs-section fs-section--dark",children:e.jsxs("div",{className:"fs-container",children:[e.jsx("p",{className:"fs-eyebrow fs-reveal",children:"05 — Team"}),e.jsx("div",{className:"fs-team-grid fs-reveal fs-delay-1",children:v.map(t=>e.jsxs("div",{className:`fs-team-card${t.isMe?" fs-team-card--me":""}`,children:[e.jsx("div",{className:`fs-team-card__avatar${t.isMe?" fs-team-card__avatar--me":" fs-team-card__avatar--other"}`,children:t.initials}),e.jsxs("div",{children:[e.jsx("div",{className:"fs-team-card__name",children:t.name}),e.jsx("div",{className:"fs-team-card__role",children:t.role})]}),t.isMe&&e.jsx("span",{className:"fs-team-card__you",children:"You"})]},t.initials))})]})}),e.jsxs("div",{className:"fs-cta",children:[e.jsx("p",{className:"fs-cta__tagline fs-reveal",children:"The loop awaits."}),e.jsxs("h2",{className:"fs-cta__heading fs-reveal fs-delay-1",children:["Ready to enter",e.jsx("br",{}),"The Forbidden Space?"]}),e.jsxs("div",{className:"fs-cta__buttons fs-reveal fs-delay-2",children:[e.jsx("a",{href:"https://wubblyduby.itch.io/forbidden-space",target:"_blank",rel:"noopener noreferrer",className:"fs-btn-primary",children:"Play Free Now — itch.io ↗"}),e.jsx("a",{href:"/",className:"fs-btn-outline",children:"← Back to Portfolio"})]})]}),e.jsx("footer",{className:"fs-footer",children:e.jsxs("div",{className:"fs-footer__inner",children:[e.jsx("span",{className:"fs-footer__copy",children:"© 2026 Reno Febriyanto"}),e.jsx("div",{className:"fs-footer__links",children:[["GitHub","https://github.com/RenoFebriyanto"],["itch.io","https://catmounth.itch.io"],["LinkedIn","https://linkedin.com/in/renofebriyanto/"]].map(([t,r])=>e.jsx("a",{href:r,target:"_blank",rel:"noopener noreferrer",className:"fs-footer__link",children:t},t))})]})})]})}),m&&e.jsx(ve,{src:m,onClose:()=>a(null)})]})]})}const ye=650,we=800;function K(n){return n.scrollTop<=4}function Z(n){return n.scrollTop+n.clientHeight>=n.scrollHeight-8}function G(n){return n.scrollHeight>n.clientHeight+8}function ae(n,m){let a=n instanceof HTMLElement?n:null;for(;a&&a!==m;){const h=window.getComputedStyle(a).overflowY;if((h==="auto"||h==="scroll")&&G(a))return a;a=a.parentElement}return m}function je({panels:n,enterEvent:m="sectionenter",leaveEvent:a="sectionleave",leaveDelay:h,transitionDuration:y=ye,navCooldown:s=we}){const[v,T]=d.useState(0),t=d.useRef(!1),r=d.useRef(0),c=d.useRef(null),p=d.useRef(0),f=d.useRef(new Map),o=d.useRef(new Map),l=d.useRef(n);d.useEffect(()=>{l.current=n},[n]);const w=d.useCallback(g=>f.current.get(g),[]),j=(g,i)=>{g.dataset.visible=i?"true":"false"},N=d.useCallback((g,i)=>{const x=l.current;if(g<0||g>=x.length)return;const b=performance.now();if(t.current||b-r.current<s)return;const S=p.current;if(g===S)return;t.current=!0,r.current=b;const A=i??(g>S?"next":"prev");c.current=A;const M=x[S],R=x[g],P=w(M.id),E=w(R.id);if(!P||!E){t.current=!1;return}o.current.set(M.id,P.scrollTop);const F=A==="next"?"-8%":"8%",V=A==="next"?"8%":"-8%";window.dispatchEvent(new CustomEvent(a,{detail:{id:M.id,direction:A}}));const O=()=>{P.style.transition=`transform ${y}ms cubic-bezier(0.4,0,1,1), opacity ${y*.75}ms ease`,P.style.transform=`translateY(${F})`,P.style.opacity="0",P.style.pointerEvents="none",E.style.transition="none",E.style.transform=`translateY(${V})`,E.style.opacity="0",E.style.pointerEvents="none",j(E,!0),R.scrollable&&(E.scrollTop=o.current.get(R.id)??0),E.getBoundingClientRect(),E.style.transition=`transform ${y}ms cubic-bezier(0.16,1,0.3,1), opacity ${y}ms ease`,E.style.transform="translateY(0)",E.style.opacity="1",p.current=g,T(g),window.dispatchEvent(new CustomEvent(m,{detail:{id:R.id,direction:A}})),setTimeout(()=>{j(P,!1),P.style.cssText="",E.style.transition="",E.style.pointerEvents="",t.current=!1},y+60)},I=Math.max(0,h?.(M.id)??0);I===0?O():window.setTimeout(O,I)},[w,m,a,h,y,s]),u=d.useCallback(()=>N(p.current+1,"next"),[N]),k=d.useCallback(()=>N(p.current-1,"prev"),[N]),z=d.useCallback((g,i)=>{const x=l.current;i?(f.current.set(g,i),j(i,g===x[0]?.id)):f.current.delete(g)},[]);return d.useEffect(()=>{let g=0,i=0;const x=b=>{if(b.defaultPrevented)return;if(t.current){b.preventDefault();return}const S=p.current,A=w(l.current[S].id),M=A?ae(b.target,A):null;if(!(b.target instanceof Element&&b.target.closest("[data-horizontal-projects]"))&&M&&G(M)&&(b.deltaY>0&&!Z(M)||b.deltaY<0&&!K(M)))return;b.preventDefault();const P=performance.now();if(P-r.current<s)return;const E=b.deltaY>0?"next":"prev";c.current&&E!==c.current&&P-r.current<350||(g+=b.deltaY,window.clearTimeout(i),i=window.setTimeout(()=>{g=0},220),!(Math.abs(g)<45)&&(g=0,E==="next"?u():k()))};return window.addEventListener("wheel",x,{passive:!1}),()=>{window.clearTimeout(i),window.removeEventListener("wheel",x)}},[u,k,w,s]),d.useEffect(()=>{let g=0,i=null;const x=S=>{g=S.touches[0].clientY,i=S.target},b=S=>{if(S.defaultPrevented||t.current)return;const A=g-S.changedTouches[0].clientY,M=performance.now();if(Math.abs(A)<60||M-r.current<s)return;const R=p.current,P=w(l.current[R].id),E=P?ae(i,P):null;if(A>0){if(R>=l.current.length-1||E&&G(E)&&!Z(E))return;u()}else{if(R<=0||E&&G(E)&&!K(E))return;k()}};return window.addEventListener("touchstart",x,{passive:!0}),window.addEventListener("touchend",b,{passive:!0}),()=>{window.removeEventListener("touchstart",x),window.removeEventListener("touchend",b)}},[u,k,w,s]),d.useEffect(()=>{const g=i=>{const x=document.activeElement?.tagName?.toLowerCase();if(x==="input"||x==="textarea")return;const b=performance.now();if(t.current||b-r.current<s)return;const S=p.current,A=l.current[S],M=w(A.id),R=!!(M&&A.scrollable&&G(M));if(i.key==="ArrowDown"||i.key==="PageDown"){if(R&&!Z(M))return;i.preventDefault(),S<l.current.length-1&&u()}else if(i.key==="ArrowUp"||i.key==="PageUp"){if(R&&!K(M))return;i.preventDefault(),S>0&&k()}else i.key==="Home"?(i.preventDefault(),N(0,"prev")):i.key==="End"&&(i.preventDefault(),N(l.current.length-1,"next"))};return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[u,k,N,w]),{currentIdx:v,goTo:N,next:u,prev:k,registerPanel:z}}const W="projectenter",Q="projectleave";function Ne(n){return je({panels:n,enterEvent:W,leaveEvent:Q})}const _e="/models/Biograph.glb",ke=.0025,$=.007,te=.88;function Se(){const n=d.useRef(null),m=d.useRef(null),a=d.useRef(!1),[h,y]=d.useState(!1);return d.useEffect(()=>{const s=n.current,v=m.current;if(!s||!v||a.current)return;a.current=!0;const T=s,t=v;let r=!1,c=null,p=null,f=null,o=null,l=null,w=null,j=!1,N={x:0,y:0},u={x:0,y:0};async function k(){const z=await re(()=>import("./three.module-BX2Vlr8r.js"),[]);if(r)return;const{GLTFLoader:g}=await re(async()=>{const{GLTFLoader:_}=await import("./GLTFLoader-nBVbhmug.js");return{GLTFLoader:_}},__vite__mapDeps([0,1]));if(r)return;c=new z.WebGLRenderer({canvas:t,antialias:!0,alpha:!0}),c.setPixelRatio(Math.min(window.devicePixelRatio,2)),c.setClearColor(0,0),c.outputColorSpace=z.SRGBColorSpace,c.toneMapping=z.ACESFilmicToneMapping,c.toneMappingExposure=1.15,p=new z.Scene,f=new z.PerspectiveCamera(35,1,.1,100),f.position.set(0,0,6),p.add(new z.AmbientLight(16777215,.55));const i=new z.DirectionalLight(16774112,1.6);i.position.set(3,4,3),p.add(i);const x=new z.DirectionalLight(8962303,.4);x.position.set(-3,-1,2),p.add(x);const b=new z.DirectionalLight(13209899,.5);b.position.set(0,1,-4),p.add(b);function S(){if(!c||!f)return;const _=T.clientWidth,B=T.clientHeight||_;c.setSize(_,B,!1),f.aspect=_/(B||1),f.updateProjectionMatrix()}w=new ResizeObserver(S),w.observe(T),S();function A(_,B=1.4){const U=new z.Box3().setFromObject(_),D=U.getSize(new z.Vector3),J=Math.max(D.x,D.y,D.z);if(!isFinite(J)||J<=0)return;const oe=U.getCenter(new z.Vector3);_.position.sub(oe);const ie=f.fov*Math.PI/180,ee=J/2/Math.tan(ie/2),le=ee/f.aspect,X=B*Math.max(ee,le);f.position.set(0,0,X),f.near=X/100,f.far=X*100,f.updateProjectionMatrix()}new g().load(_e,_=>{if(r)return;const B=_.scene;B.traverse(U=>{if(!U.isMesh||!U.material)return;const D=U.material;D.map&&(D.map.colorSpace=z.SRGBColorSpace),D.needsUpdate=!0}),A(B),p.add(B),o=B,y(!0)},void 0,_=>{console.warn("[BiographViewer] GLB load failed:",_),y(!0)});function M(){r||(l=requestAnimationFrame(M),o&&(u.x*=te,u.y*=te,j||(Math.abs(u.y)<5e-4?o.rotation.y+=ke:(o.rotation.y+=u.y,o.rotation.x+=u.x))),c.render(p,f))}M();const R=_=>{j=!0,N={x:_.clientX,y:_.clientY},u={x:0,y:0},t.style.cursor="grabbing"},P=_=>{!j||!o||(u.y=(_.clientX-N.x)*$,u.x=(_.clientY-N.y)*$,o.rotation.y+=u.y,o.rotation.x+=u.x,N={x:_.clientX,y:_.clientY})},E=()=>{j=!1,t.style.cursor="grab"};t.addEventListener("mousedown",R),window.addEventListener("mousemove",P),window.addEventListener("mouseup",E);let F={x:0,y:0};const V=_=>{j=!0,F={x:_.touches[0].clientX,y:_.touches[0].clientY},u={x:0,y:0}},O=_=>{!j||!o||(u.y=(_.touches[0].clientX-F.x)*$,u.x=(_.touches[0].clientY-F.y)*$,o.rotation.y+=u.y,o.rotation.x+=u.x,F={x:_.touches[0].clientX,y:_.touches[0].clientY})},I=()=>{j=!1};t.addEventListener("touchstart",V,{passive:!0}),t.addEventListener("touchmove",O,{passive:!0}),t.addEventListener("touchend",I),T.__bhCleanup=()=>{t.removeEventListener("mousedown",R),window.removeEventListener("mousemove",P),window.removeEventListener("mouseup",E),t.removeEventListener("touchstart",V),t.removeEventListener("touchmove",O),t.removeEventListener("touchend",I)}}return k(),()=>{r=!0,a.current=!1,l!==null&&cancelAnimationFrame(l),w?.disconnect(),T.__bhCleanup?.(),c&&(c.dispose(),c=null)}},[]),e.jsxs("div",{ref:n,className:"bh-viewer-canvas-wrap",children:[e.jsx("div",{className:"bh-viewer-grid","aria-hidden":"true"}),e.jsx("canvas",{ref:m,"aria-hidden":"true",style:{cursor:"grab"}}),e.jsx("div",{className:"bh-viewer-corner tl","aria-hidden":"true"}),e.jsx("div",{className:"bh-viewer-corner tr","aria-hidden":"true"}),e.jsx("div",{className:"bh-viewer-corner bl","aria-hidden":"true"}),e.jsx("div",{className:"bh-viewer-corner br","aria-hidden":"true"}),e.jsxs("div",{className:`bh-viewer-loading${h?" hidden":""}`,children:[e.jsx("div",{className:"bh-viewer-ring"}),e.jsx("span",{className:"bh-viewer-loading-text",children:"Loading model…"})]})]})}const ne=[{id:"bh-hero",label:"Hero",scrollable:!1},{id:"bh-overview",label:"Overview",scrollable:!1},{id:"bh-gallery",label:"Gallery",scrollable:!0},{id:"bh-bts",label:"Process",scrollable:!0},{id:"bh-viewer",label:"3D View",scrollable:!0},{id:"bh-specs",label:"Specs",scrollable:!0}],L={eyebrow:"Case Study — 3D Art",titleLine1:"Biograph",titleLine2:"Horizon",sub:"A cinematic medical-equipment render exploring material studies, studio lighting, and procedural texturing — fully modeled and rendered in Blender Cycles.",heroImage:"/Assets/images/BiographHorizon.png",meta:[{label:"Year",value:"2025"},{label:"Software",value:"Blender / Cycles"},{label:"Role",value:"3D Artist"},{label:"Category",value:"Product / Hard Surface"}],overview:{heading:'A Study in <span class="gold">Light</span> &amp; Material.',text:"Biograph Horizon explores how studio-grade lighting and PBR material work can elevate a hard-surface medical scanner into something cinematic — built from reference, sculpted detail, and procedural texturing.",stats:[{num:4,suffix:"K",label:"Render Resolution"},{num:3,suffix:"",label:"Material Studies"},{num:6,suffix:"+",label:"Render Passes"},{num:1,suffix:"",label:"Final Hero Shot"}]},gallery:[{src:"/Assets/images/BiographHorizon.png",angle:"Front",desc:"Hero angle — primary render",size:"main"},{src:"/Assets/project/3d/Biograph/side-01.jpg",angle:"Side",desc:"Side profile study",size:"side"},{src:"/Assets/project/3d/Biograph/detail-01.jpg",angle:"Detail",desc:"Close-up panel detail",size:"side"}],wireframe:[{src:"/Assets/project/3d/Biograph/wireframe-01.jpg",angle:"Wireframe",desc:"Topology overview"},{src:"/Assets/project/3d/Biograph/clay-01.jpg",angle:"Clay Render",desc:"Clay / AO pass"}],specs:[{icon:"◆",title:"Modeling",rows:[{key:"Polygon Count",val:"TBD"},{key:"Topology",val:"Quad-based hard surface"},{key:"Modeling Method",val:"Box modeling + Boolean"}]},{icon:"✦",title:"Texturing",rows:[{key:"Texture Resolution",val:"TBD"},{key:"Material Count",val:"TBD"},{key:"Workflow",val:"Substance Painter → Cycles"}]},{icon:"◐",title:"Lighting",rows:[{key:"Render Engine",val:"Cycles"},{key:"Light Setup",val:"Studio 3-point + HDRI"},{key:"Samples",val:"TBD"}]},{icon:"▣",title:"Render",rows:[{key:"Resolution",val:"4K"},{key:"Render Time",val:"TBD"},{key:"Denoiser",val:"OptiX / OIDN"}]}],tools:[{name:"Blender",role:"Modeling & Render"},{name:"Cycles",role:"Render Engine"},{name:"Substance Painter",role:"Texturing"},{name:"Photoshop",role:"Post-Process"}],process:[{title:"Reference & Concept",desc:"Gathering reference imagery and breaking down the scanner’s form language before blocking."},{title:"Modeling & Topology",desc:"Hard-surface modeling with clean quad topology, prioritizing silhouette and panel detail."},{title:"Texturing & Materials",desc:"PBR material authoring in Substance Painter — metal, plastic, and glass studies."},{title:"Lighting & Render",desc:"Studio lighting setup in Cycles, fine-tuned for a clinical yet cinematic mood."}]};function H({id:n,scrollable:m=!1,onRegister:a,children:h}){const y=d.useRef(null);return d.useEffect(()=>(a(n,y.current),()=>a(n,null)),[n,a]),e.jsx("div",{ref:y,className:`bh-panel${m?" bh-panel--scroll":""}`,"data-panel-id":n,children:h})}function Ee(){const n=d.useRef(null),{currentIdx:m,goTo:a,registerPanel:h}=Ne(ne);d.useEffect(()=>{const s=document.body,v=document.documentElement,T=s.style.overflow,t=v.style.height,r=v.style.overflow;return s.style.overflow="hidden",v.style.height="100%",v.style.overflow="hidden",()=>{s.style.overflow=T,v.style.height=t,v.style.overflow=r}},[]),d.useEffect(()=>{const s=document.title;return document.title="Biograph Horizon — Reno Febri",()=>{document.title=s}},[]),pe(()=>{const s=t=>{const{id:r}=t.detail,c=n.current?.querySelector(`[data-panel-id="${r}"]`);if(!c)return;if(document.querySelector(".bh-nav")?.classList.toggle("scrolled",r!=="bh-hero"),r==="bh-hero"){const f=c.querySelector(".bh-hero-parallax"),o=c.querySelector(".bh-hero-eyebrow"),l=Array.from(c.querySelectorAll(".bh-hero-title-line span")),w=c.querySelector(".bh-hero-sub"),j=c.querySelector(".bh-hero-meta"),N=c.querySelector(".bh-hero-scroll");f&&(C.killTweensOf(f),C.to(f,{yPercent:-4,duration:20,ease:"sine.inOut",yoyo:!0,repeat:-1}));const u=C.timeline({defaults:{ease:"power3.out"},delay:.1});o&&(C.set(o,{y:24,autoAlpha:0}),u.to(o,{y:0,autoAlpha:1,duration:.7})),l.length>0&&(c.querySelectorAll(".bh-hero-title-line").forEach(k=>{k.style.overflow="visible"}),C.set(l,{yPercent:105,autoAlpha:0}),u.to(l,{yPercent:0,autoAlpha:1,duration:.9,stagger:.14,onComplete:()=>{c.querySelectorAll(".bh-hero-title-line").forEach(k=>{k.style.overflow=""})}},"-=0.4")),w&&(C.set(w,{y:20,autoAlpha:0}),u.to(w,{y:0,autoAlpha:1,duration:.7},"-=0.5")),j&&(C.set(j,{y:16,autoAlpha:0}),u.to(j,{y:0,autoAlpha:1,duration:.65},"-=0.45")),N&&(C.set(N,{y:8,autoAlpha:0}),u.to(N,{y:0,autoAlpha:1,duration:.5,ease:"power2.out"},"-=0.2"));return}if(r==="bh-overview"){C.timeline({defaults:{ease:"power3.out"}}).from(c.querySelector(".bh-overview-text"),{y:32,autoAlpha:0,duration:.85}).from(c.querySelectorAll(".bh-stat"),{y:24,autoAlpha:0,duration:.65,stagger:.1},"-=0.5").call(()=>{c.querySelectorAll(".bh-stat-num").forEach(f=>{const o=parseFloat(f.dataset.val??"0"),l=f.dataset.suffix??"";if(isNaN(o))return;const w={val:0};C.to(w,{val:o,duration:1.4,ease:"power2.out",onUpdate(){f.textContent=`${Math.round(w.val)}${l}`}})})});return}const p=c.querySelectorAll(".bh-anim");p.length&&(C.set(p,{clearProps:"all"}),C.from(p,{y:28,autoAlpha:0,duration:.75,stagger:.1,ease:"power3.out",delay:.1}))},v=t=>{const{id:r}=t.detail;if(r==="bh-hero"){const c=n.current?.querySelector(`[data-panel-id="${r}"]`);if(c){const p=c.querySelector(".bh-hero-parallax");p&&C.killTweensOf(p)}}},T=setTimeout(()=>{window.dispatchEvent(new CustomEvent(W,{detail:{id:"bh-hero"}}))},80);return window.addEventListener(W,s),window.addEventListener(Q,v),()=>{clearTimeout(T),window.removeEventListener(W,s),window.removeEventListener(Q,v)}},{scope:n});const y=s=>{s.target.style.opacity="0"};return e.jsxs("div",{"data-page":"biograph-horizon",children:[e.jsxs("nav",{className:"bh-nav",children:[e.jsxs(se,{to:"/",className:"bh-nav-back",children:[e.jsx("span",{className:"bh-nav-back-arrow",children:"←"})," Back to Portfolio"]}),e.jsx("span",{className:"bh-nav-label",children:"3D Art / Case Study"})]}),e.jsx("nav",{className:"bh-dot-nav","aria-label":"Section navigation",children:ne.map((s,v)=>e.jsx("button",{className:`bh-dot${v===m?" active":""}`,onClick:()=>a(v),title:s.label,"aria-label":`Go to ${s.label}`},s.id))}),e.jsxs("div",{className:"bh-page",ref:n,children:[e.jsx(H,{id:"bh-hero",onRegister:h,children:e.jsxs("section",{className:"bh-hero",children:[e.jsxs("div",{className:"bh-hero-parallax",children:[e.jsx("img",{src:L.heroImage,alt:"Biograph Horizon — full render",className:"bh-hero-bg",onError:y}),e.jsx("div",{className:"bh-hero-vignette","aria-hidden":"true"}),e.jsx("div",{className:"bh-hero-scanlines","aria-hidden":"true"})]}),e.jsxs("div",{className:"bh-hero-content",children:[e.jsxs("div",{className:"bh-hero-eyebrow",children:[e.jsx("span",{className:"bh-hero-eyebrow-line"}),e.jsx("span",{className:"bh-hero-eyebrow-text",children:L.eyebrow})]}),e.jsxs("h1",{className:"bh-hero-title",children:[e.jsx("span",{className:"bh-hero-title-line",children:e.jsx("span",{children:L.titleLine1})}),e.jsx("span",{className:"bh-hero-title-line",children:e.jsx("span",{className:"gold",children:L.titleLine2})})]}),e.jsx("p",{className:"bh-hero-sub",children:L.sub}),e.jsx("div",{className:"bh-hero-meta",children:L.meta.map((s,v)=>e.jsxs("div",{style:{display:"contents"},children:[v>0&&e.jsx("div",{className:"bh-meta-divider"}),e.jsxs("div",{className:"bh-meta-item",children:[e.jsx("span",{className:"bh-meta-label",children:s.label}),e.jsx("span",{className:"bh-meta-value",children:s.value})]})]},s.label))})]}),e.jsxs("div",{className:"bh-hero-scroll",role:"button",tabIndex:0,"aria-label":"Next section",onClick:()=>a(1),onKeyDown:s=>s.key==="Enter"&&a(1),children:[e.jsx("span",{className:"bh-hero-scroll-text",children:"Scroll"}),e.jsx("div",{className:"bh-hero-scroll-line"})]})]})}),e.jsx(H,{id:"bh-overview",onRegister:h,children:e.jsxs("section",{className:"bh-overview",children:[e.jsxs("div",{className:"bh-overview-text",children:[e.jsx("h2",{dangerouslySetInnerHTML:{__html:L.overview.heading}}),e.jsx("p",{children:L.overview.text})]}),e.jsx("div",{className:"bh-overview-stats",children:L.overview.stats.map(s=>e.jsxs("div",{className:"bh-stat",children:[e.jsxs("div",{className:"bh-stat-num","data-val":String(s.num),"data-suffix":s.suffix,children:[s.num,s.suffix]}),e.jsx("div",{className:"bh-stat-label",children:s.label})]},s.label))})]})}),e.jsx(H,{id:"bh-gallery",scrollable:!0,onRegister:h,children:e.jsxs("section",{className:"bh-gallery",children:[e.jsxs("div",{className:"bh-section-label bh-anim",children:[e.jsx("span",{className:"bh-section-num",children:"01"}),e.jsx("span",{className:"bh-section-line"}),e.jsx("span",{className:"bh-section-text",children:"Gallery"})]}),e.jsx("div",{className:"bh-gallery-grid",children:L.gallery.map(s=>e.jsxs("div",{className:`bh-gallery-item bh-gallery-item--${s.size} bh-anim`,children:[e.jsx("img",{src:s.src,alt:s.desc,loading:"lazy",draggable:!1,onError:y}),e.jsxs("div",{className:"bh-gallery-caption",children:[e.jsx("div",{className:"bh-gallery-caption-angle",children:s.angle}),e.jsx("div",{className:"bh-gallery-caption-desc",children:s.desc})]})]},s.src))})]})}),e.jsx(H,{id:"bh-bts",scrollable:!0,onRegister:h,children:e.jsxs("section",{className:"bh-gallery",children:[e.jsxs("div",{className:"bh-section-label bh-anim",children:[e.jsx("span",{className:"bh-section-num",children:"02"}),e.jsx("span",{className:"bh-section-line"}),e.jsx("span",{className:"bh-section-text",children:"Behind the Scenes"})]}),e.jsx("div",{className:"bh-gallery-grid",children:L.wireframe.map(s=>e.jsxs("div",{className:"bh-gallery-item bh-gallery-item--side bh-anim",children:[e.jsx("img",{src:s.src,alt:s.desc,loading:"lazy",draggable:!1,onError:y}),e.jsxs("div",{className:"bh-gallery-caption",children:[e.jsx("div",{className:"bh-gallery-caption-angle",children:s.angle}),e.jsx("div",{className:"bh-gallery-caption-desc",children:s.desc})]})]},s.src))})]})}),e.jsx(H,{id:"bh-viewer",scrollable:!0,onRegister:h,children:e.jsxs("section",{className:"bh-viewer",children:[e.jsxs("div",{className:"bh-viewer-header bh-anim",children:[e.jsxs("h2",{className:"bh-viewer-title",children:["Interactive ",e.jsx("span",{className:"gold",children:"3D Viewer"})]}),e.jsxs("div",{className:"bh-viewer-hint",children:[e.jsx("span",{className:"bh-viewer-hint-dot"}),"Drag to rotate"]})]}),e.jsx("div",{className:"bh-anim",children:e.jsx(Se,{})})]})}),e.jsxs(H,{id:"bh-specs",scrollable:!0,onRegister:h,children:[e.jsxs("section",{className:"bh-specs",children:[e.jsxs("div",{className:"bh-section-label bh-anim",children:[e.jsx("span",{className:"bh-section-num",children:"03"}),e.jsx("span",{className:"bh-section-line"}),e.jsx("span",{className:"bh-section-text",children:"Technical Breakdown"})]}),e.jsx("div",{className:"bh-specs-grid",children:L.specs.map(s=>e.jsxs("div",{className:"bh-spec-block bh-anim",children:[e.jsx("div",{className:"bh-spec-icon",children:s.icon}),e.jsx("div",{className:"bh-spec-title",children:s.title}),e.jsx("div",{className:"bh-spec-rows",children:s.rows.map(v=>e.jsxs("div",{className:"bh-spec-row",children:[e.jsx("span",{className:"bh-spec-key",children:v.key}),e.jsx("span",{className:`bh-spec-val${v.val==="TBD"?" gold":""}`,children:v.val})]},v.key))})]},s.title))})]}),e.jsxs("section",{className:"bh-tools",children:[e.jsxs("div",{className:"bh-section-label bh-anim",children:[e.jsx("span",{className:"bh-section-num",children:"04"}),e.jsx("span",{className:"bh-section-line"}),e.jsx("span",{className:"bh-section-text",children:"Tools Used"})]}),e.jsx("div",{className:"bh-tools-grid",children:L.tools.map(s=>e.jsxs("div",{className:"bh-tool-chip bh-anim",children:[e.jsx("span",{className:"bh-tool-chip-dot"}),e.jsx("span",{className:"bh-tool-name",children:s.name}),e.jsx("span",{className:"bh-tool-chip-divider"}),e.jsx("span",{className:"bh-tool-role",children:s.role})]},s.name))})]}),e.jsxs("section",{className:"bh-process",children:[e.jsxs("div",{className:"bh-section-label bh-anim",children:[e.jsx("span",{className:"bh-section-num",children:"05"}),e.jsx("span",{className:"bh-section-line"}),e.jsx("span",{className:"bh-section-text",children:"Process"})]}),e.jsx("div",{className:"bh-process-steps",children:L.process.map((s,v)=>e.jsxs("div",{className:"bh-step bh-anim",children:[e.jsx("span",{className:"bh-step-num",children:String(v+1).padStart(2,"0")}),e.jsx("div",{className:"bh-step-title",children:s.title}),e.jsx("p",{className:"bh-step-desc",children:s.desc})]},s.title))})]}),e.jsxs("footer",{className:"bh-footer bh-anim",children:[e.jsxs("p",{className:"bh-footer-copy",children:["© ",new Date().getFullYear()," Reno Febri —"," ",e.jsx("span",{children:"Biograph Horizon"})]}),e.jsx(se,{to:"/",className:"bh-back-btn",children:"← Back to Portfolio"})]})]})]})]})}const q=[{id:1,title:"Mercedes-AMG Black Series",category:"Custom Cover · Production",spec:"Full Body + Mirror Pockets",description:"Complete custom car cover pattern & production decals tailored for the Mercedes-AMG Black Series — engineered for accurate panel cutting, seam alignment, and client-ready print output.",productionImage:"/Assets/project/design/veloura/veloura-cover-preview.svg",assets:[{name:"Pattern Cut (PDF)",type:"pdf",url:"/Assets/project/design/veloura/amg-black-series-pattern.pdf"},{name:"AMG Black Series",type:"logo",url:"/Assets/project/design/veloura/amg-black-series-logo.png",thumb:"/Assets/project/design/veloura/amg-black-series-logo.png"},{name:"Mercedes-Benz Emblem",type:"logo",url:"/Assets/project/design/veloura/mercedes-star-logo.png",thumb:"/Assets/project/design/veloura/mercedes-star-logo.png"}]}],ze=["Automotive Patterning","Panel Cut Layout","Decal & Emblem Placement","Print-Ready Files","Client Production"],Ae=[{label:"Client",value:"Veloura Car Cover"},{label:"Focus",value:"Pattern & Print Design"},{label:"Deliverable",value:"Cutting Pattern & Decals"},{label:"Status",value:"Completed · Production Ready"}];function Ce(){const[n,m]=d.useState(!1),a=d.useRef(null),h=d.useRef(null),y=d.useRef(null),s=d.useRef(null),v=d.useRef(null);d.useEffect(()=>{const r=h.current,c=y.current,p=s.current;if(!r||!c||!p)return;const f=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let o=null,l=null,w=-1;const j=()=>Math.max(0,p.scrollWidth-c.clientWidth),N=()=>{const k=j();if(w!==-1&&Math.abs(k-w)<=4)return;w=k,o?.kill(),l?.kill(),o=null,l=null,C.set(p,{x:0}),v.current&&C.set(v.current,{scaleX:0});const z=q.length>1&&k>24&&!f;if(m(z),!z){Y.sort(),Y.refresh();return}l=C.to(p,{x:()=>-j(),ease:"none",scrollTrigger:{trigger:r,start:"top top",end:()=>`+=${j()}`,pin:!0,scrub:.8,anticipatePin:1,invalidateOnRefresh:!0,onUpdate:g=>{v.current&&C.set(v.current,{scaleX:g.progress})}}}),o=l.scrollTrigger??null,Y.sort(),Y.refresh()};N();const u=new ResizeObserver(()=>{N()});return u.observe(c),u.observe(p),()=>{u.disconnect(),o?.kill(),l?.kill()}},[]),d.useEffect(()=>{const r=a.current;if(!r)return;const c=window.matchMedia("(prefers-reduced-motion: reduce)").matches,p=window.matchMedia("(hover: none), (pointer: coarse)").matches;if(c)return;const f=[],o=C.context(()=>{const l=[],w=(i,x)=>{const b=i.querySelector(".section-kicker"),S=i.querySelector(".section-title-xl"),A=i.querySelector(".section-lead, .veloura-designs-header-right");b&&x.fromTo(b,{x:-28,autoAlpha:0},{x:0,autoAlpha:1,duration:.55},0),S&&x.fromTo(S,{x:-36,y:14,autoAlpha:0},{x:0,y:0,autoAlpha:1,duration:.72},.08),A&&x.fromTo(A,{x:36,autoAlpha:0},{x:0,autoAlpha:1,duration:.68},.14)},j=r.querySelector("#veloura-overview");if(j){const i=C.timeline({paused:!0,defaults:{ease:"power3.out",duration:.7}});w(j,i);const x=j.querySelectorAll(".veloura-copy"),b=j.querySelectorAll(".about-cap-pill"),S=j.querySelector(".veloura-spec-card"),A=j.querySelectorAll(".about-meta-row");x.length&&i.fromTo(x,{x:-30,autoAlpha:0},{x:0,autoAlpha:1,duration:.65,stagger:.12},.2),b.length&&i.fromTo(b,{y:16,scale:.9,autoAlpha:0},{y:0,scale:1,autoAlpha:1,duration:.48,stagger:.055},.34),S&&i.fromTo(S,{x:44,scale:.96,autoAlpha:0},{x:0,scale:1,autoAlpha:1,duration:.78},.22),A.length&&i.fromTo(A,{x:18,autoAlpha:0},{x:0,autoAlpha:1,duration:.42,stagger:.05},.42),l.push({section:j,tl:i,shown:!1})}const N=r.querySelector("#veloura-designs");if(N){const i=C.timeline({paused:!0,defaults:{ease:"power3.out",duration:.7}});w(N,i);const x=N.querySelector(".veloura-track--single .veloura-design-card"),b=N.querySelectorAll(".veloura-track--single .veloura-decal-chip");x&&i.fromTo(x,{y:28,scale:.96,autoAlpha:0},{y:0,scale:1,autoAlpha:1,duration:.7},.22),b.length&&i.fromTo(b,{y:12,scale:.92,autoAlpha:0},{y:0,scale:1,autoAlpha:1,duration:.45,stagger:.06},.42),l.push({section:N,tl:i,shown:!1})}const u=r.querySelector(".veloura-footer");if(u){const i=C.timeline({paused:!0,defaults:{ease:"power3.out",duration:.6}});i.fromTo(u,{y:18,autoAlpha:0},{y:0,autoAlpha:1},0),l.push({section:u,tl:i,shown:!1})}let k=0;const z=()=>{k=0;const i=window.innerHeight||1;l.forEach(x=>{const b=x.section.getBoundingClientRect(),S=b.top<=i*.88&&b.bottom>i*.08,A=b.bottom<=0||b.top>=i;!x.shown&&S?(x.shown=!0,x.tl.restart()):x.shown&&A&&(x.shown=!1,x.tl.pause(0))})},g=()=>{k||(k=window.requestAnimationFrame(z))};z(),window.addEventListener("scroll",g,{passive:!0}),window.addEventListener("resize",g),f.push(()=>{window.removeEventListener("scroll",g),window.removeEventListener("resize",g),k&&window.cancelAnimationFrame(k)})},a);return p||r.querySelectorAll(".veloura-spec-card, .veloura-design-card").forEach(l=>{const w=C.quickTo(l,"rotationX",{duration:.35,ease:"power3.out"}),j=C.quickTo(l,"rotationY",{duration:.35,ease:"power3.out"}),N=()=>{l.style.willChange="transform",C.set(l,{transformPerspective:900})},u=z=>{if(z.pointerType==="touch")return;const g=l.getBoundingClientRect(),i=(z.clientX-g.left)/g.width-.5,x=(z.clientY-g.top)/g.height-.5;w(-x*5),j(i*5)},k=()=>{w(0),j(0),window.setTimeout(()=>{l.style.willChange="auto"},350)};l.addEventListener("pointerenter",N),l.addEventListener("pointermove",u),l.addEventListener("pointerleave",k),f.push(()=>{l.removeEventListener("pointerenter",N),l.removeEventListener("pointermove",u),l.removeEventListener("pointerleave",k)})}),()=>{o.revert(),f.forEach(l=>l())}},[]);const T=r=>{document.getElementById(r)?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"})},t=q.length<=1;return e.jsxs("div",{className:"veloura-page",ref:a,children:[e.jsxs("header",{className:"vexo-nav scrolled veloura-nav",children:[e.jsx("div",{className:"vexo-nav-left",children:e.jsx("a",{href:"/#projects",className:"vexo-nav-link veloura-back-link",children:"← Back to Portfolio"})}),e.jsx("div",{className:"vexo-nav-notch",children:e.jsx("a",{href:"/",className:"vexo-brand-link","aria-label":"Home",children:e.jsx("img",{src:"/Assets/icons/logo/favicon.svg",alt:"Reno Logo",className:"vexo-brand-logo"})})}),e.jsx("div",{className:"vexo-nav-right",children:e.jsxs("div",{className:"vexo-nav-actions",children:[e.jsx("button",{type:"button",className:"vexo-nav-link",onClick:()=>T("veloura-overview"),children:"Overview"}),e.jsx("button",{type:"button",className:"vexo-nav-cta",onClick:()=>T("veloura-designs"),children:"Designs"})]})})]}),e.jsxs("main",{className:"veloura-main",children:[e.jsx("section",{className:"veloura-overview",id:"veloura-overview",children:e.jsxs("div",{className:"container",children:[e.jsxs("div",{className:"section-header-row",children:[e.jsxs("div",{children:[e.jsx("span",{className:"section-kicker",children:"01 — Veloura Cover"}),e.jsxs("h1",{className:"section-title-xl",children:["Veloura",e.jsx("br",{}),"Car Cover."]})]}),e.jsx("p",{className:"section-lead",children:"Tailored automotive cover pattern & graphic design produced for Veloura and delivered to clients."})]}),e.jsxs("div",{className:"veloura-overview-grid",children:[e.jsxs("div",{className:"veloura-overview-left",children:[e.jsxs("div",{className:"veloura-copy-stack",children:[e.jsxs("p",{className:"veloura-copy",children:[e.jsx("strong",{children:"Veloura"})," is a custom car cover brand focused on tailored vehicle protection and clean automotive aesthetics. Every cover is built from vehicle-specific body panels so the silhouette, mirror pockets, and seams fit accurately during manufacturing."]}),e.jsxs("p",{className:"veloura-copy",children:["My role in this project is designing the ",e.jsx("strong",{children:"production cutting patterns"})," ","and ",e.jsx("strong",{children:"brand decal layouts"})," — turning each car's proportions into clean, print-ready files ready to be cut, printed, and delivered to the client."]})]}),e.jsx("div",{className:"about-capabilities",children:ze.map(r=>e.jsx("span",{className:"about-cap-pill",children:r},r))})]}),e.jsxs("aside",{className:"about-card veloura-spec-card",children:[e.jsx("div",{className:"veloura-spec-preview",children:e.jsx("img",{src:"/Assets/project/design/veloura/veloura-cover-preview.svg",alt:"Veloura Car Cover Pattern Preview",draggable:!1})}),e.jsx("div",{className:"about-meta-list",children:Ae.map(r=>e.jsxs("div",{className:"about-meta-row",children:[e.jsx("span",{className:"about-meta-key",children:r.label}),e.jsx("span",{className:"about-meta-val",children:r.value})]},r.label))})]})]})]})}),e.jsxs("section",{className:`veloura-designs${n?" veloura-designs--pinned":""}`,id:"veloura-designs",ref:h,children:[e.jsx("div",{className:"container",children:e.jsxs("div",{className:"section-header-row",children:[e.jsxs("div",{children:[e.jsx("span",{className:"section-kicker",children:"02 — Designs Created"}),e.jsxs("h2",{className:"section-title-xl",children:["Cover",e.jsx("br",{}),"Designs."]})]}),e.jsxs("div",{className:"veloura-designs-header-right",children:[e.jsxs("p",{className:"section-lead",children:[q.length," ",q.length===1?"design":"designs",n?" — scroll down to slide.":"."]}),n&&e.jsx("div",{className:"veloura-progress-track","aria-hidden":"true",children:e.jsx("div",{className:"veloura-progress-fill",ref:v})})]})]})}),e.jsx("div",{className:"veloura-viewport",ref:y,children:e.jsx("div",{className:`veloura-track${t?" veloura-track--single":""}`,ref:s,children:q.map((r,c)=>{const p=String(c+1).padStart(2,"0");return e.jsxs("article",{className:"veloura-design-card",children:[e.jsxs("div",{className:"veloura-design-media",children:[e.jsx("span",{className:"veloura-design-num",children:p}),e.jsx("img",{src:r.productionImage,alt:`${r.title} production preview`,className:"veloura-design-prod-img",loading:"lazy",draggable:!1})]}),e.jsxs("div",{className:"veloura-design-body",children:[e.jsxs("div",{className:"veloura-design-meta",children:[e.jsx("span",{children:r.category}),e.jsx("span",{children:r.spec})]}),e.jsx("h3",{className:"veloura-design-title",children:r.title}),e.jsx("p",{className:"veloura-design-desc",children:r.description}),r.assets.length>0&&e.jsxs("div",{className:"veloura-decal-strip",children:[e.jsx("span",{className:"veloura-decal-label",children:"Integrated Decals & Files"}),e.jsx("div",{className:"veloura-decal-list",children:r.assets.map(f=>e.jsxs("a",{href:f.url,target:"_blank",rel:"noopener noreferrer",className:"veloura-decal-chip",title:`Open ${f.name}`,children:[f.thumb?e.jsx("img",{src:f.thumb,alt:f.name,className:"veloura-decal-thumb",draggable:!1}):e.jsx("span",{className:"veloura-decal-badge",children:f.type.toUpperCase()}),e.jsx("span",{children:f.name})]},f.name))})]})]})]},r.id)})})})]}),e.jsx("footer",{className:"veloura-footer",children:e.jsx("div",{className:"container",children:e.jsxs("div",{className:"footer-bottom veloura-footer-bottom",children:[e.jsx("a",{href:"/#projects",className:"veloura-footer-link",children:"← Back to Selected Work"}),e.jsx("span",{children:"Veloura Car Cover · Client Design"}),e.jsx("button",{type:"button",className:"footer-back-top",onClick:()=>T("veloura-overview"),children:"↑ Back to top"})]})})})]})]})}const Te={"forbidden-space":be,biographhorizon:Ee,"veloura-cover":Ce},Re=ce(function(){const{slug:m}=de(),a=fe.find(y=>y.slug===m);if(!a)return e.jsxs("div",{style:{padding:"120px 40px",textAlign:"center",fontFamily:"var(--font-mono)"},children:[e.jsx("p",{style:{color:"var(--text-muted)",fontSize:"0.8rem",letterSpacing:"0.1em"},children:"PROJECT NOT FOUND"}),e.jsx("a",{href:"/",style:{color:"var(--accent-primary)",marginTop:"24px",display:"inline-block"},children:"← Back to Portfolio"})]});const h=m?Te[m]:void 0;return h?e.jsx(h,{}):e.jsxs("div",{style:{padding:"120px 40px 60px",maxWidth:"800px",margin:"0 auto"},children:[e.jsx("a",{href:"/",style:{fontFamily:"var(--font-mono)",fontSize:"0.75rem",letterSpacing:"0.08em",color:"var(--color-text-muted)",display:"flex",alignItems:"center",gap:"8px",marginBottom:"40px",transition:"color 0.2s"},children:"← Back to Portfolio"}),e.jsx("p",{style:{fontFamily:"var(--font-mono)",fontSize:"0.7rem",letterSpacing:"0.12em",color:"var(--accent-primary)",marginBottom:"12px"},children:a.categoryLabel.toUpperCase()}),e.jsx("h1",{style:{fontFamily:"var(--font-display)",fontSize:"clamp(3rem, 8vw, 6rem)",fontWeight:800,textTransform:"uppercase",lineHeight:.95,marginBottom:"32px",color:"var(--text-primary)"},children:a.title}),e.jsx("p",{style:{fontSize:"1.1rem",fontWeight:300,lineHeight:1.75,color:"var(--text-secondary)",marginBottom:"40px"},children:a.description}),e.jsx("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap",marginBottom:"48px"},children:a.tags.map(y=>e.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:"0.7rem",letterSpacing:"0.08em",color:"var(--color-text-muted)",background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)",padding:"4px 12px",borderRadius:"3px"},children:y},y))}),e.jsxs("div",{style:{display:"flex",gap:"16px",flexWrap:"wrap"},children:[a.link&&e.jsx("a",{href:a.link,target:"_blank",rel:"noopener noreferrer",className:"btn-primary",children:"View Project ↗"}),a.itchLink&&e.jsx("a",{href:a.itchLink,target:"_blank",rel:"noopener noreferrer",className:"btn-primary",children:"Play on itch.io ↗"}),a.githubLink&&e.jsx("a",{href:a.githubLink,target:"_blank",rel:"noopener noreferrer",className:"btn-secondary",children:"GitHub →"})]})]})});export{Re as default};
