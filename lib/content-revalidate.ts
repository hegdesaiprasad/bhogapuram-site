import { revalidatePath } from "next/cache";

/**
 * Bust every public surface that lists blog posts. Call this after a CMS
 * post is published, updated or deleted so sitemap, RSS and llms.txt pick
 * the new article up on the next request instead of waiting on ISR.
 */
export function revalidatePublicContent(slug?: string) {
  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath("/news");
  revalidatePath("/search");
  if (slug) revalidatePath(`/blog/${slug}`);
  revalidatePath("/sitemap.xml");
  revalidatePath("/feed.xml");
  revalidatePath("/llms.txt");
  revalidatePath("/llm.txt");
}
