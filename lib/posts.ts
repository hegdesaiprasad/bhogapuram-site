import type { ComponentType } from "react";

import type { Post, PostMeta } from "@/lib/blog-types";
import { allPosts as staticPosts, getPost as getStaticPost } from "@/lib/blog";
import { listPublishedCmsPosts, getPublishedCmsPost } from "@/lib/cms";
import type { CmsPost } from "@/lib/cms-types";

function cmsToMeta(post: CmsPost): PostMeta {
  return {
    slug: post.slug,
    title: post.title,
    metaTitle: post.meta_title ?? undefined,
    description: post.description,
    excerpt: post.excerpt,
    category: post.category as PostMeta["category"],
    tags: post.tags ?? [],
    keywords: post.keywords ?? [],
    datePublished: post.date_published,
    dateModified: post.date_modified ?? undefined,
    readingMinutes: post.reading_minutes,
    featured: post.featured,
    quickAnswer: post.quick_answer,
    keyTakeaways: post.key_takeaways,
    faqs: post.faqs ?? [],
    toc: post.toc,
    sources: post.sources,
    related: post.related_slugs,
    tone: (post.tone as PostMeta["tone"]) ?? "azure",
    coverImage: post.cover_image_url
      ? { src: post.cover_image_url, alt: post.title }
      : undefined,
  };
}

const PlaceholderBody: ComponentType = () => null;

export function cmsToPost(post: CmsPost): Post {
  return { ...cmsToMeta(post), Body: PlaceholderBody };
}

/** Merged published posts: CMS overrides static when slugs collide. */
export async function getMergedPosts(): Promise<Post[]> {
  const cms = await listPublishedCmsPosts();
  const cmsBySlug = new Map(cms.map((p) => [p.slug, cmsToPost(p)]));
  const staticOnly = staticPosts.filter((p) => !cmsBySlug.has(p.slug));
  return [...cmsBySlug.values(), ...staticOnly].sort(
    (a, b) => +new Date(b.datePublished) - +new Date(a.datePublished),
  );
}

export async function getMergedFeaturedPosts(limit = 3): Promise<Post[]> {
  const posts = await getMergedPosts();
  const featured = posts.filter((p) => p.featured);
  return (featured.length ? featured : posts).slice(0, limit);
}

export async function resolvePost(
  slug: string,
): Promise<{ kind: "cms"; post: CmsPost } | { kind: "static"; post: Post } | null> {
  const cms = await getPublishedCmsPost(slug);
  if (cms) return { kind: "cms", post: cms };
  const staticPost = getStaticPost(slug);
  if (staticPost) return { kind: "static", post: staticPost };
  return null;
}
