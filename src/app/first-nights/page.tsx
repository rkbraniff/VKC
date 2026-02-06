import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { faqs } from "@/content/faqs";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "First Nights | Vampire Kansas City",
  description:
    "First Nights is a beginner friendly Vampire: The Masquerade chronicle in Kansas City with weekly Monday play and mentor support.",
};

export default function FirstNightsPage() {
  return (
    <div className="bg-bg">
      <section className="border-b border-border py-14">
        <Container className="grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            <SectionHeading
              eyebrow="First Nights"
              title="Your first step into the chronicle"
              subtitle="Beginner friendly, mentor supported, and built around weekly live play."
            />
            <p className="text-sm text-subtle">
              First Nights meets every Monday at {siteConfig.venue.name} in
              Kansas City, known in game as the {siteConfig.venue.inWorldName}.
              Discord supports soft roleplay and coordination, but experience is
              earned live only.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-6">
            <p className="text-sm font-semibold text-text">
              Venue Note
            </p>
            <p className="mt-2 text-sm text-subtle">
              {siteConfig.venue.name} is a public venue. Please respect the
              space, staff, and other guests. We keep our play clear, calm, and
              inclusive.
            </p>
            <div className="mt-4 rounded-xl border border-border bg-muted p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-subtle">
                In Game Name
              </p>
              <p className="mt-1 text-sm text-text">
                The Fang and Chalice
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-border py-14">
        <Container className="space-y-10">
          <SectionHeading
            eyebrow="Monday Flow"
            title="What happens on a Monday"
            subtitle="A clear rhythm keeps the night welcoming and focused."
          />
          <div className="grid gap-6 md:grid-cols-4">
            {[
              {
                title: "Check In",
                text: "Arrival, introductions, and a quick safety reminder.",
              },
              {
                title: "Opening Scenes",
                text: "Guided scenes to establish tone and connect new faces.",
              },
              {
                title: "Live Play",
                text: "Storytelling, conflict resolution, and character growth.",
              },
              {
                title: "Wrap Up",
                text: "Debrief, safety check, and next week preview.",
              },
            ].map((step) => (
              <div
                key={step.title}
                className="rounded-2xl border border-border bg-surface p-5"
              >
                <h3 className="text-base font-semibold text-text">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-subtle">{step.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-border py-14">
        <Container className="space-y-10">
          <SectionHeading
            eyebrow="Start Here"
            title="How to start in three steps"
            subtitle="You do not need a full character or a rules deep dive to begin."
          />
          <ol className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Join the Discord",
                text: "Introduce yourself, grab the new player role, and ask for a mentor.",
              },
              {
                title: "Bring a concept",
                text: "Arrive with a simple character idea. We will help refine it.",
              },
              {
                title: "Show up Monday",
                text: "Arrive a bit early for check in and a calm start.",
              },
            ].map((item, index) => (
              <li
                key={item.title}
                className="rounded-2xl border border-border bg-surface p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-subtle">
                  Step {index + 1}
                </p>
                <h3 className="mt-2 text-base font-semibold text-text">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-subtle">{item.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-b border-border py-14">
        <Container className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <div className="space-y-3">
            <SectionHeading
              eyebrow="Mentor Culture"
              title="Guidance without gatekeeping"
              subtitle="Mentors help new players navigate rules, tone, and safety so the story stays collaborative."
            />
            <p className="text-sm text-subtle">
              Mentors are here to translate mechanics, support boundaries, and
              make sure your first scenes feel clear. You never have to play
              alone on your first night.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-muted p-6">
            <p className="text-sm font-semibold text-text">Mentor Sign Up</p>
            <p className="mt-2 text-sm text-subtle">
              If you are a returning player and want to support new members,
              reach out and we will get you onboarded.
            </p>
            <a
              href={`mailto:${siteConfig.contact.mentorEmail}`}
              className="mt-4 inline-flex items-center text-sm font-semibold text-accent hover:text-accent-strong"
            >
              Email {siteConfig.contact.mentorEmail}
            </a>
          </div>
        </Container>
      </section>

      <section className="py-14">
        <Container className="space-y-8">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions from new players"
            subtitle="Short answers to help you step in with confidence."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-border bg-surface p-5"
              >
                <h3 className="text-base font-semibold text-text">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm text-subtle">{faq.answer}</p>
              </div>
            ))}
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center text-sm font-semibold text-accent hover:text-accent-strong"
          >
            Still have questions? Contact the team.
          </Link>
        </Container>
      </section>
    </div>
  );
}
