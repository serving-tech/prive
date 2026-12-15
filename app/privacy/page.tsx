import type { Metadata } from "next";
import { pageMeta } from "@/content/seo";
import { LegalPage } from "@/components/LegalPage";
import { privacy } from "@/content/legal";

export const metadata: Metadata = pageMeta("/privacy", "Privacy Policy", "What Privé collects, why, where it is stored and how you can delete it. Plain words.");

export default function Privacy() {
  return <LegalPage title="Privacy Policy" intro="What we collect, why, and how you can remove it. Plain words, no tricks." sections={privacy} />;
}
