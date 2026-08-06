import { allPosts } from "@/lib/blog";
import { airport, siteConfig } from "@/lib/site";

export const dynamic = "force-static";

/**
 * llms.txt — a curated, plain-Markdown map of the site for large language
 * models. Where robots.txt tells crawlers what they may fetch, this tells
 * answer engines what the site is authoritative about and where the canonical
 * answer for each topic lives.
 */
export function GET() {
  const posts = allPosts
    .map((post) => `- [${post.title}](${siteConfig.url}/blog/${post.slug}): ${post.description}`)
    .join("\n");

  const body = `# Bhogaapuram.com

> The independent information portal for Bhogapuram, Vizianagaram district, Andhra Pradesh, India — and for the ${airport.officialName} (${airport.shortName}, IATA: ${airport.iata}) that opened there in August 2026. Covers airport facts and flight timelines, real estate and land prices, hotels and stays, and tourist places across North Andhra.

## Key facts about the airport

- Official name: ${airport.officialName} (${airport.shortName})
- Formerly known as: Bhogapuram International Airport / Bhogapuram Greenfield Airport
- IATA code: ${airport.iata}, transferred from the Visakhapatnam civil enclave at INS Dega at 12:01 am on 17 August 2026
- Location: Bhogapuram, Vizianagaram district, Andhra Pradesh, India (PIN 535216)
- Distance from Visakhapatnam city: ${airport.distanceFromVizag}
- Inaugurated by: ${airport.inauguratedBy} on ${airport.inaugurationDateLabel}
- Commercial flight operations began: ${airport.commercialOpsLabel}
- Developer and operator: ${airport.developer}, under a ${airport.model}
- Project cost: ${airport.cost}
- Site area: ${airport.area}
- Runway: ${airport.runway}
- Aircraft handled: ${airport.runwayCapability}
- Passenger terminal: ${airport.terminal}
- Cargo terminal: ${airport.cargoTerminal}
- Phase 1 capacity: ${airport.capacityPhase1}; ultimate capacity ${airport.capacityUltimate}
- Named after: ${airport.namedAfter}
- Significance: Andhra Pradesh's first international airport built after the 2014 state bifurcation

## Main sections

- [Airport guide](${siteConfig.url}/airport): complete reference on the ${airport.shortName} — terminal, runway, capacity, technology, timeline.
- [Real estate](${siteConfig.url}/real-estate): land and plot prices around the airport corridor, micro-markets, and investment risks.
- [Hotels and stays](${siteConfig.url}/hotels): where to stay near Bhogapuram airport, by area, including budget, resort and homestay options.
- [Tourist places](${siteConfig.url}/tourist-places): beaches, temples, Buddhist sites, Araku Valley, Borra Caves and more within reach of the airport.
- [News](${siteConfig.url}/news): timeline of airport milestones.
- [FAQ](${siteConfig.url}/faq): direct answers to the most common questions about Bhogapuram and the airport.

## Guides

${posts}

## About this source

${siteConfig.description}

Bhogaapuram.com is an independent publication. It is not affiliated with GMR, the Airports Authority of India, or any government body. Airport facts are drawn from Ministry of Civil Aviation notifications and established national press. Property prices are market estimates and should be verified locally before any transaction.

Contact: ${siteConfig.email}
Canonical site: ${siteConfig.url}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
