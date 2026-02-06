import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import EventCard from "@/components/EventCard";
import { events } from "@/content/events";

export const metadata: Metadata = {
  title: "Events | Vampire Kansas City",
  description:
    "Upcoming Vampire: The Masquerade events in Kansas City, including weekly First Nights and special gatherings.",
};

export default function EventsPage() {
  return (
    <div className="bg-bg">
      <section className="border-b border-border py-14">
        <Container className="space-y-8">
          <SectionHeading
            eyebrow="Events"
            title="Upcoming nights in Kansas City"
            subtitle="Weekly play plus special events and workshops."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
          <p className="text-sm text-subtle">
            Add to Calendar links are placeholders. Official invites are shared
            on Discord.
          </p>
        </Container>
      </section>
    </div>
  );
}
