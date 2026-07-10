"use client";

import React, { useState, useEffect, useRef, useCallback, useSyncExternalStore } from "react";

const GROUND = "#0B0E13";
const GROUND_LIFT = "#141B24";
const INK = "#F4F2ED";
const ACCENT = "#C9A96A";
const SECONDARY = "#3E4C5E";
const SIGNAL = "#7FA8C9";
const STATUS = "#5F9E75";

function hexToRgb(hex) {
  const h = hex.replace("#", "");
  return {
    r: parseInt(h.slice(0, 2), 16),
    g: parseInt(h.slice(2, 4), 16),
    b: parseInt(h.slice(4, 6), 16),
  };
}

function lerpColor(hexA, hexB, t) {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const r = Math.round(a.r + (b.r - a.r) * t);
  const g = Math.round(a.g + (b.g - a.g) * t);
  const bl = Math.round(a.b + (b.b - a.b) * t);
  return "rgb(" + r + ", " + g + ", " + bl + ")";
}

function clampNum(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function useMediaQuery(query) {
  const subscribe = useCallback(
    (callback) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", callback);
      return () => mq.removeEventListener("change", callback);
    },
    [query]
  );
  const getSnapshot = () => window.matchMedia(query).matches;
  const getServerSnapshot = () => false;
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

function usePrefersReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}

function useScrolled(threshold) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const height = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(height > 0 ? clampNum(window.scrollY / height, 0, 1) : 0);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return progress;
}

function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const active = useMediaQuery("(hover: hover) and (pointer: fine)");

  useEffect(() => {
    if (!active) return undefined;
    let ringX = window.innerWidth / 2;
    let ringY = window.innerHeight / 2;
    let targetX = ringX;
    let targetY = ringY;
    let raf = 0;

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = "translate3d(" + targetX + "px," + targetY + "px,0)";
      }
    };

    const tick = () => {
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = "translate3d(" + ringX + "px," + ringY + "px,0)";
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [active]);

  if (!active) {
    return <div className="jv-cursor-noop" />;
  }

  return (
    <div className="jv-cursor" aria-hidden="true">
      <div className="jv-cursor-dot" ref={dotRef} />
      <div className="jv-cursor-ring" ref={ringRef} />
    </div>
  );
}

function GrainOverlay() {
  return (
    <div className="jv-grain" aria-hidden="true">
      <svg width="0" height="0">
        <filter id="jvGrainFilter">
          <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </svg>
    </div>
  );
}

function ScrollProgressBar({ progress }) {
  return (
    <div className="jv-progress" aria-hidden="true">
      <div className="jv-progress-fill" style={{ transform: "scaleX(" + progress + ")" }} />
    </div>
  );
}

function MagneticButton({ children, onClick, href, variant }) {
  const btnRef = useRef(null);

  const onMouseMove = useCallback((e) => {
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    const strength = 0.35;
    el.style.transition = "transform 60ms linear";
    el.style.transform = "translate(" + relX * strength + "px, " + relY * strength + "px)";
  }, []);

  const onMouseLeave = useCallback(() => {
    const el = btnRef.current;
    if (!el) return;
    el.style.transition = "transform 500ms cubic-bezier(0.16, 1, 0.3, 1)";
    el.style.transform = "translate(0px, 0px)";
  }, []);

  const className = "jv-magnetic" + (variant ? " jv-magnetic--" + variant : "");

  if (href) {
    return (
      <a
        ref={btnRef}
        href={href}
        className={className}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        onClick={onClick}
      >
        <span>{children}</span>
      </a>
    );
  }

  return (
    <button
      ref={btnRef}
      type="button"
      className={className}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
    >
      <span>{children}</span>
    </button>
  );
}

function Reveal({ children, variant, delay, as, className }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return undefined;
    const node = ref.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const Tag = as || "div";
  const style = { transitionDelay: (delay || 0) + "ms" };
  const cls =
    "jv-reveal jv-reveal--" +
    (variant || "rise") +
    (visible || reducedMotion ? " is-visible" : "") +
    (className ? " " + className : "");

  return (
    <Tag ref={ref} className={cls} style={style}>
      {children}
    </Tag>
  );
}

function HeroBlueprint() {
  return (
    <svg
      className="jv-blueprint"
      viewBox="0 0 900 320"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Silhouette technique d'un jet d'affaires, vue de profil, cotée"
    >
      <g fill="none" stroke={ACCENT} strokeWidth="1.1" opacity="0.9">
        <path d="M 842 158 C 820 134 762 122 654 120 L 262 120 C 202 121 160 128 130 146 L 116 156 L 116 162 L 130 174 C 160 191 202 197 262 198 L 654 198 C 762 196 820 184 842 160 Z" />
        <path d="M 182 120 L 236 40 L 260 120" />
        <path d="M 144 148 L 96 142 L 100 156 L 144 158" opacity="0.55" />
        <path d="M 556 196 L 486 246 L 432 246 L 498 196" opacity="0.7" />
        <ellipse cx="318" cy="204" rx="52" ry="12" opacity="0.55" />
        <line x1="318" y1="204" x2="318" y2="198" opacity="0.4" />
        <path
          d="M 754 128 Q 776 134 788 144"
          opacity="0.65"
        />
      </g>
      <g fill={ACCENT} opacity="0.55">
        <circle cx="300" cy="152" r="4.2" />
        <circle cx="352" cy="152" r="4.2" />
        <circle cx="404" cy="152" r="4.2" />
        <circle cx="456" cy="152" r="4.2" />
        <circle cx="508" cy="152" r="4.2" />
        <circle cx="560" cy="152" r="4.2" />
        <circle cx="612" cy="152" r="4.2" />
      </g>
      <g stroke={SIGNAL} strokeWidth="0.8" opacity="0.5">
        <line x1="116" y1="256" x2="842" y2="256" />
        <line x1="116" y1="249" x2="116" y2="263" />
        <line x1="842" y1="249" x2="842" y2="263" />
      </g>
      <text x="479" y="280" textAnchor="middle" className="jv-blueprint-label">
        23.4 M · 6-8 PASSAGERS
      </text>
      <text x="792" y="34" textAnchor="end" className="jv-blueprint-label">
        F-HJVA
      </text>
      <text x="792" y="52" textAnchor="end" className="jv-blueprint-label jv-blueprint-label--dim">
        43.6584° N · 7.2159° E
      </text>
      <text x="116" y="34" className="jv-blueprint-label">
        FL410
      </text>
      <text x="116" y="52" className="jv-blueprint-label jv-blueprint-label--dim">
        MACH 0.74
      </text>
    </svg>
  );
}

function ParticleField() {
  const mountRef = useRef(null);

  useEffect(() => {
    let renderer;
    let raf = 0;
    let disposed = false;

    (async () => {
      const THREE = await import("three");
      if (disposed || !mountRef.current) return;

      const width = mountRef.current.clientWidth;
      const height = mountRef.current.clientHeight;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
      camera.position.z = 8;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      mountRef.current.appendChild(renderer.domElement);

      const count = 340;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i += 1) {
        positions[i * 3] = (Math.random() - 0.5) * 18;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const material = new THREE.PointsMaterial({
        color: 0x9fb4c9,
        size: 0.028,
        transparent: true,
        opacity: 0.55,
      });
      const points = new THREE.Points(geometry, material);
      scene.add(points);

      const onResize = () => {
        if (!mountRef.current) return;
        const w = mountRef.current.clientWidth;
        const h = mountRef.current.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener("resize", onResize);

      let running = true;
      const animate = () => {
        if (!running) return;
        points.rotation.y += 0.00035;
        points.rotation.x += 0.00012;
        renderer.render(scene, camera);
        raf = requestAnimationFrame(animate);
      };
      animate();

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            running = entry.isIntersecting;
            if (running) {
              cancelAnimationFrame(raf);
              animate();
            } else {
              cancelAnimationFrame(raf);
            }
          });
        },
        { threshold: 0 }
      );
      if (mountRef.current) io.observe(mountRef.current);

      return () => {
        window.removeEventListener("resize", onResize);
        io.disconnect();
      };
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement && renderer.domElement.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return <div className="jv-particles" ref={mountRef} aria-hidden="true" />;
}

function Nav({ scrolled }) {
  const scrollToRequest = useCallback((e) => {
    e.preventDefault();
    const el = document.getElementById("demande");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <header className={"jv-nav" + (scrolled ? " is-scrolled" : "")}>
      <div className="jv-nav-inner">
        <div className="jv-nav-mark">JETAVIVA</div>
        <div className="jv-nav-status">
          <span className="jv-pip" aria-hidden="true" />
          <span>Opérations ouvertes · Réponse &lt; 2 h</span>
        </div>
        <MagneticButton href="#demande" onClick={scrollToRequest} variant="nav">
          Demander un vol
        </MagneticButton>
      </div>
    </header>
  );
}

function Hero() {
  const [mounted, setMounted] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  const scrollToRequest = useCallback((e) => {
    e.preventDefault();
    const el = document.getElementById("demande");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const heroClass = "jv-hero" + (mounted || reducedMotion ? " is-in" : "");

  return (
    <section className={heroClass} id="hero">
      <div className="jv-hero-atmosphere">
        <ParticleField />
        <HeroBlueprint />
      </div>
      <div className="jv-hero-veil" />
      <div className="jv-hero-content">
        <div className="jv-eyebrow jv-hero-eyebrow">Affrètement privé · Jets légers &amp; midsize</div>
        <h1 className="jv-hero-title">
          <span className="jv-hero-line-wrap">
            <span className="jv-hero-line" style={{ transitionDelay: "0ms" }}>
              Le ciel,
            </span>
          </span>
          <span className="jv-hero-line-wrap">
            <span className="jv-hero-line" style={{ transitionDelay: "90ms" }}>
              à votre heure.
            </span>
          </span>
        </h1>
        <p className="jv-hero-sub">
          Affrètement privé · Nice — Paris — Genève — toute l&rsquo;Europe
        </p>
        <MagneticButton onClick={scrollToRequest} variant="hero">
          Demander un vol
        </MagneticButton>
      </div>
      <div className="jv-hero-scrolldown" aria-hidden="true">
        <span />
      </div>
    </section>
  );
}

const TICKER_ITEMS = [
  "NICE → GENÈVE 0H55",
  "PARIS → LONDRES 1H10",
  "NICE → IBIZA 1H25",
  "PARIS → MILAN 1H05",
  "NICE → LONDRES 1H35",
  "PARIS → GENÈVE 0H50",
  "NICE → COURCHEVEL 0H35",
];

function Ticker() {
  const content = TICKER_ITEMS.join("  ·  ");
  return (
    <div className="jv-ticker" aria-label="Destinations et temps de vol indicatifs">
      <div className="jv-ticker-track">
        <span className="jv-ticker-item">{content}&nbsp;&nbsp;·&nbsp;&nbsp;</span>
        <span className="jv-ticker-item">{content}&nbsp;&nbsp;·&nbsp;&nbsp;</span>
      </div>
    </div>
  );
}

const NARRATIVE_STATES = [
  {
    time: "09:00",
    label: "La demande",
    copy:
      "Un appel, un message. Départ souhaité, nombre de passagers, destination. Notre équipe confirme la disponibilité en moins de deux heures.",
    meta: "LFMN · NICE CÔTE D'AZUR",
  },
  {
    time: "12:00",
    label: "Le décollage",
    copy:
      "L'appareil est sur le tarmac, l'équipage à bord. Roulage, autorisation, poussée. Niveau de croisière atteint vingt-deux minutes après la mise en route.",
    meta: "FL410 · MACH 0.74",
  },
  {
    time: "14:45",
    label: "L'arrivée",
    copy:
      "Piste, puis tarmac privé. Un véhicule attend au pied de la passerelle. Quinze minutes d'avance sur une réunion prévue à 15h00.",
    meta: "LFPB · PARIS LE BOURGET",
  },
];

function PinnedNarrative() {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const pathLengthRef = useRef(1);
  const [progress, setProgress] = useState(0);
  const [pathLength, setPathLength] = useState(1);
  const [dotPoint, setDotPoint] = useState(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (pathRef.current) {
      const total = pathRef.current.getTotalLength();
      pathLengthRef.current = total;
      setPathLength(total);
    }
  }, []);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const node = sectionRef.current;
        if (node) {
          const rect = node.getBoundingClientRect();
          const total = rect.height - window.innerHeight;
          const scrolled = -rect.top;
          const nextProgress = total > 0 ? clampNum(scrolled / total, 0, 1) : 0;
          setProgress(nextProgress);
          if (pathRef.current) {
            setDotPoint(pathRef.current.getPointAtLength(pathLengthRef.current * nextProgress));
          }
        }
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const activeIndex = Math.min(NARRATIVE_STATES.length - 1, Math.floor(progress * NARRATIVE_STATES.length));
  const bg = reducedMotion ? GROUND : lerpColor(GROUND, GROUND_LIFT, progress);
  const dashOffset = reducedMotion ? 0 : pathLength * (1 - progress);

  return (
    <section className="jv-narrative" ref={sectionRef} style={{ backgroundColor: bg }}>
      <div className="jv-narrative-sticky">
        <div className="jv-narrative-eyebrow jv-eyebrow">Un vol, trois instants</div>
        <div className="jv-narrative-grid">
          <div className="jv-narrative-text">
            <div className="jv-narrative-time">{NARRATIVE_STATES[activeIndex].time}</div>
            <div className="jv-narrative-label">{NARRATIVE_STATES[activeIndex].label}</div>
            <p className="jv-narrative-copy">{NARRATIVE_STATES[activeIndex].copy}</p>
            <div className="jv-narrative-meta">{NARRATIVE_STATES[activeIndex].meta}</div>
          </div>
          <div className="jv-narrative-visual">
            <svg viewBox="0 0 800 260" className="jv-narrative-svg" aria-hidden="true">
              <path
                ref={pathRef}
                d="M 60 210 C 220 210 240 60 400 60 C 560 60 580 210 740 210"
                fill="none"
                stroke={SECONDARY}
                strokeWidth="1"
                opacity="0.4"
              />
              <path
                d="M 60 210 C 220 210 240 60 400 60 C 560 60 580 210 740 210"
                fill="none"
                stroke={ACCENT}
                strokeWidth="1.6"
                strokeDasharray={pathLength}
                strokeDashoffset={dashOffset}
              />
              <circle cx="60" cy="210" r="4" fill={INK} opacity="0.7" />
              <circle cx="740" cy="210" r="4" fill={INK} opacity="0.7" />
              {dotPoint ? <circle cx={dotPoint.x} cy={dotPoint.y} r="5.5" fill={ACCENT} /> : null}
              <text x="60" y="234" className="jv-narrative-svg-label">
                NICE
              </text>
              <text x="740" y="234" textAnchor="end" className="jv-narrative-svg-label">
                PARIS
              </text>
              <text x="400" y="42" textAnchor="middle" className="jv-narrative-svg-label jv-narrative-svg-label--dim">
                FL410
              </text>
            </svg>
          </div>
        </div>
        <div className="jv-narrative-index">
          {NARRATIVE_STATES.map((state, i) => (
            <span key={state.time} className={"jv-narrative-dot" + (i === activeIndex ? " is-active" : "")} />
          ))}
        </div>
      </div>
    </section>
  );
}

const FLEET_ROWS = [
  {
    category: "Léger",
    passengers: "6 – 8",
    range: "3 h de vol",
    mission: "Nice → Genève → Londres dans la même journée",
    example: "Catégorie type Phenom 300",
    image: "https://images.unsplash.com/photo-1684838200815-36eef38f353c?w=1920&q=80",
  },
  {
    category: "Midsize",
    passengers: "8 – 10",
    range: "4 h 30 de vol",
    mission: "Paris → Ibiza avec bagages complets, sans escale",
    example: "Catégorie type Citation XLS",
    image: "https://images.unsplash.com/photo-1758012391411-c0e0eb863c12?w=1920&q=80",
  },
];

function FleetRow({ row, index }) {
  const [hovered, setHovered] = useState(false);
  return (
    <Reveal variant="clip" delay={index * 90} as="div" className="jv-fleet-row-wrap">
      <div
        className="jv-fleet-row"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className="jv-fleet-cell jv-fleet-cell--category">
          <span className="jv-fleet-index">0{index + 1}</span>
          {row.category}
        </div>
        <div className="jv-fleet-cell">{row.passengers}</div>
        <div className="jv-fleet-cell">{row.range}</div>
        <div className="jv-fleet-cell jv-fleet-cell--mission">{row.mission}</div>
        <div className="jv-fleet-cell jv-fleet-cell--example">{row.example}</div>
        <div className={"jv-fleet-image" + (hovered ? " is-visible" : "")}>
          <img src={row.image} alt="" loading="lazy" width="190" height="120" />
        </div>
      </div>
    </Reveal>
  );
}

function Fleet() {
  return (
    <section className="jv-fleet" id="flotte">
      <div className="jv-section-head">
        <div className="jv-eyebrow">La flotte</div>
        <h2 className="jv-h2">Deux catégories, une seule exigence.</h2>
      </div>
      <div className="jv-fleet-table">
        <div className="jv-fleet-header">
          <div className="jv-fleet-cell jv-fleet-cell--category">Catégorie</div>
          <div className="jv-fleet-cell">Passagers</div>
          <div className="jv-fleet-cell">Autonomie</div>
          <div className="jv-fleet-cell jv-fleet-cell--mission">Exemple de mission</div>
          <div className="jv-fleet-cell jv-fleet-cell--example">Référence</div>
        </div>
        {FLEET_ROWS.map((row, i) => (
          <FleetRow row={row} index={i} key={row.category} />
        ))}
      </div>
    </section>
  );
}

const EMPTY_LEGS = [
  { route: "NICE → GENÈVE", date: "JEU. 16 JUIL", price: "DÈS 2 900 €" },
  { route: "PARIS → IBIZA", date: "VEN. 24 JUIL", price: "DÈS 4 100 €" },
  { route: "NICE → LONDRES", date: "DIM. 26 JUIL", price: "DÈS 3 600 €" },
];

function EmptyLegs() {
  return (
    <section className="jv-emptylegs">
      <div className="jv-section-head jv-section-head--light">
        <div className="jv-eyebrow">Empty legs</div>
        <h2 className="jv-h2">Vols de repositionnement, à prix réduit.</h2>
      </div>
      <div className="jv-emptylegs-list">
        {EMPTY_LEGS.map((leg, i) => (
          <Reveal variant="mono" delay={i * 100} as="div" key={leg.route} className="jv-emptylegs-row">
            <span className="jv-emptylegs-route">{leg.route}</span>
            <span className="jv-emptylegs-date">{leg.date}</span>
            <span className="jv-emptylegs-price">{leg.price}</span>
            <a href="#demande" className="jv-emptylegs-cta">
              Réserver ce vol →
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const ENGAGEMENTS = [
  {
    label: "Sécurité",
    text:
      "Chaque vol est opéré par un transporteur certifié AOC, sélectionné après audit de sa flotte, de son équipage et de son historique. Nous n'exploitons aucun appareil : nous choisissons celui qui convient.",
  },
  {
    label: "Discrétion",
    text:
      "Aucune mention de vos déplacements en dehors des personnes qui les organisent. Accès tarmac privé, embarquement sans file, dossiers passagers effacés à la clôture du vol.",
  },
  {
    label: "Service",
    text:
      "Un interlocuteur unique, du premier appel à l'atterrissage. Restauration, transport au sol et demandes particulières sont traitées avant le décollage, jamais pendant.",
  },
];

function Engagements() {
  return (
    <section className="jv-engagements">
      <div className="jv-engagements-inner">
        <div className="jv-eyebrow">Engagements</div>
        {ENGAGEMENTS.map((item, i) => (
          <Reveal variant="rise" delay={i * 120} as="div" key={item.label} className="jv-engagement">
            <h3 className="jv-engagement-label">{item.label}</h3>
            <p className="jv-engagement-text">{item.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const INITIAL_FORM = {
  depart: "",
  arrivee: "",
  date: "",
  passagers: "",
  contact: "",
};

function FlightRequest() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  const update = (field) => (e) => {
    setForm((prev) => Object.assign({}, prev, { [field]: e.target.value }));
  };

  const submit = () => {
    if (!form.depart || !form.arrivee || !form.date || !form.contact) {
      setError(true);
      return;
    }
    setError(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section className="jv-request" id="demande">
        <div className="jv-request-inner">
          <div className="jv-eyebrow">Demande de vol</div>
          <p className="jv-request-confirm">
            Votre demande a été transmise. Notre équipe vous recontacte sous deux heures, au plus tard.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="jv-request" id="demande">
      <div className="jv-request-inner">
        <div className="jv-eyebrow">Demande de vol</div>
        <h2 className="jv-h2">Décollage possible sous trois heures.</h2>
        <div className="jv-request-grid">
          <div className="jv-field">
            <label className="jv-field-label" htmlFor="jv-depart">
              Départ
            </label>
            <input
              id="jv-depart"
              className="jv-field-input"
              type="text"
              placeholder="Nice, LFMN"
              value={form.depart}
              onChange={update("depart")}
            />
          </div>
          <div className="jv-field">
            <label className="jv-field-label" htmlFor="jv-arrivee">
              Arrivée
            </label>
            <input
              id="jv-arrivee"
              className="jv-field-input"
              type="text"
              placeholder="Paris, LFPB"
              value={form.arrivee}
              onChange={update("arrivee")}
            />
          </div>
          <div className="jv-field">
            <label className="jv-field-label" htmlFor="jv-date">
              Date
            </label>
            <input
              id="jv-date"
              className="jv-field-input"
              type="date"
              value={form.date}
              onChange={update("date")}
            />
          </div>
          <div className="jv-field">
            <label className="jv-field-label" htmlFor="jv-passagers">
              Passagers
            </label>
            <input
              id="jv-passagers"
              className="jv-field-input"
              type="number"
              min="1"
              max="19"
              placeholder="4"
              value={form.passagers}
              onChange={update("passagers")}
            />
          </div>
          <div className="jv-field jv-field--wide">
            <label className="jv-field-label" htmlFor="jv-contact">
              Contact
            </label>
            <input
              id="jv-contact"
              className="jv-field-input"
              type="text"
              placeholder="Nom, e-mail ou téléphone"
              value={form.contact}
              onChange={update("contact")}
            />
          </div>
        </div>
        {error ? <p className="jv-request-error">Départ, arrivée, date et contact sont nécessaires pour confirmer une disponibilité.</p> : null}
        <MagneticButton onClick={submit} variant="request">
          Envoyer la demande
        </MagneticButton>
      </div>
    </section>
  );
}

function Colophon() {
  return (
    <footer className="jv-colophon">
      <div className="jv-colophon-inner">
        <div className="jv-colophon-mark">JETAVIVA</div>
        <div className="jv-colophon-info">
          <p>Jetaviva ne possède ni n&rsquo;exploite d&rsquo;aéronefs. Chaque vol est opéré par un transporteur tiers certifié AOC.</p>
          <p>+33 4 93 00 00 00 · operations@jetaviva.fr</p>
        </div>
        <div className="jv-colophon-micro">JETAVIVA · OPÉRATIONS 24/7 · LFMN</div>
      </div>
    </footer>
  );
}

const STYLES = `
  .jv-root {
    --jv-ground: ${GROUND};
    --jv-ink: ${INK};
    --jv-accent: ${ACCENT};
    --jv-secondary: ${SECONDARY};
    --jv-signal: ${SIGNAL};
    --jv-status: ${STATUS};
    background: var(--jv-ground);
    color: var(--jv-ink);
    font-family: var(--font-body), -apple-system, sans-serif;
    position: relative;
    cursor: none;
  }

  @media (hover: none), (pointer: coarse) {
    .jv-root { cursor: auto; }
  }

  .jv-root ::selection {
    background: var(--jv-accent);
    color: var(--jv-ground);
  }

  .jv-root {
    scrollbar-width: thin;
    scrollbar-color: var(--jv-accent) var(--jv-ground);
  }
  .jv-root::-webkit-scrollbar { width: 10px; }
  .jv-root::-webkit-scrollbar-track { background: var(--jv-ground); }
  .jv-root::-webkit-scrollbar-thumb { background: rgba(201,169,106,0.5); border: 2px solid var(--jv-ground); border-radius: 0; }

  .jv-eyebrow {
    font-family: var(--font-mono), monospace;
    font-size: clamp(0.6875rem, 0.8vw, 0.75rem);
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--jv-accent);
  }

  .jv-h2 {
    font-family: var(--font-display), Georgia, serif;
    font-weight: 400;
    font-size: clamp(2rem, 4.2vw, 3.5rem);
    letter-spacing: -0.02em;
    line-height: 1.05;
    margin: 0.6em 0 0;
    max-width: 20ch;
    text-wrap: balance;
  }

  .jv-grain {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 60;
    opacity: 0.05;
  }
  .jv-grain::after {
    content: "";
    position: absolute;
    inset: -20%;
    filter: url(#jvGrainFilter);
  }

  .jv-progress {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: rgba(244,242,237,0.08);
    z-index: 70;
  }
  .jv-progress-fill {
    height: 100%;
    width: 100%;
    background: var(--jv-accent);
    transform-origin: left;
    transform: scaleX(0);
  }

  .jv-cursor { position: fixed; inset: 0; pointer-events: none; z-index: 80; }
  .jv-cursor-dot, .jv-cursor-ring {
    position: fixed;
    top: 0;
    left: 0;
    border-radius: 50%;
    pointer-events: none;
    will-change: transform;
  }
  .jv-cursor-dot {
    width: 5px;
    height: 5px;
    margin-left: -2.5px;
    margin-top: -2.5px;
    background: var(--jv-accent);
  }
  .jv-cursor-ring {
    width: 30px;
    height: 30px;
    margin-left: -15px;
    margin-top: -15px;
    border: 1px solid rgba(201,169,106,0.5);
  }

  .jv-nav {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 50;
    padding: clamp(0.75rem, 1.4vw, 1.1rem) clamp(1.25rem, 3vw, 2.5rem);
    transition: background-color 400ms cubic-bezier(0.33,1,0.68,1), border-color 400ms cubic-bezier(0.33,1,0.68,1), backdrop-filter 400ms;
    border-bottom: 1px solid transparent;
  }
  .jv-nav.is-scrolled {
    background: rgba(11,14,19,0.82);
    backdrop-filter: blur(10px);
    border-bottom-color: rgba(244,242,237,0.1);
  }
  .jv-nav-inner {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 1rem;
    max-width: 1400px;
    margin: 0 auto;
  }
  .jv-nav-mark {
    font-family: var(--font-mono), monospace;
    font-size: 0.8125rem;
    letter-spacing: 0.16em;
    color: var(--jv-ink);
  }
  .jv-nav-status {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-family: var(--font-mono), monospace;
    font-size: 0.6875rem;
    letter-spacing: 0.06em;
    color: rgba(244,242,237,0.6);
    justify-content: center;
    white-space: nowrap;
  }
  .jv-pip {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--jv-status);
    box-shadow: 0 0 0 0 rgba(95,158,117,0.7);
    animation: jvPipPulse 2.4s cubic-bezier(0.33,1,0.68,1) infinite;
    flex-shrink: 0;
  }
  @keyframes jvPipPulse {
    0% { box-shadow: 0 0 0 0 rgba(95,158,117,0.55); }
    70% { box-shadow: 0 0 0 7px rgba(95,158,117,0); }
    100% { box-shadow: 0 0 0 0 rgba(95,158,117,0); }
  }
  .jv-nav-inner > .jv-magnetic { justify-self: end; }

  @media (max-width: 640px) {
    .jv-nav-status { display: none; }
    .jv-nav-inner { grid-template-columns: 1fr auto; }
  }

  .jv-magnetic {
    font-family: var(--font-mono), monospace;
    font-size: 0.75rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--jv-ground);
    background: var(--jv-accent);
    border: none;
    padding: 0.7em 1.4em;
    cursor: pointer;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: filter 200ms ease-out;
  }
  .jv-magnetic:hover { filter: brightness(1.1); }
  .jv-magnetic:focus-visible {
    outline: 2px solid var(--jv-signal);
    outline-offset: 2px;
  }
  .jv-magnetic--hero {
    font-size: 0.8125rem;
    padding: 1em 2em;
  }
  .jv-magnetic--request { margin-top: 2.5rem; }

  .jv-hero {
    position: relative;
    min-height: 100svh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    overflow: hidden;
  }
  .jv-hero-atmosphere {
    position: absolute;
    inset: 0;
    z-index: 0;
  }
  .jv-particles {
    position: absolute;
    inset: 0;
  }
  .jv-blueprint {
    position: absolute;
    right: -6%;
    top: 50%;
    transform: translateY(-50%);
    width: min(64vw, 900px);
    height: auto;
    opacity: 0.85;
  }
  .jv-blueprint-label {
    font-family: var(--font-mono), monospace;
    font-size: 11px;
    letter-spacing: 0.1em;
    fill: var(--jv-accent);
  }
  .jv-blueprint-label--dim { fill: rgba(201,169,106,0.55); }

  .jv-hero-veil {
    position: absolute;
    inset: 0;
    background: linear-gradient(100deg, rgba(11,14,19,0.98) 32%, rgba(11,14,19,0.72) 56%, rgba(11,14,19,0.35) 100%);
    z-index: 1;
  }

  .jv-hero-content {
    position: relative;
    z-index: 2;
    padding: 0 clamp(1.25rem, 6vw, 6rem);
    max-width: 1400px;
    margin: 0 auto;
    width: 100%;
  }

  .jv-hero-eyebrow {
    opacity: 0;
    transform: translateY(10px);
    transition: opacity 600ms cubic-bezier(0.16,1,0.3,1), transform 600ms cubic-bezier(0.16,1,0.3,1);
  }
  .jv-hero.is-in .jv-hero-eyebrow {
    opacity: 1;
    transform: translateY(0);
  }

  .jv-hero-title {
    margin: 0.75rem 0 1.25rem;
    font-family: var(--font-display), Georgia, serif;
    font-weight: 400;
    font-style: italic;
    font-size: clamp(2.75rem, 8vw, 7.5rem);
    line-height: 0.95;
    letter-spacing: -0.04em;
  }
  .jv-hero-line-wrap {
    display: block;
    overflow: hidden;
  }
  .jv-hero-line {
    display: block;
    clip-path: inset(0 100% 0 0);
    transform: translateY(6%);
    transition: clip-path 780ms cubic-bezier(0.16,1,0.3,1), transform 780ms cubic-bezier(0.16,1,0.3,1);
  }
  .jv-hero.is-in .jv-hero-line {
    clip-path: inset(0 0 0 0);
    transform: translateY(0);
  }

  .jv-hero-sub {
    font-family: var(--font-mono), monospace;
    font-size: clamp(0.8125rem, 1vw, 0.9375rem);
    letter-spacing: 0.04em;
    color: rgba(244,242,237,0.72);
    margin: 0 0 2.25rem;
    opacity: 0;
    transform: translateY(10px);
    transition: opacity 600ms cubic-bezier(0.16,1,0.3,1) 320ms, transform 600ms cubic-bezier(0.16,1,0.3,1) 320ms;
  }
  .jv-hero.is-in .jv-hero-sub {
    opacity: 1;
    transform: translateY(0);
  }

  .jv-hero .jv-magnetic--hero {
    opacity: 0;
    transform: translateY(10px);
    transition: opacity 600ms cubic-bezier(0.16,1,0.3,1) 480ms, transform 600ms cubic-bezier(0.16,1,0.3,1) 480ms, filter 200ms ease-out;
  }
  .jv-hero.is-in .jv-magnetic--hero {
    opacity: 1;
    transform: translateY(0);
  }

  .jv-hero-scrolldown {
    position: absolute;
    bottom: clamp(1.5rem, 4vh, 3rem);
    left: clamp(1.25rem, 6vw, 6rem);
    z-index: 2;
    width: 1px;
    height: 46px;
    background: rgba(244,242,237,0.18);
    overflow: hidden;
  }
  .jv-hero-scrolldown span {
    display: block;
    width: 100%;
    height: 40%;
    background: var(--jv-accent);
    animation: jvScrollDown 2.4s cubic-bezier(0.65,0,0.35,1) infinite;
  }
  @keyframes jvScrollDown {
    0% { transform: translateY(-100%); }
    100% { transform: translateY(250%); }
  }

  .jv-ticker {
    border-top: 1px solid rgba(244,242,237,0.1);
    border-bottom: 1px solid rgba(244,242,237,0.1);
    overflow: hidden;
    padding: 0.9rem 0;
    background: var(--jv-ground);
    position: relative;
    z-index: 2;
  }
  .jv-ticker-track {
    display: flex;
    width: max-content;
    animation: jvTicker 42s linear infinite;
  }
  .jv-ticker:hover .jv-ticker-track { animation-play-state: paused; }
  .jv-ticker-item {
    font-family: var(--font-mono), monospace;
    font-size: clamp(0.75rem, 1vw, 0.875rem);
    letter-spacing: 0.06em;
    color: rgba(244,242,237,0.55);
    white-space: nowrap;
  }
  @keyframes jvTicker {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }

  .jv-narrative {
    position: relative;
    height: 320vh;
  }
  .jv-narrative-sticky {
    position: sticky;
    top: 0;
    height: 100svh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: clamp(1.25rem, 6vw, 6rem);
    max-width: 1500px;
    margin: 0 auto;
  }
  .jv-narrative-eyebrow { margin-bottom: 1.5rem; }
  .jv-narrative-grid {
    display: grid;
    grid-template-columns: 0.85fr 1.15fr;
    gap: clamp(2rem, 6vw, 5rem);
    align-items: center;
  }
  .jv-narrative-time {
    font-family: var(--font-mono), monospace;
    font-size: clamp(2.5rem, 5.5vw, 4.5rem);
    color: var(--jv-accent);
    letter-spacing: -0.02em;
  }
  .jv-narrative-label {
    font-family: var(--font-display), Georgia, serif;
    font-style: italic;
    font-size: clamp(1.75rem, 3vw, 2.75rem);
    margin: 0.25rem 0 1.25rem;
  }
  .jv-narrative-copy {
    max-width: 46ch;
    font-size: clamp(1rem, 1.1vw, 1.125rem);
    line-height: 1.7;
    color: rgba(244,242,237,0.78);
    margin: 0 0 1.5rem;
  }
  .jv-narrative-meta {
    font-family: var(--font-mono), monospace;
    font-size: 0.75rem;
    letter-spacing: 0.1em;
    color: var(--jv-signal);
  }
  .jv-narrative-svg { width: 100%; height: auto; }
  .jv-narrative-svg-label {
    font-family: var(--font-mono), monospace;
    font-size: 12px;
    letter-spacing: 0.08em;
    fill: rgba(244,242,237,0.55);
  }
  .jv-narrative-svg-label--dim { fill: rgba(201,169,106,0.6); }
  .jv-narrative-index {
    display: flex;
    gap: 0.5rem;
    margin-top: clamp(2rem, 5vh, 3rem);
  }
  .jv-narrative-dot {
    width: 22px;
    height: 2px;
    background: rgba(244,242,237,0.2);
    transition: background 300ms ease-out;
  }
  .jv-narrative-dot.is-active { background: var(--jv-accent); }

  @media (max-width: 860px) {
    .jv-narrative { height: 340vh; }
    .jv-narrative-grid { grid-template-columns: 1fr; }
    .jv-narrative-visual { order: -1; }
  }

  .jv-section-head {
    padding: clamp(4rem, 10vh, 7rem) clamp(1.25rem, 6vw, 6rem) 0;
    max-width: 1500px;
    margin: 0 auto;
  }
  .jv-section-head--light .jv-h2 { color: var(--jv-ink); }

  .jv-fleet {
    padding-bottom: clamp(4rem, 10vh, 7rem);
    position: relative;
    z-index: 2;
    background: var(--jv-ground);
  }
  .jv-fleet-table {
    max-width: 1500px;
    margin: clamp(2.5rem, 6vh, 4rem) auto 0;
    padding: 0 clamp(1.25rem, 6vw, 6rem);
  }
  .jv-fleet-header, .jv-fleet-row {
    display: grid;
    grid-template-columns: 1.1fr 0.8fr 1fr 2fr 1.4fr;
    gap: 1.5rem;
    align-items: center;
    padding: 1.4rem 0;
  }
  .jv-fleet-header {
    border-bottom: 1px solid rgba(244,242,237,0.16);
    font-family: var(--font-mono), monospace;
    font-size: 0.6875rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: rgba(244,242,237,0.45);
  }
  .jv-fleet-row-wrap { border-bottom: 1px solid rgba(244,242,237,0.1); }
  .jv-fleet-row {
    position: relative;
    transition: background 300ms ease-out;
  }
  .jv-fleet-row:hover { background: rgba(244,242,237,0.03); }
  .jv-fleet-cell { font-size: 0.9375rem; color: rgba(244,242,237,0.85); }
  .jv-fleet-cell--category {
    font-family: var(--font-display), Georgia, serif;
    font-style: italic;
    font-size: clamp(1.25rem, 1.6vw, 1.625rem);
    display: flex;
    align-items: baseline;
    gap: 0.75rem;
  }
  .jv-fleet-index {
    font-family: var(--font-mono), monospace;
    font-style: normal;
    font-size: 0.6875rem;
    color: var(--jv-accent);
  }
  .jv-fleet-cell--mission { color: rgba(244,242,237,0.65); }
  .jv-fleet-cell--example {
    font-family: var(--font-mono), monospace;
    font-size: 0.75rem;
    letter-spacing: 0.03em;
    color: rgba(244,242,237,0.5);
  }
  .jv-fleet-image {
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%) translateX(12px);
    width: 190px;
    height: 120px;
    opacity: 0;
    pointer-events: none;
    transition: opacity 380ms cubic-bezier(0.16,1,0.3,1), transform 380ms cubic-bezier(0.16,1,0.3,1);
    box-shadow: 0 20px 50px rgba(0,0,0,0.45);
  }
  .jv-fleet-image.is-visible {
    opacity: 1;
    transform: translateY(-50%) translateX(0);
  }
  .jv-fleet-image img { width: 100%; height: 100%; object-fit: cover; display: block; }

  @media (max-width: 860px) {
    .jv-fleet-header { display: none; }
    .jv-fleet-row {
      grid-template-columns: 1fr;
      gap: 0.4rem;
    }
    .jv-fleet-image { display: none; }
  }

  .jv-emptylegs {
    background: var(--jv-secondary);
    padding-bottom: clamp(3.5rem, 8vh, 5rem);
    position: relative;
    z-index: 2;
  }
  .jv-emptylegs-list {
    max-width: 1500px;
    margin: clamp(2.5rem, 6vh, 3.5rem) auto 0;
    padding: 0 clamp(1.25rem, 6vw, 6rem);
  }
  .jv-emptylegs-row {
    display: flex;
    align-items: baseline;
    gap: clamp(1rem, 3vw, 2.5rem);
    padding: 1.1rem 0;
    border-bottom: 1px solid rgba(244,242,237,0.18);
    font-family: var(--font-mono), monospace;
    flex-wrap: wrap;
  }
  .jv-emptylegs-route {
    font-size: clamp(1rem, 1.4vw, 1.25rem);
    letter-spacing: 0.04em;
    color: var(--jv-ink);
  }
  .jv-emptylegs-date {
    font-size: 0.8125rem;
    color: rgba(244,242,237,0.68);
  }
  .jv-emptylegs-price {
    font-size: 0.8125rem;
    color: var(--jv-accent);
    margin-left: auto;
  }
  .jv-emptylegs-cta {
    font-size: 0.75rem;
    letter-spacing: 0.06em;
    color: var(--jv-ink);
    text-decoration: none;
    border-bottom: 1px solid rgba(244,242,237,0.4);
    transition: opacity 200ms ease-out;
  }
  .jv-emptylegs-cta:hover { opacity: 0.6; }

  .jv-engagements {
    background: var(--jv-ground);
    padding: clamp(5rem, 12vh, 8rem) clamp(1.25rem, 6vw, 6rem);
    position: relative;
    z-index: 2;
  }
  .jv-engagements-inner {
    max-width: 640px;
    margin: 0 auto;
  }
  .jv-engagement { margin-top: clamp(2rem, 5vh, 3rem); }
  .jv-engagement-label {
    font-family: var(--font-display), Georgia, serif;
    font-style: italic;
    font-weight: 400;
    font-size: clamp(1.375rem, 2vw, 1.75rem);
    margin: 0 0 0.6rem;
  }
  .jv-engagement-text {
    font-size: clamp(1rem, 1.05vw, 1.0625rem);
    line-height: 1.75;
    color: rgba(244,242,237,0.72);
    max-width: 58ch;
    margin: 0;
  }

  .jv-request {
    background: var(--jv-ground);
    padding: clamp(4rem, 10vh, 6rem) clamp(1.25rem, 6vw, 6rem) clamp(6rem, 14vh, 9rem);
    position: relative;
    z-index: 2;
    border-top: 1px solid rgba(244,242,237,0.1);
  }
  .jv-request-inner { max-width: 900px; margin: 0 auto; }
  .jv-request-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem 2.5rem;
    margin: clamp(2.5rem, 6vh, 3.5rem) 0 0.5rem;
  }
  .jv-field--wide { grid-column: 1 / -1; }
  .jv-field-label {
    display: block;
    font-family: var(--font-mono), monospace;
    font-size: 0.6875rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: rgba(244,242,237,0.5);
    margin-bottom: 0.6rem;
  }
  .jv-field-input {
    width: 100%;
    background: transparent;
    border: none;
    border-bottom: 1px solid rgba(244,242,237,0.28);
    color: var(--jv-ink);
    font-family: var(--font-display), Georgia, serif;
    font-size: clamp(1.125rem, 1.6vw, 1.375rem);
    padding: 0.5rem 0;
    outline: none;
    transition: border-color 250ms ease-out;
  }
  .jv-field-input::placeholder { color: rgba(244,242,237,0.28); font-style: italic; }
  .jv-field-input:focus { border-bottom-color: var(--jv-accent); }
  .jv-request-error {
    font-family: var(--font-mono), monospace;
    font-size: 0.8125rem;
    color: var(--jv-signal);
    margin: 1rem 0 0;
  }
  .jv-request-confirm {
    font-family: var(--font-display), Georgia, serif;
    font-style: italic;
    font-size: clamp(1.5rem, 2.6vw, 2.25rem);
    max-width: 24ch;
    margin: 1.5rem 0 0;
    line-height: 1.3;
  }

  @media (max-width: 640px) {
    .jv-request-grid { grid-template-columns: 1fr; }
  }

  .jv-colophon {
    background: var(--jv-ground);
    border-top: 1px solid rgba(244,242,237,0.1);
    padding: clamp(2.5rem, 6vh, 3.5rem) clamp(1.25rem, 6vw, 6rem);
    position: relative;
    z-index: 2;
  }
  .jv-colophon-inner {
    max-width: 1500px;
    margin: 0 auto;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 1.5rem;
  }
  .jv-colophon-mark {
    font-family: var(--font-mono), monospace;
    font-size: 0.875rem;
    letter-spacing: 0.16em;
  }
  .jv-colophon-info {
    font-size: 0.8125rem;
    color: rgba(244,242,237,0.55);
    max-width: 36ch;
  }
  .jv-colophon-info p { margin: 0 0 0.4rem; }
  .jv-colophon-micro {
    font-family: var(--font-mono), monospace;
    font-size: 0.6875rem;
    letter-spacing: 0.1em;
    color: rgba(244,242,237,0.4);
    align-self: flex-end;
  }

  .jv-reveal { opacity: 0; }
  .jv-reveal--rise { transform: translateY(28px); transition: opacity 700ms cubic-bezier(0.16,1,0.3,1), transform 700ms cubic-bezier(0.16,1,0.3,1); }
  .jv-reveal--rise.is-visible { opacity: 1; transform: translateY(0); }

  .jv-reveal--clip { clip-path: inset(0 0 0 0); transform: translateX(-16px); transition: opacity 650ms cubic-bezier(0.16,1,0.3,1), transform 650ms cubic-bezier(0.16,1,0.3,1); }
  .jv-reveal--clip.is-visible { opacity: 1; transform: translateX(0); }

  .jv-reveal--mono { letter-spacing: 0.3em; transition: opacity 600ms cubic-bezier(0.16,1,0.3,1), letter-spacing 600ms cubic-bezier(0.16,1,0.3,1); }
  .jv-reveal--mono.is-visible { opacity: 1; letter-spacing: normal; }

  .jv-reveal--fade { transition: opacity 700ms ease-out; }
  .jv-reveal--fade.is-visible { opacity: 1; }

  a, button { font: inherit; }
`;

export default function Jetaviva() {
  const scrolled = useScrolled(24);
  const progress = useScrollProgress();

  return (
    <div className="jv-root">
      <style>{STYLES}</style>
      <GrainOverlay />
      <ScrollProgressBar progress={progress} />
      <CustomCursor />
      <Nav scrolled={scrolled} />
      <main>
        <Hero />
        <Ticker />
        <PinnedNarrative />
        <Fleet />
        <EmptyLegs />
        <Engagements />
        <FlightRequest />
      </main>
      <Colophon />
    </div>
  );
}
