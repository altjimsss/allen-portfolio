"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { Observer } from "gsap/Observer";
import { useGSAP } from "@gsap/react";
import PortfolioView from "../components/portfolio/PortfolioView";
import {
  CLIP_PATH,
  PEEK_AMOUNT,
  PROJECTS,
  SLIDE_DURATION,
  SLIDE_EASE,
  STAR_COLORS,
} from "../components/portfolio/constants";

gsap.registerPlugin(Observer);

export default function Page() {
  const router = useRouter();
  const containerRef = useRef(null);
  const navLogoRef = useRef(null);
  const navLogoTargetRef = useRef(null);
  const navBrandTextRef = useRef(null);
  const navPillRef = useRef(null);
  const navPillLinksRef = useRef(null);
  const navPillLinkRefs = useRef([]);
  const wrapperRef = useRef(null);
  const sectionsRef = useRef([]);
  const projectsSectionRef = useRef(null);
  const helixScrollRef = useRef(null);
  const pagesDeckRef = useRef(null);
  const pagesScrollRef = useRef(null);

  const menuRef = useRef(null);
  const menuPagesRef = useRef([]);
  const menuInfoRef = useRef([]);
  const menuTitleRef = useRef([]);
  const menuMediaRef = useRef(null);
  const menuButtonRef = useRef(null);
  const menuButtonTextRef = useRef(null);
  const hamburgerRef = useRef(null);
  const tlMenuRef = useRef(null);
  const isMenuOpen = useRef(false);

  const currentIndex = useRef(0);
  const animating = useRef(false);
  const phase = useRef("horizontal");
  const scrollProgress = useRef(0);


  /* â”€â”€ Hero animation refs â”€â”€ */
  const heroLinesRef = useRef([]);
  const heroParagraphRef = useRef(null);
  const heroDividerRef = useRef(null);
  const heroSocialsRef = useRef([]);

  useEffect(() => {
    const handleRejection = (event) => {
      if (!event.reason) {
        event.preventDefault();
      }
    };
    window.addEventListener("unhandledrejection", handleRejection);
    return () => window.removeEventListener("unhandledrejection", handleRejection);
  }, []);

  const handleMenuToggle = () => {
    if (!tlMenuRef.current) return;
    const menuEl = menuRef.current;
    const textEl = menuButtonTextRef.current;

    const lines = hamburgerRef.current?.querySelectorAll(".hamburger-line");

    if (!isMenuOpen.current) {
      gsap.to(menuEl, {
        duration: 1.2,
        pointerEvents: "auto",
        clipPath: CLIP_PATH.init,
        ease: "expo.inOut",
      });
      // Animate hamburger â†’ X
      if (lines && lines.length === 3) {
        gsap.to(lines[0], {
          rotation: 45,
          y: 6,
          transformOrigin: "center center",
          duration: 0.4,
          ease: "power2.inOut",
        });
        gsap.to(lines[1], {
          opacity: 0,
          duration: 0.25,
          ease: "power2.in",
        });
        gsap.to(lines[2], {
          rotation: -45,
          y: -6,
          transformOrigin: "center center",
          duration: 0.4,
          ease: "power2.inOut",
        });
      }
      if (textEl) textEl.textContent = "Close";
      tlMenuRef.current.play();
    } else {
      gsap.to(menuEl, {
        duration: 0.8,
        clipPath: CLIP_PATH.top,
        ease: "expo.inOut",
        onComplete: () => {
          gsap.set(menuEl, {
            pointerEvents: "none",
            clipPath: CLIP_PATH.bottom,
          });
        },
      });
      // Animate X â†’ hamburger
      if (lines && lines.length === 3) {
        gsap.to(lines[0], {
          rotation: 0,
          y: 0,
          transformOrigin: "center center",
          duration: 0.4,
          ease: "power2.inOut",
        });
        gsap.to(lines[1], {
          opacity: 1,
          duration: 0.25,
          ease: "power2.out",
        });
        gsap.to(lines[2], {
          rotation: 0,
          y: 0,
          transformOrigin: "center center",
          duration: 0.4,
          ease: "power2.inOut",
        });
      }
      if (textEl) textEl.textContent = "Menu";
      tlMenuRef.current.reverse(2);
    }
    isMenuOpen.current = !isMenuOpen.current;
  };

  /* â”€â”€ Menu animation â”€â”€ */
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
    { scope: containerRef }
  );

  /* â”€â”€ Hero / Section 1 text animation + star â”€â”€ */
  useGSAP(
    () => {
      const lines = heroLinesRef.current.filter(Boolean);
      const paragraph = heroParagraphRef.current;
      const divider = heroDividerRef.current;
      const socials = heroSocialsRef.current.filter(Boolean);
      const startSlide = Number.parseInt(
        new URLSearchParams(window.location.search).get("slide") || "0",
        10
      );
      if (Number.isFinite(startSlide) && startSlide > 0) {
        return;
      }
      if (!lines.length) return;

      /* â”€â”€ Initial states (keep hero text & paragraph visible for fast FCP/LCP) â”€â”€ */
      gsap.set(lines, { yPercent: 18 });
      gsap.set(paragraph, { y: 12 });
      gsap.set(divider, { scaleX: 0, transformOrigin: "left center" });
      gsap.set(socials, { y: 12 });

      /* â”€â”€ Main intro timeline â”€â”€ */
      const tl = gsap.timeline({
        delay: 0.05,
        defaults: { ease: "power3.out" },
      });

      tl.to(lines, {
        yPercent: 0,
        duration: 0.65,
        stagger: 0.06,
      });

      tl.to(
        paragraph,
        { y: 0, duration: 0.5 },
        "-=0.4"
      );

      tl.to(
        divider,
        { scaleX: 1, duration: 0.5, ease: "power3.inOut" },
        "-=0.35"
      );

      tl.to(
        socials,
        {
          y: 0,
          duration: 0.4,
          stagger: 0.05,
        },
        "-=0.35"
      );

      const isReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const allowAmbientLoops = !isReducedMotion;

      return () => {};
    },
    { scope: containerRef }
  );

  /* â”€â”€ Main horizontal / scroll logic â”€â”€ */
  useGSAP(
    () => {
      if (
        !wrapperRef.current ||
        !projectsSectionRef.current ||
        !helixScrollRef.current ||
        !pagesDeckRef.current ||
        !pagesScrollRef.current
      )
        return;

      const sections = sectionsRef.current.filter(Boolean);
      const numSections = sections.length;
      const projectsSection = projectsSectionRef.current;
      const helixScroll = helixScrollRef.current;
      const pagesDeck = pagesDeckRef.current;
      const pagesScroll = pagesScrollRef.current;
      const navLogo = navLogoRef.current;
      const navLogoTarget = navLogoTargetRef.current;
      const navBrandText = navBrandTextRef.current;
      const lastSection = sections[numSections - 1];

      const getMaxScroll = () =>
        Math.max(0, helixScroll.scrollHeight - helixScroll.clientHeight);

      // Detect if user directly loaded ?view=projects or ?slide=3
      const searchParams = new URLSearchParams(window.location.search);
      const isDirectProjects = searchParams.get("view") === "projects" || searchParams.get("projects") === "1";
      const startSlideParam = searchParams.get("slide");
      const parsedStart = startSlideParam !== null ? parseInt(startSlideParam, 10) : 0;
      const initialIndex = !isNaN(parsedStart) && parsedStart >= 0 && parsedStart < numSections ? parsedStart : (isDirectProjects ? numSections - 1 : 0);
      currentIndex.current = initialIndex;

      let targetScroll = 0;
      let currentScroll = 0;
      let scrollVelocity = 0;

      const getPeekAmount = () => {
        const isMobileLikeViewport = window.innerWidth <= 1100;
        const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
        if (isMobileLikeViewport || isCoarsePointer) {
          const visiblePx = Math.max(52, Math.min(74, window.innerWidth * 0.14));
          const mobilePeek = 100 - (visiblePx / window.innerWidth) * 100;
          return Math.max(78, Math.min(92, mobilePeek));
        }
        return PEEK_AMOUNT;
      };

      const getSectionXPercent = (sectionIdx, activeIdx) => {
        // Right-peek sizes when Blue is active: Pink=13vw (80â†’93), Green=7vw (93â†’100)
        // Left-peek sizes mirror this symmetrically:
        //   Blue left peek  = 7vw  (same as Green right-peek when Blue active)
        //   Pink left peek  = 13vw (same as Pink right-peek when Blue active)
        // Green right-peek when Pink active = 13vw (87â†’100) â€” same as Pink when Blue active

        // Section 0 (Hero): active â†’ 0, otherwise off-screen left (-57% matches the 57vw container width and slide 1's starting position)
        if (sectionIdx === 0) return activeIdx === 0 ? 0 : -57;

        // Hero active: all slides peek as thin strips on the RIGHT
        if (activeIdx === 0) {
          if (sectionIdx === 1) return 57;  // blue peek right (57%â†’80%)
          if (sectionIdx === 2) return 80;  // pink peek right (80%â†’93%, 13vw)
          if (sectionIdx === 3) return 93;  // green peek right (93%â†’100%, 7vw)
        }

        // Blue active: Blue fills 0â†’80%, pink=13vw, green=7vw right peeks
        if (activeIdx === 1) {
          if (sectionIdx === 1) return 0;   // blue active
          if (sectionIdx === 2) return 80;  // pink peek right (13vw: 80â†’93)
          if (sectionIdx === 3) return 93;  // green peek right (7vw: 93â†’100)
        }

        // Pink active: Blue peeks LEFT 7vw (0â†’7%), Pink fills 7â†’87%, Green peeks right 13vw (87â†’100)
        if (activeIdx === 2) {
          if (sectionIdx === 1) return 0;   // blue left peek (7vw: 0â†’7%)
          if (sectionIdx === 2) return 7;   // pink active, starts at 7%
          if (sectionIdx === 3) return 87;  // green right peek (13vw: 87â†’100%) â† matches Pink when Blue active
        }

        // Green active: Blue=7vw left, Pink=13vw left, Green fills 20â†’100%
        if (activeIdx === 3) {
          if (sectionIdx === 1) return 0;   // blue left peek (7vw: 0â†’7%)
          if (sectionIdx === 2) return 7;   // pink left peek (13vw: 7â†’20%)
          if (sectionIdx === 3) return 20;  // green active, starts at 20%
        }

        return 100;
      };

      const getIndexRight = (sectionIdx, activeIdx) => {
        const sectionStart = getSectionXPercent(sectionIdx, activeIdx);
        const nextSectionStart = sectionIdx < numSections - 1
          ? getSectionXPercent(sectionIdx + 1, activeIdx)
          : 100;
        const rightOffset = 100 + sectionStart - nextSectionStart + 1.5;
        return `${Math.max(1.5, rightOffset)}vw`;
      };

      const DISTANCE_BLOCKS = [
        { top: "0%", height: "64.2%" },
        { top: "64.2%", height: "15.3%" },
        { top: "79.5%", height: "10.1%" },
      ];

      const HERO_RESTING = [
        { top: "37.6%", height: "26.6%" },
        { top: "64.2%", height: "15.3%" },
        { top: "79.5%", height: "10.1%" },
      ];

      sections.forEach((section, i) => {
        gsap.set(section, {
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: i + 1,
          xPercent: getSectionXPercent(i, initialIndex),
        });
        const indexBadge = section.querySelector(".mag-index");
        if (indexBadge) {
          gsap.set(indexBadge, { right: getIndexRight(i, initialIndex) });
        }
        const block = section.querySelector(".mag-pattern-block");
        if (block && i > 0) {
          let blockPos;
          if (initialIndex === 0) {
            blockPos = HERO_RESTING[i - 1];
          } else {
            const distance = Math.min(Math.abs(i - initialIndex), 2);
            blockPos = DISTANCE_BLOCKS[distance];
          }
          if (blockPos) {
            gsap.set(block, { top: blockPos.top, height: blockPos.height });
          }
        }
      });
      const animateSlideFooterIn = (sectionEl) => {
        const slideFooter = sectionEl?.querySelector(".mag-footer");
        if (!slideFooter) return;
        const rows = slideFooter.querySelectorAll(
          ".mag-footer-header, .mag-footer-main-row, .mag-footer-bottom-row"
        );
        gsap.killTweensOf([slideFooter, ...rows]);
        gsap.set(slideFooter, { opacity: 1, visibility: "visible", pointerEvents: "auto" });
        gsap.fromTo(
          rows,
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.08, ease: "power3.out" }
        );
      };

      const hideSlideFooter = (sectionEl) => {
        const slideFooter = sectionEl?.querySelector(".mag-footer");
        if (!slideFooter) return;
        const rows = slideFooter.querySelectorAll(
          ".mag-footer-header, .mag-footer-main-row, .mag-footer-bottom-row"
        );
        gsap.killTweensOf([slideFooter, ...rows]);
        gsap.set(slideFooter, { opacity: 0, visibility: "hidden", pointerEvents: "none" });
        gsap.set(rows, { opacity: 0, y: 22 });
      };

      if (initialIndex > 0) {
        sections[initialIndex].classList.add("is-active");
        animateSlideFooterIn(sections[initialIndex]);
      }
      gsap.set(lastSection, { transformOrigin: "top left" });

      if (isDirectProjects) {
        // Direct projects view: projects active and auto-scrolled by 1 so Card 1 is at top
        phase.current = "scrolling";
        gsap.set(lastSection, {
          opacity: 0,
          visibility: "hidden",
        });
        gsap.set(projectsSection, {
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: numSections + 5,
          opacity: 1,
          yPercent: 0,
          visibility: "visible",
        });
        helixScroll.scrollTop = 0;
        projectsSection.classList.add("is-projects-active");
      } else {
        projectsSection.classList.remove("is-projects-active");
        gsap.set(projectsSection, {
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 0,
          opacity: 0,
          yPercent: 100,
          visibility: "hidden",
        });
      }

      /* Connected pages deck (Expertise -> About -> Events -> Contact) */
      gsap.set(pagesDeck, { yPercent: 100, visibility: "hidden" });
      gsap.set(pagesScroll, { y: 0 });
      let pagesTarget = 0;
      let pagesCurrent = 0;
      let pagesVelocity = 0;
      let pagesSpringVel = 0;
      let bandTargets = [];
      let bandScales = [];
      let bandVelocities = [];
      let helixTargetT = 0;
      let helixCurrentT = 0;
      let svTargetT = 0;
      let svCurrentT = 0;
      let servicesBandTargets = [];
      let servicesBandScales = [];
      let pagesTopOverscroll = 0;
      let pagesOverscrollTimer = null;
      const getPagesMaxScroll = () =>
        Math.max(0, pagesScroll.scrollHeight - window.innerHeight);

      /* â”€â”€ Nav pill: init state â”€â”€ */
      const navPill = navPillRef.current;
      const navPillLinks = navPillLinksRef.current;
      const menuButton = menuButtonRef.current;
      const heroDivider = heroDividerRef.current;
      let navPillLinksWidth = 0;
      let navPillExpandedWidth = 0;
      let menuButtonWidth = 0;
      let centerOffset = 0;
      let pillCircleSize = 0;
      const menuButtonText = menuButtonTextRef.current;
      if (navPill && navPillLinks && menuButton) {
        // Measure the divider width for pill expanded width
        if (heroDivider) {
          navPillExpandedWidth = heroDivider.offsetWidth;
        }
        // Fallback
        if (navPillExpandedWidth <= 0) {
          const heroContainer = document.querySelector(".one .container");
          if (heroContainer) {
            const containerStyle = getComputedStyle(heroContainer);
            const padLeft = parseFloat(containerStyle.paddingLeft) || 0;
            const padRight = parseFloat(containerStyle.paddingRight) || 0;
            navPillExpandedWidth = heroContainer.offsetWidth - padLeft - padRight;
          }
        }
        if (navPillExpandedWidth <= 0) {
          navPillExpandedWidth = 600;
        }
        // Measure menu button outer width for collapsed state
        menuButtonWidth = menuButton.offsetWidth;
        // Calculate offset to center the pill in the nav (pill starts at left corner with flex-start)
        const navContainer = navPill.parentElement;
        if (navContainer) {
          const navStyle = getComputedStyle(navContainer);
          const navPadLeft = parseFloat(navStyle.paddingLeft) || 0;
          const navPadRight = parseFloat(navStyle.paddingRight) || 0;
          const navContentWidth = navContainer.offsetWidth - navPadLeft - navPadRight;
          centerOffset = Math.max(0, (navContentWidth - navPillExpandedWidth) / 2);
        }
        // Set links container to fill pill inner width for even spacing
        const pillPadLeft = parseFloat(getComputedStyle(navPill).paddingLeft) || 0;
        navPillLinksWidth = navPillExpandedWidth - pillPadLeft * 2;
        pillCircleSize = navPill.offsetHeight || 40;

        if (initialIndex === 0 && !isDirectProjects) {
          gsap.set(navPill, { marginLeft: centerOffset + "px", width: navPillExpandedWidth });
          gsap.set(navPillLinks, { x: 0, width: navPillLinksWidth, opacity: 1 });
          gsap.set(menuButton, { opacity: 0, pointerEvents: "none" });
        } else {
          gsap.set(navPill, {
            marginLeft: "0px",
            width: pillCircleSize,
            height: pillCircleSize,
            padding: 0,
            justifyContent: "center",
          });
          gsap.set(navPillLinks, {
            x: -navPillLinksWidth,
            opacity: 0,
            width: 0,
            minWidth: 0,
          });
          gsap.set(menuButton, {
            opacity: 1,
            visibility: "visible",
            pointerEvents: "auto",
            padding: 0,
            marginLeft: 0,
            gap: 0,
          });
          if (menuButtonText) {
            gsap.set(menuButtonText, {
              opacity: 0,
              width: 0,
              minWidth: 0,
              padding: 0,
              margin: 0,
            });
          }
        }
      }

      function enterProjects() {
        if (animating.current) return;
        animating.current = true;
        lastSection.classList.remove("is-active", "is-opening");
        hideSlideFooter(lastSection);

        helixScroll.scrollTop = 0;
        targetScroll = 0;
        currentScroll = 0;
        scrollVelocity = 0;
        topOverscroll = 0;
        bottomOverscroll = 0;

        gsap.set(projectsSection, {
          visibility: "visible",
          zIndex: numSections + 5,
          opacity: 1,
          yPercent: 100,
        });

        gsap.to(projectsSection, {
          yPercent: 0,
          duration: 0.85,
          ease: "power3.inOut",
          onComplete: () => {
            gsap.set(lastSection, { opacity: 0, visibility: "hidden" });
            phase.current = "scrolling";
            animating.current = false;
            projectsSection.classList.add("is-projects-active");
            window.history.pushState(null, "", "/projects");
          },
        });
      }

      function exitProjects() {
        if (animating.current) return;
        animating.current = true;
        scrollVelocity = 0;

        const targetXPercent = getSectionXPercent(numSections - 1, numSections - 1);
        lastSection.classList.add("is-opening");
        gsap.set(lastSection, {
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: numSections,
          xPercent: targetXPercent,
          opacity: 1,
          visibility: "visible",
        });

        gsap.to(projectsSection, {
          yPercent: 100,
          duration: 0.75,
          ease: "power3.inOut",
          onComplete: () => {
            projectsSection.classList.remove("is-projects-active");
            gsap.set(projectsSection, { visibility: "hidden", opacity: 0, zIndex: 0 });
            phase.current = "horizontal";
            currentIndex.current = numSections - 1;
            animating.current = false;
            lastSection.classList.remove("is-opening");
            lastSection.classList.add("is-active");
            animateSlideFooterIn(lastSection);
            window.history.pushState(null, "", "/?slide=3");
          },
        });
      }

      function updateAboutStatementChars(scrollY) {
        const chars = pagesScroll.querySelectorAll(".text-gradient-foreground");
        if (!chars.length) return;
        const servicesSection = pagesScroll.querySelector("#services");
        const transitionDist = window.innerHeight || 800;
        const aboutRevealEnd = servicesSection
          ? Math.max(1, servicesSection.offsetTop - transitionDist)
          : 420;
        const progress = Math.min(1, Math.max(0, scrollY / aboutRevealEnd));
        chars.forEach((el) => {
          const start = parseFloat(el.dataset.start || "0");
          const end = parseFloat(el.dataset.end || "1");
          const span = Math.max(0.0001, end - start);
          const op = Math.min(1, Math.max(0, (progress - start) / span));
          el.style.opacity = op.toFixed(3);
        });
      }

      function applyPagesTransitionAndScroll(scrollPos) {
        const transitionDist = window.innerHeight || 800;
        const shutterOverlay = projectsSection.querySelector(".about-shutter-overlay");
        const shutterBands = projectsSection.querySelectorAll(".about-shutter-band");
        const aboutInner = pagesScroll.querySelector(".zen-about-inner");
        const aboutSection = pagesScroll.querySelector("#about");
        const servicesSection = pagesScroll.querySelector("#services");
        const servicesOverlay = pagesScroll.querySelector(".services-shutter-overlay");
        const servicesBands = pagesScroll.querySelectorAll(".services-shutter-band");

        if (scrollPos < transitionDist) {
          const t = Math.min(1, Math.max(0, scrollPos / transitionDist));
          helixTargetT = t;
          svTargetT = 0;
          svCurrentT = 0;
          servicesBandTargets.fill(0);
          servicesBandScales.fill(0);
          if (aboutInner) aboutInner.style.filter = "none";
          if (aboutSection) gsap.set(aboutSection, { y: 0 });
          if (servicesOverlay) gsap.set(servicesOverlay, { visibility: "hidden", opacity: 0 });
          if (servicesBands.length) gsap.set(servicesBands, { "--services-reveal-radius": "0%" });
          if (servicesSection) gsap.set(servicesSection, { "--services-reveal-radius": "0%" });
          gsap.set(pagesDeck, { visibility: "visible", opacity: 1, yPercent: (1 - t) * 100 });
          gsap.set(pagesScroll, { y: 0 });
          updateAboutStatementChars(0);

          if (shutterOverlay && shutterBands.length) {
            gsap.set(shutterOverlay, {
              visibility: t > 0 ? "visible" : "hidden",
              opacity: 1,
              yPercent: -t * 100,
            });
            const totalBands = shutterBands.length;
            const staggerStep = totalBands > 1 ? 0.42 / (totalBands - 1) : 0;
            const bandDuration = 1 - staggerStep * (totalBands - 1);
            shutterBands.forEach((_, idx) => {
              const revIdx = totalBands - 1 - idx;
              const rawBandT = Math.min(1, Math.max(0, (t - revIdx * staggerStep) / bandDuration));
              bandTargets[idx] = Math.pow(rawBandT, 1.35);
            });
          }
        } else {
          helixTargetT = 1;
          gsap.set(pagesDeck, { visibility: "visible", opacity: 1, yPercent: 0 });
          if (shutterOverlay) {
            gsap.set(shutterOverlay, { visibility: "hidden", opacity: 0 });
          }
          bandTargets.fill(0);
          bandScales.fill(0);
          bandVelocities.fill(0);
          const contentScroll = scrollPos - transitionDist;
          gsap.set(pagesScroll, { y: -contentScroll });
          // Hold About in place while the following Services section scrolls over it.
          if (aboutSection) gsap.set(aboutSection, { y: contentScroll });
          updateAboutStatementChars(contentScroll);

          if (servicesSection && servicesOverlay && servicesBands.length) {
            const svTop = servicesSection.offsetTop;
            const startScroll = Math.max(0, svTop - transitionDist);
            const svSpan = Math.max(1, svTop - startScroll);
            const svT = Math.min(1, Math.max(0, (contentScroll - startScroll) / svSpan));
            svTargetT = svT;
            gsap.set(servicesOverlay, {
              visibility: svT > 0 ? "visible" : "hidden",
              opacity: 1,
              y: svTop - transitionDist,
            });
            const totalBands = servicesBands.length;
            const staggerStep = totalBands > 1 ? 0.42 / (totalBands - 1) : 0;
            const bandDuration = 1 - staggerStep * (totalBands - 1);
            servicesBands.forEach((_, idx) => {
              const revIdx = totalBands - 1 - idx;
              const rawBandT = Math.min(1, Math.max(0, (svT - revIdx * staggerStep) / bandDuration));
              servicesBandTargets[idx] = Math.pow(rawBandT, 1.35);
            });
          }
        }
      }

      function stepShutterBandSprings(scrollPos) {
        if (Math.abs(helixTargetT - helixCurrentT) > 0.0005) {
          helixCurrentT += (helixTargetT - helixCurrentT) * 0.085;
          gsap.set(helixScroll, {
            scale: 1 - helixCurrentT * 0.78,
            yPercent: -helixCurrentT * 65,
            opacity: 1 - helixCurrentT * 0.65,
            filter: helixCurrentT > 0.002 ? `blur(${(helixCurrentT * 22).toFixed(2)}px)` : "none",
            transformOrigin: "center center",
          });
        }

        const aboutInner = pagesScroll.querySelector(".zen-about-inner");
        if (aboutInner && Math.abs(svTargetT - svCurrentT) > 0.0005) {
          svCurrentT += (svTargetT - svCurrentT) * 0.085;
          aboutInner.style.filter = svCurrentT > 0.002 ? `blur(${(svCurrentT * 14).toFixed(2)}px)` : "none";
        }

        const transitionDist = window.innerHeight || 800;
        let anyActive = false;
        if (scrollPos < transitionDist) {
          const shutterBands = projectsSection.querySelectorAll(".about-shutter-band");
          shutterBands.forEach((band, idx) => {
            const target = bandTargets[idx] ?? 0;
            const current = bandScales[idx] ?? 0;
            if (Math.abs(target - current) > 0.0005) {
              const next = Math.max(0, Math.min(1, current + (target - current) * 0.075));
              bandScales[idx] = next;
              bandVelocities[idx] = 0;
              gsap.set(band, { scaleY: next, transformOrigin: "bottom center" });
              anyActive = true;
            }
          });
        } else {
          const servicesSection = pagesScroll.querySelector("#services");
          const servicesBands = pagesScroll.querySelectorAll(".services-shutter-band");
          servicesBands.forEach((band, idx) => {
            const target = servicesBandTargets[idx] ?? 0;
            const current = servicesBandScales[idx] ?? 0;
            if (Math.abs(target - current) > 0.0005) {
              const next = Math.max(0, Math.min(1, current + (target - current) * 0.075));
              servicesBandScales[idx] = next;
              const revealRadius = `${next * 155}%`;
              gsap.set(band, { "--services-reveal-radius": revealRadius });
              if (servicesSection) {
                gsap.set(servicesSection, { "--services-reveal-radius": revealRadius });
              }
              anyActive = true;
            }
          });
        }
        return anyActive;
      }

      function enterPages(initialDelta = 0) {
        if (animating.current) return;
        scrollVelocity = 0;
        pagesVelocity = Math.min(36, Math.max(0, initialDelta * 0.22));
        pagesSpringVel = 0;
        bandTargets = [];
        bandScales = [];
        bandVelocities = [];
        helixTargetT = 0;
        helixCurrentT = 0;
        svTargetT = 0;
        svCurrentT = 0;
        servicesBandTargets = [];
        servicesBandScales = [];
        pagesTarget = Math.min(90, Math.max(0, initialDelta * 0.45));
        pagesCurrent = 0;
        pagesTopOverscroll = 0;
        applyPagesTransitionAndScroll(0);
        phase.current = "pages";
      }

      function exitPages(initialDelta = 0) {
        if (animating.current) return;
        const shutterOverlay = projectsSection.querySelector(".about-shutter-overlay");
        const shutterBands = projectsSection.querySelectorAll(".about-shutter-band");
        const aboutInner = pagesScroll.querySelector(".zen-about-inner");
        const aboutSection = pagesScroll.querySelector("#about");
        const servicesSection = pagesScroll.querySelector("#services");
        const servicesOverlay = pagesScroll.querySelector(".services-shutter-overlay");
        const servicesBands = pagesScroll.querySelectorAll(".services-shutter-band");
        if (shutterOverlay) gsap.set(shutterOverlay, { visibility: "hidden", opacity: 0, yPercent: 0 });
        if (shutterBands.length) gsap.set(shutterBands, { scaleY: 0 });
        if (aboutInner) aboutInner.style.filter = "none";
        if (aboutSection) gsap.set(aboutSection, { y: 0 });
        if (servicesOverlay) gsap.set(servicesOverlay, { visibility: "hidden", opacity: 0 });
        if (servicesBands.length) gsap.set(servicesBands, { "--services-reveal-radius": "0%" });
        if (servicesSection) gsap.set(servicesSection, { "--services-reveal-radius": "0%" });
        helixTargetT = 0;
        helixCurrentT = 0;
        svTargetT = 0;
        svCurrentT = 0;
        servicesBandTargets = [];
        servicesBandScales = [];
        gsap.set(helixScroll, { scale: 1, yPercent: 0, opacity: 1, filter: "none", transformOrigin: "center center" });
        gsap.set(pagesDeck, { visibility: "hidden", yPercent: 100 });
        gsap.set(pagesScroll, { y: 0 });
        pagesTarget = 0;
        pagesCurrent = 0;
        pagesVelocity = 0;
        pagesSpringVel = 0;
        bandTargets = [];
        bandScales = [];
        bandVelocities = [];
        pagesTopOverscroll = 0;
        const maxScroll = getMaxScroll();
        const backStep = Math.max(-140, Math.min(0, initialDelta * 0.6));
        targetScroll = Math.max(0, maxScroll + backStep);
        currentScroll = maxScroll;
        helixScroll.scrollTop = currentScroll;
        scrollVelocity = 0;
        phase.current = "scrolling";
      }

      function handlePagesScroll(deltaY) {
        if (animating.current) return;

        const transitionDist = window.innerHeight || 800;
        const maxScroll = transitionDist + getPagesMaxScroll();
        if (pagesOverscrollTimer) clearTimeout(pagesOverscrollTimer);
        pagesOverscrollTimer = setTimeout(() => {
          pagesTopOverscroll = 0;
        }, 300);

        if (deltaY < 0 && pagesTarget <= 2 && pagesCurrent <= 2) {
          pagesVelocity = 0;
          exitPages(deltaY);
          return;
        }

        if (deltaY > 0 && pagesTarget >= maxScroll - 2) {
          pagesVelocity = 0;
          return;
        }

        pagesTopOverscroll = 0;
        pagesVelocity += Math.sign(deltaY) * Math.min(32, Math.abs(deltaY) * 0.2);
      }

      const updatePagesScroll = () => {
        if (phase.current !== "pages" || animating.current) return;

        const transitionDist = window.innerHeight || 800;
        const maxScroll = transitionDist + getPagesMaxScroll();
        if (
          Math.abs(pagesVelocity) > 0.04 ||
          Math.abs(pagesSpringVel) > 0.04 ||
          Math.abs(pagesTarget - pagesCurrent) > 0.04
        ) {
          pagesVelocity *= 0.82;
          pagesTarget += pagesVelocity;
          pagesTarget = Math.max(0, Math.min(maxScroll, pagesTarget));

          const springForce = (pagesTarget - pagesCurrent) * 0.14;
          pagesSpringVel = (pagesSpringVel + springForce) * 0.68;
          pagesCurrent = Math.max(0, Math.min(maxScroll, pagesCurrent + pagesSpringVel));
          applyPagesTransitionAndScroll(pagesCurrent);
        }

        stepShutterBandSprings(pagesCurrent);
      };

      gsap.ticker.add(updatePagesScroll);

      function navigate(direction) {
        if (isMenuOpen.current) return;
        if (animating.current) return;

        if (phase.current === "scrolling") {
          return;
        }

        if (direction === 1 && currentIndex.current === numSections - 1) {
          enterProjects();
          return;
        }

        const target = currentIndex.current + direction;
        if (target < 0 || target >= numSections) return;

        /* â”€â”€ Nav pill â†” menu pill animation â”€â”€ */
        if (navPill && navPillLinks && navPillLinksWidth > 0 && navPillExpandedWidth > 0 && menuButtonWidth > 0) {
          const wasHero = currentIndex.current === 0;
          const isHero = target === 0;
          if (wasHero && !isHero) {
            const tl = gsap.timeline();
            tl.to(navPillLinks, {
              x: -navPillLinksWidth,
              opacity: 0,
              width: 0,
              minWidth: 0,
              duration: SLIDE_DURATION * 0.4,
              ease: "power3.in",
            });
            if (menuButtonText) {
              tl.to(menuButtonText, {
                opacity: 0,
                width: 0,
                minWidth: 0,
                padding: 0,
                margin: 0,
                duration: SLIDE_DURATION * 0.15,
                ease: "power3.in",
              }, 0);
            }
            tl.to(menuButton, {
              padding: 0,
              marginLeft: 0,
              gap: 0,
              duration: SLIDE_DURATION * 0.2,
              ease: "power3.in",
            }, "-=0.05");
            tl.to(navPill, {
              marginLeft: "0px",
              width: pillCircleSize,
              height: pillCircleSize,
              padding: 0,
              justifyContent: "center",
              duration: SLIDE_DURATION * 0.4,
              ease: "power3.in",
            }, "-=0.1");
            tl.to(menuButton, {
              opacity: 1,
              visibility: "visible",
              pointerEvents: "auto",
              duration: SLIDE_DURATION * 0.25,
              ease: "power1.in",
            }, "-=0.25");
          } else if (!wasHero && isHero) {
            const tl = gsap.timeline();
            tl.to(menuButton, {
              opacity: 0,
              visibility: "hidden",
              pointerEvents: "none",
              duration: SLIDE_DURATION * 0.25,
              ease: "power3.in",
            }, 0);
            tl.to(menuButton, {
              padding: "0.3rem 0 0.3rem 1.2rem",
              marginLeft: "auto",
              gap: "0.5rem",
              duration: SLIDE_DURATION * 0.2,
              ease: "power3.out",
            }, "-=0.15");
            tl.to(navPill, {
              marginLeft: centerOffset + "px",
              width: navPillExpandedWidth,
              height: "",
              padding: "0.4rem 2.2rem",
              justifyContent: "flex-start",
              duration: SLIDE_DURATION * 0.4,
              ease: "power3.out",
            }, "-=0.1");
            tl.to(navPillLinks, {
              x: 0,
              opacity: 1,
              width: navPillLinksWidth,
              duration: SLIDE_DURATION * 0.5,
              ease: "power3.out",
            }, "-=0.1");
          }
        }

        animating.current = true;

        sections.forEach((sec, i) => {
          sec.classList.toggle("is-active", i === target && target > 0);
          hideSlideFooter(sec);
        });

        const tl = gsap.timeline({
          defaults: { duration: SLIDE_DURATION, ease: SLIDE_EASE },
          onComplete: () => {
            currentIndex.current = target;
            animating.current = false;
            if (target > 0) {
              animateSlideFooterIn(sections[target]);
            }
          },
        });

        sections.forEach((section, i) => {
          const targetX = getSectionXPercent(i, target);
          tl.to(section, { xPercent: targetX }, 0);

          const indexBadge = section.querySelector(".mag-index");
          if (indexBadge) {
            tl.to(indexBadge, { right: getIndexRight(i, target) }, 0);
          }

          const block = section.querySelector(".mag-pattern-block");
          if (block && i > 0) {
            let blockPos;
            if (target === 0) {
              blockPos = HERO_RESTING[i - 1];
            } else {
              const distance = Math.min(Math.abs(i - target), 2);
              blockPos = DISTANCE_BLOCKS[distance];
            }
            if (blockPos) {
              tl.to(block, { top: blockPos.top, height: blockPos.height }, 0);
            }
          }
        });
      }

      let topOverscroll = 0;
      let bottomOverscroll = 0;
      let overscrollTimer = null;

      function handleStackScroll(deltaY) {
        if (animating.current) return;

        const maxScroll = getMaxScroll();

        if (overscrollTimer) clearTimeout(overscrollTimer);
        overscrollTimer = setTimeout(() => {
          topOverscroll = 0;
          bottomOverscroll = 0;
        }, 300);

        // Scrolling up at the top of the Helix Ribbon: return to Slide 3
        if (deltaY < 0 && targetScroll <= 6) {
          topOverscroll += Math.abs(deltaY);
          if (topOverscroll >= 35) {
            topOverscroll = 0;
            scrollVelocity = 0;
            exitProjects();
          }
          return;
        }

        // Scrolling down at the bottom of the Helix Ribbon: seamlessly scrub into About Us
        if (deltaY > 0 && targetScroll >= maxScroll - 4 && currentScroll >= maxScroll - 4) {
          bottomOverscroll = 0;
          scrollVelocity = 0;
          enterPages(deltaY);
          return;
        }

        topOverscroll = 0;
        bottomOverscroll = 0;
        scrollVelocity = 0;

        const step = Math.sign(deltaY) * Math.min(160, Math.abs(deltaY) * 0.85);
        targetScroll = Math.max(0, Math.min(maxScroll, targetScroll + step));
      }

      // Smooth damped lerp on GSAP ticker (no runaway momentum)
      const updateStackScroll = () => {
        if (phase.current !== "scrolling") return;
        if (animating.current) return;

        if (Math.abs(targetScroll - currentScroll) > 0.04) {
          currentScroll += (targetScroll - currentScroll) * 0.18;
          helixScroll.scrollTop = currentScroll;
          scrollProgress.current = currentScroll;
        }
      };

      gsap.ticker.add(updateStackScroll);

      Observer.create({
        target: window,
        type: "wheel,touch",
        tolerance: 70,
        preventDefault: true,
        onWheel: (self) => {
          if (isMenuOpen.current) return;
          if (phase.current === "scrolling") {
            handleStackScroll(self.deltaY);
          } else if (phase.current === "pages") {
            handlePagesScroll(self.deltaY);
          }
        },
        onMove: (self) => {
          if (isMenuOpen.current) return;
          if (!self.isDragging) return;
          if (phase.current === "scrolling") {
            handleStackScroll(self.deltaY);
          } else if (phase.current === "pages") {
            handlePagesScroll(self.deltaY);
          }
        },
        onUp: () => {
          if (phase.current === "horizontal") {
            navigate(-1);
          }
        },
        onDown: () => {
          if (phase.current === "horizontal") {
            navigate(1);
          }
        },
      });

      return () => {
        gsap.ticker.remove(updateStackScroll);
        gsap.ticker.remove(updatePagesScroll);
      };
    },
    { scope: containerRef }
  );

    const refs = {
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
  };

  return (
    <PortfolioView
      refs={refs}
      handleMenuToggle={handleMenuToggle}
    />
  );
}

