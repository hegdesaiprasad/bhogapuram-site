import { posts } from "@/content/blog";
import type { Post, PostCategory } from "@/lib/blog-types";

export type { Post, PostCategory, PostFaq, PostMeta, PostSource } from "@/lib/blog-types";

/** All posts, newest first. */
export const allPosts: Post[] = [...posts].sort(
  (a, b) => +new Date(b.datePublished) - +new Date(a.datePublished)
);

export function getPost(slug: string): Post | undefined {
  return allPosts.find((post) => post.slug === slug);
}

export function getPostsByCategory(category: PostCategory): Post[] {
  return allPosts.filter((post) => post.category === category);
}

export function getFeaturedPosts(limit = 3): Post[] {
  const featured = allPosts.filter((post) => post.featured);
  return (featured.length ? featured : allPosts).slice(0, limit);
}

export function getRelatedPosts(post: Post, limit = 3): Post[] {
  const explicit = (post.related ?? [])
    .map((slug) => getPost(slug))
    .filter((p): p is Post => Boolean(p));

  if (explicit.length >= limit) return explicit.slice(0, limit);

  const byCategory = allPosts.filter(
    (p) => p.slug !== post.slug && p.category === post.category && !explicit.includes(p)
  );
  const byTag = allPosts.filter(
    (p) =>
      p.slug !== post.slug &&
      !explicit.includes(p) &&
      !byCategory.includes(p) &&
      p.tags.some((tag) => post.tags.includes(tag))
  );

  return [...explicit, ...byCategory, ...byTag].slice(0, limit);
}

export const allCategories: PostCategory[] = Array.from(
  new Set(allPosts.map((post) => post.category))
);

/** Every FAQ across the blog — powers the site-wide /faq page. */
export function allFaqs(): { question: string; answer: string; source: string }[] {
  return allPosts.flatMap((post) =>
    post.faqs.map((faq) => ({ ...faq, source: `/blog/${post.slug}` }))
  );
}

export function formatPostDate(date: string, locale: "en" | "te" = "en"): string {
  return new Date(date).toLocaleDateString(locale === "te" ? "te-IN" : "en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}
