import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import "./notched-project-card.css";

/**
 * NotchedProjectCard
 *
 * A project card whose cover has a rounded notch bitten out of its
 * bottom-right corner, with the "open" arrow nested inside it.
 *
 * The notch is painted in the colour of the surface BEHIND the card
 * (`surface`, the page background by default).
 */

const DISC = 64;
const BLOCK = 80;
const FILLET = 28;

export function NotchedProjectCard({
  href,
  title,
  description,
  image,
  imageAlt = "",
  badge,
  tags = [],
  screen,
  dim = screen ? 0.45 : 0,
  monochrome = false,
  surface = "var(--mn-primary)",
  accent,
  accentForeground = "var(--mn-secondary)",
  className = "",
}) {
  const toneClass = monochrome ? "npc__media--mono" : "";

  return (
    <Link href={href} className={`npc ${className}`.trim()}>
      <div className="npc__cover-wrap">
        <div className="npc__cover">
          <img
            src={image}
            alt={screen ? "" : imageAlt}
            className={`npc__photo ${toneClass} ${!screen ? "npc__photo--zoom" : ""}`}
            loading="lazy"
            decoding="async"
          />
          {dim > 0 && (
            <div
              aria-hidden
              className="npc__dim"
              style={{ backgroundColor: `rgb(0 0 0 / ${dim})` }}
            />
          )}
          {screen && (
            <img
              src={screen.src}
              alt={screen.alt}
              className={`npc__screen ${toneClass} ${screen.className || ""}`}
              loading="lazy"
              decoding="async"
            />
          )}
          {badge && (
            <div className="npc__badge-row">
              <span className="npc__badge">{badge}</span>
            </div>
          )}
        </div>

        {/* The notch: a block with a concave corner, plus a fillet where the
            cut meets the cover's right and bottom edges. */}
        <div
          aria-hidden
          className="npc__notch"
          style={{
            width: BLOCK,
            height: BLOCK,
            borderTopLeftRadius: BLOCK - DISC / 2,
            background: surface,
          }}
        />
        {[
          { bottom: BLOCK, right: 0 },
          { bottom: 0, right: BLOCK },
        ].map((pos, i) => (
          <div
            key={i}
            aria-hidden
            className="npc__fillet"
            style={{
              ...pos,
              width: FILLET,
              height: FILLET,
              background: `radial-gradient(circle at top left, transparent ${
                FILLET - 0.5
              }px, ${surface} ${FILLET}px)`,
            }}
          />
        ))}

        {/* The arrow, nested in the notch */}
        <span
          aria-hidden
          className="npc__arrow"
          style={{
            width: DISC,
            height: DISC,
            ...(accent
              ? {
                  "--npc-accent": accent,
                  "--npc-accent-fg": accentForeground,
                }
              : {}),
          }}
        >
          <ArrowUpRight className="npc__arrow-icon" />
        </span>
      </div>

      <h3 className="npc__title">{title}</h3>
      {description && <p className="npc__description">{description}</p>}
      {tags.length > 0 && (
        <ul className="npc__tags">
          {tags.map((tag, i) => (
            <li key={`${tag}-${i}`} className="npc__tag">
              {tag}
            </li>
          ))}
        </ul>
      )}
    </Link>
  );
}

export default NotchedProjectCard;
