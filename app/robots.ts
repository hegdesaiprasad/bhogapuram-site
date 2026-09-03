import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site";

/**
 * AI answer engines are a first-class traffic source for this site, so their
 * crawlers are allowed explicitly rather than left to the default rule. Being
 * cited in an AI Overview or a Perplexity answer is worth as much as a blue
 * link for a query like "when do flights start at Bhogapuram airport".
 */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  "Amazonbot",
  "meta-externalagent",
  "Bingbot",
  "DuckDuckBot",
  "YandexBot",
  "CCBot",
  "Diffbot",
  "cohere-ai",
  "Timpibot",
  "Bytespider",
  "GoogleOther",
  "Google-CloudVertexBot",
  "YouBot",
  "FacebookBot",
  "Meta-ExternalAds",
  "LinkedInBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/api/"],
      },
      // AdSense needs to fetch pages it serves ads on to classify them.
      { userAgent: "Mediapartners-Google", allow: "/" },
      { userAgent: "AdsBot-Google", allow: "/" },
      { userAgent: "AdsBot-Google-Mobile", allow: "/" },
      ...AI_CRAWLERS.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
