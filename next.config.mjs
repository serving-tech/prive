// Event links are shared as prive.vixe.africa/e/<code>. The backend renders those pages (and the preview image that
// WhatsApp and others fetch), so this site proxies them. The address people see never changes to the API host.
const API_ORIGIN = process.env.API_ORIGIN ?? "https://prive.inoseek.ai";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  skipTrailingSlashRedirect: true,   // /e/<code>/ is proxied as written instead of being redirected
  async headers() {
    // Trust signals and basic protection on every page: no MIME sniffing, no framing by other sites, no referrer leaks beyond the origin.
    return [{ source: "/:path*", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ] }];
  },
  async redirects() {
    // The old waitlist address, still in some links.
    return [{ source: "/waitlist", destination: "/get", permanent: false }];
  },
  async rewrites() {
    return [
      { source: "/e/:code", destination: `${API_ORIGIN}/e/:code/` },
      { source: "/e/:code/", destination: `${API_ORIGIN}/e/:code/` },
      { source: "/e/:code/photos", destination: `${API_ORIGIN}/e/:code/photos/` },
      { source: "/e/:code/photos/", destination: `${API_ORIGIN}/e/:code/photos/` },
      { source: "/e/:code/og.jpg", destination: `${API_ORIGIN}/e/:code/og.jpg` },
      // The waitlist is closed, but the confirm and unsubscribe links in emails already sent must keep working.
      { source: "/waitlist/confirm/:token", destination: `${API_ORIGIN}/api/v1/waitlist/confirm/:token/` },
      { source: "/waitlist/unsubscribe/:token", destination: `${API_ORIGIN}/api/v1/waitlist/unsubscribe/:token/` },
      // The "Open Privé" buttons in our emails. Phones with the app open it; everyone else sees the backend's "get the app" page.
      { source: "/p/:code", destination: `${API_ORIGIN}/p/:code/` },
      { source: "/p/:code/", destination: `${API_ORIGIN}/p/:code/` },
      { source: "/@:slug", destination: `${API_ORIGIN}/@:slug/` },
      { source: "/@:slug/", destination: `${API_ORIGIN}/@:slug/` },
      { source: "/h/:slug", destination: `${API_ORIGIN}/h/:slug/` },
      { source: "/h/:slug/", destination: `${API_ORIGIN}/h/:slug/` },
      { source: "/o/:slug", destination: `${API_ORIGIN}/o/:slug/` },
      { source: "/o/:slug/", destination: `${API_ORIGIN}/o/:slug/` },
      { source: "/open/:path*", destination: `${API_ORIGIN}/open/:path*` },
      // Android App Links check this file on the domain that appears in shared links.
      { source: "/.well-known/assetlinks.json", destination: `${API_ORIGIN}/.well-known/assetlinks.json` },
    ];
  },
};

export default nextConfig;
