import type { Metadata } from "next";
import Link from "next/link";
import { DownloadButton } from "@/components/DownloadButton";
import { HeroCard } from "@/components/HeroCard";
import { GetSection, HostsSection, HowSection, VibesSection } from "@/components/Sections";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <section className="container hero">
        <div className="hero__copy">
          <span className="pill">Events, clubs and tickets in Kenya</span>
          <h1 className="h1 mt-2">Find your crew.<br />Host your own.</h1>
          <p className="lead mt-3" style={{ maxWidth: 520 }}>Privé is where campus events, clubs and nights out live. Every one gets its own look, a countdown, an RSVP or an M-Pesa ticket in one tap and a map that opens straight to the door.</p>
          <div className="btn-row mt-4">
            <DownloadButton where="home_hero" />
            <Link href="/how-it-works" className="btn btn--white">See how it works</Link>
          </div>
          <p className="fineprint mt-2">Free to use. Pay only if you buy a ticket or join a paid club. Android first.</p>
        </div>
        <HeroCard />
      </section>
      <VibesSection />
      <HowSection />
      <HostsSection />
      <GetSection />
    </>
  );
}
