import { llmsTxtResponse } from "@/lib/llms-txt";

export const dynamic = "force-static";

/**
 * llms.txt — a curated, plain-Markdown map of the site for large language
 * models. Where robots.txt tells crawlers what they may fetch, this tells
 * answer engines what the site is authoritative about and where the canonical
 * answer for each topic lives.
 */
export function GET() {
  return llmsTxtResponse();
}
