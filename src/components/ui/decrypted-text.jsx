import { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";

export default function DecryptedText({
  text,
  className = "",
  duration = 1200,
  revealSpeed = 100,
}) {
  const [displayText, setDisplayText] = useState(text);
  const [isDone, setIsDone] = useState(false);
  const hasPlayedRef = useRef(false);
  const rootRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    hasPlayedRef.current = false;
    setDisplayText(text);
    setIsDone(false);

    const node = rootRef.current;
    if (!node) return;

    let isCancelled = false;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCompactViewport =
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 1024px)").matches;

    if (prefersReducedMotion || isCompactViewport) {
      setDisplayText(text);
      setIsDone(true);
      return;
    }

    const startAnimation = () => {
      if (hasPlayedRef.current) return;
      hasPlayedRef.current = true;

      const chars = Array.from(text);
      const maxIndex = chars.length;
      const totalDuration = Math.max(120, duration);
      const cadence = Math.max(32, revealSpeed);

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
            nextChars[i] = i < revealedChars
              ? ch
              : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          }

          setDisplayText(nextChars.join(""));
          lastUpdateAt = now;
        }

        if (progress < 1) {
          rafRef.current = window.requestAnimationFrame(tick);
          return;
        }

        setDisplayText(text);
        setIsDone(true);
      };

      rafRef.current = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => {
      isCancelled = true;
      observer.disconnect();
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [duration, revealSpeed, text]);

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
