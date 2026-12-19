/** @type {import("next").NextConfig} */
// Plain JavaScript (not .ts) so hosts without the native Next.js compiler (e.g. Hostinger shared Node.js) can load it.

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

// STATIC_PREVIEW=1 builds a static export for design previews (no API routes, headers or redirects).
const isPreview = process.env.STATIC_PREVIEW === "1";

const nextConfig = isPreview
  ? { output: "export", trailingSlash: true, images: { unoptimized: true }, env: { NEXT_PUBLIC_STATIC_PREVIEW: "1" } }
  : {
  poweredByHeader: false,
  // The share-card route reads the Geist font files at runtime.
  outputFileTracingIncludes: { "/og": ["./node_modules/geist/dist/fonts/geist-sans/*.ttf", "./node_modules/geist/dist/fonts/geist-mono/GeistMono-Regular.ttf"] },
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      // RFC 8288 Link header: points agents at the site's Markdown summary.
      { source: "/", headers: [{ key: "Link", value: '</llms.txt>; rel="alternate"; type="text/markdown"; title="LLM summary"' }] },
      // Explainer videos, posters and captions: cache for a week in browsers and on the CDN.
      { source: "/video/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }] },
    ];
  },
  // Preserve rankings for URLs on the previous WordPress site.
  async redirects() {
    return [
      // One canonical host: www.manuvantar.com → manuvantar.com
      { source: "/:path*", has: [{ type: "host", value: "www.manuvantar.com" }], destination: "https://manuvantar.com/:path*", permanent: true },
      // Old WordPress site (manuvantar.com/wp-sitemap.xml): /, /services/, /contact/ already match.
      { source: "/about-2", destination: "/about", permanent: true },
      { source: "/author/:path*", destination: "/about", permanent: true },
      { source: "/feed", destination: "/insights", permanent: true },
      { source: "/home", destination: "/", permanent: true },
      { source: "/services/2d-3d-animation-visualisation", destination: "/services/3d-product-animation-simulation", permanent: true },
      { source: "/about-2/", destination: "/about", permanent: true },
    ];
  },
};

export default nextConfig;
