import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import AdminReportsPanel from "@/components/messaging/AdminReportsPanel";

export const metadata: Metadata = {
  title: "Admin Reports | Vampire Kansas City",
  description:
    "Assigned sealed report cases for VKC admins and moderators in the Kansas City domain.",
};

export default function AdminReportsPage() {
  return (
    <div className="bg-bg py-12">
      <Container className="space-y-8">
        <SectionHeading
          eyebrow="Admin"
          title="Sealed Moderation Docket"
          subtitle="Only assigned case admins and report authors can access case content."
        />
        <AdminReportsPanel />
      </Container>
    </div>
  );
}
