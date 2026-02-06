import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import DispatchCard from "@/components/DispatchCard";
import { dispatches } from "@/content/dispatches";

export const metadata: Metadata = {
  title: "Dispatches | Vampire Kansas City",
  description:
    "Community updates and in character dispatches from Vampire Kansas City.",
};

export default function DispatchesPage() {
  return (
    <div className="bg-bg">
      <section className="border-b border-border py-14">
        <Container className="space-y-8">
          <SectionHeading
            eyebrow="Dispatches"
            title="VKC updates and voices"
            subtitle="Official notes from the team and in character signals from the city."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {dispatches.map((dispatch) => (
              <DispatchCard key={dispatch.id} dispatch={dispatch} />
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
