import Link from "next/link";
import type { Metadata } from "next";
import {
  BuildingIcon,
  CpuIcon,
  LeafIcon,
  MapPinIcon,
  PackageIcon,
  PlaneIcon,
  ShieldCheckIcon,
  TrendingUpIcon,
} from "lucide-react";

import { Countdown } from "@/components/countdown";
import { Stagger } from "@/components/motion/reveal";
import {
  CtaBand,
  KeyFacts,
  QuickAnswer,
  Section,
  SectionHeading,
  StatGrid,
} from "@/components/content-blocks";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  airportSchema,
  breadcrumbSchema,
  buildMetadata,
  faqSchema,
  graph,
  inaugurationEventSchema,
} from "@/lib/seo";
import { airport, airportFactRows, keywordsFor } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Bhogapuram Airport (ASR): Complete Guide",
  description:
    "Alluri Sitarama Raju International Airport, Bhogapuram: opening date, IATA code VTZ, 3,800 m runway, 78,000 sq m terminal, capacity and how to reach it from Vizag.",
  path: "/airport",
  keywords: keywordsFor("airport", "local", "travel"),
});

const stats = [
  { value: "₹5,640 cr", label: "Project cost", hint: "PPP, DBFOT basis" },
  { value: "3,800 m", label: "Code 4E runway", hint: "Among the longest in India" },
  { value: "6 million", label: "Passengers a year", hint: "Phase 1 capacity" },
  { value: "2,203 acres", label: "Total site area", hint: "~500 acres held for expansion" },
];

const capacityPhases = [
  { phase: "Phase 1 (open now)", capacity: "6 million passengers a year", detail: "78,000 sq m integrated terminal" },
  { phase: "Phase 2", capacity: "12 million passengers a year", detail: "Terminal expansion on the master plan" },
  { phase: "Phase 3", capacity: "18 million passengers a year", detail: "Further airside and landside build-out" },
  { phase: "Ultimate", capacity: "40+ million passengers a year", detail: "Full master-plan development" },
];

const timeline = [
  {
    date: "27 January 2016",
    title: "Site clearance granted",
    detail:
      "Central site clearance for the Bhogapuram greenfield project is issued, with the condition that scheduled commercial services at the Visakhapatnam civil enclave would close once the new airport is commissioned.",
  },
  {
    date: "2024 – 2026",
    title: "Construction accelerates",
    detail:
      "GMR Visakhapatnam International Airport Limited (GVIAL) pushes the terminal, the 3,800 m runway and landside infrastructure to completion, ahead of the original target date.",
  },
  {
    date: "July 2026",
    title: "Renamed and validated",
    detail:
      "A Ministry of Civil Aviation gazette notification formally renames the airport the Alluri Sitarama Raju International Airport. A validation flight lands successfully, and land prices along the corridor jump.",
  },
  {
    date: "1 August 2026",
    title: "Inaugurated by PM Narendra Modi",
    detail:
      "The Prime Minister inaugurates the airport alongside Chief Minister N. Chandrababu Naidu, Deputy Chief Minister Pawan Kalyan, Governor S. Abdul Nazeer and Union Civil Aviation Minister K. Ram Mohan Naidu, and dedicates projects worth over ₹17,900 crore.",
  },
  {
    date: "17 August 2026",
    title: "Commercial flights begin",
    detail:
      "The airport is commissioned at 12:01 am. The IATA code VTZ transfers from the Visakhapatnam civil enclave at INS Dega, where scheduled commercial operations cease for 30 years.",
  },
];

const features = [
  {
    Icon: BuildingIcon,
    title: "78,000 sq m passenger terminal",
    body:
      "The Phase 1 integrated terminal is designed around architectural motifs drawn from regional heritage, and is built to move six million passengers a year without the congestion that constrained the old Vizag terminal.",
  },
  {
    Icon: PlaneIcon,
    title: "3,800 m Code 4E runway",
    body:
      "One of the longest runways in India, with a full-length parallel taxiway, CAT I instrument landing system and advanced LED airfield lighting. It takes wide-bodies including the Boeing 777, Boeing 787 Dreamliner, Airbus A350 and Airbus A330.",
  },
  {
    Icon: PackageIcon,
    title: "5,000 sq m cargo terminal",
    body:
      "Dedicated cargo capacity of roughly 25,000 metric tonnes a year, with cold-chain potential that matters for North Andhra's seafood exporters and the pharmaceutical belt at Pydibhimavaram and Pusapatirega.",
  },
  {
    Icon: CpuIcon,
    title: "AI-run operations",
    body:
      "An Airport Operations Control Centre using artificial intelligence, Building Information Modelling, Airside 4.0 systems, biometric passenger processing and automated baggage handling.",
  },
  {
    Icon: ShieldCheckIcon,
    title: "Built for cyclones",
    body:
      "The extensive glass façade is engineered to withstand winds of up to 275 kmph — a necessary specification on a coastline that regularly takes severe cyclonic storms.",
  },
  {
    Icon: LeafIcon,
    title: "Sustainability by design",
    body:
      "Energy-efficient heating, ventilation and cooling, along with other sustainability features intended to reduce operating load across the terminal's life.",
  },
];

const faqs = [
  {
    question: "What is the new Bhogapuram airport called?",
    answer:
      "The airport at Bhogapuram is officially named the Alluri Sitarama Raju International Airport, commonly shortened to ASR International Airport. It was renamed from Bhogapuram Greenfield Airport by a Ministry of Civil Aviation gazette notification in July 2026, honouring Alluri Sitarama Raju, the tribal freedom fighter who led the Rampa Rebellion in the Eastern Ghats.",
  },
  {
    question: "When did Bhogapuram airport open?",
    answer:
      "Prime Minister Narendra Modi inaugurated the Alluri Sitarama Raju International Airport at Bhogapuram on Saturday, 1 August 2026. Scheduled commercial flight operations began about two weeks later, on Sunday, 17 August 2026, when the airport was formally commissioned at 12:01 am.",
  },
  {
    question: "What is the IATA code of Bhogapuram airport?",
    answer:
      "The IATA code is VTZ and the ICAO code is VOVI. VTZ previously belonged to the Visakhapatnam civil enclave at INS Dega and was transferred to Alluri Sitarama Raju International Airport at Bhogapuram at 12:01 am on 17 August 2026.",
  },
  {
    question: "Is Bhogapuram airport started?",
    answer:
      "Yes. Scheduled commercial flights have been operating from 17 August 2026. The ceremonial inauguration was on 1 August 2026. Book using VTZ.",
  },
  {
    question: "Which airlines offer flights from Bhogapuram Airport?",
    answer:
      "IndiGo, Air India, Air India Express, Scoot and India One Air have operated from Bhogapuram since opening day. IndiGo flew the first arrival from Hyderabad; Scoot flies Singapore; IndiGo also flies Abu Dhabi. Confirm your date on the airline website.",
  },
  {
    question: "Where exactly is Bhogapuram airport located?",
    answer:
      "The airport is at Bhogapuram in Vizianagaram district, Andhra Pradesh, on the coastal stretch north-east of Visakhapatnam. It sits roughly 40 to 45 km from Visakhapatnam city, about an hour by road via NH-16. The Bhogapuram PIN code is 535216.",
  },
  {
    question: "Who built and operates Bhogapuram airport?",
    answer:
      "The airport was developed and is operated by GMR Visakhapatnam International Airport Limited (GVIAL), a subsidiary of the GMR Group. It was built under a Public-Private Partnership on a Design, Build, Finance, Operate and Transfer (DBFOT) basis, at a project cost of about ₹5,640 crore.",
  },
  {
    question: "How long is the runway at Bhogapuram airport?",
    answer:
      "The runway is 3,800 metres long and rated Code 4E, making it one of the longest in India. It has a full-length parallel taxiway, a CAT I instrument landing system and LED airfield lighting, and can handle wide-body aircraft such as the Boeing 777, Boeing 787 Dreamliner, Airbus A350 and Airbus A330.",
  },
  {
    question: "What happened to the old Visakhapatnam airport?",
    answer:
      "Scheduled commercial flights at the Visakhapatnam civil enclave at INS Dega ceased from 17 August 2026 and are barred for 30 years, in line with the condition attached to the Bhogapuram site clearance. INS Dega continues as a naval air station, and non-scheduled operations such as charter flights may still use the civil enclave.",
  },
  {
    question: "How many passengers can Bhogapuram airport handle?",
    answer:
      "Phase 1 handles six million passengers a year through a 78,000 sq m integrated terminal. The master plan scales that to 12 million in Phase 2 and 18 million in Phase 3, with an ultimate design capacity of more than 40 million passengers a year on the 2,203-acre site.",
  },
  {
    question: "Is Bhogapuram airport an international airport?",
    answer:
      "Yes. The Alluri Sitarama Raju International Airport is a full international airport and is the first international airport built in Andhra Pradesh after the state's bifurcation in 2014. Its 3,800 m Code 4E runway and wide-body capability are specifically intended to support long-haul international services from North Andhra.",
  },
  {
    question: "How do I get from Visakhapatnam to Bhogapuram airport?",
    answer:
      "The airport is about 40 to 45 km from Visakhapatnam city, roughly an hour by road via NH-16 through Madhurawada, Anandapuram and the Bheemili belt. Taxis, app cabs and bus services connect the city to the airport. There is no railway station at Bhogapuram; Vizianagaram Junction and Nellimarla are the nearest, a 20 to 30 minute drive away.",
  },
];

export default function AirportPage() {
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Airport", href: "/airport" },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Alluri Sitarama Raju International Airport"
        title="Bhogapuram Airport: the complete guide"
        description="Everything about the Alluri Sitarama Raju International Airport (ASR International Airport, IATA: VTZ) at Bhogapuram, Vizianagaram district — how it was built, what it can handle, and what it changes for North Andhra."
        crumbs={crumbs}
        badges={[
          "Inaugurated 1 August 2026",
          "IATA: VTZ",
          "ICAO: VOVI",
          "Open for flights",
          "Vizianagaram district",
        ]}
      >
        <Countdown />
      </PageHeader>

      <Section className="pb-0">
        <div className="container-page flex flex-col gap-10">
          <QuickAnswer question="What is the Bhogapuram airport?">
            <p>
              The <strong>Alluri Sitarama Raju International Airport</strong> (ASR
              International Airport, IATA: <strong>VTZ</strong>) at Bhogapuram in
              Vizianagaram district is Andhra Pradesh&apos;s first international airport
              built after the 2014 state bifurcation. Prime Minister Narendra Modi
              inaugurated it on <strong>1 August 2026</strong>, and commercial flights began
              on <strong>17 August 2026</strong>. Built by GMR for about{" "}
              <strong>₹5,640 crore</strong>, it handles six million passengers a year.
            </p>
          </QuickAnswer>

          <StatGrid items={stats} />
        </div>
      </Section>

      <Section>
        <div className="container-page grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-start">
          <div className="flex flex-col gap-5 lg:sticky lg:top-24">
            <SectionHeading
              eyebrow="Overview"
              title="Why this airport matters"
              description="For seventy years, air travel in North Andhra ran through a civil enclave inside a naval air station. Bhogapuram ends that constraint."
            />
            <div className="flex flex-col gap-4 text-[1.02rem] leading-relaxed text-muted-foreground">
              <p>
                Visakhapatnam&apos;s old airport was a civil enclave at INS Dega. It worked,
                but it was hemmed in by defence land and urban development, with effectively
                no room to lengthen the runway, build a larger terminal or add aircraft
                parking bays. Passenger growth had nowhere to go.
              </p>
              <p>
                Bhogapuram was the answer: a greenfield site of{" "}
                <strong className="text-foreground">2,203 acres</strong> about 40 to 45 km
                north-east of Visakhapatnam, with roughly 500 acres deliberately held back
                for future expansion. That headroom is the whole point. The airport opens
                with capacity for six million passengers a year and a master plan that
                scales past 40 million.
              </p>
              <p>
                The knock-on effects are already visible. Land along the{" "}
                <Link href="/real-estate">Bhogapuram airport corridor</Link> has re-rated
                sharply, hospitality operators are moving into the{" "}
                <Link href="/hotels">Bhimli and Rushikonda belt</Link>, and the{" "}
                <Link href="/tourist-places">Araku, Borra and Buddhist circuits</Link> gain
                an international gateway an hour away.
              </p>
            </div>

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
                  alt={`Runway and aircraft at ${airport.officialName}, Bhogapuram, Vizianagaram district`}
                  width={1600}
                  height={900}
                  className="aspect-[16/10] w-full object-cover"
                />
              </picture>
              <figcaption className="px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                {airport.officialName} at Bhogapuram — IATA {airport.iata}, ICAO{" "}
                {airport.icao}. Open for scheduled flights from{" "}
                {airport.commercialOpsLabel}.
              </figcaption>
            </figure>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                {
                  href: "/blog/is-bhogapuram-airport-started",
                  k: "Started?",
                  v: "Yes — flights from 17 Aug 2026",
                },
                {
                  href: "/blog/bhogapuram-airport-code",
                  k: "Airport code",
                  v: `${airport.iata} · ${airport.icao}`,
                },
                {
                  href: "/blog/bhogapuram-airport-to-vizag-distance",
                  k: "To Vizag",
                  v: "40–45 km · about 1 hour",
                },
                {
                  href: "/blog/bhogapuram-airport-which-district",
                  k: "District",
                  v: "Vizianagaram, PIN 535216",
                },
                {
                  href: "/blog/which-airlines-offer-flights-from-bhogapuram-airport",
                  k: "Airlines",
                  v: "IndiGo, Air India, Scoot",
                },
                {
                  href: "/blog/where-is-bhogapuram-airport-situated",
                  k: "Where",
                  v: "Bhogapuram, off NH-16",
                },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-2xl border bg-card px-4 py-3 transition-colors hover:border-gold/45 hover:bg-accent/40"
                >
                  <p className="text-[0.7rem] font-semibold tracking-wider text-muted-foreground uppercase">
                    {item.k}
                  </p>
                  <p className="pt-1 text-sm font-semibold text-foreground">{item.v}</p>
                </Link>
              ))}
            </div>

            <div className="overflow-hidden rounded-2xl border bg-card">
              <iframe
                title="Map of Alluri Sitarama Raju International Airport, Bhogapuram"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  `${airport.officialName} Bhogapuram`
                )}&z=11&output=embed`}
                className="h-52 w-full border-0 sm:h-60"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <p className="px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                Bhogapuram, Vizianagaram district, off NH-16 — about 40–45 km from
                Visakhapatnam.{" "}
                <Link
                  href="/blog/bhogapuram-airport-to-vizag-distance"
                  className="font-medium text-primary hover:underline"
                >
                  Distance from Vizag →
                </Link>
              </p>
            </div>

            <nav aria-label="Related airport guides" className="rounded-2xl border bg-card p-4">
              <p className="text-[0.7rem] font-semibold tracking-wider text-muted-foreground uppercase">
                Related guides
              </p>
              <ul className="mt-2 flex flex-col gap-2 text-sm font-medium">
                {[
                  {
                    href: "/blog/bhogapuram-airport-opening-date",
                    label: "Bhogapuram airport opening date",
                  },
                  {
                    href: "/blog/flights-from-bhogapuram-airport",
                    label: "Flights from Bhogapuram Airport",
                  },
                  {
                    href: "/blog/bhogapuram-airport-wikipedia",
                    label: "Bhogapuram airport Wikipedia facts",
                  },
                  {
                    href: "/blog/international-flights-from-bhogapuram-airport",
                    label: "International flights from VTZ",
                  },
                ].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-primary hover:underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <KeyFacts
            caption="Alluri Sitarama Raju International Airport — key facts"
            rows={airportFactRows}
          />
        </div>
      </Section>

      <Section className="bg-muted/40">
        <div className="container-page">
          <SectionHeading
            eyebrow="Infrastructure"
            title="What has actually been built"
            description="The specifications that determine which aircraft can land here, and how many people can move through the terminal."
          />
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ Icon, title, body }) => (
              <Card key={title} className="h-full">
                <CardHeader>
                  <div className="mb-1 grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </div>
                  <CardTitle className="text-base">{title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
                </CardContent>
              </Card>
            ))}
          </Stagger>
        </div>
      </Section>

      <Section>
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Timeline"
              title="How Bhogapuram airport came together"
              as="h2"
            />
            <ol className="flex flex-col gap-0">
              {timeline.map((entry, index) => (
                <li key={entry.date} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span className="mt-1.5 size-3 shrink-0 rounded-full border-2 border-gold bg-background" />
                    {index < timeline.length - 1 ? (
                      <span className="w-px flex-1 bg-border" />
                    ) : null}
                  </div>
                  <div className="pb-8">
                    <p className="font-mono text-xs font-bold tracking-wide text-gold uppercase">
                      {entry.date}
                    </p>
                    <h3 className="mt-1 text-base font-semibold">{entry.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {entry.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col gap-6">
            <SectionHeading
              eyebrow="Capacity roadmap"
              title="How big can it get?"
              as="h2"
              description="The 2,203-acre site was sized so that each expansion phase is a build-out, not a rebuild."
            />
            <div className="overflow-hidden rounded-2xl border bg-card">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-primary text-primary-foreground">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Phase</th>
                    <th className="px-5 py-3 font-semibold">Capacity</th>
                    <th className="hidden px-5 py-3 font-semibold sm:table-cell">Scope</th>
                  </tr>
                </thead>
                <tbody>
                  {capacityPhases.map((row, index) => (
                    <tr
                      key={row.phase}
                      className={index % 2 === 1 ? "border-b bg-muted/40 last:border-b-0" : "border-b last:border-b-0"}
                    >
                      <td className="px-5 py-3 font-medium">{row.phase}</td>
                      <td className="px-5 py-3">{row.capacity}</td>
                      <td className="hidden px-5 py-3 text-muted-foreground sm:table-cell">
                        {row.detail}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Alert>
              <TrendingUpIcon />
              <AlertTitle>Cargo is the quiet story</AlertTitle>
              <AlertDescription>
                The 5,000 sq m cargo terminal, sized at roughly 25,000 metric tonnes a
                year, gives North Andhra&apos;s seafood exporters and the pharmaceutical
                clusters at Pydibhimavaram and Pusapatirega a direct air freight route for
                the first time. Read more in our{" "}
                <Link href="/blog/bhogapuram-aerotropolis-jobs-economic-impact">
                  aerotropolis and economic impact guide
                </Link>
                .
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </Section>

      <Section className="bg-muted/40">
        <div className="container-page">
          <SectionHeading
            eyebrow="Getting there"
            title="Where is Bhogapuram airport and how do you reach it?"
            description="Short answer: about 40 to 45 km north-east of Visakhapatnam, roughly an hour by road on NH-16."
          />
          <Stagger className="grid gap-5 md:grid-cols-3">
            <Card>
              <CardHeader>
                <div className="mb-1 grid size-10 place-items-center rounded-xl bg-sea/15 text-sea">
                  <MapPinIcon className="size-5" />
                </div>
                <CardTitle className="text-base">By road</CardTitle>
                <CardDescription>The default option</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  NH-16 runs from Visakhapatnam through Madhurawada, Anandapuram and
                  Tagarapuvalasa towards Bhogapuram. Taxis, app cabs and bus services
                  operate on the corridor. Allow generous buffer time until traffic
                  patterns settle.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="mb-1 grid size-10 place-items-center rounded-xl bg-sea/15 text-sea">
                  <PlaneIcon className="size-5" />
                </div>
                <CardTitle className="text-base">By rail</CardTitle>
                <CardDescription>Nearest stations</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  There is no railway station at Bhogapuram itself. Vizianagaram Junction
                  (VZM) and Nellimarla are the closest, each a 20 to 30 minute drive from
                  the airport.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="mb-1 grid size-10 place-items-center rounded-xl bg-sea/15 text-sea">
                  <BuildingIcon className="size-5" />
                </div>
                <CardTitle className="text-base">Where to stay</CardTitle>
                <CardDescription>Before an early flight</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Bhogapuram itself still has thin hotel inventory. Bhimli is the closest
                  town with real choice, with Rushikonda and Visakhapatnam city further
                  along. See our{" "}
                  <Link href="/hotels">guide to hotels and stays near the airport</Link>.
                </p>
              </CardContent>
            </Card>
          </Stagger>

          <div className="mt-8 flex flex-wrap gap-2">
            <Badge variant="secondary">Read next</Badge>
            <Link
              href="/blog/how-to-reach-bhogapuram-airport-from-visakhapatnam"
              className="text-sm font-medium text-primary hover:underline"
            >
              Full transport guide: distances, routes and travel times →
            </Link>
          </div>

          <div className="mt-10">
            <h2 className="mb-4 text-xl font-bold sm:text-2xl">Most searched Bhogapuram airport questions</h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {[
                { href: "/blog/flights-from-bhogapuram-airport", label: "Flights from Bhogapuram Airport" },
                { href: "/blog/bhogapuram-airport-code", label: "Bhogapuram airport code (VTZ / VOVI)" },
                { href: "/blog/bhogapuram-airport-to-vizag-distance", label: "Bhogapuram airport to Vizag distance" },
                { href: "/blog/bhogapuram-airport-opening-date", label: "Bhogapuram airport opening date" },
                { href: "/blog/is-bhogapuram-airport-started", label: "Is Bhogapuram airport started?" },
                { href: "/blog/bhogapuram-airport-which-district", label: "Bhogapuram airport which district" },
                { href: "/blog/where-is-bhogapuram-airport-situated", label: "Where is Bhogapuram Airport situated?" },
                { href: "/blog/which-airlines-offer-flights-from-bhogapuram-airport", label: "Which airlines offer flights?" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm font-medium text-primary hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section>
        <div className="container-page">
          <FaqSection
            items={faqs}
            title="Bhogapuram airport: frequently asked questions"
            description="Direct answers to what people most often ask about the Alluri Sitarama Raju International Airport."
          />

          <Separator className="my-14" />

          <CtaBand
            title="Bhogapuram is changing fast. Keep up with it."
            description="Airport milestones, land price movements, new hotels and travel guidance — all in one place."
            primary={{ label: "Read the latest news", href: "/news" }}
            secondary={{ label: "Browse every guide", href: "/blog" }}
          />
        </div>
      </Section>

      <JsonLd
        data={graph(
          airportSchema(),
          inaugurationEventSchema(),
          breadcrumbSchema(crumbs),
          faqSchema(faqs),
          {
            "@type": "WebPage",
            "@id": "https://www.bhogaapuram.com/airport#webpage",
            name: "Bhogapuram Airport (ASR International Airport) — Complete Guide",
            description:
              "Complete guide to the Alluri Sitarama Raju International Airport at Bhogapuram, Andhra Pradesh.",
            about: { "@id": "https://www.bhogaapuram.com/airport#airport" },
            speakable: {
              "@type": "SpeakableSpecification",
              cssSelector: [".quick-answer", "h1"],
            },
          }
        )}
      />
    </>
  );
}
