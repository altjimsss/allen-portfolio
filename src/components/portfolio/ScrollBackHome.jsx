"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

export default function ScrollBackHome({
  target = "/",
  wheelThreshold = 60,
  touchThreshold = 90,
}) {
  const router = useRouter();
  const going = useRef(false);

  useEffect(() => {
    let pull = 0;
    let lastWheelAt = 0;
    let touchStartY = null;
    let touchStartX = null;

    const menuIsOpen = () => {
      const menu = document.querySelector(".mn-menu");
      if (!menu) return false;
      return window.getComputedStyle(menu).pointerEvents !== "none";
    };

    const atTop = () => window.scrollY <= 1;

    const goHome = () => {
      if (going.current) return;
      going.current = true;
      router.push(target);
    };

    const onWheel = (event) => {
      if (menuIsOpen()) return;

      if (!atTop() || event.deltaY >= 0) {
        pull = 0;
        return;
      }

      if (event.cancelable) event.preventDefault();

      const now = performance.now();
      if (now - lastWheelAt > 500) pull = 0;
      lastWheelAt = now;
      pull += Math.abs(event.deltaY);

      if (pull >= wheelThreshold) goHome();
    };

    const onTouchStart = (event) => {
      if (event.touches.length !== 1 || !atTop()) {
        touchStartY = null;
        return;
      }
      touchStartY = event.touches[0].clientY;
      touchStartX = event.touches[0].clientX;
    };

    const onTouchMove = (event) => {
      if (touchStartY === null || menuIsOpen()) return;

      if (!atTop()) {
        touchStartY = null;
        return;
      }

      const dy = event.touches[0].clientY - touchStartY;
      const dx = Math.abs(event.touches[0].clientX - touchStartX);

      if (dy <= 0 || dy < dx) return;

      if (event.cancelable) event.preventDefault();
      if (dy >= touchThreshold) goHome();
    };

    const onTouchEnd = () => {
      touchStartY = null;
      touchStartX = null;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [router, target, wheelThreshold, touchThreshold]);

  return null;
}
