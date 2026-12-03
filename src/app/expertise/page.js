import SubpageNav from "../../components/portfolio/SubpageNav";
import { ExpertiseContent } from "../../components/portfolio/PageContent";

export const metadata = {
  title: "Expertise — ALLENS SPACE",
  description: "Services and skills — from visual identity to full-stack development.",
};

export default function ExpertisePage() {
  return (
    <main className="subpage expertise-page">
      <SubpageNav />
      <ExpertiseContent />
    </main>
  );
}
