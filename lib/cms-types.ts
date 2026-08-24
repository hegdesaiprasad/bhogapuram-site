import type { PostCategory, PostFaq, PostSource } from "@/lib/blog-types";

export type ContentBlockType =
  | "paragraph"
  | "heading"
  | "image"
  | "video"
  | "youtube";

export type ContentBlock = {
  id: string;
  type: ContentBlockType;
  text?: string;
  level?: 2 | 3;
  url?: string;
  alt?: string;
  caption?: string;
};

export type CmsPostStatus = "draft" | "published";

export type CmsPost = {
  id: string;
  slug: string;
  title: string;
  meta_title: string | null;
  description: string;
  excerpt: string;
  category: PostCategory | string;
  tags: string[];
  keywords: string[];
  date_published: string;
  date_modified: string | null;
  reading_minutes: number;
  featured: boolean;
  quick_answer: string;
  key_takeaways: string[];
  faqs: PostFaq[];
  toc: { id: string; title: string }[];
  sources: PostSource[];
  related_slugs: string[];
  tone: "azure" | "gold" | "sea" | "ink" | string;
  cover_image_url: string | null;
  body_blocks: ContentBlock[];
  status: CmsPostStatus;
  created_at: string;
  updated_at: string;
};

export type AdSlot = {
  id: string;
  slot_key: string;
  label: string;
  description: string;
};

export type CmsAd = {
  id: string;
  slot_key: string;
  title: string;
  body: string;
  image_url: string | null;
  video_url: string | null;
  youtube_url: string | null;
  cta_label: string;
  cta_href: string;
  sponsor_name: string;
  starts_at: string | null;
  ends_at: string | null;
  active: boolean;
  priority: number;
  created_at: string;
  updated_at: string;
};

export const POST_CATEGORIES: PostCategory[] = [
  "Airport",
  "Real Estate",
  "Hotels & Stays",
  "Travel",
  "Business",
  "History",
];

export const HOME_AD_SLOTS = [
  "home_after_overview",
  "home_before_guides",
  "home_cta",
] as const;

export type HomeAdSlotKey = (typeof HOME_AD_SLOTS)[number];

export function newBlockId() {
  return crypto.randomUUID();
}

export function emptyParagraph(): ContentBlock {
  return { id: newBlockId(), type: "paragraph", text: "" };
}

export function youtubeEmbedUrl(raw: string): string | null {
  try {
    const url = new URL(raw.trim());
    const host = url.hostname.replace(/^www\./, "");
    if (host === "youtu.be") {
      const id = url.pathname.replace("/", "");
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (host === "youtube.com" || host === "m.youtube.com") {
      const id = url.searchParams.get("v");
      if (id) return `https://www.youtube.com/embed/${id}`;
      const parts = url.pathname.split("/").filter(Boolean);
      if (parts[0] === "embed" && parts[1]) {
        return `https://www.youtube.com/embed/${parts[1]}`;
      }
      if (parts[0] === "shorts" && parts[1]) {
        return `https://www.youtube.com/embed/${parts[1]}`;
      }
    }
  } catch {
    return null;
  }
  return null;
}
