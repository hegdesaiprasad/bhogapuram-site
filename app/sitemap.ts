import type { MetadataRoute } from "next";

import { allPosts } from "@/lib/blog";
import { siteConfig } from "@/lib/site";

type Entry = MetadataRoute.Sitemap[number];

const staticRoutes: { path: string; priority: number; changeFrequency: Entry["changeFrequency"] }[] = [
  { path: "/", priority: 1, changeFrequency: "daily" },
  { path: "/airport", priority: 0.98, changeFrequency: "daily" },
  { path: "/news", priority: 0.9, changeFrequency: "hourly" },
  { path: "/real-estate", priority: 0.9, changeFrequency: "weekly" },
  { path: "/hotels", priority: 0.9, changeFrequency: "weekly" },
  { path: "/tourist-places", priority: 0.85, changeFrequency: "weekly" },
  { path: "/faq", priority: 0.85, changeFrequency: "weekly" },
  { path: "/blog", priority: 0.8, changeFrequency: "daily" },
  { path: "/about", priority: 0.5, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.5, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.35, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteConfig.url}${route.path === "/" ? "" : route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const posts: MetadataRoute.Sitemap = allPosts.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: new Date(post.dateModified ?? post.datePublished),
    changeFrequency: "weekly",
    priority: post.featured ? 0.85 : 0.75,
  }));

  const discovery: MetadataRoute.Sitemap = [
    {
      url: `${siteConfig.url}/llms.txt`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.4,
    },
    {
      url: `${siteConfig.url}/llm.txt`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.3,
    },
    {
      url: `${siteConfig.url}/feed.xml`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.4,
    },
  ];

  return [...pages, ...posts, ...discovery];
}
