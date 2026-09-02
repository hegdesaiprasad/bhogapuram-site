import { llmsTxtResponse } from "@/lib/llms-txt";

export const dynamic = "force-static";

/**
 * Alias of /llms.txt. Some crawlers and tools still request /llm.txt.
 */
export function GET() {
  return llmsTxtResponse();
}
