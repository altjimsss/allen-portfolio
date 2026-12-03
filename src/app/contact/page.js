import SubpageNav from "../../components/portfolio/SubpageNav";
import { ContactContent } from "../../components/portfolio/PageContent";

export const metadata = {
  title: "Contact — ALLENS SPACE",
  description: "Get in touch — let's work together.",
};

export default function ContactPage() {
  return (
    <main className="subpage contact-page">
      <SubpageNav />
      <ContactContent />
    </main>
  );
}
