"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ThemeToggle from "../ui/ThemeToggle";
import {
  CLIP_PATH,
  MENU_LOCATION,
  MENU_PAGES,
  MENU_SOCIALS,
  MENU_TITLE,
} from "./constants";

gsap.registerPlugin(useGSAP);

const PAGE_LINKS = {
  Home: "/",
  Projects: "/projects",
  Expertise: "/expertise",
  About: "/about",
  Events: "/events",
  Contact: "/contact",
};

export default function SubpageNav() {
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
                    {PAGE_LINKS[page] ? (
                      <Link
                        href={PAGE_LINKS[page]}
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
