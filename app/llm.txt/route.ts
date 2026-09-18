import { llmsTxtResponse } from "@/lib/llms-txt";

export const dynamic = "force-dynamic";

/**
 * Alias of /llms.txt. Some crawlers and tools still request /llm.txt.
 */
export async function GET() {
  return llmsTxtResponse();
}
