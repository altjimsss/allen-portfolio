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
  const leftColumnRef = useRef(null);
  const imageStackRef = useRef(null);
  const section6SlotRef = useRef(null);
  const stackedImagesRef = useRef([]);
  const aboutSectionRef = useRef(null);
  const aboutScrollRef = useRef(null);
  const footerRef = useRef(null);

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
  const aboutScrollProgress = useRef(0);
  const aboutReturnPhase = useRef("scrolling");
  const openAboutRef = useRef(() => {});


  /* ── Hero animation refs ── */
  const heroLinesRef = useRef([]);
  const heroParagraphRef = useRef(null);
  const heroDividerRef = useRef(null);
  const heroSocialsRef = useRef([]);
  const heroStarRef = useRef(null);
  const starStop1Ref = useRef(null);
  const starStop2Ref = useRef(null);
  const heroBgRef = useRef(null);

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
      // Animate hamburger → X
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
      // Animate X → hamburger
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

  /* ── Menu animation ── */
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

  /* ── Hero / Section 1 text animation + star ── */
  useGSAP(
    () => {
      const lines = heroLinesRef.current.filter(Boolean);
      const paragraph = heroParagraphRef.current;
      const divider = heroDividerRef.current;
      const socials = heroSocialsRef.current.filter(Boolean);
      if (!lines.length) return;

      /* ── Initial states ── */
      gsap.set(lines, { yPercent: 120, opacity: 0 });
      gsap.set(paragraph, { y: 30, opacity: 0 });
      gsap.set(divider, { scaleX: 0, transformOrigin: "left center" });
      gsap.set(socials, { y: 20, opacity: 0 });
      gsap.set(heroBgRef.current, {
        opacity: 0,
        scale: 0.4,
      });

      /* ── Main intro timeline ── */
      const tl = gsap.timeline({
        delay: 0.6,
        defaults: { ease: "power4.out" },
      });

      tl.to(lines, {
        yPercent: 0,
        opacity: 1,
        duration: 1.4,
        stagger: 0.12,
        ease: "power4.out",
      });

      tl.to(
        heroBgRef.current,
        {
          opacity: 1,
          scale: 1,
          duration: 1.4,
          ease: "power4.out",
        },
        "-=1.2"
      );

      tl.to(
        paragraph,
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" },
        "-=0.5"
      );

      tl.to(
        divider,
        { scaleX: 1, duration: 0.8, ease: "power3.inOut" },
        "-=0.5"
      );

      tl.to(
        socials,
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
        },
        "-=0.4"
      );

      const isReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const allowAmbientLoops = !isReducedMotion;

      return () => {};
    },
    { scope: containerRef }
  );

  /* ── Main horizontal / scroll / about / footer logic ── */
  useGSAP(
    () => {
      if (
        !wrapperRef.current ||
        !projectsSectionRef.current ||
        !leftColumnRef.current ||
        !imageStackRef.current ||
        !section6SlotRef.current ||
        !aboutSectionRef.current ||
        !aboutScrollRef.current ||
        !footerRef.current
      )
        return;

      const sections = sectionsRef.current.filter(Boolean);
      const numSections = sections.length;
      const projectsSection = projectsSectionRef.current;
      const leftColumn = leftColumnRef.current;
      const imageStack = imageStackRef.current;
      const section6Slot = section6SlotRef.current;
      const stackedImages = stackedImagesRef.current.filter(Boolean);
      const aboutSection = aboutSectionRef.current;
      const aboutScroll = aboutScrollRef.current;
      const footer = footerRef.current;
      const navLogo = navLogoRef.current;
      const navLogoTarget = navLogoTargetRef.current;
      const navBrandText = navBrandTextRef.current;
      const lastSection = sections[numSections - 1];

      const itemHeight = 240;
      const totalItems = 1 + stackedImages.length;
      const totalStackHeight = itemHeight * totalItems;
      const getMaxScroll = () => {
        const viewportHeight = window.innerHeight;
        return Math.max(0, totalStackHeight - viewportHeight);
      };

      const originalParent = lastSection.parentNode;
      const originalNextSibling = lastSection.nextSibling;

      // Detect if user directly loaded ?view=projects or ?slide=3
      const searchParams = new URLSearchParams(window.location.search);
      const isDirectProjects = searchParams.get("view") === "projects" || searchParams.get("projects") === "1";
      const startSlideParam = searchParams.get("slide");
      const parsedStart = startSlideParam !== null ? parseInt(startSlideParam, 10) : 0;
      const initialIndex = !isNaN(parsedStart) && parsedStart >= 0 && parsedStart < numSections ? parsedStart : (isDirectProjects ? numSections - 1 : 0);
      currentIndex.current = initialIndex;

      let targetScroll = itemHeight;
      let currentScroll = isDirectProjects ? itemHeight : 0;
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
        // Right-peek sizes when Blue is active: Pink=13vw (80→93), Green=7vw (93→100)
        // Left-peek sizes mirror this symmetrically:
        //   Blue left peek  = 7vw  (same as Green right-peek when Blue active)
        //   Pink left peek  = 13vw (same as Pink right-peek when Blue active)
        // Green right-peek when Pink active = 13vw (87→100) — same as Pink when Blue active

        // Section 0 (Hero): active → 0, otherwise off-screen left (-57% matches the 57vw container width and slide 1's starting position)
        if (sectionIdx === 0) return activeIdx === 0 ? 0 : -57;

        // Hero active: all slides peek as thin strips on the RIGHT
        if (activeIdx === 0) {
          if (sectionIdx === 1) return 57;  // blue peek right (57%→80%)
          if (sectionIdx === 2) return 80;  // pink peek right (80%→93%, 13vw)
          if (sectionIdx === 3) return 93;  // green peek right (93%→100%, 7vw)
        }

        // Blue active: Blue fills 0→80%, pink=13vw, green=7vw right peeks
        if (activeIdx === 1) {
          if (sectionIdx === 1) return 0;   // blue active
          if (sectionIdx === 2) return 80;  // pink peek right (13vw: 80→93)
          if (sectionIdx === 3) return 93;  // green peek right (7vw: 93→100)
        }

        // Pink active: Blue peeks LEFT 7vw (0→7%), Pink fills 7→87%, Green peeks right 13vw (87→100)
        if (activeIdx === 2) {
          if (sectionIdx === 1) return 0;   // blue left peek (7vw: 0→7%)
          if (sectionIdx === 2) return 7;   // pink active, starts at 7%
          if (sectionIdx === 3) return 87;  // green right peek (13vw: 87→100%) ← matches Pink when Blue active
        }

        // Green active: Blue=7vw left, Pink=13vw left, Green fills 20→100%
        if (activeIdx === 3) {
          if (sectionIdx === 1) return 0;   // blue left peek (7vw: 0→7%)
          if (sectionIdx === 2) return 7;   // pink left peek (13vw: 7→20%)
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
          zIndex: numSections - 1,
          opacity: 1,
          visibility: "visible",
        });
        gsap.set(imageStack, { y: -itemHeight });
        scrollProgress.current = itemHeight;
        gsap.set(section6Slot, {
          height: itemHeight,
          minHeight: itemHeight,
          position: "relative",
        });
        const rightColItems = projectsSection.querySelectorAll(
          ".projects-label, .projects-header h1, .service-item, .projects-description"
        );
        gsap.set(rightColItems, { opacity: 1, y: 0 });
      } else {
        gsap.set(projectsSection, {
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 0,
          opacity: 0,
          visibility: "hidden",
        });
        gsap.set(imageStack, { y: 0 });
        gsap.set(section6Slot, {
          height: itemHeight,
          minHeight: itemHeight,
          position: "relative",
        });
        const rightColItems = projectsSection.querySelectorAll(
          ".projects-label, .projects-header h1, .service-item, .projects-description"
        );
        gsap.set(rightColItems, { opacity: 0, y: 28 });
      }

      gsap.set(aboutSection, {
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        xPercent: 100,
        zIndex: numSections + 15,
        visibility: "hidden",
      });
      gsap.set(aboutScroll, { scrollTop: 0 });

      gsap.set(footer, {
        yPercent: 100,
        position: "fixed",
        bottom: 0,
        left: 0,
        width: "100%",
        zIndex: numSections + 20,
      });

      /* ── Nav pill: init state ── */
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

        const rightColItems = projectsSection.querySelectorAll(
          ".projects-label, .projects-header h1, .service-item, .projects-description"
        );
        gsap.set(rightColItems, { opacity: 0, y: 28 });

        gsap.set(projectsSection, {
          visibility: "visible",
          zIndex: numSections - 1,
          opacity: 0,
        });

        setTimeout(() => {
          const sectionRect = lastSection.getBoundingClientRect();
          const slotRect = section6Slot.getBoundingClientRect();

          // Transform origin top-left: shrinks inward from lower-right towards top-left
          gsap.set(lastSection, { transformOrigin: "top left" });

          const scale = slotRect.width / sectionRect.width;
          const targetX = slotRect.left - sectionRect.left;
          const targetY = slotRect.top - sectionRect.top;

          const tl = gsap.timeline({
            defaults: { duration: 1.15, ease: "power3.inOut" },
            onComplete: () => {
              // Hide the slide — the section6-slot already has the Anomaly Tracker card
              gsap.set(lastSection, {
                opacity: 0,
                visibility: "hidden",
                scale: 1,
                x: 0,
                y: 0,
                transform: "none",
              });

              // Smooth momentum auto 1 scroll so the start of the project card is the 1st card
              gsap.to(imageStack, {
                y: -itemHeight,
                duration: 0.9,
                ease: "power3.out",
                onComplete: () => {
                  scrollProgress.current = itemHeight;
                  targetScroll = itemHeight;
                  currentScroll = itemHeight;
                  scrollVelocity = 0;
                  topOverscroll = 0;
                  bottomOverscroll = 0;
                  phase.current = "scrolling";
                  animating.current = false;
                  window.history.pushState(null, "", "/projects");

                  // Entrance animation for right column after Slide 3 shrinks and auto-scrolls by 1
                  gsap.to(rightColItems, {
                    opacity: 1,
                    y: 0,
                    duration: 0.75,
                    stagger: 0.08,
                    ease: "power3.out",
                  });
                },
              });
            },
          });

          tl.to(projectsSection, { opacity: 1, duration: 0.75 }, 0);
          tl.fromTo(leftColumn, { opacity: 0 }, { opacity: 1, duration: 0.55 }, 0.15);
          tl.to(
            lastSection,
            {
              scale,
              x: targetX,
              y: targetY,
              borderRadius: "0rem",
              zIndex: numSections + 10,
            },
            0
          );
        }, 10);
      }

      function exitProjects() {
        if (animating.current) return;
        animating.current = true;

        const executeExit = () => {
          const slotRect = section6Slot.getBoundingClientRect();
          const targetXPercent = getSectionXPercent(numSections - 1, numSections - 1);

          const tl = gsap.timeline({
            defaults: { duration: 1.15, ease: "power3.inOut" },
            onStart: () => {
              lastSection.classList.add("is-opening");
              // Show slide again at slot position
              gsap.set(lastSection, {
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                zIndex: numSections + 10,
                transformOrigin: "top left",
                opacity: 1,
                visibility: "visible",
              });
              const currentScale = slotRect.width / window.innerWidth;
              gsap.set(lastSection, {
                scale: currentScale,
                xPercent: 0,
                x: slotRect.left,
                y: slotRect.top,
              });

              sections.forEach((sec, i) => {
                if (i < numSections - 1) {
                  gsap.set(sec, {
                    xPercent: getSectionXPercent(i, numSections - 1),
                    zIndex: i + 1,
                  });
                  const badge = sec.querySelector(".mag-index");
                  if (badge) {
                    gsap.set(badge, { right: getIndexRight(i, numSections - 1) });
                  }
                  const block = sec.querySelector(".mag-pattern-block");
                  if (block && i > 0) {
                    const dist = Math.min(Math.abs(i - (numSections - 1)), 2);
                    gsap.set(block, DISTANCE_BLOCKS[dist]);
                  }
                }
              });
              const lastBadge = lastSection.querySelector(".mag-index");
              if (lastBadge) {
                gsap.set(lastBadge, { right: getIndexRight(numSections - 1, numSections - 1) });
              }
            },
            onComplete: () => {
              phase.current = "horizontal";
              currentIndex.current = numSections - 1;
              animating.current = false;
              lastSection.classList.remove("is-opening");
              lastSection.classList.add("is-active");
              animateSlideFooterIn(lastSection);
              window.history.pushState(null, "", "/?slide=3");
            },
          });

          const rightColItems = projectsSection.querySelectorAll(
            ".projects-label, .projects-header h1, .service-item, .projects-description"
          );
          tl.to(rightColItems, { opacity: 0, y: 18, duration: 0.25 }, 0);
          tl.to(leftColumn, { opacity: 0, duration: 0.35 }, 0);
          // Reverse: expand from top-left card back outward to lower-right full slide
          tl.to(
            lastSection,
            {
              scale: 1,
              x: 0,
              y: 0,
              xPercent: targetXPercent,
              borderRadius: "0rem",
              zIndex: numSections,
            },
            0
          );
          tl.to(projectsSection, { opacity: 0, duration: 0.6 }, 0.2);
          tl.set(projectsSection, { visibility: "hidden", zIndex: 0 }, 0.8);
        };

        scrollVelocity = 0;
        // First smoothly scroll back to 0 so the docked card is visible
        if (scrollProgress.current > 0) {
          gsap.to(imageStack, {
            y: 0,
            duration: 0.45,
            ease: "power2.out",
            onComplete: () => {
              scrollProgress.current = 0;
              targetScroll = itemHeight;
              currentScroll = 0;
              scrollVelocity = 0;
              topOverscroll = 0;
              bottomOverscroll = 0;
              executeExit();
            },
          });
        } else {
          executeExit();
        }
      }

      function enterAbout(returnPhase = "scrolling") {
        if (animating.current) return;
        animating.current = true;
        aboutReturnPhase.current = returnPhase;
        aboutScrollProgress.current = 0;
        gsap.set(aboutScroll, { scrollTop: 0 });

        gsap.set(aboutSection, { visibility: "visible", xPercent: 100 });

        gsap.to(aboutSection, {
          xPercent: 0,
          duration: SLIDE_DURATION * 1.1,
          ease: SLIDE_EASE,
          onComplete: () => {
            phase.current = "about";
            animating.current = false;
          },
        });
      }

      function exitAbout() {
        if (animating.current) return;
        animating.current = true;

        const tl = gsap.timeline({
          defaults: { duration: SLIDE_DURATION * 1.1, ease: SLIDE_EASE },
          onComplete: () => {
            gsap.set(aboutSection, { visibility: "hidden" });
            aboutScrollProgress.current = 0;
            gsap.set(aboutScroll, { scrollTop: 0 });
            phase.current = aboutReturnPhase.current;
            animating.current = false;
          },
        });

        tl.to(aboutSection, { xPercent: 100 });
      }

      function scrollAbout(direction) {
        if (animating.current) return;

        const maxAboutScroll = Math.max(
          0,
          aboutScroll.scrollHeight - aboutScroll.clientHeight
        );
        const scrollAmount = Math.max(140, aboutScroll.clientHeight * 0.34);
        const newProgress = aboutScrollProgress.current + direction * scrollAmount;

        if (newProgress < 0) {
          if (aboutScrollProgress.current === 0) {
            exitAbout();
          } else {
            animating.current = true;
            gsap.to(aboutScroll, {
              scrollTop: 0,
              duration: SLIDE_DURATION * 0.7,
              ease: SLIDE_EASE,
              onComplete: () => {
                aboutScrollProgress.current = 0;
                animating.current = false;
              },
            });
          }
          return;
        }

        if (newProgress > maxAboutScroll) {
          aboutScrollProgress.current = maxAboutScroll;
          if (aboutScrollProgress.current >= maxAboutScroll - 2) {
            showFooter();
          }
          return;
        }

        animating.current = true;
        gsap.to(aboutScroll, {
          scrollTop: newProgress,
          duration: SLIDE_DURATION * 0.65,
          ease: SLIDE_EASE,
          onComplete: () => {
            aboutScrollProgress.current = newProgress;
            animating.current = false;
          },
        });
      }

      function showFooter() {
        if (animating.current) return;
        animating.current = true;
        gsap.to(footer, {
          yPercent: 0,
          duration: SLIDE_DURATION,
          ease: SLIDE_EASE,
          onComplete: () => {
            phase.current = "footer";
            animating.current = false;
          },
        });
      }

      function hideFooter() {
        if (animating.current) return;
        animating.current = true;
        gsap.to(footer, {
          yPercent: 100,
          duration: SLIDE_DURATION,
          ease: SLIDE_EASE,
          onComplete: () => {
            phase.current = "about";
            animating.current = false;
          },
        });
      }

      function navigate(direction) {
        if (isMenuOpen.current) return;
        if (animating.current) return;

        if (phase.current === "footer") {
          if (direction === -1) hideFooter();
          return;
        }

        if (phase.current === "about") {
          scrollAbout(direction);
          return;
        }

        if (phase.current === "scrolling") {
          return;
        }

        if (direction === 1 && currentIndex.current === numSections - 1) {
          enterProjects();
          return;
        }

        const target = currentIndex.current + direction;
        if (target < 0 || target >= numSections) return;

        /* ── Nav pill ↔ menu pill animation ── */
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
        const minScroll = itemHeight;

        if (overscrollTimer) clearTimeout(overscrollTimer);
        overscrollTimer = setTimeout(() => {
          topOverscroll = 0;
          bottomOverscroll = 0;
        }, 300);

        // Scrolling up at or near card 1: trigger reverse expansion
        if (deltaY < 0 && targetScroll <= minScroll + 6) {
          topOverscroll += Math.abs(deltaY);
          bottomOverscroll = 0;
          if (topOverscroll >= 35) {
            topOverscroll = 0;
            scrollVelocity = 0;
            exitProjects();
          }
          return;
        }

        // Scrolling down at bottom of stack: enter about section
        if (deltaY > 0 && targetScroll >= maxScroll - 6) {
          bottomOverscroll += deltaY;
          topOverscroll = 0;
          if (bottomOverscroll >= 50) {
            bottomOverscroll = 0;
            scrollVelocity = 0;
            enterAbout();
          }
          return;
        }

        topOverscroll = 0;
        bottomOverscroll = 0;

        // Smooth momentum inertia
        scrollVelocity += deltaY * 0.55;
      }

      // Smooth momentum physics loop on GSAP ticker
      let imgLagY = 0;
      const updateStackScroll = () => {
        if (phase.current !== "scrolling") return;
        if (animating.current) return;

        const maxScroll = getMaxScroll();
        const minScroll = itemHeight;

        if (Math.abs(scrollVelocity) > 0.04 || Math.abs(targetScroll - currentScroll) > 0.04) {
          // Coasting friction — 0.92 gives floaty smooth coast
          scrollVelocity *= 0.92;
          targetScroll += scrollVelocity;
          targetScroll = Math.max(minScroll, Math.min(maxScroll, targetScroll));

          // Spring damping lerp — 0.08 is silky smooth
          const prevScroll = currentScroll;
          currentScroll += (targetScroll - currentScroll) * 0.08;
          const scrollDelta = currentScroll - prevScroll;

          gsap.set(imageStack, { y: -currentScroll });
          scrollProgress.current = currentScroll;

          // Parallax inertia delay for images inside the cards
          const targetLag = Math.max(-28, Math.min(28, scrollDelta * 2.8));
          imgLagY += (targetLag - imgLagY) * 0.12;

          const imgs = imageStack.querySelectorAll(".proj-card__img");
          imgs.forEach((img) => {
            gsap.set(img, { y: imgLagY });
          });
        } else if (Math.abs(imgLagY) > 0.05) {
          imgLagY += (0 - imgLagY) * 0.1;
          const imgs = imageStack.querySelectorAll(".proj-card__img");
          imgs.forEach((img) => {
            gsap.set(img, { y: imgLagY });
          });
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
          }
        },
        onMove: (self) => {
          if (isMenuOpen.current) return;
          if (phase.current === "scrolling" && self.isDragging) {
            handleStackScroll(self.deltaY);
          }
        },
        onUp: () => {
          if (phase.current !== "scrolling") {
            navigate(-1);
          }
        },
        onDown: () => {
          if (phase.current !== "scrolling") {
            navigate(1);
          }
        },
      });

      openAboutRef.current = () => enterAbout(phase.current === "scrolling" ? "scrolling" : "horizontal");

      return () => {
        gsap.ticker.remove(updateStackScroll);
        if (lastSection.parentNode === section6Slot) {
          if (originalNextSibling) {
            originalParent.insertBefore(lastSection, originalNextSibling);
          } else {
            originalParent.appendChild(lastSection);
          }
        }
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
  };

  return (
    <PortfolioView
      refs={refs}
      handleMenuToggle={handleMenuToggle}
      onOpenAbout={() => openAboutRef.current()}
    />
  );
}
