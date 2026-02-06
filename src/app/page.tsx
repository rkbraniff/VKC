import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import EventCard from "@/components/EventCard";
import SectionHeading from "@/components/SectionHeading";
import { events } from "@/content/events";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Vampire Kansas City",
  description:
    "Vampire Kansas City is the production banner for beginner friendly Vampire: The Masquerade community play in Kansas City.",
};

export default function HomePage() {
  const previewEvents = events.slice(0, 3);

  return (
    <div className="bg-bg">
      <section className="border-b border-border bg-gradient-to-b from-bg via-bg to-muted/40">
        <Container className="grid gap-10 py-16 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-subtle">
              Vampire Kansas City
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-text md:text-5xl">
              Vampire: The Masquerade in Kansas City
            </h1>
            <p className="text-lg text-subtle">
              Beginner-friendly. Mentor-supported. Live play on Mondays.
            </p>
            <p className="text-sm text-subtle">
              VKC is the production banner for vampire games and events in
              Kansas City. We focus on clarity, onboarding, and trust so new
              players can join with confidence.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={siteConfig.discordUrl}
                className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-bg transition hover:bg-accent-strong"
              >
                Join the Discord
              </a>
              <Link
                href="/first-nights"
                className="inline-flex items-center justify-center rounded-full border border-border px-6 py-3 text-sm font-semibold text-text transition hover:border-accent hover:text-accent"
              >
                Come Monday Night
              </Link>
              <a
                href={siteConfig.newPlayerKitUrl}
                className="inline-flex items-center justify-center rounded-full border border-border px-6 py-3 text-sm font-semibold text-subtle"
                aria-disabled="true"
              >
                New Player Kit
              </a>
            </div>
          </div>
          <div className="rounded-3xl border border-border bg-surface p-6">
            <h2 className="text-xl font-semibold text-text">
              First Nights at {siteConfig.venue.name}
            </h2>
            <p className="mt-3 text-sm text-subtle">
              Our flagship chronicle meets at {siteConfig.venue.name}, known in
              game as the {siteConfig.venue.inWorldName}. Discord supports soft
              roleplay, but experience is earned live only.
            </p>
            <div className="mt-6 rounded-2xl border border-border bg-muted p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-subtle">
                Multiverse Note
              </p>
              <p className="mt-2 text-sm text-subtle">
                First Nights is an alternate reality successor to Veil of
                Eternity. Familiar themes return in new forms.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-border py-14">
        <Container className="space-y-10">
          <SectionHeading
            eyebrow="Why VKC"
            title="A welcoming banner for dark stories"
            subtitle="We build safe, consistent spaces for horror play that stays respectful and collaborative."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Beginner Onboarding",
                text: "Clear rules, gentle starts, and patient guidance so your first session feels grounded.",
              },
              {
                title: "Mentorship",
                text: "Experienced players partner with newcomers to keep scenes safe, clear, and fun.",
              },
              {
                title: "Live Events",
                text: "Weekly play anchored in Kansas City, with special events throughout the season.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-border bg-surface p-6"
              >
                <h3 className="text-lg font-semibold text-text">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm text-subtle">{feature.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-border py-14">
        <Container className="space-y-8">
          <SectionHeading
            eyebrow="Upcoming"
            title="Next sessions and gatherings"
            subtitle="Plan ahead. Add a reminder and bring a friend."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {previewEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
          <Link
            href="/events"
            className="inline-flex items-center text-sm font-semibold text-accent hover:text-accent-strong"
          >
            View full events calendar
          </Link>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-muted px-6 py-8 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-subtle">
                Safety First
              </p>
              <p className="mt-2 text-base text-text">
                Our community standards are consent forward, trauma informed,
                and inclusive.
              </p>
            </div>
            <Link
              href="/safety"
              className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-bg transition hover:bg-accent-strong"
            >
              Read the Safety Guide
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
