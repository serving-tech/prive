// One place for the facts that appear all over the site. Fill the placeholders before launch.

export const site = {
  name: "Privé",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://prive.vixe.africa",
  supportEmail: "prive@vixe.africa",
  downloadUrl: "https://play.google.com/store/apps/details?id=app.prive.mobile",
  legalUpdated: "15 December 2026",
  tagline: "Find the party. Host the night.",
  description:
    "Privé is where campus events, graduations, parties and themed nights live. RSVP in a tap, get the location, never miss the countdown.",
};

export const nav = [
  { href: "/vibes", label: "Vibes" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/hosts", label: "For hosts" },
];
