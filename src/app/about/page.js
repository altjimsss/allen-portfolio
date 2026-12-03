import SubpageNav from "../../components/portfolio/SubpageNav";
import { AboutContent } from "../../components/portfolio/PageContent";

export const metadata = {
  title: "About — ALLENS SPACE",
  description: "About Allen — a multidisciplinary designer and developer.",
};

export default function AboutPage() {
  return (
    <main className="subpage about-page">
      <SubpageNav />
      <AboutContent />
    </main>
  );
}
