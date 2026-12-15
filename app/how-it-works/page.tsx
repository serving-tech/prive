import type { Metadata } from "next";
import { breadcrumb, pageMeta } from "@/content/seo";
import { StepsTrail } from "@/components/HeroArt";
import { PageIntro } from "@/components/PageIntro";
import { JsonLd } from "@/components/JsonLd";
import { faq } from "@/content/legal";
import { FaqSection, GetSection, HowSection } from "@/components/Sections";

export const metadata: Metadata = pageMeta("/how-it-works", "How Privé works: find events, RSVP, pay with M-Pesa", "Find an event, say you are going or buy a ticket with M-Pesa, tap the map and check in when you arrive. Four steps, with answers to common questions.");

export default function How() {
  return (
    <>
      <JsonLd data={breadcrumb("How it works", "/how-it-works")} />
      <PageIntro tag="How it works" title="From invite to the door in four steps" tone="navy" art={<StepsTrail />}>
        Find an event, say you are going, tap the map and check in when you arrive.
      </PageIntro>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <HowSection withHeading={false} />
      <FaqSection />
      <GetSection />
    </>
  );
}
