import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import RotatingText from "../ui/RotatingText";
import ShapeGrid from "../ui/ShapeGrid";
import ThemeToggle from "../ui/ThemeToggle";
import HelixRibbonHero from "../ui/helix-ribbon-hero";
import AboutServicesSection from "./AboutServicesSection";
import LanyardBadge from "../ui/lanyard-badge";

import {
  ALL_PROJECTS,
  FEATURE_SECTIONS,
  MENU_LOCATION,
  MENU_PAGES,
  MENU_SOCIALS,
  MENU_TITLE,
} from "./constants";

const HELIX_PROJECTS = ALL_PROJECTS.map((project) => ({
  src: project.image,
  title: project.title,
  category: project.category,
  year: project.year,
  href: `/projects/${project.slug}`,
}));

const NAV_BRAND = "ALLENS SPACE";
const NAV_PILL_LINKS = ["Home", "Projects", "Expertise", "About", "Events", "Contact"];
const NAV_LINKS = {
  Home: "/",
  Projects: "/projects",
  Expertise: "/expertise",
  About: "/about",
  Events: "/events",
  Contact: "/contact",
};
const MENU_LINKS = {
  Home: "/",
  Projects: "/projects",
  Expertise: "/expertise",
  About: "/about",
  Events: "/events",
  Contact: "/contact",
};

// Auto-cycling image slideshow for slides with a `slides` array (only runs when parent slide is active)
function ImageSlideshow({ images, interval = 3000 }) {
  const hostRef = useRef(null);
  const [current, setCurrent] = useState(0);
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

  useEffect(() => {
    if (!images?.length || !isActive) return undefined;
    const timer = setInterval(() => {
      if (!document.hidden) {
        setCurrent((c) => (c + 1) % images.length);
      }
    }, interval);
    return () => clearInterval(timer);
  }, [images, interval, isActive]);

  useEffect(() => {
    if (!images?.length || !isActive) return;
    const nextSrc = images[(current + 1) % images.length];
    if (nextSrc) {
      const img = new window.Image();
      img.src = nextSrc;
    }
  }, [images, current, isActive]);

  if (!images?.length) return null;

  return (
    <div ref={hostRef} className="mag-slideshow">
      <img
        src={images[current]}
        alt=""
        className="mag-slideshow-img mag-slideshow-img--visible"
        aria-hidden="true"
        loading="lazy"
        decoding="async"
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

const subscribeTheme = (callback) => {
  if (typeof window === "undefined") return () => {};
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
};
const getDarkSnapshot = () =>
  typeof document !== "undefined" &&
  document.documentElement.classList.contains("dark");
const getDarkServerSnapshot = () => false;

export default function PortfolioView({ refs, handleMenuToggle }) {
  const [textLoading] = useState(false);
  const [projectsActive, setProjectsActive] = useState(false);
  const isDark = useSyncExternalStore(subscribeTheme, getDarkSnapshot, getDarkServerSnapshot);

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
    heroParagraphRef,
    heroDividerRef,
    heroSocialsRef,
    projectsSectionRef,
    helixScrollRef,
    pagesDeckRef,
    pagesScrollRef,
  } = refs;

  useEffect(() => {
    const el = projectsSectionRef?.current;
    if (!el) return undefined;
    const sync = () => setProjectsActive(el.classList.contains("is-projects-active"));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(el, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, [projectsSectionRef]);

  return (
    <main ref={containerRef}>
      <div ref={navLogoTargetRef} className="mn-nav_logo_target" aria-hidden="true"></div>
      <span ref={navBrandTextRef} className="mn-nav_brand" style={{ display: "none" }}></span>

      <div className="mn-nav">
        <div ref={navLogoRef} className="mn-nav_logo" aria-hidden="true"></div>
        <div ref={navPillRef} className="mn-nav_pill">
          <div className="mn-nav_pill_links" ref={navPillLinksRef}>
            {NAV_PILL_LINKS.map((page, i) => (
              NAV_LINKS[page] ? (
                <Link
                  key={page}
                  href={NAV_LINKS[page]}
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
                    {MENU_LINKS[page] ? (
                      <Link
                        href={MENU_LINKS[page]}
                        onClick={handleMenuToggle}
                        style={{ color: "inherit", textDecoration: "none" }}
                      >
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
              <ThemeToggle showLabel className="theme-toggle-btn--menu" />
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
                lineColor={isDark ? "rgba(248, 250, 252, 0.08)" : "rgba(15, 23, 42, 0.08)"}
                hoverColor={isDark ? "#f8fafc" : "#0f172a"}
                hoverFillColor="#aff33e"
                fillOpacity={0.18}
                cellSize={40}
                speed={0.5}
                tiltX={0}
                tiltY={0}
                rainbow={false}
              />
            </div>

            <div className="hero-lanyard">
              <LanyardBadge
                cardWidth={160}
                height="100%"
                flipButton={false}
                title="ALLENS SPACE"
                subtitle="Portfolio · 2026"
                name="Allen"
                role="Designer & Developer"
                strapText="allens space"
                strapLabel="PORTFOLIO 2026"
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

            {/* ── Hero Content ── */}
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
                    />
                  </span>
                </span>
              </h1>

              <p ref={heroParagraphRef}>
                Hi, I&apos;m{" "}
                <em>Allen</em>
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
                    <img
                      src={item.image}
                      alt=""
                      className="mag-pattern-thumb mag-pattern-thumb--full"
                      aria-hidden="true"
                      loading="eager"
                      decoding="async"
                    />
                    <img
                      src={item.image}
                      alt={`${item.title} thumbnail`}
                      className="mag-pattern-thumb mag-pattern-thumb--closed"
                      loading="eager"
                      fetchPriority={index === 0 ? "high" : "auto"}
                      decoding="async"
                    />
                  </>
                )}
                {item.slides?.length > 0 && !item.usePlaceholder ? (
                  <ImageSlideshow images={item.slides} interval={3000} />
                ) : (
                  <div className="mag-screenshot-placeholder">
                    <div className="mag-screenshot-placeholder-inner">
                      <span className="mag-screenshot-placeholder-badge">SCREENSHOT PLACEHOLDER</span>
                      <p className="mag-screenshot-placeholder-title">{item.title}</p>
                      <span className="mag-screenshot-placeholder-hint">
                        Add screenshots via <code>slides</code> in constants.js
                      </span>
                    </div>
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

        {/* Projects Section — Helix Ribbon */}
        <div ref={projectsSectionRef} className="projects-section">
          <div ref={helixScrollRef} className="projects-helix-scroll">
            <HelixRibbonHero
              greeting="From Vision"
              name="to Reality"
              portrait="/profile-placeholder.svg"
              portraitAlt="Profile photo placeholder"
              projects={HELIX_PROJECTS}
              count={`( ${HELIX_PROJECTS.length} projects )`}
              bio="A complete archive of digital experiences, products, systems and experiments - from tourism platforms and real estate sites to full-scale management systems."
              scrollHint="Scroll to explore"
              background="var(--background)"
              foreground="var(--foreground)"
              active={projectsActive}
              showNav={false}
              className="hrh-title-case"
            />
          </div>

          {/* 9-band horizontal shutter wipe transition into About Us */}
          <div className="about-shutter-overlay" aria-hidden="true">
            {Array.from({ length: 9 }, (_, idx) => (
              <div
                key={idx}
                className="about-shutter-band"
                style={{
                  top: `${(idx * 100) / 9}%`,
                  height: "calc(100% / 9 + 0.5px)",
                }}
              />
            ))}
          </div>

          {/* Connected scroll: About Us + Capabilities + Services */}
          <div ref={pagesDeckRef} className="connected-pages">
            <div ref={pagesScrollRef} className="connected-pages__scroll">
              <AboutServicesSection />
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
