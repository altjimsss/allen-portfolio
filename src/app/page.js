"use client";

import { useRef } from "react";
import gsap from "gsap";
import { Observer } from "gsap/all";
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


  /* ── Hero animation refs ── */
  const heroLinesRef = useRef([]);
  const heroParagraphRef = useRef(null);
  const heroDividerRef = useRef(null);
  const heroSocialsRef = useRef([]);
  const heroStarRef = useRef(null);
  const starStop1Ref = useRef(null);
  const starStop2Ref = useRef(null);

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
      const star = heroStarRef.current;
      const stop1 = starStop1Ref.current;
      const stop2 = starStop2Ref.current;

      if (!lines.length || !star || !stop1 || !stop2) return;

      /* ── Initial states ── */
      gsap.set(lines, { yPercent: 120, opacity: 0 });
      gsap.set(paragraph, { y: 30, opacity: 0 });
      gsap.set(divider, { scaleX: 0, transformOrigin: "left center" });
      gsap.set(socials, { y: 20, opacity: 0 });
      gsap.set(star, {
        scale: 0,
        rotation: -180,
        opacity: 0,
        transformOrigin: "center center",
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
        star,
        {
          scale: 1,
          rotation: 0,
          opacity: 1,
          duration: 1,
          ease: "elastic.out(1, 0.5)",
        },
        "-=0.6"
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

      let spinTween;
      let colorTl;

      if (allowAmbientLoops) {
        /* ── Infinite star rotation from center ── */
        spinTween = gsap.to(star, {
          rotation: "+=360",
          duration: 6,
          ease: "none",
          repeat: -1,
          transformOrigin: "center center",
        });

        /* ── Gradient color cycle through all base colors ── */
        colorTl = gsap.timeline({ repeat: -1 });

        STAR_COLORS.forEach((_, i) => {
          const nextStop1 = STAR_COLORS[(i + 1) % STAR_COLORS.length];
          const nextStop2 = STAR_COLORS[(i + 2) % STAR_COLORS.length];

          colorTl.to(
            stop1,
            {
              attr: { "stop-color": nextStop1 },
              duration: 1.4,
              ease: "sine.inOut",
            },
            i * 1.4
          );
          colorTl.to(
            stop2,
            {
              attr: { "stop-color": nextStop2 },
              duration: 1.4,
              ease: "sine.inOut",
            },
            i * 1.4
          );
        });
      }

      return () => {
        if (spinTween) spinTween.kill();
        if (colorTl) colorTl.kill();
      };
    },
    { scope: containerRef }
  );

  /* ── Main horizontal / scroll / about / footer logic ── */
  useGSAP(
    () => {
      if (
        !wrapperRef.current ||
        !projectsSectionRef.current ||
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

        // Section 0 (Hero): active → 0, otherwise off-screen left
        if (sectionIdx === 0) return activeIdx === 0 ? 0 : -100;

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

      sections.forEach((section, i) => {
        gsap.set(section, {
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: i + 1,
          xPercent: getSectionXPercent(i, 0),
        });
      });
      gsap.set(lastSection, { transformOrigin: "top left" });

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

      /* ── Nav pill: init expanded on hero ── */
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
        gsap.set(navPill, { marginLeft: centerOffset + "px", width: navPillExpandedWidth });
        gsap.set(navPillLinks, { x: 0, width: navPillLinksWidth, opacity: 1 });
        // Measure pill height for circle collapse size
        pillCircleSize = navPill.offsetHeight || 40;
        // Menu button hidden by default on hero
        gsap.set(menuButton, { opacity: 0, pointerEvents: "none" });
      }

      function enterProjects() {
        if (animating.current) return;
        animating.current = true;

        gsap.set(projectsSection, {
          visibility: "visible",
          zIndex: numSections - 1,
          opacity: 0,
        });

        setTimeout(() => {
          const firstStackedImage = stackedImages[0];
          let targetRect = firstStackedImage
            ? firstStackedImage.getBoundingClientRect()
            : section6Slot.getBoundingClientRect();

          const sectionRect = lastSection.getBoundingClientRect();
          const slotRect = section6Slot.getBoundingClientRect();

          const tl = gsap.timeline({
            defaults: { duration: SLIDE_DURATION * 1.2, ease: SLIDE_EASE },
            onComplete: () => {
              phase.current = "scrolling";
              scrollProgress.current = 0;
              animating.current = false;
              section6Slot.appendChild(lastSection);
              gsap.set(lastSection, {
                position: "relative",
                x: 0,
                y: 0,
                width: "100%",
                height: "100%",
                scale: 1,
                transform: "none",
              });
            },
          });

          tl.to(projectsSection, { opacity: 1, duration: 0.6 }, "<");

          const scale = targetRect.width / sectionRect.width;
          const targetX = slotRect.left - sectionRect.left;
          const targetY = slotRect.top - sectionRect.top;

          tl.set(
            section6Slot,
            { height: itemHeight, minHeight: itemHeight, display: "block" },
            "<"
          );
          tl.to(
            lastSection,
            {
              scale,
              x: targetX,
              y: targetY,
              borderRadius: "0rem",
              zIndex: numSections + 10,
            },
            "<"
          );
          tl.fromTo(
            leftColumn,
            { opacity: 0 },
            { opacity: 1, duration: 0.5 },
            "-=0.3"
          );
        }, 10);
      }

      function exitProjects() {
        if (animating.current) return;
        animating.current = true;

        const section6Rect = lastSection.getBoundingClientRect();

        const tl = gsap.timeline({
          defaults: { duration: SLIDE_DURATION * 1.2, ease: SLIDE_EASE },
          onStart: () => {
            if (originalNextSibling) {
              originalParent.insertBefore(lastSection, originalNextSibling);
            } else {
              originalParent.appendChild(lastSection);
            }
            gsap.set(lastSection, {
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              zIndex: numSections + 10,
              transformOrigin: "top left",
            });
            const currentScale = section6Rect.width / window.innerWidth;
            gsap.set(lastSection, {
              scale: currentScale,
              x: section6Rect.left,
              y: section6Rect.top,
            });
          },
          onComplete: () => {
            phase.current = "horizontal";
            animating.current = false;
          },
        });

        if (scrollProgress.current > 0) {
          tl.to(imageStack, { y: 0, duration: 0.4 }, 0);
          scrollProgress.current = 0;
        }

        tl.to(leftColumn, { opacity: 0, duration: 0.3 }, 0);
        tl.to(
          lastSection,
          { scale: 1, x: 0, y: 0, borderRadius: "0rem", zIndex: numSections },
          0.2
        );
        tl.to(projectsSection, { opacity: 0, duration: 0.5 }, 0.2);
        tl.set(projectsSection, { visibility: "hidden", zIndex: 0 });
      }

      function scrollStack(direction) {
        if (animating.current) return;

        const scrollAmount = itemHeight;
        const newProgress = scrollProgress.current + direction * scrollAmount;
        const maxScroll = getMaxScroll();

        if (newProgress < 0) {
          if (scrollProgress.current === 0) {
            exitProjects();
          } else {
            animating.current = true;
            gsap.to(imageStack, {
              y: 0,
              duration: SLIDE_DURATION * 0.7,
              ease: SLIDE_EASE,
              onComplete: () => {
                scrollProgress.current = 0;
                animating.current = false;
              },
            });
          }
          return;
        }

        if (newProgress > maxScroll) {
          enterAbout();
          return;
        }

        animating.current = true;
        gsap.to(imageStack, {
          y: -newProgress,
          duration: SLIDE_DURATION * 0.7,
          ease: SLIDE_EASE,
          onComplete: () => {
            scrollProgress.current = newProgress;
            animating.current = false;
          },
        });
      }

      function enterAbout() {
        if (animating.current) return;
        animating.current = true;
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
            phase.current = "scrolling";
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
          scrollStack(direction);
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
            // Leaving hero: right side slides left to make circle menu button at left corner
            const tl = gsap.timeline();
            tl.to(navPillLinks, {
              x: -navPillLinksWidth,
              opacity: 0,
              width: 0,
              minWidth: 0,
              duration: SLIDE_DURATION * 0.4,
              ease: "power3.in",
            });
            // Hide menu text, collapse pill into a circle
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
            // Entering hero: circle slides right, expands to pill, links slide in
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

        const tl = gsap.timeline({
          defaults: { duration: SLIDE_DURATION, ease: SLIDE_EASE },
          onComplete: () => {
            currentIndex.current = target;
            animating.current = false;
          },
        });

        // Gray positions based on DISTANCE from active slide — corners always connect.
        // distance=0 (active):   0%    → 64.2%
        // distance=1 (neighbor): 64.2% → 79.5%
        // distance=2 (far):      79.5% → 89.6%
        const DISTANCE_BLOCKS = [
          { top: "0%",    height: "64.2%" },
          { top: "64.2%", height: "15.3%" },
          { top: "79.5%", height: "10.1%" },
        ];

        // When Hero is active, right-peek slides use the original staircase
        // (Blue=37.6%, Pink=64.2%, Green=79.5%) — corners connect at panel boundaries
        const HERO_RESTING = [
          { top: "37.6%", height: "26.6%" }, // Blue  ends at 64.2%
          { top: "64.2%", height: "15.3%" }, // Pink  ends at 79.5%
          { top: "79.5%", height: "10.1%" }, // Green ends at 89.6%
        ];

        sections.forEach((section, i) => {
          const targetX = getSectionXPercent(i, target);
          tl.to(section, { xPercent: targetX }, 0);

          const block = section.querySelector(".mag-pattern-block");
          if (block && i > 0) {
            let blockPos;
            if (target === 0) {
              // Hero active: use staircase absolute positions
              blockPos = HERO_RESTING[i - 1];
            } else {
              // Any slide active: use distance-based positions
              const distance = Math.min(Math.abs(i - target), 2);
              blockPos = DISTANCE_BLOCKS[distance];
            }
            if (blockPos) {
              tl.to(block, { top: blockPos.top, height: blockPos.height }, 0);
            }
          }
        });
      }

      Observer.create({
        target: window,
        type: "wheel,touch",
        onUp: () => navigate(-1),
        onDown: () => navigate(1),
        tolerance: 70,
        preventDefault: true,
      });

      return () => {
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
    projectsSectionRef,
    leftColumnRef,
    imageStackRef,
    section6SlotRef,
    stackedImagesRef,
    aboutSectionRef,
    aboutScrollRef,
    footerRef,
  };

  return <PortfolioView refs={refs} handleMenuToggle={handleMenuToggle} />;
}
