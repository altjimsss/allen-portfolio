import { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";

export default function DecryptedText({
  text,
  className = "",
  duration = 1200,
  revealSpeed = 60,
  trigger,
}) {
  const [displayState, setDisplayState] = useState({
    text,
    value: text,
    isDone: false,
  });
  const displayText = displayState.text === text ? displayState.value : text;
  const isDone = displayState.text === text && displayState.isDone;
  const hasPlayedRef = useRef(false);
  const rootRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    hasPlayedRef.current = false;

    const node = rootRef.current;
    if (!node) return;

    let isCancelled = false;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile =
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 640px)").matches;

    if (prefersReducedMotion || isMobile) {
      queueMicrotask(() => {
        if (!isCancelled) {
          setDisplayState({ text, value: text, isDone: true });
        }
      });
      return;
    }

    const startAnimation = () => {
      if (hasPlayedRef.current) return;
      hasPlayedRef.current = true;

      const chars = Array.from(text);
      const maxIndex = chars.length;
      const totalDuration = Math.max(120, duration);
      const cadence = Math.max(20, revealSpeed);

      let startedAt = 0;
      let lastUpdateAt = 0;

      const tick = (now) => {
        if (isCancelled) return;
        if (!startedAt) {
          startedAt = now;
          lastUpdateAt = now;
        }

        const elapsed = now - startedAt;
        const progress = Math.min(1, elapsed / totalDuration);
        const revealedChars = Math.floor(progress * maxIndex);

        if (now - lastUpdateAt >= cadence || progress === 1) {
          const nextChars = new Array(maxIndex);
          for (let i = 0; i < maxIndex; i += 1) {
            const ch = chars[i];
            if (ch === " ") {
              nextChars[i] = " ";
              continue;
            }
            nextChars[i] =
              i < revealedChars
                ? ch
                : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          }

          setDisplayState({ text, value: nextChars.join(""), isDone: false });
          lastUpdateAt = now;
        }

        if (progress < 1) {
          rafRef.current = window.requestAnimationFrame(tick);
          return;
        }

        setDisplayState({ text, value: text, isDone: true });
      };

      rafRef.current = window.requestAnimationFrame(tick);
    };

    if (trigger === true) {
      startAnimation();
      return () => {
        isCancelled = true;
        if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      };
    }

    if (trigger === undefined) {
      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry?.isIntersecting) {
            startAnimation();
            observer.disconnect();
          }
        },
        { threshold: 0.15 }
      );

      observer.observe(node);
      return () => {
        isCancelled = true;
        observer.disconnect();
        if (rafRef.current) {
          window.cancelAnimationFrame(rafRef.current);
        }
      };
    }
  }, [duration, revealSpeed, text, trigger]);

  return (
    <span
      ref={rootRef}
      className={`decrypted-text ${isDone ? "is-done" : ""} ${className}`.trim()}
      aria-label={text}
    >
      {displayText}
    </span>
  );
}
