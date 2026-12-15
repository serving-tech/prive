import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Header } from "@/components/Header";
import { site } from "@/content/site";
import "./globals.css";

// The font files are kept here (Latin, from Google Fonts, SIL Open Font License), so a build never depends on Google Fonts answering.
const sans = localFont({ src: "./fonts/plus-jakarta-sans-latin.woff2", weight: "500 800", variable: "--font-sans", display: "swap" });
const display = localFont({ src: "./fonts/outfit-latin.woff2", weight: "600", variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: "Vixe Africa" }],
  creator: "Vixe Africa",
  publisher: "Vixe Africa",
  category: "events",
  keywords: ["events app Kenya", "campus events Kenya", "school clubs", "club membership", "event tickets M-Pesa", "buy event tickets Kenya", "graduation party", "RSVP", "host an event", "Nairobi events", "Android app"],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  alternates: { types: { "text/plain": [{ url: "/llms.txt", title: "Site summary for AI systems" }] } },
  openGraph: { title: `${site.name}: ${site.tagline}`, description: site.description, siteName: site.name, type: "website", url: site.url, locale: "en_KE" },
  twitter: { card: "summary_large_image", title: `${site.name}: ${site.tagline}`, description: site.description },
};

const organization = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: site.url, logo: `${site.url}/icon.png`, description: site.description, areaServed: { "@type": "Country", name: "Kenya" },
      email: site.supportEmail, parentOrganization: { "@type": "Organization", name: "Vixe Africa" },
    },
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, description: site.description, inLanguage: "en", publisher: { "@id": `${site.url}/#organization` } },
    { "@type": "MobileApplication", name: site.name, operatingSystem: "ANDROID", applicationCategory: "LifestyleApplication", description: site.description, downloadUrl: site.downloadUrl, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@id": `${site.url}/#organization` } },
  ],
};

export const viewport: Viewport = { themeColor: "#f5f2ef", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body>
        <JsonLd data={organization} />
        <Header />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
