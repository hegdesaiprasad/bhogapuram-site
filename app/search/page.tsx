import type { Metadata } from "next";

import { Section } from "@/components/content-blocks";
import { PageHeader } from "@/components/page-header";
import { SearchClient, type SearchDoc } from "@/components/search-client";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { localizePosts } from "@/lib/i18n/localize-post";
import { getMergedPosts } from "@/lib/posts";
import { getMainNav, translateCategory } from "@/lib/i18n/nav";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Search Bhogaapuram.com",
  description:
    "Search everything on Bhogaapuram.com — the ASR International Airport, land and plot prices, hotels near the airport, and tourist places across North Andhra.",
  path: "/search",
  noIndex: true,
});

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const nav = getMainNav(dict);
  const posts = localizePosts(await getMergedPosts(), locale);

  const staticDocs: SearchDoc[] = [
    {
      title:
        locale === "te"
          ? "భోగాపురం విమానాశ్రయం (ASR అంతర్జాతీయ విమానాశ్రయం) — పూర్తి గైడ్"
          : "Bhogapuram Airport (ASR International Airport) — Complete Guide",
      description:
        locale === "te"
          ? "టెర్మినల్, రన్‌వే, సామర్థ్యం, IATA కోడ్ VTZ, డెవలపర్, టైమ్‌లైన్ మరియు విశాఖపట్నం నుంచి ఎలా చేరాలి."
          : "Terminal, runway, capacity, IATA code VTZ, developer, timeline and how to reach the airport from Visakhapatnam.",
      href: "/airport",
      category: translateCategory(dict, "Airport"),
      keywords: ["airport", "vtz", "runway", "terminal", "gmr", "asr", "విమానాశ్రయం"],
    },
    {
      title:
        locale === "te"
          ? "భోగాపురం రియల్ ఎస్టేట్ — భూమి & ప్లాట్ ధరలు"
          : "Bhogapuram Real Estate — Land & Plot Prices",
      description:
        locale === "te"
          ? "మైక్రో-మార్కెట్ వారీ భూమి రేట్లు, ఆస్తి రకాలు, ఎవరు కొంటున్నారు, కట్టుబడే ముందు చూడాల్సిన రిస్క్‌లు."
          : "Land rates by micro-market, property types, who is buying, and the risks to check before you commit.",
      href: "/real-estate",
      category: translateCategory(dict, "Real Estate"),
      keywords: ["land", "plots", "property", "price", "investment", "rera", "vmrda", "భూమి"],
    },
    {
      title:
        locale === "te"
          ? "భోగాపురం విమానాశ్రయం దగ్గర హోటళ్లు & స్టేలు"
          : "Hotels & Stays Near Bhogapuram Airport",
      description:
        locale === "te"
          ? "ప్రాంతం మరియు బడ్జెట్ ప్రకారం ఉండే చోటు — OYO, Airbnb, రిసార్ట్‌లు, హోమ్‌స్టేలు మరియు సర్వీస్ అపార్ట్‌మెంట్లు."
          : "Where to stay by area and budget, including OYO, Airbnb, resorts, homestays and service apartments.",
      href: "/hotels",
      category: translateCategory(dict, "Hotels & Stays"),
      keywords: ["hotel", "oyo", "airbnb", "resort", "homestay", "stay", "lodge", "హోటల్"],
    },
    {
      title:
        locale === "te" ? "భోగాపురం దగ్గర పర్యాటక ప్రదేశాలు" : "Tourist Places Near Bhogapuram",
      description:
        locale === "te"
          ? "సముద్రతీరాలు, ఆలయాలు, బౌద్ధ వారసత్వం, అరకు లోయ, బొర్రా గుహలు మరియు లంబసింగి."
          : "Beaches, temples, Buddhist heritage, Araku Valley, Borra Caves and Lambasingi within reach of the airport.",
      href: "/tourist-places",
      category: translateCategory(dict, "Travel"),
      keywords: ["tourism", "beach", "temple", "araku", "borra", "places", "visit", "పర్యాటక"],
    },
    {
      title: locale === "te" ? "భోగాపురం విమానాశ్రయ వార్తలు" : "Bhogapuram Airport News",
      description:
        locale === "te"
          ? "అల్లూరి సీతారామరాజు అంతర్జాతీయ విమానాశ్రయ మైలురాళ్ల టైమ్‌లైన్."
          : "Timeline of milestones for the Alluri Sitarama Raju International Airport.",
      href: "/news",
      category: translateCategory(dict, "News"),
      keywords: ["news", "update", "timeline", "inauguration", "వార్తలు"],
    },
    {
      title:
        locale === "te" ? "భోగాపురం & ASR విమానాశ్రయం ప్రశ్నలు" : "Bhogapuram & ASR Airport FAQ",
      description:
        locale === "te"
          ? "భోగాపురం మరియు విమానాశ్రయం గురించి తరచు అడిగే ప్రశ్నలకు నేరుగా సమాధానాలు."
          : "Direct answers to the most common questions about Bhogapuram and its airport.",
      href: "/faq",
      category: translateCategory(dict, "FAQ"),
      keywords: ["faq", "questions", "answers", "ప్రశ్నలు"],
    },
    ...nav
      .filter((item) => ["/blog"].includes(item.href))
      .map((item) => ({
        title: item.title,
        description: item.description ?? "",
        href: item.href,
        category: translateCategory(dict, "Section"),
        keywords: [item.title.toLowerCase()],
      })),
  ];

  const docs: SearchDoc[] = [
    ...staticDocs,
    ...posts.map((post) => ({
      title: post.title,
      description: post.description,
      href: `/blog/${post.slug}`,
      category: translateCategory(dict, post.category),
      keywords: [...post.keywords, ...post.tags],
    })),
  ];

  return (
    <>
      <PageHeader
        eyebrow={dict.searchPage.eyebrow}
        title={dict.searchPage.title}
        description={dict.searchPage.description}
        crumbs={[
          { name: dict.common.home, href: "/" },
          { name: dict.common.search, href: "/search" },
        ]}
      />
      <Section>
        <div className="container-page">
          <SearchClient
            docs={docs}
            initialQuery={q ?? ""}
            placeholder={dict.searchPage.placeholder}
            ariaLabel={dict.searchPage.ariaLabel}
            resultLabel={dict.searchPage.result}
            resultsLabel={dict.searchPage.results}
            forQueryLabel={dict.searchPage.forQuery}
          />
        </div>
      </Section>
    </>
  );
}
