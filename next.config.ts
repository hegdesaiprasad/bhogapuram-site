import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,

  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // Crawlers re-request these constantly; a short shared cache keeps them
        // fresh on publish while sparing the origin during a traffic spike.
        source: "/:path(sitemap.xml|robots.txt|feed.xml|llms.txt|llm.txt|ads.txt)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, s-maxage=60, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },

  async redirects() {
    return [
      { source: "/blogs", destination: "/blog", permanent: true },
      { source: "/airport-info", destination: "/airport", permanent: true },
      { source: "/hotel", destination: "/hotels", permanent: true },
      { source: "/hotels-near-bhogapuram", destination: "/hotels", permanent: true },
      { source: "/property", destination: "/real-estate", permanent: true },
      { source: "/realestate", destination: "/real-estate", permanent: true },
      { source: "/tourism", destination: "/tourist-places", permanent: true },
      { source: "/faqs", destination: "/faq", permanent: true },
      { source: "/llms-full.txt", destination: "/llms.txt", permanent: false },
      // Apex → www for every path except ads.txt (and app-ads.txt). AdSense
      // fetches /ads.txt on the root domain and often will not follow a 308
      // to www. This rule only runs if the request reaches Next.js — the
      // apex host must not use Vercel's all-paths domain redirect.
      {
        source: "/:path((?!ads\\.txt$|app-ads\\.txt$).*)",
        has: [{ type: "host", value: "bhogaapuram.com" }],
        destination: "https://www.bhogaapuram.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
