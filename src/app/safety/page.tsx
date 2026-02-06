import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Safety | Vampire Kansas City",
  description:
    "Safety, consent, inclusivity, and trauma informed play guidelines for Vampire Kansas City.",
};

export default function SafetyPage() {
  return (
    <div className="bg-bg">
      <section className="border-b border-border py-14">
        <Container className="space-y-8">
          <SectionHeading
            eyebrow="Safety"
            title="Community standards and consent culture"
            subtitle="We prioritize inclusive, trauma informed play with clear boundaries."
          />
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h3 className="text-lg font-semibold text-text">Inclusion</h3>
              <p className="mt-3 text-sm text-subtle">
                Our table is for everyone. We do not tolerate hate speech,
                harassment, or discrimination. Respect names, pronouns, and
                boundaries at all times.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h3 className="text-lg font-semibold text-text">
                Trauma Informed Play
              </h3>
              <p className="mt-3 text-sm text-subtle">
                We build stories that can be intense without harming people.
                You can opt out of themes, call a pause, or step away at any
                time.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h3 className="text-lg font-semibold text-text">Consent</h3>
              <p className="mt-3 text-sm text-subtle">
                Ask before touch, respect no without debate, and check in
                during scenes. Consent can be withdrawn at any time.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h3 className="text-lg font-semibold text-text">
                Boundaries and Tools
              </h3>
              <p className="mt-3 text-sm text-subtle">
                We use safety tools such as scene pauses, off limits topics, and
                clear out of character signals. If you are unsure, ask a mentor
                or staff member.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-14">
        <Container className="grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            <SectionHeading
              eyebrow="If Something Goes Wrong"
              title="What to do in the moment"
              subtitle="We will support you and take concerns seriously."
            />
            <ol className="space-y-4 text-sm text-subtle">
              <li>
                1. Step away from the scene or call a pause. Your safety comes
                first.
              </li>
              <li>
                2. Find a staff member or mentor. We can help de escalate and
                document the issue.
              </li>
              <li>
                3. Follow up by email if you want privacy or a written record.
              </li>
            </ol>
          </div>
          <div className="rounded-2xl border border-border bg-muted p-6">
            <p className="text-sm font-semibold text-text">Contact for help</p>
            <p className="mt-2 text-sm text-subtle">
              You can reach the team for support and reporting.
            </p>
            <div className="mt-4 space-y-2 text-sm">
              <a
                href={`mailto:${siteConfig.contact.helloEmail}`}
                className="block font-semibold text-accent hover:text-accent-strong"
              >
                {siteConfig.contact.helloEmail}
              </a>
              <a
                href={`mailto:${siteConfig.contact.reportEmail}`}
                className="block font-semibold text-accent hover:text-accent-strong"
              >
                {siteConfig.contact.reportEmail}
              </a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
