import type { Metadata } from "next";
import Link from "next/link";
import {
  BedDoubleIcon,
  BookOpenIcon,
  CircleHelpIcon,
  MapPinnedIcon,
  NewspaperIcon,
  PencilLineIcon,
  PlaneTakeoffIcon,
  ScaleIcon,
  ShieldCheckIcon,
  TrendingUpIcon,
} from "lucide-react";

import { BrandWordmark } from "@/components/brand-mark";
import { CtaBand, QuickAnswer, Section, SectionHeading, StatGrid } from "@/components/content-blocks";
import { Stagger } from "@/components/motion/reveal";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ORG_ID,
  SITE_ID,
  absoluteUrl,
  breadcrumbSchema,
  buildMetadata,
  graph,
  organizationSchema,
} from "@/lib/seo";
import { keywordsFor, siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "About Bhogaapuram.com — Who We Are & How We Work",
  description:
    "Bhogaapuram.com is an independent portal covering Bhogapuram, ASR International Airport, real estate, hotels and travel across North Andhra. Our sources and editorial standards.",
  path: "/about",
  keywords: keywordsFor("local", "airport"),
});

const sections = [
  {
    title: "ASR International Airport",
    href: "/airport",
    icon: PlaneTakeoffIcon,
    description:
      "The full guide to Alluri Sitarama Raju International Airport (IATA: VTZ) — runway and terminal specifications, capacity phases, the GMR concession and what changes for passengers from 17 August 2026.",
  },
  {
    title: "Real estate & land prices",
    href: "/real-estate",
    icon: TrendingUpIcon,
    description:
      "Plot and flat rates across the Bhogapuram, Denkada, Tagarapuvalasa and Anandapuram corridors, VMRDA and RERA checks, and an honest read on what is priced in already.",
  },
  {
    title: "Hotels & stays",
    href: "/hotels",
    icon: BedDoubleIcon,
    description:
      "Where to actually sleep near the airport — Bhimli, Rushikonda, Vizianagaram town and Visakhapatnam city — with guidance on early-morning departures and airport transfers.",
  },
  {
    title: "Tourist places",
    href: "/tourist-places",
    icon: MapPinnedIcon,
    description:
      "Borra Caves, Araku Valley, Simhachalam, Ramanarayanam, Srikurmam, Arasavalli and the beaches from Bhimli to Baruva, with distances measured from the airport corridor.",
  },
  {
    title: "News",
    href: "/news",
    icon: NewspaperIcon,
    description:
      "Airport milestones, flight and route announcements, infrastructure decisions and land-price movements as they are reported.",
  },
  {
    title: "Guides & analysis",
    href: "/blog",
    icon: BookOpenIcon,
    description:
      "Long-form guides: the inauguration, the VTZ code shift, how to reach the airport, the legal checklist before buying a plot, and the aerotropolis jobs story.",
  },
  {
    title: "FAQ",
    href: "/faq",
    icon: CircleHelpIcon,
    description:
      "Forty short, standalone answers to the questions people actually ask about Bhogapuram — the airport, the flights, the hotels, the land and the region.",
  },
  {
    title: "Contact & listings",
    href: "/contact",
    icon: PencilLineIcon,
    description:
      "Send a correction, submit a news tip, or ask about listing a property, hotel or homestay on the site.",
  },
];

const standards = [
  {
    icon: ShieldCheckIcon,
    title: "Where our airport facts come from",
    body: "Airport facts — the official name, the IATA code transfer, the inauguration date, the runway and terminal specifications, capacity and project cost — are taken from Ministry of Civil Aviation gazette notifications and reporting by established national press such as The Hindu, The Times of India, The New Indian Express and Deccan Chronicle. Where reports differ, as they do on project cost, we give both figures and say so.",
  },
  {
    icon: ScaleIcon,
    title: "Property prices are estimates, not official rates",
    body: "Every land, plot and flat rate on this site is a market estimate drawn from local listings, brokers and realtor commentary. They are not government-notified values, not valuations, and not an offer. Rates in the Bhogapuram belt move quickly and vary street by street with approval status and road frontage. Verify current prices on the ground, and have documents checked by an independent local advocate before you pay anything.",
  },
  {
    icon: PencilLineIcon,
    title: "We date everything and we correct it",
    body: "Pages carry a visible last-updated date because a fast-moving story ages badly. When a flight schedule, a price or a milestone changes, we update the page rather than quietly leaving it wrong. If you find an error, tell us through the contact page and we will fix it — corrections are the cheapest way for a site like this to stay worth reading.",
  },
  {
    icon: TrendingUpIcon,
    title: "Balanced, including the parts that are inconvenient",
    body: "Bhogapuram is genuinely promising and genuinely early. We publish both sides: a 6 million passenger airport and a planned aerotropolis on one hand, a semi-rural area with thin social infrastructure and prices that have already risen 20 to 30 per cent on the other. If a decision needs a caveat, the caveat is in the text, not in a footnote.",
  },
];

const stats = [
  { value: "4", label: "core coverage areas", hint: "Airport, property, stays, travel" },
  { value: "3", label: "districts covered", hint: "Visakhapatnam, Vizianagaram, Srikakulam" },
  { value: "40", label: "questions answered", hint: "On the FAQ page alone" },
  { value: "2026", label: "the year it all changes", hint: "Airport opened 1 August 2026" },
];

const proseLink =
  "font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary";

export default function AboutPage() {
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
  ];

  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="About Bhogaapuram.com"
        description="An independent information portal covering Bhogapuram, Alluri Sitarama Raju International Airport, and the property, hotel and travel landscape across North Andhra."
        crumbs={crumbs}
        badges={["Independent", "Sourced & dated", "North Andhra focus"]}
      />

      <Section>
        <div className="container-page flex flex-col gap-12">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8">
            <BrandWordmark variant="full" className="max-w-[18rem] sm:max-w-[20rem]" />
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              New runways. Bigger dreams. — the independent guide to Bhogapuram,
              ASR International Airport, and the North Andhra coast around it.
            </p>
          </div>

          <QuickAnswer question="What is Bhogaapuram.com?">
            <p>
              Bhogaapuram.com is an independent information portal about Bhogapuram in Vizianagaram
              district, Andhra Pradesh, and Alluri Sitarama Raju International Airport (ASR
              International Airport, IATA: VTZ). It covers airport news and flight changes, land
              and property prices, hotels and stays, and tourist places across North Andhra —
              Visakhapatnam, Vizianagaram and Srikakulam. It is not affiliated with GMR, the
              Airports Authority of India, or any government body.
            </p>
          </QuickAnswer>

          <Stagger className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div className="flex flex-col gap-4">
              <h2 className="text-2xl font-bold sm:text-3xl">What does this site cover?</h2>
              <p className="text-base leading-relaxed text-foreground/85 sm:text-lg">
                Four things, in depth. First, the airport itself: what{" "}
                <Link href="/airport" className={proseLink}>
                  Alluri Sitarama Raju International Airport
                </Link>{" "}
                actually is, when flights start, and what happens to the old Visakhapatnam civil
                enclave at INS Dega. Second,{" "}
                <Link href="/real-estate" className={proseLink}>
                  property
                </Link>{" "}
                — what land costs along the airport corridor, which approvals matter, and where the
                risk sits. Third,{" "}
                <Link href="/hotels" className={proseLink}>
                  where to stay
                </Link>
                , which in a semi-rural mandal is a more interesting question than it sounds.
                Fourth,{" "}
                <Link href="/tourist-places" className={proseLink}>
                  what to see
                </Link>{" "}
                once you land, from Bhimli beach to Borra Caves and Araku Valley.
              </p>
              <p className="text-base leading-relaxed text-foreground/85 sm:text-lg">
                The audience is deliberately mixed: travellers working out which airport their
                ticket is for, home buyers and NRIs weighing a plot, hotel and homestay owners
                trying to be found, and people who simply live in Vizianagaram and Visakhapatnam
                districts and want to know what is being built next door.
              </p>
            </div>

            <StatGrid items={stats} />
          </Stagger>
        </div>
      </Section>

      <Section className="bg-muted/40">
        <div className="container-page">
          <SectionHeading
            eyebrow="Site map"
            title="What will you find here?"
            description="Eight sections, each written to be read on its own. Start wherever your question is."
          />
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <Card
                  key={section.href}
                  className="relative h-full transition-shadow hover:ring-2 hover:ring-primary/25"
                >
                  <CardHeader className="flex flex-col gap-3">
                    <span className="flex size-9 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                      <Icon className="size-4.5" />
                    </span>
                    <CardTitle className="text-base">
                      <Link href={section.href} className="after:absolute after:inset-0 hover:text-primary">
                        {section.title}
                      </Link>
                    </CardTitle>
                    <CardDescription className="leading-relaxed">
                      {section.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </Stagger>
        </div>
      </Section>

      <Section>
        <div className="container-page">
          <SectionHeading
            eyebrow="Editorial standards"
            title="How do we source and check our facts?"
            description="A page about a brand-new airport and a fast-moving land market is only useful if you can tell where the numbers came from. Here is how we work."
          />

          <div id="editorial-standards" className="grid scroll-mt-28 gap-5 sm:grid-cols-2">
            {standards.map((standard) => {
              const Icon = standard.icon;
              return (
                <Card key={standard.title} className="h-full">
                  <CardHeader className="flex flex-col gap-3">
                    <span className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="size-4.5" />
                    </span>
                    <CardTitle className="text-base">{standard.title}</CardTitle>
                    <CardDescription className="text-[0.95rem] leading-relaxed">
                      {standard.body}
                    </CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>

          <h2 className="mt-12 text-2xl font-bold sm:text-3xl">
            Are we affiliated with GMR, AAI or the government?
          </h2>
          <Alert className="mt-4">
            <ShieldCheckIcon />
            <AlertTitle>No. Bhogaapuram.com is independently owned and operated.</AlertTitle>
            <AlertDescription>
              <p>
                This site is not affiliated with, endorsed by, or speaking for GMR Visakhapatnam
                International Airport Limited (GVIAL), GMR Airports, the Airports Authority of
                India, the Ministry of Civil Aviation, the Government of Andhra Pradesh or any of
                its agencies. For official announcements — flight schedules, tariffs, tenders,
                notifications — always go to the operator or the relevant authority. Where we
                describe their decisions, we are reporting on them, not for them.
              </p>
              <p>
                We also link out to booking sites, developers and property listings for your
                convenience. Those links are not endorsements, and we do not verify the offers
                behind them. Our{" "}
                <Link href="/privacy">privacy policy</Link> explains how outbound links and
                analytics are handled.
              </p>
            </AlertDescription>
          </Alert>
        </div>
      </Section>

      <Section className="bg-muted/40">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold sm:text-3xl">Why does this site exist?</h2>
            <p className="text-base leading-relaxed text-foreground/85 sm:text-lg">
              Because North Andhra is changing faster than the information about it. In the space of
              a fortnight in August 2026, a region that had one civil enclave inside a naval air
              station got a ₹5,640 crore international airport with a 3,800 m runway, and the
              airport code VTZ moved 45 km up the coast. Land prices in a handful of villages moved
              20 to 30 per cent. Meanwhile the practical questions — which airport is my flight
              from, how long is the drive from Vizag, is this layout approved, where can I sleep
              before a 6 am departure — were scattered across news clippings, WhatsApp forwards and
              broker brochures.
            </p>
            <p className="text-base leading-relaxed text-foreground/85 sm:text-lg">
              This site consolidates that into one place, in plain English, with the source and the
              date attached. If a fact is uncertain, we say it is uncertain. If a price is a broker
              estimate, we call it a broker estimate. That is the whole editorial idea.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold sm:text-3xl">How do I suggest a correction?</h2>
            <p className="text-base leading-relaxed text-foreground/85 sm:text-lg">
              Use the{" "}
              <Link href="/contact" className={proseLink}>
                contact page
              </Link>{" "}
              or write to{" "}
              <a href={`mailto:${siteConfig.email}`} className={proseLink}>
                {siteConfig.email}
              </a>
              . Tell us the page, the line and what it should say — a link to a source helps most of
              all. Corrections that change a fact are made on the page itself, with the updated
              date, rather than tucked away.
            </p>
            <p className="text-base leading-relaxed text-foreground/85 sm:text-lg">
              The same address works for news tips, for hotel and homestay owners who want to be
              listed, and for property developers with a project in the Bhogapuram, Denkada or
              Tagarapuvalasa               corridor. If you are looking for answers rather than sending them, the{" "}
              <Link href="/faq" className={proseLink}>
                FAQ page
              </Link>{" "}
              is the fastest place to start.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="container-page">
          <CtaBand
            title="Have something to tell us?"
            description="Corrections, news tips, listing enquiries and advertising — all of it comes through one form, and we read every message."
            primary={{ label: "Contact us", href: "/contact" }}
            secondary={{ label: "Browse the FAQ", href: "/faq" }}
          />
        </div>
      </Section>

      <JsonLd
        data={graph(breadcrumbSchema(crumbs), organizationSchema(), {
          "@type": "AboutPage",
          "@id": `${absoluteUrl("/about")}#webpage`,
          url: absoluteUrl("/about"),
          name: "About Bhogaapuram.com — Who We Are & How We Work",
          description:
            "Bhogaapuram.com is an independent portal covering Bhogapuram, ASR International Airport, real estate, hotels and travel across North Andhra. Our sources and editorial standards.",
          inLanguage: "en-IN",
          isPartOf: { "@id": SITE_ID },
          about: { "@id": ORG_ID },
          mainEntity: { "@id": ORG_ID },
          publisher: { "@id": ORG_ID },
          publishingPrinciples: `${absoluteUrl("/about")}#editorial-standards`,
          dateModified: "2026-07-31",
          isAccessibleForFree: true,
          speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: [".quick-answer", "h1"],
          },
          significantLink: [
            absoluteUrl("/airport"),
            absoluteUrl("/real-estate"),
            absoluteUrl("/hotels"),
            absoluteUrl("/tourist-places"),
            absoluteUrl("/faq"),
            absoluteUrl("/contact"),
          ],
        })}
      />
    </>
  );
}
