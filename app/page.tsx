import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRightIcon,
  BedDoubleIcon,
  BuildingIcon,
  CompassIcon,
  NewspaperIcon,
  PlaneTakeoffIcon,
} from "lucide-react";

import { Countdown } from "@/components/countdown";
import {
  CtaBand,
  KeyFacts,
  QuickAnswer,
  Section,
  SectionHeading,
} from "@/components/content-blocks";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { PostCard } from "@/components/post-card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getFeaturedPosts } from "@/lib/blog";
import { breadcrumbSchema, buildMetadata, faqSchema, graph } from "@/lib/seo";
import { airport, allKeywords } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Bhogapuram Airport, Property & Travel Guide",
  description:
    "Your guide to Bhogapuram, Andhra Pradesh — ASR International Airport news and flights, land and plot prices, hotels near the airport and tourist places nearby.",
  path: "/",
  keywords: allKeywords,
});

const pillars = [
  {
    href: "/airport",
    Icon: PlaneTakeoffIcon,
    title: "The Airport",
    description:
      "Alluri Sitarama Raju International Airport (VTZ) — terminal, runway, capacity, timeline and what opens next.",
    cta: "Read the airport guide",
  },
  {
    href: "/real-estate",
    Icon: BuildingIcon,
    title: "Real Estate",
    description:
      "What land actually costs around the airport corridor, which micro-markets are moving, and the risks nobody mentions.",
    cta: "See land prices",
  },
  {
    href: "/hotels",
    Icon: BedDoubleIcon,
    title: "Hotels & Stays",
    description:
      "Where to stay near Bhogapuram airport — by area, by budget, and by how early your flight leaves.",
    cta: "Find a place to stay",
  },
  {
    href: "/tourist-places",
    Icon: CompassIcon,
    title: "Tourist Places",
    description:
      "Beaches, temples, Buddhist sites, Araku Valley and Borra Caves — the best of the Bhogapuram surroundings.",
    cta: "Explore nearby",
  },
];

const homeFaqs = [
  {
    question: "Where is Bhogapuram?",
    answer:
      "Bhogapuram is a mandal in Vizianagaram district, Andhra Pradesh, on the Bay of Bengal coast roughly 40 to 45 km north-east of Visakhapatnam. Its PIN code is 535216. It is best known as the site of the Alluri Sitarama Raju International Airport, which opened in August 2026 and replaced Visakhapatnam's old civil enclave at INS Dega.",
  },
  {
    question: "When did the Bhogapuram airport open?",
    answer:
      "Prime Minister Narendra Modi inaugurated the Alluri Sitarama Raju International Airport at Bhogapuram on Saturday, 1 August 2026. Scheduled commercial flights began on Sunday, 17 August 2026, when the airport was commissioned at 12:01 am and the IATA code VTZ transferred from the old Visakhapatnam airport.",
  },
  {
    question: "Is Bhogapuram a good place to invest in property?",
    answer:
      "Bhogapuram has genuine long-term potential because of the airport, and land in the corridor has appreciated 20 to 30 per cent in key pockets. But it is still largely semi-rural, so it suits a five to seven year horizon rather than immediate rental yield or lifestyle. Verify VMRDA layout approval, RERA registration and clear title before buying.",
  },
  {
    question: "Are there hotels near Bhogapuram airport?",
    answer:
      "Inventory immediately around Bhogapuram is still thin and mostly budget-grade. Most travellers stay in Bhimli, about 25 to 30 minutes away, in Rushikonda and Madhurawada at around 40 minutes, or in Visakhapatnam city about an hour away, which has the widest choice of hotels, OYO properties and Airbnb listings.",
  },
  {
    question: "What is there to see near Bhogapuram?",
    answer:
      "Within an hour or two you can reach Bhimli and Rushikonda beaches, the Simhachalam temple, the bow-shaped Ramanarayanam complex in Vizianagaram, and the Buddhist sites at Thotlakonda and Salihundam. Further out lie Borra Caves at around 88 km from Visakhapatnam, Araku Valley at roughly 115 to 120 km, and Lambasingi.",
  },
];

export default function HomePage() {
  const posts = getFeaturedPosts(6);
  const crumbs = [{ name: "Home", href: "/" }];

  return (
    <>
      {/* ---------------------------------------------------------------- Hero */}
      <section className="bg-aurora relative isolate overflow-hidden bg-ink text-ink-foreground">
        <div className="bg-grid absolute inset-0 opacity-40" aria-hidden />
        {/* Abstract runway perspective */}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-64 opacity-30 [mask-image:linear-gradient(to_top,black,transparent)]"
        >
          <svg viewBox="0 0 1200 260" className="size-full" preserveAspectRatio="none">
            <path d="M600 0 L1080 260 L120 260 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M600 0 L860 260 L340 260 Z" fill="none" stroke="currentColor" strokeWidth="1" />
            <g stroke="currentColor" strokeWidth="3" strokeLinecap="round">
              <line x1="600" y1="40" x2="600" y2="66" />
              <line x1="600" y1="96" x2="600" y2="132" />
              <line x1="600" y1="168" x2="600" y2="220" />
            </g>
          </svg>
        </div>

        <div className="relative container-page grid gap-12 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-24">
          <div className="flex flex-col items-start gap-6">
            <Badge
              variant="outline"
              className="border-gold/40 bg-gold/10 text-gold"
            >
              Inaugurated by PM Narendra Modi · 1 August 2026
            </Badge>

            <h1 className="text-4xl leading-[1.05] font-extrabold sm:text-5xl lg:text-6xl">
              Bhogapuram just became{" "}
              <span className="text-gradient-gold">Andhra&apos;s gateway</span> to the
              world.
            </h1>

            <p className="max-w-xl text-lg leading-relaxed text-ink-foreground/75">
              The Alluri Sitarama Raju International Airport is open. We track what it
              means on the ground — flights and travel, land and property prices, places
              to stay, and everything worth seeing across North Andhra.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/airport"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-11 bg-gold px-5 text-[0.95rem] text-gold-foreground hover:bg-gold/85"
                )}
              >
                Explore the airport guide
                <ArrowRightIcon data-icon="inline-end" />
              </Link>
              <Link
                href="/real-estate"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-11 border-white/25 bg-transparent px-5 text-[0.95rem] text-ink-foreground hover:bg-white/10 hover:text-ink-foreground"
                )}
              >
                Land &amp; property prices
              </Link>
            </div>

            <Countdown />
          </div>

          <div className="lg:justify-self-end">
            <KeyFacts
              caption="ASR International Airport at a glance"
              className="w-full max-w-md shadow-2xl"
              rows={[
                { label: "IATA code", value: airport.iata },
                { label: "Inaugurated", value: airport.inaugurationDateLabel },
                { label: "Flights from", value: airport.commercialOpsLabel },
                { label: "Runway", value: "3,800 m, Code 4E" },
                { label: "Terminal", value: "78,000 sq m" },
                { label: "Capacity", value: "6 million passengers a year" },
                { label: "From Visakhapatnam", value: "≈ 40–45 km" },
              ]}
            />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- Answer block */}
      <Section className="pb-0">
        <div className="container-page">
          <QuickAnswer question="What is Bhogapuram known for?">
            <p>
              <strong>Bhogapuram</strong> is a coastal mandal in Vizianagaram district,
              Andhra Pradesh, about 40–45 km from Visakhapatnam. It is best known as the
              site of the <strong>Alluri Sitarama Raju International Airport</strong> (IATA:{" "}
              <strong>VTZ</strong>), Andhra Pradesh&apos;s first international airport built
              after the 2014 bifurcation, inaugurated on 1 August 2026 with commercial
              flights from 17 August 2026.
            </p>
          </QuickAnswer>
        </div>
      </Section>

      {/* ------------------------------------------------------------ Pillars */}
      <Section>
        <div className="container-page">
          <SectionHeading
            eyebrow="Start here"
            title="Four things people come to Bhogapuram.com for"
            description="Each section is researched, fact-checked and kept current."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map(({ href, Icon, title, description, cta }) => (
              <Card key={href} className="group relative h-full transition-all hover:-translate-y-1 hover:shadow-lg">
                <CardHeader>
                  <div className="mb-2 grid size-11 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-gold/20 group-hover:text-gold">
                    <Icon className="size-5" />
                  </div>
                  <CardTitle className="text-lg">
                    <Link href={href} className="after:absolute after:inset-0">
                      {title}
                    </Link>
                  </CardTitle>
                  <CardDescription className="leading-relaxed">{description}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    {cta}
                    <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* -------------------------------------------------------- Why it matters */}
      <Section className="bg-muted/40">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-4">
            <SectionHeading
              eyebrow="Why now"
              title="A region that changed in a single week"
              as="h2"
            />
            <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
              <p>
                For seventy years, commercial aviation in North Andhra ran out of a civil
                enclave inside the INS Dega naval air station — boxed in by defence land,
                with no room to extend the runway or grow the terminal.
              </p>
              <p>
                Bhogapuram replaces that with a{" "}
                <strong className="text-foreground">2,203-acre greenfield site</strong>, a{" "}
                <strong className="text-foreground">3,800 m Code 4E runway</strong> able to
                take Boeing 777s and Airbus A350s, and a master plan that scales from six
                million to more than forty million passengers a year.
              </p>
              <p>
                That is why land in the corridor re-rated 20–30% in key pockets, why
                hospitality is moving in, and why the Araku and Borra tourist circuits
                suddenly sit an hour from an international gateway.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/blog/bhogapuram-land-plot-prices-investment-guide"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
              >
                Land price analysis
              </Link>
              <Link
                href="/blog/bhogapuram-aerotropolis-jobs-economic-impact"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
              >
                Jobs &amp; economic impact
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { value: "₹5,640 cr", label: "Airport project cost" },
              { value: "₹17,900 cr+", label: "Projects dedicated on inauguration day" },
              { value: "20–30%", label: "Land price rise in key corridor pockets" },
              { value: "18–22%", label: "Projected property CAGR to 2028" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col gap-1 rounded-2xl border bg-card p-6"
              >
                <span className="font-heading text-2xl font-extrabold text-primary">
                  {stat.value}
                </span>
                <span className="text-sm text-muted-foreground">{stat.label}</span>
              </div>
            ))}
            <p className="text-xs text-muted-foreground/80 sm:col-span-2">
              Property figures are market estimates as of mid-2026 and should be verified
              locally before any transaction.
            </p>
          </div>
        </div>
      </Section>

      {/* -------------------------------------------------------------- Guides */}
      <Section>
        <div className="container-page">
          <SectionHeading
            eyebrow="Latest guides"
            title="Read before you fly, buy or book"
            action={{ label: "All guides", href: "/blog" }}
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </Section>

      {/* ----------------------------------------------------------------- FAQ */}
      <Section className="bg-muted/40">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="flex flex-col gap-4">
            <SectionHeading
              eyebrow="Quick answers"
              title="Bhogapuram, in brief"
              as="h2"
              description="The questions we get asked most. For the full set, see our FAQ page."
            />
            <Link
              href="/faq"
              className={cn(buttonVariants({ size: "lg" }), "self-start")}
            >
              <NewspaperIcon data-icon="inline-start" />
              Read all FAQs
            </Link>
          </div>
          <FaqSection items={homeFaqs} title="" headingId="home-faq" />
        </div>
      </Section>

      <Section className="pt-0">
        <div className="container-page">
          <CtaBand
            title="Own a property, hotel or business in Bhogapuram?"
            description="Get in front of the travellers, buyers and investors already searching for this region every day."
            primary={{ label: "List with us", href: "/contact" }}
            secondary={{ label: "About Bhogapuram.com", href: "/about" }}
          />
        </div>
      </Section>

      <JsonLd data={graph(breadcrumbSchema(crumbs), faqSchema(homeFaqs))} />
    </>
  );
}
