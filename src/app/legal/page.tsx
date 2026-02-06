import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Legal | Vampire Kansas City",
  description:
    "Legal disclaimers, photography policy, and code of conduct references for Vampire Kansas City.",
};

export default function LegalPage() {
  return (
    <div className="bg-bg">
      <section className="border-b border-border py-14">
        <Container className="space-y-8">
          <SectionHeading
            eyebrow="Legal"
            title="Disclaimers and policies"
            subtitle="We respect intellectual property and prioritize consent around photography."
          />
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h3 className="text-lg font-semibold text-text">Disclaimer</h3>
              <p className="mt-3 text-sm text-subtle">
                Vampire: The Masquerade is owned by its respective rights
                holders. VKC is a community organization and is not affiliated
                with any rights holders.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h3 className="text-lg font-semibold text-text">
                Photography Policy
              </h3>
              <p className="mt-3 text-sm text-subtle">
                Photos and recordings will be announced in advance. Please ask
                before capturing anyone, and respect no without debate.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-6 md:col-span-2">
              <h3 className="text-lg font-semibold text-text">
                Code of Conduct
              </h3>
              <p className="mt-3 text-sm text-subtle">
                We follow the VKC safety guidelines for consent, inclusion, and
                respectful play. See the Safety page for details.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
