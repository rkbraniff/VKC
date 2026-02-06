import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Contact | Vampire Kansas City",
  description:
    "Contact Vampire Kansas City for questions, onboarding help, or safety concerns.",
};

export default function ContactPage() {
  return (
    <div className="bg-bg">
      <section className="border-b border-border py-14">
        <Container className="grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Contact"
              title="Reach the VKC team"
              subtitle="We respond as quickly as possible, usually within a few days."
            />
            <form className="space-y-4" action="#" method="post">
              <div>
                <label className="text-sm font-semibold text-text" htmlFor="name">
                  Your name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-text"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-text" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-text"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-text" htmlFor="topic">
                  Topic
                </label>
                <select
                  id="topic"
                  name="topic"
                  className="mt-2 w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-text"
                >
                  <option>New player onboarding</option>
                  <option>Event question</option>
                  <option>Safety concern</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label
                  className="text-sm font-semibold text-text"
                  htmlFor="message"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="How can we help?"
                  className="mt-2 w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-text"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-bg transition hover:bg-accent-strong"
              >
                Send message
              </button>
              <p className="text-xs text-subtle">
                This form is a placeholder. For now, email us directly.
              </p>
            </form>
          </div>
          <div className="space-y-6">
            <div className="rounded-2xl border border-border bg-surface p-6">
              <p className="text-sm font-semibold text-text">Email</p>
              <a
                href={`mailto:${siteConfig.contact.helloEmail}`}
                className="mt-2 block text-sm font-semibold text-accent hover:text-accent-strong"
              >
                {siteConfig.contact.helloEmail}
              </a>
              <a
                href={`mailto:${siteConfig.contact.reportEmail}`}
                className="mt-2 block text-sm font-semibold text-accent hover:text-accent-strong"
              >
                {siteConfig.contact.reportEmail}
              </a>
            </div>
            <div className="rounded-2xl border border-border bg-muted p-6">
              <p className="text-sm font-semibold text-text">Social</p>
              <div className="mt-3 space-y-2 text-sm text-subtle">
                {siteConfig.socials.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    className="block hover:text-text"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
