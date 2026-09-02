import { GOOGLE_ADS_CERTIFICATION_AUTHORITY_ID, siteConfig } from "@/lib/site";

export const dynamic = "force-static";

/**
 * ads.txt — the IAB authorised-digital-sellers record. AdSense crawls
 * `/ads.txt` on the root domain and warns in the dashboard while it is missing,
 * because without it nobody can prove this domain authorised Google to sell its
 * inventory, which lets spoofers resell it.
 *
 * Served from a route rather than `public/ads.txt` so the publisher ID comes
 * from the environment and never sits in the repository. Until it is set the
 * route 404s, which is the correct state: Google treats a syntactically valid
 * file naming the wrong publisher as an authorisation error, whereas a missing
 * file is merely a warning.
 */
export function GET() {
  if (!siteConfig.adsensePublisherId) {
    return new Response("Not found", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const body = `# ads.txt — authorised digital sellers for ${siteConfig.url}
# Contact: ${siteConfig.email}
google.com, ${siteConfig.adsensePublisherId}, DIRECT, ${GOOGLE_ADS_CERTIFICATION_AUTHORITY_ID}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
