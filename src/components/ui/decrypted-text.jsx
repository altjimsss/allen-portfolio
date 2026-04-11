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

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const startAnimation = () => {
      if (hasPlayedRef.current) return;
      hasPlayedRef.current = true;

      const maxIndex = text.length;
      const totalSteps = Math.max(1, Math.floor(duration / revealSpeed));
      let step = 0;

      const timer = setInterval(() => {
        step += 1;
        const revealedChars = Math.floor((step / totalSteps) * maxIndex);

        const next = text
          .split("")
          .map((ch, i) => {
            if (ch === " ") return " ";
            if (i < revealedChars) return text[i];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("");

        setDisplayText(next);

        if (step >= totalSteps) {
          clearInterval(timer);
          setDisplayText(text);
          setIsDone(true);
        }
      }, revealSpeed);

      return () => clearInterval(timer);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          const cleanup = startAnimation();
          observer.disconnect();
          return cleanup;
        }
        return undefined;
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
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
