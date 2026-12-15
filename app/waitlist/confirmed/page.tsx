import type { Metadata } from "next";
import Link from "next/link";
import { DownloadButton } from "@/components/DownloadButton";
import { StatusPage } from "@/components/StatusPage";

export const metadata: Metadata = { title: "Waitlist", robots: { index: false } };

// The confirmation email's button ends here (the backend redirects). ?problem=1 means the link was not recognised.
export default async function Confirmed({ searchParams }: { searchParams: Promise<{ problem?: string }> }) {
  const { problem } = await searchParams;
  const actions = <><DownloadButton where="waitlist_confirmed" /><Link href="/" className="btn btn--white">Back to home</Link></>;
  if (problem) {
    return (
      <StatusPage code="?" tag="Waitlist" title="That link did not work" tone="ink" actions={actions}>
        The link may be old or copied wrongly. You no longer need it: Privé has launched and you can download it now.
      </StatusPage>
    );
  }
  return (
    <StatusPage code="✓" tag="Waitlist" title="You are confirmed" tone="accent" actions={actions}>
      Thank you. Privé has launched, so you do not need to wait: download it now.
    </StatusPage>
  );
}
