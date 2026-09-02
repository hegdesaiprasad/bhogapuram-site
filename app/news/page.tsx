import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRightIcon,
  BuildingIcon,
  CircleAlertIcon,
  PackageIcon,
  PlaneTakeoffIcon,
  TrendingUpIcon,
  type LucideIcon,
} from "lucide-react";

import {
  CtaBand,
  KeyFacts,
  QuickAnswer,
  Section,
  SectionHeading,
  StatGrid,
} from "@/components/content-blocks";
import { FaqSection } from "@/components/faq-section";
import { Stagger } from "@/components/motion/reveal";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { PostCard } from "@/components/post-card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getFeaturedPosts } from "@/lib/blog";
import {
  AIRPORT_ID,
  ORG_ID,
  SITE_ID,
  absoluteUrl,
  breadcrumbSchema,
  buildMetadata,
  faqSchema,
  graph,
  itemListSchema,
} from "@/lib/seo";
import { airport, keywordsFor } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Bhogapuram Airport News & Updates",
  description:
    "Latest Bhogapuram airport news: the 1 August 2026 inauguration by PM Narendra Modi, commercial flights from 17 August 2026 and the VTZ code transfer from INS Dega.",
  path: "/news",
  keywords: keywordsFor("airport", "local"),
});

const LAST_UPDATED = "2026-09-02";
const LAST_UPDATED_LABEL = "2 September 2026";

/* -------------------------------------------------------------------------- */
/*  News timeline — every entry traceable to the verified fact sheet           */
/* -------------------------------------------------------------------------- */

type NewsCategory =
  | "Inauguration"
  | "Flights"
  | "Gazette notification"
  | "Real estate"
  | "Infrastructure";

type NewsItem = {
  id: string;
  /** Machine-readable value for <time dateTime>. */
  date: string;
  dateLabel: string;
  category: NewsCategory;
  headline: string;
  summary: string;
  link?: { label: string; href: string };
};

const newsItems: NewsItem[] = [
  {
    id: "commercial-ops",
    date: "2026-08-17",
    dateLabel: "17 August 2026",
    category: "Flights",
    headline:
      "Commercial flights start at Bhogapuram: IndiGo 6E 6408 from Hyderabad is the first arrival",
    summary:
      "Alluri Sitarama Raju International Airport begins scheduled commercial operations. The IATA code VTZ transfers from INS Dega at 12:01 am. IndiGo 6E 6408 from Hyderabad is the first arrival; 6E 9051 to Hyderabad is listed as the first departure. Scoot operates Singapore and IndiGo operates Abu Dhabi among the opening international services. Air India, Air India Express and India One Air also operate. The last scheduled flight from the old Visakhapatnam airport was IndiGo 6E 2018 to Delhi at 10:45 pm on 16 August.",
    link: {
      label: "Flights from Bhogapuram Airport",
      href: "/blog/flights-from-bhogapuram-airport",
    },
  },
  {
    id: "inauguration",
    date: "2026-08-01",
    dateLabel: "1 August 2026",
    category: "Inauguration",
    headline:
      "PM Narendra Modi inaugurates Alluri Sitarama Raju International Airport at Bhogapuram",
    summary:
      "Prime Minister Narendra Modi inaugurates the Alluri Sitarama Raju International Airport at Bhogapuram on Saturday, 1 August 2026, arriving at 10:45 am, walking through the terminal at about 11:00 am and inaugurating the airport at around 11:30 am, followed by a public meeting until 12:55 pm. At the same event he dedicates development projects worth over ₹17,900 crore across Andhra Pradesh. Chief Minister N. Chandrababu Naidu, Deputy Chief Minister Pawan Kalyan, Governor S. Abdul Nazeer and Union Civil Aviation Minister K. Ram Mohan Naidu are among the dignitaries present.",
    link: {
      label: "Read the full inauguration guide",
      href: "/blog/bhogapuram-airport-inauguration-pm-modi",
    },
  },
  {
    id: "dhimsa-rehearsal",
    date: "2026-07-31",
    dateLabel: "31 July 2026",
    category: "Inauguration",
    headline: "13,000-plus tribal women and students rehearse the Dhimsa welcome",
    summary:
      "Final preparations are complete at Bhogapuram on the eve of the inauguration. Around 13,000 to 13,500 tribal women and students have rehearsed the traditional Dhimsa dance that will greet the Prime Minister, making it the ceremonial centrepiece of the event. The airport is roughly 40–45 km from Visakhapatnam, about an hour by road on NH-16, which is the route most visitors will take on the day.",
    link: {
      label: "How to reach the airport from Visakhapatnam",
      href: "/blog/how-to-reach-bhogapuram-airport-from-visakhapatnam",
    },
  },
  {
    id: "vtz-code-transfer",
    date: "2026-07-30",
    dateLabel: "30 July 2026",
    category: "Gazette notification",
    headline:
      "Gazette notification: the VTZ code moves to Bhogapuram from 12:01 am on 17 August",
    summary:
      "A Ministry of Civil Aviation gazette notification confirms that the IATA code VTZ transfers from the Visakhapatnam civil enclave at INS Dega to the new Bhogapuram airport at 12:01 am on Sunday, 17 August 2026. From that moment, a ticket that reads VTZ means Bhogapuram, not the old airport. Anyone flying on or after that date should check the airport address on the booking before setting out.",
    link: {
      label: "What the VTZ code shift means for your ticket",
      href: "/blog/bhogapuram-airport-flights-vtz-code-shift",
    },
  },
  {
    id: "renaming",
    date: "2026-07-30",
    dateLabel: "30 July 2026",
    category: "Gazette notification",
    headline:
      "Bhogapuram greenfield airport formally renamed Alluri Sitarama Raju International Airport",
    summary:
      "A Ministry of Civil Aviation gazette notification formally renames the Bhogapuram greenfield airport as Alluri Sitarama Raju International Airport, after the tribal freedom fighter of Andhra Pradesh. It is commonly shortened to ASR International Airport. Earlier references to Bhogapuram International Airport or the Bhogapuram Greenfield Airport describe the same facility.",
    link: {
      label: "Who was Alluri Sitarama Raju?",
      href: "/blog/who-was-alluri-sitarama-raju",
    },
  },
  {
    id: "commercial-operations",
    date: "2026-07-28",
    dateLabel: "28 July 2026",
    category: "Flights",
    headline:
      "Commercial operations confirmed for 17 August; INS Dega civil enclave closes to scheduled flights",
    summary:
      "Commercial flight operations at Bhogapuram are confirmed to begin on Sunday, 17 August 2026, a little over two weeks after the inauguration. Scheduled commercial services at the Visakhapatnam civil enclave at INS Dega cease from that date for 30 years, while non-scheduled and charter movements and military operations continue there. Travellers should confirm the departure airport with their airline for any flight on or after 17 August 2026.",
    link: {
      label: "Read the complete ASR airport guide",
      href: "/blog/asr-international-airport-complete-guide",
    },
  },
  {
    id: "land-prices",
    date: "2026-06",
    dateLabel: "Mid 2026",
    category: "Real estate",
    headline: "Land prices in the airport corridor reported up 20–30% in key pockets",
    summary:
      "Market reports following the validation flight put land price increases at 20–30% in key pockets of the Bhogapuram airport corridor, on top of roughly 12.5% over the preceding year. Land near the airport is quoted at about ₹22,000 per square yard, with nearby Denkada around ₹15,000 per square yard. These are realtor estimates rather than official data, so verify current rates, layout approvals and titles before committing to anything.",
    link: {
      label: "Bhogapuram land and plot price guide",
      href: "/blog/bhogapuram-land-plot-prices-investment-guide",
    },
  },
  {
    id: "construction-complete",
    date: "2026",
    dateLabel: "2026",
    category: "Infrastructure",
    headline:
      "Airport completed on 2,203 acres with a 3,800 m runway and a 78,000 sq m terminal",
    summary:
      "The airport is built by GMR Visakhapatnam International Airport Limited (GVIAL) on a public-private partnership, DBFOT basis at a project cost of ₹5,640 crore. It covers 2,203 acres and its 3,800 m Code 4E runway, among the longest in India, can handle Boeing 777, Boeing 787 Dreamliner, Airbus A350 and Airbus A330 aircraft. The 78,000 sq m Phase 1 terminal is sized for 6 million passengers a year, with a glass façade engineered to withstand cyclonic winds of up to 275 kmph.",
    link: {
      label: "Airport specifications and facilities",
      href: "/airport",
    },
  },
];

const whatsNext: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: "Route announcements",
    icon: PlaneTakeoffIcon,
    body: "The thing to watch after 17 August 2026 is how quickly airlines build up schedules at VTZ. We will not publish a route or an airline here until it is confirmed, so check your airline's own schedule and your booking rather than relying on speculation.",
  },
  {
    title: "Cargo operations",
    icon: PackageIcon,
    body: "A 5,000 sq m cargo terminal with capacity for about 25,000 MT a year opens the region to direct air freight. That matters most to the pharma manufacturing hubs at Pusapatirega and Pydibhimavaram, both inside the airport's immediate catchment.",
  },
  {
    title: "The aerotropolis",
    icon: BuildingIcon,
    body: "GMR has proposed an aerotropolis around the airport, with an aviation university and hospitality development among the ideas on the table. Around 500 of the 2,203 acres are reserved for future expansion, which is what gives the master plan its room to grow.",
  },
  {
    title: "Phase 2 and beyond",
    icon: TrendingUpIcon,
    body: "Phase 1 is built for 6 million passengers a year. The published roadmap takes Phase 2 to 12 million, Phase 3 to 18 million and ultimately more than 40 million passengers a year, expanded in step with demand rather than on a fixed calendar.",
  },
];

const faqs = [
  {
    question: "When is Bhogapuram airport inaugurated?",
    answer:
      "Prime Minister Narendra Modi inaugurates the Alluri Sitarama Raju International Airport at Bhogapuram on Saturday, 1 August 2026. The schedule has the Prime Minister arriving at 10:45 am, touring the terminal at about 11:00 am and inaugurating the airport at around 11:30 am, followed by a public meeting until 12:55 pm. He also dedicates development projects worth over ₹17,900 crore across Andhra Pradesh the same day.",
  },
  {
    question: "When do commercial flights start at Bhogapuram airport?",
    answer:
      "Commercial flights began on Sunday, 17 August 2026, sixteen days after the inauguration. The first arrival was IndiGo 6E 6408 from Hyderabad. The IATA code VTZ transferred at 12:01 am that day. Scheduled flights no longer operate from the Visakhapatnam civil enclave at INS Dega.",
  },
  {
    question: "Is Bhogapuram airport started?",
    answer:
      "Yes. The airport is open for scheduled commercial flights from 17 August 2026. Book using code VTZ. IndiGo, Air India, Air India Express, Scoot and India One Air have been among the airlines operating.",
  },
  {
    question: "Which airport does the VTZ code refer to now?",
    answer:
      "The IATA code VTZ transfers from the Visakhapatnam civil enclave at INS Dega to the Bhogapuram airport at 12:01 am on Sunday, 17 August 2026, under a Ministry of Civil Aviation gazette notification. Before that moment VTZ means the old airport; from that moment it means Alluri Sitarama Raju International Airport at Bhogapuram, roughly 40–45 km from Visakhapatnam city.",
  },
  {
    question: "What happens to the old Visakhapatnam airport at INS Dega?",
    answer:
      "Scheduled commercial operations at the Visakhapatnam civil enclave at INS Dega cease from 17 August 2026 for a period of 30 years. Non-scheduled and charter movements can still use the enclave, and INS Dega continues to function as a naval air station. In practice, if you are booking a scheduled airline ticket for a date after 16 August 2026, you are flying from Bhogapuram.",
  },
  {
    question: "Why is it called Alluri Sitarama Raju International Airport?",
    answer:
      "A Ministry of Civil Aviation gazette notification in July 2026 renamed the Bhogapuram greenfield airport after Alluri Sitarama Raju, the tribal freedom fighter of Andhra Pradesh. It is commonly abbreviated to ASR International Airport. Older reports and booking systems may still call it Bhogapuram International Airport or the Bhogapuram Greenfield Airport — these all refer to the same airport.",
  },
  {
    question: "How far is the new airport from Visakhapatnam?",
    answer:
      "Alluri Sitarama Raju International Airport at Bhogapuram is approximately 40–45 km from Visakhapatnam city, or roughly one hour by road via NH-16. The old civil enclave at INS Dega sits inside the city, so allow considerably more travel time than you are used to. There is no railway station at Bhogapuram itself; Vizianagaram Junction and Nellimarla are each about 20 to 30 minutes away by road.",
  },
  {
    question: "Who built and operates Bhogapuram airport?",
    answer:
      "The airport is developed and operated by GMR Visakhapatnam International Airport Limited (GVIAL), a subsidiary of the GMR Group, on a public-private partnership, design-build-finance-operate-transfer (DBFOT) basis. The project cost is ₹5,640 crore, with some reports citing about ₹4,700 crore for the core project scope. It is Andhra Pradesh's first international airport built after the 2014 state bifurcation.",
  },
  {
    question: "How many passengers can Bhogapuram airport handle?",
    answer:
      "Phase 1 is designed for 6 million passengers a year through a 78,000 sq m integrated terminal, alongside a 5,000 sq m cargo terminal with roughly 25,000 MT of annual capacity. The expansion roadmap takes capacity to 12 million passengers in Phase 2, 18 million in Phase 3 and ultimately more than 40 million a year, with about 500 acres reserved for that growth.",
  },
];

const timelineRows = [
  { label: "Inauguration", value: `${airport.inaugurationDateLabel}, by ${airport.inauguratedBy}` },
  { label: "Projects dedicated", value: "Development projects worth over ₹17,900 crore in Andhra Pradesh" },
  { label: "Commercial flights begin", value: airport.commercialOpsLabel },
  { label: "IATA code", value: "VTZ — transfers from INS Dega at 12:01 am on 17 August 2026" },
  {
    label: "Old airport",
    value:
      "Visakhapatnam civil enclave at INS Dega — scheduled commercial operations cease for 30 years",
  },
  { label: "Developer / operator", value: airport.developer },
  { label: "Project cost", value: airport.cost },
  { label: "Distance from Visakhapatnam", value: airport.distanceFromVizag },
];

const collectionPageSchema = {
  "@type": "CollectionPage",
  "@id": `${absoluteUrl("/news")}#collection`,
  name: "Bhogapuram Airport News",
  headline: "Bhogapuram airport news: inauguration, VTZ code transfer and first flights",
  description:
    "A dated timeline of verified Alluri Sitarama Raju International Airport (ASR International Airport, IATA: VTZ) news — the 1 August 2026 inauguration by Prime Minister Narendra Modi, the start of commercial flights on 17 August 2026 and the transfer of the VTZ code from the Visakhapatnam civil enclave at INS Dega.",
  url: absoluteUrl("/news"),
  inLanguage: "en-IN",
  isPartOf: { "@id": SITE_ID },
  publisher: { "@id": ORG_ID },
  about: { "@id": AIRPORT_ID },
  datePublished: LAST_UPDATED,
  dateModified: LAST_UPDATED,
};

/* -------------------------------------------------------------------------- */
/*  Page                                                                       */
/* -------------------------------------------------------------------------- */

export default function NewsPage() {
  const posts = getFeaturedPosts(6);
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "News", href: "/news" },
  ];

  return (
    <>
      <PageHeader
        eyebrow="News & updates"
        title="Bhogapuram Airport News"
        description="Verified updates on Alluri Sitarama Raju International Airport (ASR International Airport, IATA: VTZ) at Bhogapuram — the inauguration, the code transfer from INS Dega, the start of commercial flights and what each change means for travellers."
        crumbs={crumbs}
        badges={[
          "Inauguration 1 Aug 2026",
          "Flights from 17 Aug 2026",
          "IATA: VTZ",
          "Operator: GMR / GVIAL",
        ]}
      >
        <p className="text-sm text-ink-foreground/70">
          Last updated <time dateTime={LAST_UPDATED}>{LAST_UPDATED_LABEL}</time> · Sourced from
          Ministry of Civil Aviation gazette notifications and national press reporting.
        </p>
      </PageHeader>

      <Section>
        <div className="container-page flex flex-col gap-10">
          <QuickAnswer question="What is the latest on Bhogapuram airport?">
            <p>
              Alluri Sitarama Raju International Airport (ASR International Airport, IATA: VTZ) at
              Bhogapuram was inaugurated by Prime Minister Narendra Modi on Saturday, 1 August
              2026, alongside projects worth over ₹17,900 crore. Commercial flights began on
              Sunday, 17 August 2026, when the VTZ code transferred from the Visakhapatnam civil
              enclave at INS Dega at 12:01 am. IndiGo, Air India, Air India Express, Scoot and
              India One Air have been operating from the new terminal.
            </p>
          </QuickAnswer>

          <StatGrid
            items={[
              { value: "1 Aug 2026", label: "inauguration", hint: "By PM Narendra Modi" },
              { value: "17 Aug 2026", label: "first commercial flights", hint: "Scheduled services begin" },
              { value: "12:01 am", label: "VTZ code transfer", hint: "From INS Dega, 17 August" },
              { value: "₹5,640 cr", label: "project cost", hint: "GMR-built, PPP on DBFOT basis" },
            ]}
          />

          <Alert>
            <CircleAlertIcon />
            <AlertTitle>Flying to or from Visakhapatnam this month? Check which airport.</AlertTitle>
            <AlertDescription>
              <p>
                Until 16 August 2026, scheduled flights use the civil enclave at INS Dega inside
                Visakhapatnam. From 12:01 am on 17 August 2026, VTZ means Bhogapuram, roughly 40–45
                km from the city and about an hour away by road on NH-16. Confirm the airport
                printed on your booking, and plan the drive using our guide on{" "}
                <Link href="/blog/how-to-reach-bhogapuram-airport-from-visakhapatnam">
                  how to reach Bhogapuram airport from Visakhapatnam
                </Link>
                .
              </p>
            </AlertDescription>
          </Alert>
        </div>
      </Section>

      <Section className="bg-muted/40" aria-labelledby="timeline">
        <div className="container-page flex flex-col gap-10">
          <SectionHeading
            eyebrow="Timeline"
            title={<span id="timeline">What has happened so far at Bhogapuram?</span>}
            description="Two gazette notifications, one inauguration and one hard switchover date. Everything below is dated, sourced from the fact sheet we maintain for this site, and updated as new confirmations arrive."
          />

          <ol className="timeline flex flex-col">
            {newsItems.map((item) => (
              <li
                key={item.id}
                data-reveal="fade-right"
                className="timeline__item relative flex flex-col gap-2.5 border-l border-border pb-10 pl-7 last:border-transparent last:pb-0 sm:pl-9"
              >
                <span
                  aria-hidden
                  className="timeline__node absolute top-1.5 -left-1.5 size-3 rounded-full bg-gold ring-4 ring-gold/20"
                />
                <div className="flex flex-wrap items-center gap-2.5">
                  <time
                    dateTime={item.date}
                    className="text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase"
                  >
                    {item.dateLabel}
                  </time>
                  <Badge variant="secondary">{item.category}</Badge>
                </div>
                <h3 className="font-heading text-lg font-bold text-balance sm:text-xl">
                  {item.headline}
                </h3>
                <p className="max-w-3xl leading-relaxed text-muted-foreground">{item.summary}</p>
                {item.link ? (
                  <Link
                    href={item.link.href}
                    className="group inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    {item.link.label}
                    <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                ) : null}
              </li>
            ))}
          </ol>

          <KeyFacts caption="Bhogapuram airport: the dates that matter" rows={timelineRows} />
        </div>
      </Section>

      <Section aria-labelledby="coverage">
        <div className="container-page">
          <SectionHeading
            eyebrow="In depth"
            title={<span id="coverage">Read our in-depth coverage</span>}
            description="Each story above has a longer guide behind it — the inauguration schedule, the flight and code switchover, road access from Visakhapatnam, and what the airport is doing to land prices in the corridor."
            action={{ label: "View all guides", href: "/blog" }}
          />
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </Stagger>
        </div>
      </Section>

      <Separator />

      <Section aria-labelledby="whats-next">
        <div className="container-page flex flex-col gap-10">
          <SectionHeading
            eyebrow="Outlook"
            title={<span id="whats-next">What happens next at Bhogapuram?</span>}
            description="After 17 August 2026 the story becomes an operational one: how fast airlines add routes, whether cargo picks up, and how much of the promised aerotropolis around the airport actually gets built."
          />

          <Stagger className="grid gap-5 sm:grid-cols-2">
            {whatsNext.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="h-full">
                  <CardHeader className="gap-2">
                    <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                      <Icon className="size-4" aria-hidden />
                    </span>
                    <CardTitle className="text-lg">
                      <h3>{item.title}</h3>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="leading-relaxed text-muted-foreground">{item.body}</p>
                  </CardContent>
                </Card>
              );
            })}
          </Stagger>

          <p className="max-w-3xl leading-relaxed text-muted-foreground">
            The knock-on effects reach well beyond the terminal. Hotel supply along the corridor is
            the immediate constraint for anyone arriving before dawn — see{" "}
            <Link href="/hotels" className="font-medium text-primary hover:underline">
              hotels and stays near Bhogapuram airport
            </Link>{" "}
            for what exists today. The land market is moving faster than the infrastructure, which
            is why our{" "}
            <Link href="/real-estate" className="font-medium text-primary hover:underline">
              Bhogapuram real estate guide
            </Link>{" "}
            treats the corridor as a five to seven year play rather than a ready-to-move suburb.
            And if you are flying in with a day to spare, the beaches, temples and hill stations in
            our guide to{" "}
            <Link href="/tourist-places" className="font-medium text-primary hover:underline">
              tourist places near Bhogapuram
            </Link>{" "}
            start about 20 km from the terminal.
          </p>
        </div>
      </Section>

      <Section className="bg-muted/40">
        <div className="container-page flex flex-col gap-16">
          <FaqSection
            items={faqs}
            title="Bhogapuram airport news: frequently asked questions"
            description="The dates, the code change and the switchover from INS Dega, answered in full."
            headingId="news-faq"
          />

          <CtaBand
            title="Following the Bhogapuram airport story?"
            description="The airport guide keeps every verified specification in one place, and the blog goes deeper on flights, road access, property and travel across North Andhra."
            primary={{ label: "Read the airport guide", href: "/airport" }}
            secondary={{ label: "Browse all guides", href: "/blog" }}
          />
        </div>
      </Section>

      <JsonLd
        data={graph(
          breadcrumbSchema(crumbs),
          faqSchema(faqs),
          itemListSchema(
            "Bhogapuram airport news timeline",
            newsItems.map((item) => ({
              name: item.headline,
              description: item.summary,
              ...(item.link ? { url: item.link.href } : {}),
            }))
          ),
          collectionPageSchema
        )}
      />
    </>
  );
}
