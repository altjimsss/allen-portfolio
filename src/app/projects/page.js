import { ALL_PROJECTS } from "../../components/portfolio/constants";
import SubpageNav from "../../components/portfolio/SubpageNav";
import ScrollBackHome from "../../components/portfolio/ScrollBackHome";
import HelixRibbonHero from "../../components/ui/helix-ribbon-hero";

export const metadata = {
  title: "Projects - ALLENS SPACE",
  description: "The full archive of selected work and projects by Allen.",
};

const PROJECTS = ALL_PROJECTS.map((project) => ({
  src: project.image,
  title: project.title,
  category: project.category,
  year: project.year,
  href: `/projects/${project.slug}`,
}));

export default function ProjectsPage() {
  return (
    <main className="all-projects-page">
      <SubpageNav />
      <ScrollBackHome />
      <HelixRibbonHero
        greeting="From Vision"
        name="to Reality"
        portrait="/profile-placeholder.svg"
        portraitAlt="Profile photo placeholder"
        projects={PROJECTS}
        count={`( ${PROJECTS.length} projects )`}
        bio="A complete archive of digital experiences, products, systems and experiments - from tourism platforms and real estate sites to full-scale management systems."
        scrollHint="Scroll to explore"
        background="var(--background)"
        foreground="var(--foreground)"
        showNav={false}
        className="hrh-title-case"
      />
    </main>
  );
}
