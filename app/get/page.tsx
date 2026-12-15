import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumb, pageMeta } from "@/content/seo";
import { GetSection } from "@/components/Sections";
import { StepsTrail } from "@/components/HeroArt";
import { PlayLink } from "@/components/PlayLink";
import { PageIntro } from "@/components/PageIntro";
import { site } from "@/content/site";

export const metadata: Metadata = pageMeta("/get", "Get Privé on Android: events, clubs and tickets", "Privé is free on Android. Sign in with Google or an email address, find your crew and your next event, and buy tickets with M-Pesa.");

export default function Get() {
  return (
    <>
      <JsonLd data={breadcrumb("Get the app", "/get")} />
      <PageIntro tag="Get the app" title="Your next night is in the app" tone="red" art={<StepsTrail />}>Privé is free on Android. Sign in with Google or an email address and you are in.</PageIntro>
      <section className="container">
        <div className="grid">
          <div className="card"><h3>1. Download</h3><p><PlayLink where="get_page" style={{ textDecoration: "underline", fontWeight: 700 }}>Get Privé on Google Play</PlayLink></p></div>
          <div className="card"><h3>2. Sign in</h3><p>Use Google in one tap, or sign up with your email and confirm it with a 6-digit code. Then pick your interests.</p></div>
          <div className="card"><h3>3. Say yes to a night</h3><p>Browse events or open a link a friend sent you.</p></div>
        </div>
      </section>
      <GetSection />
    </>
  );
}
