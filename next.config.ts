import type { NextConfig } from "next";

/**
 * versiert.in. Content comes from Versiert Hub's public API (see lib/cms.ts) and is cached;
 * the Hub tells the site to refresh when something is published (app/api/revalidate).
 */
const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/team", destination: "/people", permanent: true },
      { source: "/portfolio", destination: "/work", permanent: true },
      { source: "/blog", destination: "/insights", permanent: true },
    ];
  },
};

export default nextConfig;
