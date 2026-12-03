import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import {
  MENU_LOCATION,
  MENU_SOCIALS,
  SERVICES,
  SKILLS,
  STATS,
  TIMELINE_EVENTS,
} from "./constants";

// TODO: replace with your real email and social URLs.
const CONTACT_EMAIL = "your.email@example.com";

export function ExpertiseContent() {
  return (
    <div className="page-content">
      <header className="subpage-hero">
        <span className="subpage-eyebrow">What I Do</span>
        <h1 className="subpage-title">
          Expertise<span className="subpage-accent">.</span>
        </h1>
        <p className="subpage-lede">
          From the first sketch to the final deployment — I blend visual design,
          motion and engineering to build thoughtful digital products that feel
          as good as they look.
        </p>
      </header>

      <section className="subpage-section">
        <div className="subpage-section-head">
          <span className="subpage-eyebrow">Services</span>
          <h2 className="subpage-heading">How I can help</h2>
        </div>
        <div className="expertise-services">
          {SERVICES.map((service) => (
            <article key={service.number} className="expertise-service">
              <span className="expertise-service__number">{service.number}</span>
              <h3 className="expertise-service__title">{service.title}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="subpage-section">
        <div className="subpage-section-head">
          <span className="subpage-eyebrow">Toolkit</span>
          <h2 className="subpage-heading">Skills & disciplines</h2>
        </div>
        <div className="subpage-tags">
          {SKILLS.map((skill) => (
            <span key={skill} className="subpage-tag">
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section className="subpage-section">
        <div className="subpage-stats">
          {STATS.map((stat) => (
            <div key={stat.label} className="subpage-stat">
              <span className="subpage-stat__value">{stat.value}</span>
              <span className="subpage-stat__label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function AboutContent() {
  return (
    <div className="page-content">
      <header className="subpage-hero">
        <span className="subpage-eyebrow">Behind the Frames</span>
        <h1 className="subpage-title">
          About<span className="subpage-accent">.</span>
        </h1>
        <p className="subpage-lede">
          Not just visuals — a way of telling stories through design, code and
          motion.
        </p>
      </header>

      <section className="subpage-section">
        <div className="about-page-grid">
          <div className="about-page-media">
            <img src="/img 4.png" alt="Portrait of Allen" loading="eager" decoding="async" />
            <span className="about-page-badge">Available for work</span>
          </div>

          <div className="about-page-copy">
            <span className="subpage-eyebrow">About Me</span>
            <h2 className="about-page-heading">
              Creative<br />Developer
            </h2>
            <p>
              I&apos;m a multidisciplinary designer and developer crafting
              thoughtful digital experiences at the intersection of design,
              code, and motion. I believe in the quiet power of restraint —
              where every pixel, every interaction, serves a purpose.
            </p>

            <div className="about-page-stats">
              {STATS.map((stat) => (
                <div key={stat.label} className="subpage-stat">
                  <span className="subpage-stat__value">{stat.value}</span>
                  <span className="subpage-stat__label">{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="subpage-tags">
              {SKILLS.map((skill) => (
                <span key={skill} className="subpage-tag">
                  {skill}
                </span>
              ))}
            </div>

            <Link href="/contact" className="subpage-cta">
              Let&apos;s work together
              <ArrowUpRight size={16} strokeWidth={2.1} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export function EventsContent() {
  return (
    <div className="page-content">
      <header className="subpage-hero">
        <span className="subpage-eyebrow">Journey</span>
        <h1 className="subpage-title">
          Events &amp; Trainings<span className="subpage-accent">.</span>
        </h1>
        <p className="subpage-lede">
          Workshops, competitions and milestones that shaped the way I build and
          tell stories.
        </p>
      </header>

      <section className="subpage-section">
        <div className="events-list">
          {TIMELINE_EVENTS.map((item, i) => (
            <article key={`${item.year}-${item.title}-${i}`} className="event-row">
              <span className="event-year">{item.year}</span>
              <div className="event-line" aria-hidden="true">
                <span className="event-dot" />
              </div>
              <div className="event-content">
                <span className="event-type">{item.type}</span>
                <h2>{item.title}</h2>
                <p>{item.details}</p>
              </div>
              <div className="event-media">
                <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export function ContactContent() {
  return (
    <div className="page-content">
      <header className="subpage-hero">
        <span className="subpage-eyebrow">Get in Touch</span>
        <h1 className="subpage-title">
          Let&apos;s Work Together<span className="subpage-accent">.</span>
        </h1>
        <p className="subpage-lede">
          Have a story worth telling? Tell me about the idea and let&apos;s make
          something people remember.
        </p>
      </header>

      <section className="subpage-section">
        <div className="contact-page-grid">
          <div className="contact-page-card">
            <span className="subpage-eyebrow">Email</span>
            <a href={`mailto:${CONTACT_EMAIL}`} className="contact-page-mail">
              <Mail size={18} strokeWidth={2} aria-hidden="true" />
              {CONTACT_EMAIL}
            </a>
            <p className="contact-page-copy">
              Share your project, timeline and goals. I usually reply within a
              couple of days.
            </p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="subpage-cta">
              Start a conversation
              <ArrowUpRight size={16} strokeWidth={2.1} aria-hidden="true" />
            </a>
          </div>

          <div className="contact-page-side">
            <div className="contact-page-block">
              <span className="subpage-eyebrow">
                <MapPin size={14} strokeWidth={2} aria-hidden="true" /> Based in
              </span>
              <p className="contact-page-location">
                {MENU_LOCATION.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </p>
            </div>

            <div className="contact-page-block">
              <span className="subpage-eyebrow">Social</span>
              <div className="contact-page-socials">
                {MENU_SOCIALS.map((social) => (
                  <a key={social} href="#" target="_blank" rel="noopener noreferrer">
                    {social}
                    <ArrowUpRight size={14} strokeWidth={2.1} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
