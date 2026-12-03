import SubpageNav from "../../components/portfolio/SubpageNav";
import { EventsContent } from "../../components/portfolio/PageContent";

export const metadata = {
  title: "Events & Trainings — ALLENS SPACE",
  description: "A timeline of events, trainings and milestones.",
};

export default function EventsPage() {
  return (
    <main className="subpage events-page">
      <SubpageNav />
      <EventsContent />
    </main>
  );
}
