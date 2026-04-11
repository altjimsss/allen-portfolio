import { useEffect, useState } from "react";
import SharpStar from "./SharpStar";
import DecryptedText from "../ui/decrypted-text";
import {
  FEATURE_SECTIONS,
  MENU_LOCATION,
  MENU_PAGES,
  MENU_SOCIALS,
  MENU_TITLE,
  PROJECTS,
  SERVICES,
  SKILLS,
  STATS,
  TIMELINE_EVENTS,
} from "./constants";

function SocialIcon({ name }) {
  if (name === "FACEBOOK") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M14 8h2V5h-2c-2.6 0-4 1.6-4 4.2V11H8v3h2v5h3v-5h2.3l.7-3H13V9.4c0-.9.5-1.4 1-1.4Z"
          fill="currentColor"
        />
      </svg>
    );
  }
  if (name === "INSTAGRAM") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="3.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
      </svg>
    );
  }
  if (name === "LINKEDIN") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="9" width="3" height="10" fill="currentColor" />
        <circle cx="5.5" cy="5.5" r="1.6" fill="currentColor" />
        <path
          d="M10 9h3v1.4c.6-1 1.7-1.8 3.6-1.8 2.8 0 3.9 1.8 3.9 4.6V19h-3v-5.1c0-1.4-.3-2.6-1.9-2.6-1.7 0-2.3 1.3-2.3 2.6V19h-3V9Z"
          fill="currentColor"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.02c-3.34.73-4.04-1.61-4.04-1.61-.55-1.38-1.34-1.75-1.34-1.75-1.1-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.08 1.84 2.83 1.31 3.52 1 .11-.79.42-1.31.76-1.61-2.66-.3-5.46-1.33-5.46-5.91 0-1.31.47-2.39 1.24-3.23-.12-.31-.54-1.55.12-3.23 0 0 1.01-.32 3.3 1.23a11.42 11.42 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.68.24 2.92.12 3.23.77.84 1.24 1.92 1.24 3.23 0 4.6-2.81 5.6-5.49 5.9.43.37.81 1.11.81 2.25v3.33c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function PortfolioView({ refs, handleMenuToggle }) {
  const [textLoading, setTextLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setTextLoading(false), 1400);
    return () => clearTimeout(timer);
  }, []);

  const {
    containerRef,
    menuRef,
    menuButtonRef,
    menuButtonTextRef,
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
  } = refs;

  return (
    <main ref={containerRef}>
      <div className="mn-nav">
        <div className="mn-nav_logo">
          <img src="/alien.svg" alt="Alien icon" />
          <span>Allen&apos;s Space</span>
        </div>
        <div className="mn-nav_menu">
          <div
            ref={menuButtonRef}
            className="mn-nav_menu_button"
            onClick={handleMenuToggle}
          >
            <div className="mn-nav_menu_button_text">
              <span ref={menuButtonTextRef}>Menu</span>
            </div>
            <div className="mn-nav_menu_button_circle"></div>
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
                    {page}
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
            </div>
          </div>
          <div className="mn-menu_row">
            <div ref={menuMediaRef} className="mn-menu_row_media">
              <img
                src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExd2c3dndiMmliZ3lhY2t6dDM5MnFqbTYwcmxlMmJ4bXA2aTcycWY3NiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/l0MYSgw9ol1zwkuQM/giphy.gif"
                alt=""
              />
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

      <div
        ref={wrapperRef}
        style={{
          position: "relative",
          width: "100%",
          height: "100vh",
          overflow: "hidden",
        }}
      >
        <section className="one" ref={(el) => (sectionsRef.current[0] = el)}>
          <div className="container">
            <div className="one-content">
              <h1>
                <span className="line-wrap">
                  <span
                    className="line"
                    ref={(el) => (heroLinesRef.current[0] = el)}
                  >
                    let&apos;s make
                  </span>
                </span>
                <span className="line-wrap">
                  <span
                    className="line"
                    ref={(el) => (heroLinesRef.current[1] = el)}
                  >
                    your projects
                  </span>
                </span>
                <span className="line-wrap">
                  <span
                    className="line script"
                    ref={(el) => (heroLinesRef.current[2] = el)}
                  >
                    unforgettable—
                    <span
                      ref={heroStarRef}
                      className="hero-star"
                      style={{
                        display: "inline-block",
                        width: "0.6em",
                        height: "0.6em",
                        marginLeft: "0.15em",
                        verticalAlign: "middle",
                        transformOrigin: "center center",
                      }}
                    >
                      <SharpStar
                        stop1Ref={starStop1Ref}
                        stop2Ref={starStop2Ref}
                        style={{
                          width: "100%",
                          height: "100%",
                          display: "block",
                        }}
                      />
                    </span>
                  </span>
                </span>
              </h1>

              <p ref={heroParagraphRef}>
                From concept to creation, every project here is crafted to be
                distinctive, functional, and built to leave a lasting impression.
              </p>
              <div className="one-divider" ref={heroDividerRef}></div>
              <div className="one-socials">
                {["FACEBOOK", "INSTAGRAM", "LINKEDIN", "GITHUB"].map((social, i) => (
                  <a
                    key={social}
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    ref={(el) => (heroSocialsRef.current[i] = el)}
                  >
                    <SocialIcon name={social} />
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {FEATURE_SECTIONS.map((item, index) => (
          <section
            key={item.className}
            className={`${item.className} ${textLoading ? "is-loading-text" : "is-text-loaded"}`}
            ref={(el) => (sectionsRef.current[index + 1] = el)}
          >
            <div className="container">
              <div className="feature-media-row">
                <div className="img website-shot">
                  <div className="website-shot-chrome">
                    <span></span>
                    <span></span>
                    <span></span>
                    <div className="website-shot-url">https://portfolio.dev</div>
                    <a
                      className="website-shot-link"
                      href="https://github.com/altjimsss/mabini-tourism"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open GitHub repository"
                      title="Open GitHub repository"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.02c-3.34.73-4.04-1.61-4.04-1.61-.55-1.38-1.34-1.75-1.34-1.75-1.1-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.08 1.84 2.83 1.31 3.52 1 .11-.79.42-1.31.76-1.61-2.66-.3-5.46-1.33-5.46-5.91 0-1.31.47-2.39 1.24-3.23-.12-.31-.54-1.55.12-3.23 0 0 1.01-.32 3.3 1.23a11.42 11.42 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.68.24 2.92.12 3.23.77.84 1.24 1.92 1.24 3.23 0 4.6-2.81 5.6-5.49 5.9.43.37.81 1.11.81 2.25v3.33c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z"
                          fill="currentColor"
                        />
                      </svg>
                    </a>
                    <a
                      className="website-shot-link"
                      href="https://portfolio.dev"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open portfolio website"
                    >
                      &#8599;
                    </a>
                  </div>
                  <img src={item.image} alt={item.title} />
                </div>
                <aside className="feature-side">
                  {textLoading ? (
                    <span className="text-skeleton feature-label-skeleton"></span>
                  ) : (
                    <span className="feature-side-label">
                      <DecryptedText text="Project Snapshot" duration={900} revealSpeed={26} />
                    </span>
                  )}
                  {textLoading ? (
                    <div className="feature-desc-skeleton">
                      <span className="text-skeleton"></span>
                      <span className="text-skeleton"></span>
                      <span className="text-skeleton"></span>
                      <span className="text-skeleton short"></span>
                    </div>
                  ) : (
                    <p className="feature-side-desc">
                      <DecryptedText text={item.description} />
                    </p>
                  )}
                  <a
                    className="feature-side-link"
                    href="https://github.com/altjimsss/mabini-tourism"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    github.com/altjimsss/mabini-tourism
                  </a>
                </aside>
              </div>
              <div className="feature-heading-line" aria-hidden="true"></div>
              <h1>
                {textLoading ? (
                  <span className="text-skeleton feature-title-skeleton"></span>
                ) : (
                  item.title
                )}
              </h1>
              {textLoading ? (
                <span className="text-skeleton feature-caption-skeleton"></span>
              ) : (
                <p>Built for speed, clarity, and impact.</p>
              )}
            </div>
          </section>
        ))}

        <div ref={projectsSectionRef} className="projects-section">
          <div ref={leftColumnRef} className="projects-left-column">
            <div className="image-stack-wrapper">
              <div ref={imageStackRef} className="image-stack">
                <div ref={section6SlotRef} className="section6-slot"></div>
                {PROJECTS.map((project, i) => (
                  <div
                    key={project.title}
                    ref={(el) => (stackedImagesRef.current[i] = el)}
                    className="stacked-image-item"
                  >
                    <img src={project.image} alt={project.title} />
                    <div className="stacked-image-overlay">
                      <span className="stacked-image-number">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3>{project.title}</h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="projects-right-column">
            <div className="projects-header">
              <span className="projects-label">Selected Work</span>
              <h1>Projects</h1>
            </div>
            <div className="services-list">
              {SERVICES.map((service) => (
                <div key={service.number} className="service-item">
                  <span className="service-number">{service.number}</span>
                  <span className="service-title">{service.title}</span>
                </div>
              ))}
            </div>
            <div className="projects-description">
              <p>
                We craft digital experiences that blend aesthetics with
                functionality, creating meaningful connections between brands
                and their audiences.
              </p>
            </div>
          </div>
        </div>

        <div ref={aboutSectionRef} className="about-section">
          <div ref={aboutScrollRef} className="about-scroll">
            <div className="about-inner">
              <div className="about-image-col">
                <div className="about-image-wrapper about-animate">
                  <img src="/img 4.png" alt="Portrait" />
                  <div className="about-image-badge about-animate">
                    <span>Available for work</span>
                  </div>
                </div>
              </div>

              <div className="about-content-col">
                <span className="about-label about-animate">About Me</span>
                <h1 className="about-heading about-animate">
                  Creative<br />Developer
                </h1>
                <p className="about-bio about-animate">
                  I&apos;m a multidisciplinary designer and developer based in
                  Tokyo, crafting thoughtful digital experiences at the
                  intersection of design, code, and motion. I believe in the
                  quiet power of restraint - where every pixel, every
                  interaction, serves a purpose.
                </p>
                <div className="about-stats about-animate">
                  {STATS.map((stat) => (
                    <div key={stat.label} className="about-stat">
                      <span className="about-stat-value">{stat.value}</span>
                      <span className="about-stat-label">{stat.label}</span>
                    </div>
                  ))}
                </div>
                <div className="about-skills about-animate">
                  {SKILLS.map((skill) => (
                    <span key={skill} className="about-skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="about-timeline">
              <div className="timeline-inner">
                <div className="timeline-header">
                  <span className="timeline-label">Journey</span>
                  <h2>Events and Trainings</h2>
                </div>

                <div className="timeline-gallery">
                  <div className="timeline-gallery-main">
                    <img src="/img 2.jpg" alt="Team collaboration moment" />
                  </div>
                  <div className="timeline-gallery-side">
                    <img src="/img 3.png" alt="Group event photo" />
                    <div className="timeline-gallery-cert">
                      <div className="about-cta timeline-cta">
                        <span className="about-cta-text">Let&apos;s work together</span>
                        <span className="about-cta-arrow">&#8599;</span>
                      </div>
                      <img src="/img 4.png" alt="Certificates and achievements wall" />
                    </div>
                  </div>
                </div>

                <div className="timeline-list">
                  {TIMELINE_EVENTS.map((item, i) => (
                    <article key={`${item.year}-${item.title}-${i}`} className="timeline-item">
                      <span className="timeline-year">{item.year}</span>
                      <div className="timeline-dot" aria-hidden="true"></div>
                      <div className="timeline-content">
                        <span className="timeline-type">{item.type}</span>
                        <h3>{item.title}</h3>
                        <p>{item.details}</p>
                      </div>
                      <div className="timeline-media">
                        <img src={item.image} alt={item.title} />
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer
        ref={footerRef}
        style={{
          height: "50vh",
          width: "100%",
          backgroundColor: "#0a0a0a",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderTop: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <p>(c) 2024 by Jae. All rights reserved.</p>
      </footer>
    </main>
  );
}
