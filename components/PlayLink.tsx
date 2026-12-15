"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

// The Google Play link, with a "referrer" so Play Console can say which link or button an install came from.
// If the visitor arrived on a link tagged with utm_source / utm_medium / utm_campaign, those tags go on to Play (remembered for this tab only).
// Without tags, the install is counted as source "website" and the medium is the button's own name. No personal data is involved.
const KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const STORE = "prive_utm";
const clean = (v: string | null) => (v ?? "").toLowerCase().replace(/[^a-z0-9_.-]/g, "").slice(0, 50);

export function playUrl(where: string, tags: Record<string, string> = {}): string {
  const t: Record<string, string> = { utm_source: "website", utm_medium: where, ...Object.fromEntries(Object.entries(tags).filter(([, v]) => v)) };
  const referrer = KEYS.filter((k) => t[k]).map((k) => `${k}=${t[k]}`).join("&");
  return `${site.downloadUrl}&referrer=${encodeURIComponent(referrer)}`;
}

function arrivalTags(): Record<string, string> {
  try {
    const q = new URLSearchParams(window.location.search);
    if (q.get("utm_source")) {
      const found: Record<string, string> = {};
      for (const k of KEYS) { const v = clean(q.get(k)); if (v) found[k] = v; }
      sessionStorage.setItem(STORE, JSON.stringify(found));
      return found;
    }
    return JSON.parse(sessionStorage.getItem(STORE) ?? "{}");
  } catch {
    return {};
  }
}

type Props = { where: string; className?: string; style?: React.CSSProperties; children: React.ReactNode };

export function PlayLink({ where, className, style, children }: Props) {
  const [href, setHref] = useState(() => playUrl(where));          // the same on the server, so the link works without scripts
  useEffect(() => {
    const tags = arrivalTags();
    // A tagged arrival keeps its source and medium; the button is added as the content so we also see which button was used.
    setHref(playUrl(where, tags.utm_source ? { ...tags, utm_content: tags.utm_content || where } : {}));
  }, [where]);
  return <a className={className} style={style} href={href}>{children}</a>;
}
