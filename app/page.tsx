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
import { LeadPanel } from "@/components/lead-panel";
import { Reveal, Stagger } from "@/components/motion/reveal";
import { PostCard } from "@/components/post-card";
import { AdSlot } from "@/components/ads/ad-slot";
import { buttonVariants } from "@/components/ui/button";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { localizePosts } from "@/lib/i18n/localize-post";
import { getMergedFeaturedPosts, getMergedPosts } from "@/lib/posts";
import { breadcrumbSchema, buildMetadata, faqSchema, graph } from "@/lib/seo";
import { airport, keywordsFor } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Bhogapuram Real Estate, Airport Land Prices & Travel",
  description:
    "Bhogapuram real estate before and after the ASR airport — land rates per sq yd, plots near VTZ, Denkada prices, VMRDA checks, hotels and North Andhra travel.",
  path: "/",
  keywords: keywordsFor("realEstate", "airport", "stay", "local"),
  absoluteTitle: true,
});

/** Ads + CMS posts are live data. */
export const dynamic = "force-dynamic";

const destIcons = [PlaneIcon, HotelIcon, MapPinnedIcon, LandPlotIcon, BadgeCheckIcon];
const destSpans = [
  "md:col-span-5",
  "md:col-span-4",
  "md:col-span-3",
  "md:col-span-7",
  "md:col-span-5",
];

export default async function HomePage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const h = dict.home;
  const rawFeatured = await getMergedFeaturedPosts(3);
  const rawAll = await getMergedPosts();
  const posts = localizePosts(rawFeatured, locale);
  const all = localizePosts(rawAll, locale);
  const rePosts = all.filter((p) => p.category === "Real Estate").slice(0, 4);
  const crumbs = [{ name: h.crumbsHome, href: "/" }];

  return (
    <>
      <Hero />

      <Section id="overview" className="border-b py-10 sm:py-12">
        <div className="container-page grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <Reveal>
            <QuickAnswer question={h.overviewQ} label={dict.common.quickAnswer}>
              <p>
                <strong>{h.overviewA1}</strong>
              </p>
            </QuickAnswer>
          </Reveal>
          <Reveal variant="fade-left" delay={80}>
            <dl className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { k: h.stats.iata, v: airport.iata },
                { k: h.stats.flightsFrom, v: h.stats.flightsFromValue },
                { k: h.stats.runway, v: h.stats.runwayValue },
                { k: h.stats.fromVizag, v: h.stats.fromVizagValue },
              ].map((row) => (
                <div
                  key={row.k}
                  className="rounded-2xl border bg-card px-4 py-3 transition-colors hover:border-gold/40"
                >
                  <dt className="text-[0.7rem] font-semibold tracking-wider text-muted-foreground uppercase">
                    {row.k}
                  </dt>
                  <dd className="pt-1 font-heading text-lg font-bold text-foreground">{row.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Section>

      <AdSlot slotKey="home_after_overview" />

      <Section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,color-mix(in_oklch,var(--gold),transparent_88%),transparent_55%)]" />
        <div className="container-page relative">
          <SectionHeading eyebrow={h.reEyebrow} title={h.reTitle} description={h.reDesc} />

          <div className="bento">
            <Reveal className="bento__hero group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-primary/15 bg-primary p-7 text-primary-foreground sm:p-9">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-gold uppercase">
                  <TrendingUpIcon className="size-3.5" />
                  {h.afterAirport}
                </p>
                <h3 className="mt-4 max-w-md font-heading text-2xl font-extrabold text-balance sm:text-3xl">
                  {h.afterTitle}
                </h3>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-primary-foreground/75 sm:text-base">
                  {h.afterBody}
                </p>
              </div>
              <Link
                href="/blog/bhogapuram-real-estate-after-airport"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gold transition-transform group-hover:translate-x-0.5"
              >
                {h.afterLink}
                <ArrowUpRightIcon className="size-4" />
              </Link>
            </Reveal>

            <Reveal delay={60} className="rounded-3xl border bg-card p-6 sm:p-7">
              <p className="text-xs font-bold tracking-[0.16em] text-muted-foreground uppercase">
                {h.beforeAirport}
              </p>
              <h3 className="mt-3 font-heading text-xl font-bold">{h.beforeTitle}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{h.beforeBody}</p>
              <Link
                href="/blog/bhogapuram-real-estate-before-airport"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
              >
                {h.beforeLink} <ArrowUpRightIcon className="size-4" />
              </Link>
            </Reveal>

            <Reveal delay={100} className="rounded-3xl border bg-card p-6 sm:p-7">
              <p className="text-xs font-bold tracking-[0.16em] text-muted-foreground uppercase">
                {h.microMarkets}
              </p>
              <ul className="mt-4 space-y-3 text-sm">
                {h.micro.map(([place, note]) => (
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
                {h.fullPriceDesk} <ArrowUpRightIcon className="size-4" />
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
                    {h.dueDiligence}
                  </p>
                  <h3 className="mt-2 font-heading text-xl font-bold sm:text-2xl">{h.dueTitle}</h3>
                </div>
                <Link
                  href="/blog/buying-plots-in-bhogapuram-legal-checklist"
                  className={cn(buttonVariants({ size: "lg" }), "shrink-0")}
                >
                  {h.legalChecklist}
                  <ArrowUpRightIcon data-icon="inline-end" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section className="bg-muted/35">
        <div className="container-page">
          <SectionHeading eyebrow={h.exploreEyebrow} title={h.exploreTitle} />
          <Stagger step={70} className="grid gap-4 md:grid-cols-12">
            {h.dest.map(({ href, title, body }, index) => {
              const Icon = destIcons[index];
              return (
                <Link
                  key={href}
                  href={href}
                  data-reveal="fade-up"
                  className={cn(
                    "group relative flex min-h-[11rem] flex-col justify-between overflow-hidden rounded-3xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/45 hover:shadow-xl",
                    destSpans[index],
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
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{body}</p>
                  </div>
                </Link>
              );
            })}
          </Stagger>
        </div>
      </Section>

      <AdSlot slotKey="home_before_guides" />

      <Section>
        <div className="container-page">
          <SectionHeading
            eyebrow={h.propertyEyebrow}
            title={h.propertyTitle}
            action={{ label: h.allReGuides, href: "/blog" }}
          />
          <Stagger step={75} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {rePosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </Stagger>
          {posts.length > 0 ? (
            <div className="mt-12">
              <SectionHeading
                eyebrow={h.alsoReading}
                title={h.airportTravelBriefs}
                action={{ label: h.blogHome, href: "/blog" }}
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
              eyebrow={h.faqEyebrow}
              title={h.faqTitle}
              description={h.faqDesc}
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
              {h.fullFaq}
              <ArrowUpRightIcon data-icon="inline-end" />
            </Link>
          </div>
          <FaqSection items={[...h.faqs]} title="" headingId="home-faq" />
        </div>
      </Section>

      <AdSlot slotKey="home_cta" />

      <Section className="pt-0">
        <div className="container-page flex flex-col gap-10">
          <LeadPanel enquiryType="property" source="/" />
          <CtaBand
            title={h.ctaTitle}
            description={h.ctaDesc}
            primary={{
              label: h.ctaPrimary,
              href: "/contact?type=property&source=%2F",
            }}
            secondary={{
              label: h.ctaSecondary,
              href: "/contact?type=advertising&source=%2F",
            }}
          />
        </div>
      </Section>

      <JsonLd data={graph(breadcrumbSchema(crumbs), faqSchema([...h.faqs]))} />
    </>
  );
}
