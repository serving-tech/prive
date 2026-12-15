import type { Metadata } from "next";
import { site } from "@/content/site";

/** One place for a page's search and share details, so every page has its own title, description, canonical address and share card (not the home page's). */
export function pageMeta(path: string, title: string, description: string): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${site.name}`, description, url, siteName: site.name, type: "website", locale: "en_KE" },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description },
  };
}

/** Breadcrumb trail for search results: Home > Page. */
export function breadcrumb(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: site.name, item: site.url },
      { "@type": "ListItem", position: 2, name, item: `${site.url}${path}` },
    ],
  };
}
