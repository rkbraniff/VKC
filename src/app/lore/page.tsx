import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { rumors } from "@/content/rumors";

export const metadata: Metadata = {
  title: "Lore | Vampire Kansas City",
  description:
    "Public facing lore for Vampire Kansas City, including the multiverse link between Veil of Eternity and First Nights.",
};

export default function LorePage() {
  return (
    <div className="bg-bg">
      <section className="border-b border-border py-14">
        <Container className="space-y-6">
          <SectionHeading
            eyebrow="Lore"
            title="A spoiler safe guide to the multiverse"
            subtitle="We keep public lore accessible and leave the deepest secrets in play."
          />
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h3 className="text-lg font-semibold text-text">VKC</h3>
              <p className="mt-2 text-sm text-subtle">
                Vampire Kansas City is the production banner for our community
                play, events, and safety culture.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h3 className="text-lg font-semibold text-text">
                Veil of Eternity
              </h3>
              <p className="mt-2 text-sm text-subtle">
                The prior chronicle ended in April 2025. It shaped the city we
                play in now, even if the details differ.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h3 className="text-lg font-semibold text-text">First Nights</h3>
              <p className="mt-2 text-sm text-subtle">
                First Nights is a spiritual successor in an alternate
                continuity. Think of it as a multiverse branch with familiar
                themes.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h3 className="text-lg font-semibold text-text">
                Echoes Across Timelines
              </h3>
              <p className="mt-2 text-sm text-subtle">
                Many NPCs and events have echoes across timelines. They are not
                identical, but they resonate.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-border py-14">
        <Container className="grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            <SectionHeading
              eyebrow="Voices"
              title="How lore is delivered"
              subtitle="Some stories arrive through VKC dispatches, others through in character voices."
            />
            <p className="text-sm text-subtle">
              You may hear from the unseen elder Dragomir, a figure who operates
              far in the background. Their words are rare, careful, and never
              the full truth.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-muted p-6">
            <p className="text-sm font-semibold text-text">Rumors</p>
            <ul className="mt-3 space-y-2 text-sm text-subtle">
              {rumors.map((rumor) => (
                <li key={rumor}>{rumor}</li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </div>
  );
}
