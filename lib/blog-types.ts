import type { ComponentType } from "react";

export type PostCategory =
  | "Airport"
  | "Real Estate"
  | "Hotels & Stays"
  | "Travel"
  | "Business"
  | "History";

export type PostSource = {
  title: string;
  publisher: string;
  url: string;
};

export type PostFaq = {
  question: string;
  answer: string;
};

/** Overlay for pointing-presenter photographs. */
export type ArticleCreative = {
  kicker?: string;
  headline: string;
  lines?: string[];
  /** card = navy plate on white; strip = type on a navy side panel; bars = labels on stacked colour blocks. */
  variant?: "card" | "strip" | "bars";
};

export type PostMeta = {
  /** URL segment — must match the file name in content/blog. */
  slug: string;
  /** On-page H1. */
  title: string;
  /** <title> tag. Falls back to `title` when omitted. Keep under ~60 chars. */
  metaTitle?: string;
  /** Meta description, 140–160 characters. */
  description: string;
  /** Card excerpt on listing pages. */
  excerpt: string;
  category: PostCategory;
  tags: string[];
  keywords: string[];
  datePublished: string;
  dateModified?: string;
  readingMinutes: number;
  featured?: boolean;
  /**
   * Answer Engine Optimisation: a direct, self-contained 40–60 word answer to
   * the query the post targets. Rendered first and marked as `speakable`, so
   * AI Overviews, Perplexity and voice assistants can lift it verbatim.
   */
  quickAnswer: string;
  keyTakeaways?: string[];
  faqs: PostFaq[];
  /** In-page anchors, rendered as a sticky table of contents. */
  toc?: { id: string; title: string }[];
  sources?: PostSource[];
  /** Slugs of related posts for internal linking. */
  related?: string[];
  tone?: "azure" | "gold" | "sea" | "ink";
  /** Optional lead / listing / OG photograph. */
  coverImage?: {
    src: string;
    alt: string;
    caption?: string;
    width?: number;
    height?: number;
    /** Copy placed in the empty space the studio presenter is pointing at. */
    creative?: ArticleCreative;
  };
};

export type Post = PostMeta & {
  Body: ComponentType;
  /** Optional Telugu article body. Falls back to `Body` when missing. */
  BodyTe?: ComponentType;
};
