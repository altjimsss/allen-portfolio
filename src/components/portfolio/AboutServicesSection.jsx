"use client";

import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";

const STATEMENT =
  "ALLEN crafts clear digital direction, pairing design, motion, and engineering into systems that perform.";

const CAPABILITY_LANES = [
  {
    duration: "70s",
    delay: "-6s",
    items: [
      { type: "empty", width: 110 },
      { type: "label", text: "UI/UX Design & Prototyping" },
      { type: "label", text: "Creative Development" },
      { type: "empty", width: 261 },
      { type: "empty", width: 138 },
      { type: "empty", width: 275 },
      { type: "label", text: "Web Design & Systems" },
      { type: "empty", width: 289 },
    ],
  },
  {
    duration: "77s",
    delay: "-15s",
    items: [
      { type: "label", text: "Branding & Visual Identity" },
      { type: "empty", width: 330 },
      { type: "empty", width: 207 },
      { type: "label", text: "Motion & GSAP Choreography" },
      { type: "empty", width: 221 },
      { type: "label", text: "Interactive Storytelling" },
      { type: "empty", width: 235 },
      { type: "empty", width: 112 },
      { type: "empty", width: 249 },
    ],
  },
  {
    duration: "84s",
    delay: "-24s",
    items: [
      { type: "empty", width: 276 },
      { type: "empty", width: 153 },
      { type: "label", text: "Next.js & React Architecture" },
      { type: "label", text: "Performance Optimization" },
      { type: "label", text: "Full-Stack Web Apps" },
      { type: "empty", width: 181 },
      { type: "empty", width: 318 },
    ],
  },
  {
    duration: "91s",
    delay: "-33s",
    items: [
      { type: "label", text: "Design Systems" },
      { type: "empty", width: 236 },
      { type: "label", text: "Frontend Engineering" },
      { type: "empty", width: 250 },
      { type: "empty", width: 127 },
      { type: "empty", width: 264 },
      { type: "empty", width: 141 },
      { type: "label", text: "Art Direction" },
    ],
  },
];

const SERVICES_CARDS = [
  { title: "Visual Identity & Branding", href: "/contact" },
  { title: "Customized Website Development", href: "/contact" },
  { title: "Art Direction, UX & UI Design", href: "/contact" },
  { title: "Full-Stack Systems & Platforms", href: "/contact" },
];

const WORDS = STATEMENT.split(" ");
const TOTAL_CHARS = WORDS.reduce((sum, w) => sum + w.length, 0);

function renderStatementWords() {
  let charCursor = 0;
  return WORDS.map((word, wIdx) => {
    const chars = Array.from(word).map((ch, cIdx) => {
      const start = charCursor / TOTAL_CHARS;
      charCursor += 1;
      const end = charCursor / TOTAL_CHARS;
      return (
        <span key={cIdx} className="zen-char-grid">
          <span className="zen-char-base">{ch}</span>
          <span
            className="text-gradient-foreground zen-char-fg"
            data-start={start}
            data-end={end}
            style={{ opacity: 0 }}
          >
            {ch}
          </span>
        </span>
      );
    });

    return (
      <span key={wIdx}>
        <span className="zen-word">{chars}</span>
        {wIdx < WORDS.length - 1 ? " " : ""}
      </span>
    );
  });
}

export default function AboutServicesSection() {
  return (
    <div className="about-services-stack">
      <section id="about" aria-labelledby="about-title" className="zen-about-section">
        <div className="zen-about-inner">
          <div className="zen-section-container">
            <h2 id="about-title" className="zen-section-title">
              About us
            </h2>
            <div className="zen-section-gap">
              <p className="text-gradient-scroll zen-statement">
                <span className="sr-only">{STATEMENT}</span>
                <span aria-hidden="true">{renderStatementWords()}</span>
              </p>
            </div>
          </div>

          <div id="capabilities" role="group" aria-label="Our capabilities" className="zen-capabilities">
          <ul className="sr-only">
            <li>UI/UX Design &amp; Prototyping</li>
            <li>Creative Development</li>
            <li>Web Design &amp; Systems</li>
            <li>Branding &amp; Visual Identity</li>
            <li>Motion &amp; GSAP Choreography</li>
            <li>Interactive Storytelling</li>
            <li>Next.js &amp; React Architecture</li>
            <li>Performance Optimization</li>
            <li>Full-Stack Web Apps</li>
          </ul>
          <div className="capability-lanes" aria-hidden="true">
            {CAPABILITY_LANES.map((lane, laneIdx) => (
              <div
                key={laneIdx}
                className="capability-track"
                style={{
                  "--lane-duration": lane.duration,
                  "--lane-delay": lane.delay,
                }}
              >
                {[0, 1].map((dup) => (
                  <div key={dup} className="capability-group">
                    {lane.items.map((item, idx) =>
                      item.type === "empty" ? (
                        <div
                          key={idx}
                          className="capability-badge capability-empty"
                          style={{ width: `${item.width}px` }}
                        />
                      ) : (
                        <div key={idx} className="capability-badge capability-label">
                          <Plus size={20} strokeWidth={2.5} aria-hidden="true" />
                          <span>{item.text}</span>
                        </div>
                      )
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        </div>
      </section>

      {/* 9-band white horizontal shutter wipe transition into Services */}
      <div className="services-shutter-overlay" aria-hidden="true">
        {Array.from({ length: 9 }, (_, idx) => (
          <div
            key={idx}
            className="services-shutter-band"
            style={{
              top: `${(idx * 100) / 9}%`,
              height: "calc(100% / 9 + 0.5px)",
            }}
          />
        ))}
      </div>

      <section id="services" className="zen-services-section">
        <div aria-hidden="true" className="zen-grid" />
        <div className="zen-section-container zen-services-inner">
          <div className="zen-services-head">
            <h2 className="zen-section-title">Services</h2>
            <p className="zen-services-desc">
              Everything your brand needs for more clarity, strong positioning, and stable growth.
            </p>
          </div>
          <div className="zen-services-grid">
            {SERVICES_CARDS.map((card) => (
              <Link key={card.title} href={card.href} className="zen-service-card">
                <span className="zen-service-card-title">{card.title}</span>
                <span className="zen-service-card-arrow" aria-hidden="true">
                  <ArrowUpRight size={20} strokeWidth={2.1} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
