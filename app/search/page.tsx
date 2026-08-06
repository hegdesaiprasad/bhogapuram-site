import type { Metadata } from "next";

import { Section } from "@/components/content-blocks";
import { PageHeader } from "@/components/page-header";
import { SearchClient, type SearchDoc } from "@/components/search-client";
import { allPosts } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";
import { mainNav } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Search Bhogaapuram.com",
  description:
    "Search everything on Bhogaapuram.com — the ASR International Airport, land and plot prices, hotels near the airport, and tourist places across North Andhra.",
  path: "/search",
  noIndex: true,
});

const staticDocs: SearchDoc[] = [
  {
    title: "Bhogapuram Airport (ASR International Airport) — Complete Guide",
    description:
      "Terminal, runway, capacity, IATA code VTZ, developer, timeline and how to reach the airport from Visakhapatnam.",
    href: "/airport",
    category: "Airport",
    keywords: ["airport", "vtz", "runway", "terminal", "gmr", "asr"],
  },
  {
    title: "Bhogapuram Real Estate — Land & Plot Prices",
    description:
      "Land rates by micro-market, property types, who is buying, and the risks to check before you commit.",
    href: "/real-estate",
    category: "Real Estate",
    keywords: ["land", "plots", "property", "price", "investment", "rera", "vmrda"],
  },
  {
    title: "Hotels & Stays Near Bhogapuram Airport",
    description:
      "Where to stay by area and budget, including OYO, Airbnb, resorts, homestays and service apartments.",
    href: "/hotels",
    category: "Hotels & Stays",
    keywords: ["hotel", "oyo", "airbnb", "resort", "homestay", "stay", "lodge"],
  },
  {
    title: "Tourist Places Near Bhogapuram",
    description:
      "Beaches, temples, Buddhist heritage, Araku Valley, Borra Caves and Lambasingi within reach of the airport.",
    href: "/tourist-places",
    category: "Travel",
    keywords: ["tourism", "beach", "temple", "araku", "borra", "places", "visit"],
  },
  {
    title: "Bhogapuram Airport News",
    description: "Timeline of milestones for the Alluri Sitarama Raju International Airport.",
    href: "/news",
    category: "News",
    keywords: ["news", "update", "timeline", "inauguration"],
  },
  {
    title: "Bhogapuram & ASR Airport FAQ",
    description: "Direct answers to the most common questions about Bhogapuram and its airport.",
    href: "/faq",
    category: "FAQ",
    keywords: ["faq", "questions", "answers"],
  },
  ...mainNav
    .filter((item) => ["/blog"].includes(item.href))
    .map((item) => ({
      title: item.title,
      description: item.description ?? "",
      href: item.href,
      category: "Section",
      keywords: [item.title.toLowerCase()],
    })),
];

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;

  const docs: SearchDoc[] = [
    ...staticDocs,
    ...allPosts.map((post) => ({
      title: post.title,
      description: post.description,
      href: `/blog/${post.slug}`,
      category: post.category,
      keywords: [...post.keywords, ...post.tags],
    })),
  ];

  return (
    <>
      <PageHeader
        eyebrow="Search"
        title="Find anything on Bhogaapuram.com"
        description="Airport facts, land prices, places to stay and things to see — all in one index."
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Search", href: "/search" },
        ]}
      />
      <Section>
        <div className="container-page">
          <SearchClient docs={docs} initialQuery={q ?? ""} />
        </div>
      </Section>
    </>
  );
}
