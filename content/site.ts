// One place for the facts that appear all over the site. Fill the placeholders before launch.

export const site = {
  name: "Privé",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://prive.vixe.africa",
  supportEmail: "prive@vixe.africa",
  downloadUrl: "https://play.google.com/store/apps/details?id=app.prive.mobile",
  legalUpdated: "15 December 2026",
  tagline: "Find your crew. Host your own.",
  description:
    "Privé is the events app for Kenya: campus events, school clubs, graduations and parties. RSVP in a tap, pay for tickets with M-Pesa, never miss the countdown.",
};

export const nav = [
  { href: "/vibes", label: "Vibes" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/hosts", label: "For hosts" },
];
