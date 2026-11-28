"use client";

import { useRef } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  CLIP_PATH,
  FEATURE_SECTIONS,
  MENU_LOCATION,
  MENU_PAGES,
  MENU_SOCIALS,
  MENU_TITLE,
} from "../../../components/portfolio/constants";

gsap.registerPlugin(useGSAP);

// Map FEATURE_SECTIONS and additional PROJECTS to slug-keyed lookup
const slugMap = {
  taal: FEATURE_SECTIONS[0],
  "jewellz-realty": FEATURE_SECTIONS[1],
  "anomaly-tracker": FEATURE_SECTIONS[2],
  "project-delta": {
    title: "Project Delta",
    category: "CREATIVE DIRECTION",
    year: "2024",
    role: "CREATIVE DIRECTOR & DESIGNER",
    image: "https://picsum.photos/seed/project-delta/1200/700",
    description:
      "A creative direction and visual identity concept exploring bold typography, kinetic grid systems, and editorial layouts for a modern digital publication.",
  },
  "project-epsilon": {
    title: "Project Epsilon",
    category: "MOTION DESIGN",
    year: "2024",
    role: "MOTION DESIGNER & DEVELOPER",
    image: "https://picsum.photos/seed/project-epsilon/1200/700",
    description:
      "An interactive motion design showcase combining WebGL shaders, GSAP scroll choreography, and fluid micro-interactions.",
  },
  "project-zeta": {
    title: "Project Zeta",
    category: "DIGITAL CRAFT",
    year: "2024",
    role: "FULL-STACK CREATIVE DEVELOPER",
    image: "https://picsum.photos/seed/project-zeta/1200/700",
    description:
      "A digital craft exploration focused on spatial interfaces, momentum-driven navigation, and clean Swiss typographic hierarchy.",
  },
};

function DetailHamburgerNav() {
  const scopeRef = useRef(null);
  const menuRef = useRef(null);
  const hamburgerRef = useRef(null);
  const menuPagesRef = useRef([]);
  const menuInfoRef = useRef([]);
  const menuTitleRef = useRef([]);
  const menuMediaRef = useRef(null);
  const tlMenuRef = useRef(null);
  const isMenuOpen = useRef(false);

  useGSAP(
    () => {
      const menuEl = menuRef.current;
      const pages = menuPagesRef.current.filter(Boolean);
      const info = menuInfoRef.current.filter(Boolean);
      const titles = menuTitleRef.current.filter(Boolean);
      const media = menuMediaRef.current;
      if (!menuEl || pages.length === 0) return;

      gsap.set(menuEl, { pointerEvents: "none", clipPath: CLIP_PATH.bottom });
      gsap.set(pages, { yPercent: 200, autoAlpha: 0 });
      gsap.set(info, { yPercent: 100, autoAlpha: 0 });
      gsap.set(titles, { yPercent: 100, rotateY: 20, scale: 0.2 });
      gsap.set(media, { clipPath: CLIP_PATH.top });

      const tl = gsap.timeline({
        paused: true,
        defaults: { duration: 1.6, ease: "expo.inOut" },
      });

      tl.to(pages, { yPercent: 0, autoAlpha: 1, stagger: 0.032 }, 0.24)
        .to(info, { yPercent: 0, autoAlpha: 1, stagger: 0.032 }, 0.24)
        .to(titles, { yPercent: 0, rotateY: 0, scale: 1, stagger: 0.032 }, 0)
        .to(media, { clipPath: CLIP_PATH.init }, 0);

      tlMenuRef.current = tl;
    },
    { scope: scopeRef }
  );

  const handleMenuToggle = () => {
    if (!tlMenuRef.current) return;
    const menuEl = menuRef.current;
    const lines = hamburgerRef.current?.querySelectorAll(".hamburger-line");

    if (!isMenuOpen.current) {
      gsap.to(menuEl, {
        duration: 1.2,
        pointerEvents: "auto",
        clipPath: CLIP_PATH.init,
        ease: "expo.inOut",
      });
      if (lines && lines.length === 3) {
        gsap.to(lines[0], { rotation: 45, y: 6, transformOrigin: "center center", duration: 0.4, ease: "power2.inOut" });
        gsap.to(lines[1], { opacity: 0, duration: 0.25, ease: "power2.in" });
        gsap.to(lines[2], { rotation: -45, y: -6, transformOrigin: "center center", duration: 0.4, ease: "power2.inOut" });
      }
      tlMenuRef.current.play();
    } else {
      gsap.to(menuEl, {
        duration: 0.8,
        clipPath: CLIP_PATH.top,
        ease: "expo.inOut",
        onComplete: () => {
          gsap.set(menuEl, { pointerEvents: "none", clipPath: CLIP_PATH.bottom });
        },
      });
      if (lines && lines.length === 3) {
        gsap.to(lines[0], { rotation: 0, y: 0, transformOrigin: "center center", duration: 0.4, ease: "power2.inOut" });
        gsap.to(lines[1], { opacity: 1, duration: 0.25, ease: "power2.out" });
        gsap.to(lines[2], { rotation: 0, y: 0, transformOrigin: "center center", duration: 0.4, ease: "power2.inOut" });
      }
      tlMenuRef.current.reverse(2);
    }
    isMenuOpen.current = !isMenuOpen.current;
  };

  return (
    <div ref={scopeRef}>
      <div className="mn-nav">
        <div
          className="mn-nav_pill"
          style={{
            marginLeft: "0px",
            width: "40px",
            height: "40px",
            padding: 0,
            justifyContent: "center",
          }}
        >
          <div
            className="mn-nav_menu_button"
            onClick={handleMenuToggle}
            style={{
              opacity: 1,
              visibility: "visible",
              pointerEvents: "auto",
              padding: 0,
              marginLeft: 0,
              gap: 0,
            }}
          >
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
                      <Link href="/" style={{ color: "#fff", textDecoration: "none" }}>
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
              <img src="/img 5.png" alt="" loading="lazy" decoding="async" />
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
    </div>
  );
}

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = slugMap[slug];

  if (!project) {
    return (
      <main className="proj-detail-wrapper">
        <DetailHamburgerNav />
        <div className="proj-detail-not-found">
          <h1>Project not found</h1>
        </div>
      </main>
    );
  }

  return (
    <main className="proj-detail-wrapper">
      <DetailHamburgerNav />

      {/* Hero image */}
      <div className="proj-detail-hero">
        <img src={project.image} alt={project.title} className="proj-detail-hero__img" />
        <div className="proj-detail-hero__overlay" />
        <div className="proj-detail-hero__meta">
          <span className="proj-detail-category">{project.category}</span>
          <span className="proj-detail-year">{project.year}</span>
        </div>
        <h1 className="proj-detail-title">{project.title}</h1>
      </div>

      {/* Content */}
      <div className="proj-detail-content">
        {/* Info grid */}
        <div className="proj-detail-info">
          <div className="proj-detail-info__item">
            <span className="proj-detail-info__label">Role</span>
            <span className="proj-detail-info__value">{project.role}</span>
          </div>
          <div className="proj-detail-info__item">
            <span className="proj-detail-info__label">Year</span>
            <span className="proj-detail-info__value">{project.year}</span>
          </div>
          <div className="proj-detail-info__item">
            <span className="proj-detail-info__label">Category</span>
            <span className="proj-detail-info__value">{project.category}</span>
          </div>
        </div>

        {/* Description */}
        <p className="proj-detail-desc">{project.description}</p>

        {/* Language stats */}
        {project.languageStats && (
          <div className="proj-detail-langs">
            <span className="proj-detail-langs__label">Stack</span>
            <div className="proj-detail-langs__bar">
              {project.languageStats.map((lang) => (
                <div
                  key={lang.name}
                  className="proj-detail-langs__segment"
                  style={{ width: `${lang.percent}%`, background: lang.color }}
                  title={`${lang.name} ${lang.percent}%`}
                />
              ))}
            </div>
            <div className="proj-detail-langs__legend">
              {project.languageStats.map((lang) => (
                <span key={lang.name} className="proj-detail-langs__legend-item">
                  <span className="proj-detail-langs__dot" style={{ background: lang.color }} />
                  {lang.name} <em>{lang.percent}%</em>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Slides (Anomaly Tracker) */}
        {project.slides && (
          <div className="proj-detail-slides">
            {project.slides.map((src, i) => (
              <img key={i} src={src} alt={`${project.title} screenshot ${i + 1}`} className="proj-detail-slide" loading="lazy" decoding="async" />
            ))}
          </div>
        )}

        {/* CTA Links */}
        <div className="proj-detail-ctas">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="proj-detail-cta proj-detail-cta--primary">
              View Live
              <ArrowUpRight size={16} strokeWidth={2.1} aria-hidden="true" />
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="proj-detail-cta proj-detail-cta--secondary">
              GitHub
              <ArrowUpRight size={16} strokeWidth={2.1} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </main>
  );
}
