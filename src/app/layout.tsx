import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileDiscordCTA from "@/components/MobileDiscordCTA";
import MessagingShell from "@/components/messaging/MessagingShell";
import { siteConfig } from "@/lib/siteConfig";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-ui",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vampire Kansas City",
  description:
    "VKC is the production banner for Vampire: The Masquerade community play in Kansas City, with beginner friendly events and a welcoming culture.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cormorant.variable} ${inter.variable}`}
    >
      <body
        className="bg-bg text-text antialiased"
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-surface focus:px-4 focus:py-2 focus:text-text"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="min-h-screen pb-24 md:pb-0">
          {children}
        </main>
        <Footer />
        <MessagingShell />
        <MobileDiscordCTA discordUrl={siteConfig.discordUrl} />
      </body>
    </html>
  );
}
