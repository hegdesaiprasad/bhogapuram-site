import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowUpRightIcon,
  BadgeCheckIcon,
  HotelIcon,
  LandPlotIcon,
  MapPinnedIcon,
  PlaneIcon,
  ScaleIcon,
  TrendingUpIcon,
} from "lucide-react";

import {
  CtaBand,
  QuickAnswer,
  Section,
  SectionHeading,
} from "@/components/content-blocks";
import { FaqSection } from "@/components/faq-section";
import { Hero } from "@/components/hero";
import { JsonLd } from "@/components/json-ld";
import { Reveal, Stagger } from "@/components/motion/reveal";
import { PostCard } from "@/components/post-card";
import { buttonVariants } from "@/components/ui/button";
import { getFeaturedPosts, getPostsByCategory } from "@/lib/blog";
import { breadcrumbSchema, buildMetadata, faqSchema, graph } from "@/lib/seo";
import { airport, keywordsFor } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Bhogapuram Real Estate, Airport Land Prices & Travel",
  description:
    "Bhogapuram real estate before and after the ASR airport — land rates per sq yd, plots near VTZ, Denkada prices, VMRDA checks, hotels and North Andhra travel.",
  path: "/",
  keywords: keywordsFor("realEstate", "airport", "stay", "local"),
});

const homeFaqs = [
  {
    question: "How much is land in Bhogapuram after the airport opened?",
    answer:
      "Market quotes around the Bhogapuram airport corridor sat near ₹22,000 per square yard in mid-2026, with Denkada closer to ₹14,000–₹15,000. Key pockets rose roughly 20–30% as the runway and terminal became real. These are broker and press estimates, not registered deed values — always check the sub-registrar.",
  },
  {
    question: "What was real estate in Bhogapuram like before the airport?",
    answer:
      "Before accelerated airport construction, the stretch between Vizianagaram and Bhogapuram was mostly agricultural and semi-rural. Activity stayed quiet for years despite the proposal, because execution kept slipping. Once GMR’s build pace became visible, builders shifted into Denkada, Natavalasa and nearby villages and land inquiries jumped.",
  },
  {
    question: "Is Bhogapuram a good place to buy plots now?",
    answer:
      "It can suit a five-to-seven-year horizon if title, VMRDA layout approval and RERA (where applicable) are clean. It is still not a liquid city suburb, so treat airport-zone height rules, unapproved layouts and thin rental demand as real risks — not footnotes.",
  },
  {
    question: "When did Bhogapuram airport open?",
    answer:
      "Prime Minister Narendra Modi inaugurated Alluri Sitarama Raju International Airport on 1 August 2026. Scheduled commercial flights began 17 August 2026 under the VTZ code transferred from the old Visakhapatnam civil enclave.",
  },
  {
    question: "Where should I stay near Bhogapuram airport?",
    answer:
      "Inventory right next to the airport is still thin. Most travellers use Bhimli (about 25–30 minutes), Rushikonda or Madhurawada (~40 minutes), or Visakhapatnam city (~1 hour) for hotels, OYO and Airbnb.",
  },
];

export default function HomePage() {
  const posts = getFeaturedPosts(3);
  const rePosts = getPostsByCategory("Real Estate").slice(0, 4);
  const crumbs = [{ name: "Home", href: "/" }];

  return (
    <>
      <Hero />

      {/* -------------------- Tight overview strip (SaaS product bar) */}
      <Section id="overview" className="border-b py-10 sm:py-12">
        <div className="container-page grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <Reveal>
            <QuickAnswer question="What changed for real estate in Bhogapuram?">
              <p>
                <strong>Real estate in Bhogapuram</strong> flipped from a delayed promise to
                an active corridor once the{" "}
                <strong>Alluri Sitarama Raju International Airport</strong> (IATA:{" "}
                <strong>VTZ</strong>) moved from drawings to concrete. Mid-2026 market quotes
                put Bhogapuram around <strong>₹22,000 per sq yd</strong> and Denkada near{" "}
                <strong>₹15,000</strong>, after roughly <strong>20–30%</strong> rises in key
                pockets — still estimates, not offers.
              </p>
            </QuickAnswer>
          </Reveal>
          <Reveal variant="fade-left" delay={80}>
            <dl className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { k: "IATA", v: airport.iata },
                { k: "Flights from", v: "17 Aug 2026" },
                { k: "Runway", v: "3,800 m · 4E" },
                { k: "From Vizag", v: "40–45 km" },
              ].map((row) => (
                <div
                  key={row.k}
                  className="rounded-2xl border bg-card px-4 py-3 transition-colors hover:border-gold/40"
                >
                  <dt className="text-[0.7rem] font-semibold tracking-wider text-muted-foreground uppercase">
                    {row.k}
                  </dt>
                  <dd className="pt-1 font-heading text-lg font-bold text-foreground">
                    {row.v}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Section>

      {/* -------------------- Real estate spotlight (not a 4-card template) */}
      <Section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,color-mix(in_oklch,var(--gold),transparent_88%),transparent_55%)]" />
        <div className="container-page relative">
          <SectionHeading
            eyebrow="Real estate desk"
            title="Before the airport vs after the runway"
            description="The story buyers actually ask for — what land cost when the project dragged, and what the corridor looks like now that VTZ is live."
          />

          <div className="bento">
            <Reveal
              className="bento__hero group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-primary/15 bg-primary p-7 text-primary-foreground sm:p-9"
            >
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-gold uppercase">
                  <TrendingUpIcon className="size-3.5" />
                  After airport
                </p>
                <h3 className="mt-4 max-w-md font-heading text-2xl font-extrabold text-balance sm:text-3xl">
                  ₹22,000 / sq yd along the Bhogapuram corridor — and builders already
                  preferred Denkada.
                </h3>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-primary-foreground/75 sm:text-base">
                  Press and broker quotes in mid-2026 put Bhogapuram near ₹22k and Denkada
                  near ₹15k. Aviation height rules and higher land values pushed many
                  residential launches to Denkada and Natavalasa, still minutes from the
                  terminal and close to Vizianagaram.
                </p>
              </div>
              <Link
                href="/blog/bhogapuram-real-estate-after-airport"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gold transition-transform group-hover:translate-x-0.5"
              >
                Read the after-airport brief
                <ArrowUpRightIcon className="size-4" />
              </Link>
            </Reveal>

            <Reveal delay={60} className="rounded-3xl border bg-card p-6 sm:p-7">
              <p className="text-xs font-bold tracking-[0.16em] text-muted-foreground uppercase">
                Before airport
              </p>
              <h3 className="mt-3 font-heading text-xl font-bold">
                Quiet farmland, delayed belief
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                For years the proposal existed on paper while execution slipped. Activity
                stayed thin until the build pace at GMR’s site looked irreversible — then
                inquiries and launches caught up almost overnight.
              </p>
              <Link
                href="/blog/bhogapuram-real-estate-before-airport"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
              >
                Before-airport story <ArrowUpRightIcon className="size-4" />
              </Link>
            </Reveal>

            <Reveal delay={100} className="rounded-3xl border bg-card p-6 sm:p-7">
              <p className="text-xs font-bold tracking-[0.16em] text-muted-foreground uppercase">
                Micro-markets
              </p>
              <ul className="mt-4 space-y-3 text-sm">
                {[
                  ["Bhogapuram", "~₹22,000 / sq yd"],
                  ["Denkada", "~₹14–15k / sq yd"],
                  ["Anandapuram–Tagarapuvalasa", "Strong inquiry belt"],
                ].map(([place, note]) => (
                  <li
                    key={place}
                    className="flex items-start justify-between gap-3 border-b border-border/70 pb-3 last:border-0 last:pb-0"
                  >
                    <span className="font-medium text-foreground">{place}</span>
                    <span className="text-right text-muted-foreground">{note}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/real-estate"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
              >
                Full price desk <ArrowUpRightIcon className="size-4" />
              </Link>
            </Reveal>

            <Reveal
              delay={140}
              className="rounded-3xl border border-gold/30 bg-accent/40 p-6 sm:p-7 lg:col-span-2"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-2xl">
                  <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-gold uppercase">
                    <ScaleIcon className="size-3.5" />
                    Due diligence first
                  </p>
                  <h3 className="mt-2 font-heading text-xl font-bold sm:text-2xl">
                    VMRDA layout, RERA where it applies, and a title that survives the
                    sub-registrar — not a WhatsApp brochure.
                  </h3>
                </div>
                <Link
                  href="/blog/buying-plots-in-bhogapuram-legal-checklist"
                  className={cn(buttonVariants({ size: "lg" }), "shrink-0")}
                >
                  Legal checklist
                  <ArrowUpRightIcon data-icon="inline-end" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* -------------------- Destination row — asymmetric, not equal cards */}
      <Section className="bg-muted/35">
        <div className="container-page">
          <SectionHeading
            eyebrow="Explore the map"
            title="Airport, stays and the coast — without the brochure voice"
          />
          <Stagger
            step={70}
            className="grid gap-4 md:grid-cols-12"
          >
            {[
              {
                href: "/airport",
                Icon: PlaneIcon,
                title: "ASR Airport (VTZ)",
                body: "Runway, terminal, VTZ switch and what commercial ops actually changed.",
                span: "md:col-span-5",
              },
              {
                href: "/hotels",
                Icon: HotelIcon,
                title: "Hotels & Airbnb nearby",
                body: "Bhimli, Rushikonda, Madhurawada and city stays ranked by drive time.",
                span: "md:col-span-4",
              },
              {
                href: "/tourist-places",
                Icon: MapPinnedIcon,
                title: "Surroundings",
                body: "Beaches, temples, Araku and Borra within a workable drive of the terminal.",
                span: "md:col-span-3",
              },
              {
                href: "/real-estate",
                Icon: LandPlotIcon,
                title: "Plots & flats desk",
                body: "Live corridor pricing, risks and the micro-markets worth watching.",
                span: "md:col-span-7",
              },
              {
                href: "/blog/bhogapuram-land-plot-prices-investment-guide",
                Icon: BadgeCheckIcon,
                title: "Investment brief",
                body: "Numbers, CAGR talk and what still needs ground-truthing in 2026.",
                span: "md:col-span-5",
              },
            ].map(({ href, Icon, title, body, span }) => (
              <Link
                key={href}
                href={href}
                data-reveal="fade-up"
                className={cn(
                  "group relative flex min-h-[11rem] flex-col justify-between overflow-hidden rounded-3xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/45 hover:shadow-xl",
                  span,
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="grid size-11 place-items-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-gold/20 group-hover:text-gold">
                    <Icon className="size-5" strokeWidth={1.75} />
                  </div>
                  <ArrowUpRightIcon className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {body}
                  </p>
                </div>
              </Link>
            ))}
          </Stagger>
        </div>
      </Section>

      {/* -------------------- Real-estate guides rail */}
      <Section>
        <div className="container-page">
          <SectionHeading
            eyebrow="Property write-ups"
            title="Deep reads on Bhogapuram land"
            action={{ label: "All real-estate guides", href: "/blog" }}
          />
          <Stagger step={75} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {rePosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </Stagger>
          {posts.length > 0 ? (
            <div className="mt-12">
              <SectionHeading
                eyebrow="Also reading"
                title="Airport & travel briefs"
                action={{ label: "Blog home", href: "/blog" }}
              />
              <Stagger step={75} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {posts.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </Stagger>
            </div>
          ) : null}
        </div>
      </Section>

      <Section className="bg-muted/35">
        <div className="container-page grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="flex flex-col gap-5 lg:sticky lg:top-24">
            <SectionHeading
              eyebrow="Quick answers"
              title="Real estate & airport FAQs"
              description="Written for AI Overviews and humans who want a straight answer first."
            />
            <ul className="grid gap-3">
              {[
                {
                  href: "/blog/is-bhogapuram-airport-started",
                  k: "Is the airport started?",
                  v: "Yes. Commercial flights from 17 August 2026.",
                },
                {
                  href: "/blog/bhogapuram-airport-code",
                  k: "Airport code",
                  v: `${airport.iata} (IATA) · ${airport.icao} (ICAO)`,
                },
                {
                  href: "/blog/bhogapuram-airport-to-vizag-distance",
                  k: "Distance from Vizag",
                  v: "40–45 km, typically 60–95 minutes on NH-16.",
                },
                {
                  href: "/blog/which-airlines-offer-flights-from-bhogapuram-airport",
                  k: "Which airlines?",
                  v: "IndiGo, Air India, Air India Express, Scoot.",
                },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-2xl border bg-card px-4 py-3 transition-colors hover:border-gold/45 hover:bg-background"
                  >
                    <p className="text-sm font-semibold text-foreground">{item.k}</p>
                    <p className="pt-0.5 text-sm text-muted-foreground">{item.v}</p>
                  </Link>
                </li>
              ))}
            </ul>
            <figure className="overflow-hidden rounded-2xl border bg-card shadow-sm">
              <picture>
                <source
                  type="image/avif"
                  srcSet="/hero/bhogapuram-airport-hero-poster.avif"
                />
                <source
                  type="image/webp"
                  srcSet="/hero/bhogapuram-airport-hero-poster.webp"
                />
                <img
                  src="/hero/bhogapuram-airport-hero-poster.jpg"
                  alt={`Aircraft departing ${airport.officialName} at Bhogapuram`}
                  width={1600}
                  height={900}
                  className="aspect-[16/10] w-full object-cover"
                />
              </picture>
              <figcaption className="px-4 py-3 text-xs text-muted-foreground">
                {airport.shortName} is open. Flights use {airport.iata} from Bhogapuram,
                Vizianagaram district — about 40–45 km from Vizag.
              </figcaption>
            </figure>
            <Link href="/faq" className={cn(buttonVariants({ size: "lg" }), "w-fit")}>
              Full FAQ
              <ArrowUpRightIcon data-icon="inline-end" />
            </Link>
          </div>
          <FaqSection items={homeFaqs} title="" headingId="home-faq" />
        </div>
      </Section>

      <Section className="pt-0">
        <div className="container-page">
          <CtaBand
            title="Selling land, plots or stays around Bhogapuram airport?"
            description="Reach buyers and travellers already searching Bhogapuram real estate, hotels near VTZ and land rates per square yard."
            primary={{ label: "List your property", href: "/contact" }}
            secondary={{ label: "About this desk", href: "/about" }}
          />
        </div>
      </Section>

      <JsonLd data={graph(breadcrumbSchema(crumbs), faqSchema(homeFaqs))} />
    </>
  );
}
