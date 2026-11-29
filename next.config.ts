import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

// STATIC_PREVIEW=1 builds a static export for design previews (no API routes, headers or redirects).
const isPreview = process.env.STATIC_PREVIEW === "1";

const nextConfig: NextConfig = isPreview
  ? { output: "export", trailingSlash: true, images: { unoptimized: true }, env: { NEXT_PUBLIC_STATIC_PREVIEW: "1" } }
  : {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  // Preserve rankings for URLs on the previous WordPress site.
  async redirects() {
    return [
      { source: "/about-2", destination: "/about", permanent: true },
      { source: "/services/2d-3d-animation-visualisation", destination: "/services/3d-product-animation-simulation", permanent: true },
      { source: "/about-2/", destination: "/about", permanent: true },
    ];
  },
};

export default nextConfig;
