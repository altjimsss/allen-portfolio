import { Component, useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import RotatingText from "../ui/RotatingText";
import ShapeGrid from "../ui/ShapeGrid";
import PixelTransition from "../ui/PixelTransition";

const SVG3D = dynamic(
  () => import("3dsvg").then((mod) => mod.SVG3D),
  { ssr: false }
);

class SVG3DErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}

let cachedWebGLSupport = null;
const subscribeNoop = () => () => {};
const getServerWebGLSupport = () => false;

function getClientWebGLSupport() {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  try {
    const canvas = document.createElement("canvas");
    const gl2 = canvas.getContext("webgl2");
    if (gl2) {
      cachedWebGLSupport = true;
      return true;
    }
    const gl1 =
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    cachedWebGLSupport = Boolean(
      gl1 && gl1.getExtension("OES_packed_depth_stencil")
    );
  } catch {
    cachedWebGLSupport = false;
  }
  return cachedWebGLSupport;
}

function SafeSVG3D(props) {
  const webglReady = useSyncExternalStore(
    subscribeNoop,
    getClientWebGLSupport,
    getServerWebGLSupport
  );

  const fallback = (
    <div
      style={{ width: "100%", height: "100%", opacity: 0.14 }}
      dangerouslySetInnerHTML={{ __html: props.svg }}
    />
  );

  if (!webglReady) return fallback;

  return (
    <SVG3DErrorBoundary fallback={fallback}>
      <SVG3D {...props} />
    </SVG3DErrorBoundary>
  );
}

import {
  FEATURE_SECTIONS,
  MENU_LOCATION,
  MENU_PAGES,
  MENU_SOCIALS,
  MENU_TITLE,
  PROJECTS,
  SERVICES,
  SKILLS,
  STATS,
  TIMELINE_EVENTS,
} from "./constants";

const NAV_BRAND = "ALLENS SPACE";
const NAV_PILL_LINKS = ["Home", "Projects", "Expertise", "About", "Events", "Contact"];

const HERO_3D_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192" viewBox="0 0 192 192"><path d="M48,48L60,48L60,60L48,60L48,48Z M132,48L144,48L144,60L132,60L132,48Z M60,60L72,60L72,72L84,72L96,72L108,72L120,72L120,60L132,60L132,72L144,72L144,84L156,84L156,96L168,96L168,108L168,120L168,132L156,132L156,120L156,108L144,108L144,120L144,132L132,132L132,120L120,120L108,120L96,120L84,120L72,120L60,120L60,132L48,132L48,120L48,108L36,108L36,120L36,132L24,132L24,120L24,108L24,96L36,96L36,84L48,84L48,72L60,72L60,60Z M60,84L72,84L72,96L60,96L60,84Z M120,84L132,84L132,96L120,96L120,84Z M60,132L72,132L84,132L84,144L72,144L60,144L60,132Z M108,132L120,132L132,132L132,144L120,144L108,144L108,132Z" fill="#D2FA00" fill-rule="evenodd"/></svg>`;


function LivePreviewFrame({ src, title, fallbackImage }) {
  const hostRef = useRef(null);
  const [shouldMountFrame, setShouldMountFrame] = useState(false);
  const [hasRequestedFrame, setHasRequestedFrame] = useState(false);
  const [frameError, setFrameError] = useState(false);

  useEffect(() => {
    if (!hasRequestedFrame || shouldMountFrame) {
      return;
    }

    const scheduleMount = () => setShouldMountFrame(true);
    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      const id = window.requestIdleCallback(scheduleMount, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }

    const timeoutId = window.setTimeout(scheduleMount, 220);
    return () => window.clearTimeout(timeoutId);
  }, [hasRequestedFrame, shouldMountFrame]);

  return (
    <div
      ref={hostRef}
      className="website-shot-frame-wrap"
      onPointerEnter={() => setHasRequestedFrame(true)}
      onTouchStart={() => setHasRequestedFrame(true)}
      onFocus={() => setHasRequestedFrame(true)}
    >
      {shouldMountFrame && !frameError ? (
        <iframe
          className="website-shot-frame"
          src={src}
          title={`${title} live preview`}
          loading="lazy"
          onError={() => setFrameError(true)}
        />
      ) : (
        <img src={fallbackImage} alt={title} loading="lazy" decoding="async" />
      )}
    </div>
  );
}

// Auto-cycling image slideshow for slides with a `slides` array (instant swap, no fade-out)
function ImageSlideshow({ images, interval = 3000 }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!images?.length) return;
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % images.length);
    }, interval);
    return () => clearInterval(timer);
  }, [images, interval]);

  if (!images?.length) return null;

  return (
    <div className="mag-slideshow">
      <img
        src={images[current]}
        alt=""
        className="mag-slideshow-img mag-slideshow-img--visible"
        aria-hidden="true"
      />
    </div>
  );
}

// Full-block pixel layer that dissolves to reveal the live site when its slide opens
function MagPixelThumb({ image, title }) {
  const hostRef = useRef(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const slide = hostRef.current?.closest(".mag-slide");
    if (!slide) return undefined;

    const sync = () => setIsActive(slide.classList.contains("is-active"));
    sync();

    const observer = new MutationObserver(sync);
    observer.observe(slide, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={hostRef}
      className="mag-pixel-thumb-wrap"
      aria-hidden="true"
      inert
    >
      <PixelTransition
        className="mag-pixel-thumb"
        firstContent={
          <>
            <img
              src={image}
              alt=""
              className="mag-pattern-thumb mag-pattern-thumb--full"
              aria-hidden="true"
              loading="lazy"
              decoding="async"
            />
            <img
              src={image}
              alt={`${title} thumbnail`}
              className="mag-pattern-thumb mag-pattern-thumb--closed"
              loading="lazy"
              decoding="async"
            />
          </>
        }
        secondContent={<div style={{ width: "100%", height: "100%", background: "transparent" }} />}
        pixelColor="var(--mag-bg)"
        gridSize={32}
        pattern="random"
        pixelAnimation="pop"
        animationStepDuration={0.35}
        randomness={0.4}
        trigger="hover"
        active={isActive}
        once={false}
        aspectRatio="100%"
      />
    </div>
  );
}

function SocialIcon({ name }) {
  if (name === "FACEBOOK") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M14 8h2V5h-2c-2.6 0-4 1.6-4 4.2V11H8v3h2v5h3v-5h2.3l.7-3H13V9.4c0-.9.5-1.4 1-1.4Z"
          fill="currentColor"
        />
      </svg>
    );
  }
  if (name === "INSTAGRAM") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="3.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
      </svg>
    );
  }
  if (name === "LINKEDIN") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="9" width="3" height="10" fill="currentColor" />
        <circle cx="5.5" cy="5.5" r="1.6" fill="currentColor" />
        <path
          d="M10 9h3v1.4c.6-1 1.7-1.8 3.6-1.8 2.8 0 3.9 1.8 3.9 4.6V19h-3v-5.1c0-1.4-.3-2.6-1.9-2.6-1.7 0-2.3 1.3-2.3 2.6V19h-3V9Z"
          fill="currentColor"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.02c-3.34.73-4.04-1.61-4.04-1.61-.55-1.38-1.34-1.75-1.34-1.75-1.1-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.08 1.84 2.83 1.31 3.52 1 .11-.79.42-1.31.76-1.61-2.66-.3-5.46-1.33-5.46-5.91 0-1.31.47-2.39 1.24-3.23-.12-.31-.54-1.55.12-3.23 0 0 1.01-.32 3.3 1.23a11.42 11.42 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.68.24 2.92.12 3.23.77.84 1.24 1.92 1.24 3.23 0 4.6-2.81 5.6-5.49 5.9.43.37.81 1.11.81 2.25v3.33c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function PortfolioView({ refs, handleMenuToggle, onOpenAbout }) {
  const [textLoading] = useState(false);
  const liveFrameWrapRefs = useRef([]);

  // Scale each live-preview iframe so the site renders at DESIGN_WIDTH px
  // and fills the wrapper exactly — iframe renders at desktop viewport size,
  // scaled down proportionally to fit the gray block.
  useEffect(() => {
    const DESIGN_WIDTH = 1440;
    const observers = [];

    liveFrameWrapRefs.current.forEach((wrap) => {
      if (!wrap) return;
      const iframe = wrap.querySelector(".mag-live-frame");
      if (!iframe) return;

      const applyScale = (wrapW, wrapH) => {
        // Scale based on width so the full desktop layout is visible
        const scale = wrapW / DESIGN_WIDTH;
        // Set iframe viewport to exactly fill the wrap at this scale
        iframe.style.width = `${DESIGN_WIDTH}px`;
        iframe.style.height = `${Math.ceil(wrapH / scale)}px`;
        iframe.style.transform = `scale(${scale})`;
        iframe.style.transformOrigin = "top left";
      };

      // Apply immediately on mount
      const rect = wrap.getBoundingClientRect();
      if (rect.width > 0) applyScale(rect.width, rect.height);

      // Re-apply on any resize (window resize, etc.)
      const ro = new ResizeObserver(([entry]) => {
        const { width, height } = entry.contentRect;
        if (width > 0) applyScale(width, height);
      });
      ro.observe(wrap);
      observers.push(ro);
    });

    return () => observers.forEach((ro) => ro.disconnect());
  }, []);

  const {
    containerRef,
    navLogoRef,
    navLogoTargetRef,
    navBrandTextRef,
    navPillRef,
    navPillLinksRef,
    navPillLinkRefs,
    menuRef,
    menuButtonRef,
    menuButtonTextRef,
    hamburgerRef,
    menuPagesRef,
    menuInfoRef,
    menuMediaRef,
    menuTitleRef,
    wrapperRef,
    sectionsRef,
    heroLinesRef,
    heroStarRef,
    starStop1Ref,
    starStop2Ref,
    heroParagraphRef,
    heroDividerRef,
    heroSocialsRef,
    heroBgRef,
    projectsSectionRef,
    leftColumnRef,
    imageStackRef,
    section6SlotRef,
    stackedImagesRef,
    aboutSectionRef,
    aboutScrollRef,
    footerRef,
  } = refs;

  return (
    <main ref={containerRef}>
      <div ref={navLogoTargetRef} className="mn-nav_logo_target" aria-hidden="true"></div>
      <span ref={navBrandTextRef} className="mn-nav_brand" style={{ display: "none" }}></span>

      <div className="mn-nav">
        <div ref={navLogoRef} className="mn-nav_logo" aria-hidden="true"></div>
        <div ref={navPillRef} className="mn-nav_pill">
          <div className="mn-nav_pill_links" ref={navPillLinksRef}>
            {NAV_PILL_LINKS.map((page, i) => (
              page === "Home" || page === "Projects" ? (
                <Link
                  key={page}
                  href={page === "Home" ? "/" : "/projects"}
                  ref={(el) => (navPillLinkRefs.current[i] = el)}
                  className="mn-nav_pill_link"
                  style={{ textDecoration: "none" }}
                >
                  {page}
                </Link>
              ) : (
                <span
                  key={page}
                  ref={(el) => (navPillLinkRefs.current[i] = el)}
                  className="mn-nav_pill_link"
                >
                  {page}
                </span>
              )
            ))}
          </div>
          <div
            ref={menuButtonRef}
            className="mn-nav_menu_button"
            onClick={handleMenuToggle}
          >
            <span className="mn-nav_menu_pill_text" ref={menuButtonTextRef} style={{ display: "none" }}>Menu</span>
            <div ref={hamburgerRef} className="mn-nav_hamburger" aria-hidden="true">
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
            </div>
          </div>
        </div>
      </div>

      <div ref={menuRef} className="mn-menu">
        <div className="mn-menu_wrapper">
          <div className="mn-menu_row1">
            <div className="mn-menu_row">
              <div className="mn-menu_row_pages">
                {MENU_PAGES.map((page, i) => (
                  <h2 key={page} ref={(el) => (menuPagesRef.current[i] = el)}>
                    {page === "Home" ? (
                      <Link
                        href="/"
                        onClick={handleMenuToggle}
                        style={{ color: "#fff", textDecoration: "none" }}
                      >
                        {page}
                      </Link>
                    ) : page === "Projects" ? (
                      <Link href="/projects" style={{ color: "inherit", textDecoration: "none" }}>
                        {page}
                      </Link>
                    ) : (
                      page
                    )}
                  </h2>
                ))}
              </div>
            </div>
            <div className="mn-menu_row_info">
              <div className="mn-menu_row_info_location">
                {MENU_LOCATION.map((line, i) => (
                  <span key={line} ref={(el) => (menuInfoRef.current[i] = el)}>
                    {line}
                  </span>
                ))}
              </div>
              <div className="mn-menu_row_info_social">
                {MENU_SOCIALS.map((social, i) => (
                  <span key={social} ref={(el) => (menuInfoRef.current[i + 4] = el)}>
                    {social}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="mn-menu_row">
            <div ref={menuMediaRef} className="mn-menu_row_media">
              <img
                src="/img 5.png"
                alt=""
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="mn-menu_row_title">
              {MENU_TITLE.map((letter, i) => (
                <h1 key={`${letter}-${i}`} ref={(el) => (menuTitleRef.current[i] = el)}>
                  {letter}
                </h1>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        ref={wrapperRef}
        style={{
          position: "relative",
          width: "100%",
          minHeight: "100vh",
          height: "100dvh",
          overflow: "hidden",
        }}
      >
        <section className="one" ref={(el) => (sectionsRef.current[0] = el)}>
          <div className="container">
            <div
              style={{
                position: "absolute",
                inset: 0,
                zIndex: 0,
                pointerEvents: "none",
              }}
              aria-hidden="true"
            >
              <ShapeGrid
                shape="square"
                direction="diagonal"
                lineColor="rgba(9, 39, 66, 0.08)"
                hoverColor="#092742"
                hoverFillColor="#D2FA00"
                fillOpacity={0.18}
                cellSize={40}
                speed={0.5}
                tiltX={0}
                tiltY={0}
                rainbow={false}
              />
            </div>
            {/* ── First two headline lines (below 3D shape) ── */}
            <div className="one-lines-top" aria-hidden="true">
              <span className="line-wrap">
                <span className="line" ref={(el) => (heroLinesRef.current[0] = el)}>
                  LET&apos;S MAKE
                </span>
              </span>
              <span className="line-wrap">
                <span className="line" ref={(el) => (heroLinesRef.current[1] = el)}>
                  YOUR PROJECTS
                </span>
              </span>
            </div>

            {/* ── 3D Space Invader ── */}
            <div ref={heroBgRef} className="hero-bg-decor" aria-hidden="true">
              <SafeSVG3D
                svg={HERO_3D_SVG}
                smoothness={0.6}
                animate="float"
                animateSpeed={0.15}
                cursorOrbit
                orbitStrength={0.6}
                lightIntensity={2.2}
                ambientIntensity={0.2}
                shadow={false}
              />
            </div>

            {/* ── Hero Content (above 3D shape) ── */}
            <div className="one-content">
              <h1>
                {/* Hidden spacer lines to preserve layout spacing */}
                <span className="line-wrap" aria-hidden="true" style={{ visibility: 'hidden' }}>
                  <span className="line">LET&apos;S MAKE</span>
                </span>
                <span className="line-wrap" aria-hidden="true" style={{ visibility: 'hidden' }}>
                  <span className="line">YOUR PROJECTS</span>
                </span>
                <span className="line-wrap">
                  <span className="line script" ref={(el) => (heroLinesRef.current[2] = el)}>
                    <RotatingText
                      texts={["unforgettable","remarkable","extraordinary","incredible","phenomenal"]}
                      splitBy="words"
                      rotationInterval={2200}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      animatePresenceMode="wait"
                    />
                  </span>
                </span>
              </h1>

              <p ref={heroParagraphRef}>
                Hi, I&apos;m{" "}
                <button
                  type="button"
                  onClick={onOpenAbout}
                  className="hero-about-link"
                >
                  <em>Allen</em>
                </button>
                . From concept to creation, every project here is crafted to be distinctive, functional, and built to leave a lasting impression. Each piece is thoughtfully designed with meticulous attention to detail, blending creative vision with technical precision to deliver experiences that resonate deeply and stand the test of time.
              </p>
              <div className="one-divider" ref={heroDividerRef}></div>
              <div className="one-socials">
                {["FACEBOOK", "INSTAGRAM", "LINKEDIN", "GITHUB"].map((social, i) => (
                  <a
                    key={social}
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    ref={(el) => (heroSocialsRef.current[i] = el)}
                  >
                    <SocialIcon name={social} />
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {FEATURE_SECTIONS.map((item, index) => (
          <section
            key={item.className}
            className={`${item.className} mag-slide ${textLoading ? "is-loading-text" : "is-text-loaded"}`}
            ref={(el) => (sectionsRef.current[index + 1] = el)}
          >
            {/* ── Solid color background with accent square + index badge ── */}
            <div className="mag-slide-inner">
              <div className="mag-pattern-block">
                {item.image && (
                  <>
                    {/* Full-bleed background image — unchanged */}
                    <img
                      src={item.image}
                      alt=""
                      className="mag-pattern-thumb mag-pattern-thumb--full"
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                    />

                    {/* Full-block pixel layer — dissolves to reveal the live site when the slide opens */}
                    <MagPixelThumb image={item.image} title={item.title} />
                  </>
                )}
                {item.slides?.length > 0 && (
                  <ImageSlideshow images={item.slides} interval={3000} />
                )}
                {item.liveUrl && (
                  <div
                    className="mag-live-frame-wrap"
                    ref={(el) => (liveFrameWrapRefs.current[index] = el)}
                  >
                    <iframe
                      className="mag-live-frame"
                      src={item.liveUrl}
                      title={`${item.title} Live Preview`}
                      loading="lazy"
                      allow="fullscreen"
                      sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                    />
                  </div>
                )}
              </div>
              <span className="mag-index">0{index + 1}</span>
            </div>

            {/* ── Magazine Footer Bar ── */}
            <div className={`mag-footer mag-footer-${index + 1}`}>
              <div className="mag-footer-header">
                <div className="mag-footer-meta">
                  <span className="mag-year-pill">{item.year || "2025"}</span>
                  <span className="mag-category">{item.category}</span>
                </div>
                <span className="mag-role">{item.role}</span>
              </div>

              <div className="mag-footer-main-row">
                <div className="mag-footer-title-col">
                  <h1 className="mag-title">{item.title}</h1>
                </div>

                <div className="mag-footer-desc-col">
                  <p className="mag-desc">{item.description}</p>
                </div>
              </div>

              <div className="mag-footer-bottom-row">
                {item.languageStats?.length ? (
                  <div className="mag-footer-tags">
                    {item.languageStats.map((lang) => (
                      <span key={lang.name} className="mag-lang-tag">
                        <span
                          className="mag-lang-tag-dot"
                          style={{ backgroundColor: lang.color }}
                        ></span>
                        {lang.name} {lang.percent ? `${lang.percent.toFixed(0)}%` : ""}
                      </span>
                    ))}
                  </div>
                ) : null}

                <div className="mag-footer-actions">
                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mag-action-btn primary"
                    >
                      Live Demo
                      <ArrowUpRight size={16} strokeWidth={2.1} aria-hidden="true" />
                    </a>
                  )}
                  {item.githubUrl && (
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mag-action-btn secondary"
                    >
                      GitHub
                      <ArrowUpRight size={16} strokeWidth={2.1} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* Projects Section */}
        <div ref={projectsSectionRef} className="projects-section">
          <div ref={leftColumnRef} className="projects-left-column">
            <div className="image-stack-wrapper">
              <div ref={imageStackRef} className="image-stack">
                <div ref={section6SlotRef} className="section6-slot">
                  <Link
                    href="/projects/anomaly-tracker"
                    className="proj-card"
                  >
                    <img
                      className="proj-card__img"
                      src="https://picsum.photos/seed/anomaly-tracker/1200/700"
                      alt="Anomaly Tracker"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="proj-card__overlay" />
                    <div className="proj-card__meta-top">
                      <span className="proj-card__category">SYSTEM PROJECT</span>
                      <span className="proj-card__year">2025</span>
                    </div>
                    <h3 className="proj-card__title">Anomaly Tracker</h3>
                    <div className="proj-card__arrow">
                      <ArrowUpRight size={22} strokeWidth={2.1} aria-hidden="true" />
                    </div>
                  </Link>
                </div>
                {PROJECTS.map((project, i) => (
                  <Link
                    key={project.title}
                    href={`/projects/${project.slug}`}
                    ref={(el) => (stackedImagesRef.current[i] = el)}
                    className="proj-card"
                  >
                    {/* Image revealed on hover */}
                    <img
                      className="proj-card__img"
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                    />
                    {/* Dark overlay on hover */}
                    <div className="proj-card__overlay" />
                    {/* Top meta row: category + year */}
                    <div className="proj-card__meta-top">
                      <span className="proj-card__category">{project.category}</span>
                      <span className="proj-card__year">{project.year}</span>
                    </div>
                    {/* Title bottom-left */}
                    <h3 className="proj-card__title">{project.title}</h3>
                    {/* Arrow circle bottom-right */}
                    <div className="proj-card__arrow">
                      <ArrowUpRight size={22} strokeWidth={2.1} aria-hidden="true" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="projects-right-column">
            <div className="projects-header">
              <span className="projects-label">Selected Work</span>
              <h1>PROJECTS</h1>
            </div>
            <div className="services-list">
              {SERVICES.map((service) => (
                <div key={service.number} className="service-item">
                  <span className="service-number">{service.number}</span>
                  <span className="service-title">{service.title}</span>
                </div>
              ))}
            </div>
            <div className="projects-description">
              <p>
                We craft digital experiences that blend aesthetics with
                functionality, creating meaningful connections between brands
                and their audiences.
              </p>
            </div>
          </div>
        </div>

        <div ref={aboutSectionRef} className="about-section">
          <div ref={aboutScrollRef} className="about-scroll">
            <div className="about-inner">
              <div className="about-image-col">
                <div className="about-image-wrapper about-animate">
                  <img src="/img 4.png" alt="Portrait" loading="lazy" decoding="async" />
                  <div className="about-image-badge about-animate">
                    <span>Available for work</span>
                  </div>
                </div>
              </div>

              <div className="about-content-col">
                <span className="about-label about-animate">About Me</span>
                <h1 className="about-heading about-animate">
                  Creative<br />Developer
                </h1>
                <p className="about-bio about-animate">
                  I&apos;m a multidisciplinary designer and developer based in
                  Tokyo, crafting thoughtful digital experiences at the
                  intersection of design, code, and motion. I believe in the
                  quiet power of restraint - where every pixel, every
                  interaction, serves a purpose.
                </p>
                <div className="about-stats about-animate">
                  {STATS.map((stat) => (
                    <div key={stat.label} className="about-stat">
                      <span className="about-stat-value">{stat.value}</span>
                      <span className="about-stat-label">{stat.label}</span>
                    </div>
                  ))}
                </div>
                <div className="about-skills about-animate">
                  {SKILLS.map((skill) => (
                    <span key={skill} className="about-skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="about-timeline">
              <div className="timeline-inner">
                <div className="timeline-header">
                  <span className="timeline-label">Journey</span>
                  <h2>Events and Trainings</h2>
                </div>

                <div className="timeline-gallery">
                  <div className="timeline-gallery-main">
                    <img src="/img 2.jpg" alt="Team collaboration moment" loading="lazy" decoding="async" />
                  </div>
                  <div className="timeline-gallery-side">
                    <img src="/img 3.png" alt="Group event photo" loading="lazy" decoding="async" />
                    <div className="timeline-gallery-cert">
                      <div className="about-cta timeline-cta">
                        <span className="about-cta-text">Let&apos;s work together</span>
                        <span className="about-cta-arrow">&#8599;</span>
                      </div>
                      <img src="/img 4.png" alt="Certificates and achievements wall" loading="lazy" decoding="async" />
                    </div>
                  </div>
                </div>

                <div className="timeline-list">
                  {TIMELINE_EVENTS.map((item, i) => (
                    <article key={`${item.year}-${item.title}-${i}`} className="timeline-item">
                      <span className="timeline-year">{item.year}</span>
                      <div className="timeline-dot" aria-hidden="true"></div>
                      <div className="timeline-content">
                        <span className="timeline-type">{item.type}</span>
                        <h3>{item.title}</h3>
                        <p>{item.details}</p>
                      </div>
                      <div className="timeline-media">
                        <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer
        ref={footerRef}
        style={{
          height: "50vh",
          width: "100%",
          backgroundColor: "#0a0a0a",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderTop: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <p>(c) 2024 by Jae. All rights reserved.</p>
      </footer>
    </main>
  );
}
