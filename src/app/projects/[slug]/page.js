"use client";

import { useParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { ALL_PROJECTS, FEATURE_SECTIONS } from "../../../components/portfolio/constants";
import SubpageNav from "../../../components/portfolio/SubpageNav";

// Map ALL_PROJECTS and FEATURE_SECTIONS to slug-keyed lookup
const slugMap = Object.fromEntries(
  ALL_PROJECTS.map((project) => [project.slug, project])
);
slugMap.taal = FEATURE_SECTIONS[0];
slugMap["jewellz-realty"] = FEATURE_SECTIONS[1];
slugMap["anomaly-tracker"] = FEATURE_SECTIONS[2];

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = slugMap[slug];

  if (!project) {
    return (
      <main className="proj-detail-wrapper">
        <SubpageNav />
        <div className="proj-detail-not-found">
          <h1>Project not found</h1>
        </div>
      </main>
    );
  }

  return (
    <main className="proj-detail-wrapper">
      <SubpageNav />

      {/* Hero image */}
      <div className="proj-detail-hero">
        <img src={project.image} alt={project.title} className="proj-detail-hero__img" />
        <div className="proj-detail-hero__overlay" />
        <div className="proj-detail-hero__meta">
          <span className="proj-detail-category">{project.category}</span>
          <span className="proj-detail-year">{project.year}</span>
        </div>
        <h1 className="proj-detail-title">{project.title}</h1>
      </div>

      {/* Content */}
      <div className="proj-detail-content">
        {/* Info grid */}
        <div className="proj-detail-info">
          <div className="proj-detail-info__item">
            <span className="proj-detail-info__label">Role</span>
            <span className="proj-detail-info__value">{project.role}</span>
          </div>
          <div className="proj-detail-info__item">
            <span className="proj-detail-info__label">Year</span>
            <span className="proj-detail-info__value">{project.year}</span>
          </div>
          <div className="proj-detail-info__item">
            <span className="proj-detail-info__label">Category</span>
            <span className="proj-detail-info__value">{project.category}</span>
          </div>
        </div>

        {/* Description */}
        <p className="proj-detail-desc">{project.description}</p>

        {/* Language stats */}
        {project.languageStats && (
          <div className="proj-detail-langs">
            <span className="proj-detail-langs__label">Stack</span>
            <div className="proj-detail-langs__bar">
              {project.languageStats.map((lang) => (
                <div
                  key={lang.name}
                  className="proj-detail-langs__segment"
                  style={{ width: `${lang.percent}%`, background: lang.color }}
                  title={`${lang.name} ${lang.percent}%`}
                />
              ))}
            </div>
            <div className="proj-detail-langs__legend">
              {project.languageStats.map((lang) => (
                <span key={lang.name} className="proj-detail-langs__legend-item">
                  <span className="proj-detail-langs__dot" style={{ background: lang.color }} />
                  {lang.name} <em>{lang.percent}%</em>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Slides (Anomaly Tracker) */}
        {project.slides && (
          <div className="proj-detail-slides">
            {project.slides.map((src, i) => (
              <img key={i} src={src} alt={`${project.title} screenshot ${i + 1}`} className="proj-detail-slide" loading="lazy" decoding="async" />
            ))}
          </div>
        )}

        {/* CTA Links */}
        <div className="proj-detail-ctas">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="proj-detail-cta proj-detail-cta--primary">
              View Live
              <ArrowUpRight size={16} strokeWidth={2.1} aria-hidden="true" />
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="proj-detail-cta proj-detail-cta--secondary">
              GitHub
              <ArrowUpRight size={16} strokeWidth={2.1} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </main>
  );
}

