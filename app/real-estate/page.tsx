import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2Icon,
  CircleCheckIcon,
  ClockIcon,
  FileCheckIcon,
  GlobeIcon,
  HardHatIcon,
  HouseIcon,
  InfoIcon,
  LandPlotIcon,
  MapPinIcon,
  PlaneTakeoffIcon,
  ShieldCheckIcon,
  StoreIcon,
  TractorIcon,
  TrendingUpIcon,
  TriangleAlertIcon,
  WarehouseIcon,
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
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  breadcrumbSchema,
  buildMetadata,
  faqSchema,
  graph,
  itemListSchema,
} from "@/lib/seo";
import { keywordsFor } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Bhogapuram Real Estate: Land & Plot Prices",
  description:
    "Bhogapuram real estate 2026: land rates near the airport (about ₹22,000 per sq yd), plot and flat prices, micro-markets, VMRDA and RERA checks, and the risks.",
  path: "/real-estate",
  keywords: keywordsFor("realEstate", "local"),
});

const microMarkets = [
  {
    slug: "bhogapuram",
    name: "Bhogapuram",
    rate: "About ₹22,000 per sq yd (≈ ₹2,450 per sq ft)",
    character:
      "Top of the corridor. Farmland and villages immediately around the terminal and its approach roads.",
    suits: "Long-horizon investors who want the airport address itself",
  },
  {
    slug: "denkada",
    name: "Denkada",
    rate: "About ₹15,000 per sq yd",
    character:
      "The mandal next door — the same corridor at a visible discount, but thinner on civic services.",
    suits: "Budget-conscious buyers who accept a slower build-out",
  },
  {
    slug: "natavalasa",
    name: "Natavalasa",
    rate: "₹12,000–₹16,000 per sq yd (broker quotes)",
    character:
      "Junction village on the Vizianagaram side, with layout activity picking up along the link roads.",
    suits: "Plot buyers priced out of Bhogapuram itself",
  },
  {
    slug: "nellimarla",
    name: "Nellimarla",
    rate: "₹10,000–₹14,000 per sq yd (broker quotes)",
    character:
      "Established small town with a railway station, schools and shops, 20–30 minutes from the terminal.",
    suits: "End users who want to live there now, not in 2032",
  },
  {
    slug: "tagarapuvalasa",
    name: "Tagarapuvalasa",
    rate: "₹18,000–₹25,000 per sq yd (broker quotes)",
    character:
      "NH-16 town on the Visakhapatnam side with river frontage, colleges and real civic infrastructure.",
    suits: "Buyers who want rentability today, not only appreciation",
  },
  {
    slug: "anandapuram",
    name: "Anandapuram",
    rate: "₹20,000–₹30,000 per sq yd (broker quotes)",
    character:
      "The most developed node on the corridor and a major NH-16 junction — also the least remaining upside per rupee.",
    suits: "Risk-averse buyers and commercial users",
  },
  {
    slug: "bhimli-belt",
    name: "Bhimli (Bheemunipatnam) belt",
    rate: "₹25,000–₹40,000 per sq yd near the beach (broker quotes)",
    character:
      "Coastal premium: second homes, villas and hospitality land between Bhimli and the airport corridor.",
    suits: "Premium second-home and resort buyers",
  },
  {
    slug: "nh-16-frontage",
    name: "NH-16 frontage (any village)",
    rate: "A 30–60% premium over interior land in the same village",
    character:
      "Highway visibility and commercial land-use potential, offset by noise, setback rules and access limits.",
    suits: "Retail, warehousing, fuel, showroom and hotel projects",
  },
];

const propertyTypes = [
  {
    name: "Residential plots (open plots)",
    icon: LandPlotIcon,
    ticket: "≈ ₹18 lakh for 1,000 sq ft; ₹30–45 lakh for a 200 sq yd plot",
    pros: "Cheapest way into the corridor, nothing to maintain, and no construction risk while you hold.",
    cons: "No income at all until you build or sell, boundary and encroachment risk if nobody local is watching the plot, and resale that depends entirely on layout approval.",
  },
  {
    name: "Gated-community plots",
    icon: ShieldCheckIcon,
    ticket: "10–25% above open-plot rates in the same location",
    pros: "Internal roads, drainage, a compound wall, cleaner paperwork and easier bank funding.",
    cons: "Maintenance charges from day one, and amenities that only work once enough of the community is actually occupied.",
  },
  {
    name: "Apartments & flats",
    icon: Building2Icon,
    ticket: "≈ ₹1,800 per sq ft — a 900 sq ft 2BHK near ₹16.2 lakh, a 600 sq ft 1BHK near ₹10.8 lakh",
    pros: "Ready to occupy or let, RERA-registered, and priced far below the roughly ₹5,200 per sq ft average in Visakhapatnam city.",
    cons: "Supply close to Bhogapuram is thin, rental demand is only now forming, and resale leans on the builder's completion record.",
  },
  {
    name: "Villas & independent houses",
    icon: HouseIcon,
    ticket: "Land cost plus construction at roughly ₹2,000 per sq ft — often ₹70 lakh to ₹1 crore",
    pros: "The best fit for families relocating for airport and aviation-services jobs, and the format NRI buyers ask for most.",
    cons: "Highest ticket size, slowest resale, and construction you have to supervise — hard to do from another city or country.",
  },
  {
    name: "Commercial & retail",
    icon: StoreIcon,
    ticket: "Highly variable; NH-16 frontage carries the steepest premium",
    pros: "Hotels, warehousing, fuel, food and cab-fleet demand all build from the start of commercial flights on 17 August 2026.",
    cons: "Needs commercial land use and clearances, and revenue only arrives as passenger volumes ramp towards the 6 million a year Phase 1 capacity.",
  },
  {
    name: "Agricultural land",
    icon: TractorIcon,
    ticket: "The lowest rate per square yard anywhere on the corridor",
    pros: "The cheapest way to hold a large parcel close to the airport while the aerotropolis story plays out.",
    cons: "Conversion is required before you build, rules restrict who may buy agricultural land, and liquidity is poor — the buyer pool is small and a quick exit usually means a steep discount.",
  },
];

const buyers = [
  {
    name: "End users",
    icon: HouseIcon,
    body: "Families from Visakhapatnam and Vizianagaram buying a plot to build on within three to five years. They tend to choose Tagarapuvalasa, Anandapuram or Nellimarla, where water, schools and hospitals already exist.",
  },
  {
    name: "Local investors",
    icon: TrendingUpIcon,
    body: "Buyers who already rode the Madhurawada and Anandapuram cycles, working in 200–500 sq yd tickets and often reselling before anything is built. They are the reason asking prices move faster than registered prices.",
  },
  {
    name: "NRIs from the Telugu diaspora",
    icon: GlobeIcon,
    body: "Non-resident buyers in the United States and the Gulf treating land near Bhogapuram as a long hold, with family managing it locally. NRIs may buy residential and commercial property under FEMA rules, but not agricultural land, plantation property or farmhouses.",
  },
  {
    name: "Developers and layout promoters",
    icon: HardHatIcon,
    body: "Builders — many of them CREDAI Vizianagaram members — assembling farmland into VMRDA-approved plotted layouts, with a smaller group looking at apartments, service apartments and hotels.",
  },
  {
    name: "Airport-linked commercial demand",
    icon: WarehouseIcon,
    body: "Hospitality, cargo handling, warehousing, fuel, cab fleets and staff housing. Phase 1 handles 6 million passengers a year alongside a 5,000 sq m cargo terminal, and the pharma hubs at Pusapatirega and Pydibhimavaram add occupier demand that is not speculative.",
  },
];

const risks = [
  {
    title: "Semi-rural today, not a suburb",
    icon: MapPinIcon,
    variant: "default" as const,
    body: "Bhogapuram and Denkada are villages surrounded by farmland, with thin drainage, patchy water supply and few schools or hospitals within easy reach. Daily life still means driving to Tagarapuvalasa, Vizianagaram or Visakhapatnam.",
  },
  {
    title: "This is a five to seven year horizon",
    icon: ClockIcon,
    variant: "default" as const,
    body: "Land near a new airport moves in steps: the announcement, the opening, then a long flat stretch until roads, water, jobs and civic services arrive. A plot pays no rent while you wait, and holding costs run either way.",
  },
  {
    title: "Airport-zone height and land-use limits",
    icon: PlaneTakeoffIcon,
    variant: "default" as const,
    body: "Land under the approach funnels and inside the noise zone attracts height restrictions and no-objection requirements before construction. Confirm what you may legally build on that specific survey number before you buy, not after.",
  },
  {
    title: "Unapproved layouts",
    icon: TriangleAlertIcon,
    variant: "destructive" as const,
    body: "A great deal of land here is sold as a \u201clayout\u201d with no VMRDA approval and no LP number. Unapproved plots are cheap for a reason: banks will not lend against them, plan sanction is a fight, and the next buyer discounts them hard or walks away.",
  },
  {
    title: "Prices that have already run",
    icon: TrendingUpIcon,
    variant: "destructive" as const,
    body: "Rates in the hottest pockets rose 20–30% after the validation flight and about 12.5% over the past year. In those patches the asking price already assumes the aerotropolis gets built on schedule. Check registered sale deeds from the last six months before accepting a quote.",
  },
  {
    title: "Poor liquidity in farmland",
    icon: TractorIcon,
    variant: "destructive" as const,
    body: "Agricultural parcels are the cheapest entry and the hardest exit. The buyer pool is small, conversion takes time and money, and if you need your capital back quickly you will usually have to accept a significant discount.",
  },
];

const dueDiligence = [
  "Walk the survey number on the ground with a licensed surveyor and the FMB sketch — not just a brochure map.",
  "Pull a 30-year encumbrance certificate from the sub-registrar and read the link documents back to the mother deed.",
  "Confirm the layout's VMRDA approval and LP number, and the project's AP RERA registration number.",
  "Check land classification and conversion status, and rule out assigned, endowment and ceiling-surplus land.",
  "Get the height and land-use position for that survey number in writing, given the airport's approach zones.",
  "Register the sale deed at fair market value, pay stamp duty properly, and mutate the revenue record into your name.",
];

const stats = [
  {
    value: "₹22,000 / sq yd",
    label: "Land near the Bhogapuram airport corridor",
    hint: "About ₹2,450 per sq ft; Denkada near ₹15,000 per sq yd",
  },
  {
    value: "20–30%",
    label: "Jump in key pockets after the validation flight",
    hint: "About 12.5% over the last year",
  },
  {
    value: "18–22%",
    label: "Projected CAGR to 2028",
    hint: "Realtor estimates, not a guarantee",
  },
  {
    value: "6 million",
    label: "Phase 1 passengers a year",
    hint: "The demand driver behind every price on this page",
  },
];

const marketFacts = [
  {
    label: "Land rate, airport corridor",
    value: "About ₹22,000 per square yard (roughly ₹2,450 per sq ft)",
  },
  { label: "Land rate, Denkada", value: "About ₹15,000 per square yard" },
  { label: "Plot rates, broadly", value: "₹1,450–₹2,050 per square foot" },
  {
    label: "Average flat rate",
    value: "About ₹1,800 per sq ft — a 2BHK near ₹16.2 lakh, a 1BHK near ₹10.8 lakh",
  },
  {
    label: "Indicative plot ticket",
    value: "A 1,000 sq ft residential plot works out at about ₹18 lakh",
  },
  {
    label: "Visakhapatnam city comparison",
    value: "About ₹5,200 per sq ft — roughly three times the Bhogapuram flat rate",
  },
  {
    label: "Recent movement",
    value:
      "Up 20–30% in key pockets after the validation flight; about 12.5% over the last year",
  },
  {
    label: "Projected appreciation",
    value: "CAGR of 18–22% to 2028, according to realtor estimates",
  },
  {
    label: "Approvals to insist on",
    value: "VMRDA-approved layout with an LP number, AP RERA registration, clear 30-year title",
  },
  {
    label: "Hot corridors",
    value:
      "Bhogapuram, Denkada, Natavalasa, Nellimarla, Kothavalasa, Tagarapuvalasa, Anandapuram, the Bhimli belt and NH-16 frontage",
  },
  { label: "Local developer body", value: "CREDAI Vizianagaram" },
  {
    label: "Honest horizon",
    value: "Semi-rural today — a five to seven year play, not a ready-to-move suburb",
  },
];

const faqs = [
  {
    question: "What is the land price in Bhogapuram?",
    answer:
      "The land rate per square yard in Bhogapuram is quoted at roughly ₹22,000 along the airport corridor in mid-2026, which works out at about ₹2,450 per square foot. Neighbouring Denkada is around ₹15,000 per square yard, and plot rates across the wider corridor run ₹1,450–₹2,050 per square foot. These are market estimates from brokers and listing portals, not official government rates.",
  },
  {
    question: "What do flats and apartments near Bhogapuram airport cost?",
    answer:
      "Flats in Bhogapuram average about ₹1,800 per square foot, so a 900 sq ft 2BHK works out near ₹16.2 lakh and a 600 sq ft 1BHK near ₹10.8 lakh. For comparison, Visakhapatnam city averages roughly ₹5,200 per square foot. Supply close to the airport is still limited, so verify carpet area, RERA registration and the builder's delivery record.",
  },
  {
    question: "Is Bhogapuram a good real estate investment?",
    answer:
      "It can be, for a patient buyer. Alluri Sitarama Raju International Airport opens with capacity for 6 million passengers a year and realtors project a CAGR of 18–22% to 2028. But Bhogapuram is semi-rural, rental income is negligible today, and prices in the hottest pockets already rose 20–30% after the validation flight. Treat it as a five to seven year hold.",
  },
  {
    question: "How much have property prices risen near Bhogapuram airport?",
    answer:
      "Land prices rose 20–30% in key pockets around Bhogapuram after the validation flight, and about 12.5% over the last year. Realtor estimates put projected appreciation at a CAGR of 18–22% to 2028. Those are forecasts rather than commitments: verify any quoted rate against registered sale deeds of the last six months at the sub-registrar office.",
  },
  {
    question: "What is a VMRDA-approved layout and why does it matter?",
    answer:
      "A VMRDA-approved layout has been sanctioned by the Visakhapatnam Metropolitan Region Development Authority, which fixes road widths, open space and plot boundaries and issues an LP number. Approval matters because banks lend against approved plots, building plan sanction becomes straightforward, and resale buyers pay a premium. Unapproved plots trade at a discount for exactly these reasons.",
  },
  {
    question: "Do plots near Bhogapuram need RERA registration?",
    answer:
      "Plotted developments and apartment projects above the statutory size thresholds must be registered with Andhra Pradesh RERA before they are marketed or sold. Ask for the registration number, then verify it yourself on the AP RERA portal along with the sanctioned plan, the promoter's name and the declared completion date. A missing or expired registration is a reason to walk away.",
  },
  {
    question: "Can NRIs buy property in Bhogapuram?",
    answer:
      "Yes. Non-resident Indians and persons of Indian origin may buy residential and commercial property in Bhogapuram under FEMA rules, but not agricultural land, plantation property or farmhouses. Fund the purchase through NRE, NRO or FCNR accounts, use a carefully drafted registered power of attorney if you cannot travel, and plan for TDS and repatriation limits when you sell.",
  },
  {
    question: "Which areas near Bhogapuram airport are best to buy in?",
    answer:
      "It depends on your horizon. Bhogapuram and Denkada offer the purest airport play at roughly ₹22,000 and ₹15,000 per square yard. Tagarapuvalasa and Anandapuram cost more but already have civic infrastructure. The Bhimli belt commands a coastal premium for second homes, and NH-16 frontage suits commercial use. Nellimarla and Natavalasa are the value options.",
  },
  {
    question: "What documents should I verify before buying a plot in Bhogapuram?",
    answer:
      "Insist on a 30-year encumbrance certificate, link documents back to the mother deed, current 1B and adangal records, the FMB sketch, the layout approval with its LP number and the AP RERA registration number. Confirm the land is not assigned, endowment or ceiling-surplus land, check the airport height and land-use position, and avoid deals executed on a general power of attorney.",
  },
  {
    question: "Should I buy agricultural land near Bhogapuram airport?",
    answer:
      "Only with local support and real patience. Agricultural land is the cheapest way to hold a large parcel near the airport, but you cannot build until the land use is converted, restrictions apply to who may buy it, and liquidity is poor because the buyer pool is small. Investors who need a predictable exit are better served by an approved plot.",
  },
];

export default function RealEstatePage() {
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Real Estate", href: "/real-estate" },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Property & investment"
        title="Bhogapuram Real Estate: Land, Plots & Flats Near the Airport"
        description="What real estate in Bhogapuram actually costs — land, plots and flats around Alluri Sitarama Raju International Airport (ASR International Airport, IATA: VTZ), micro-market by micro-market, with the approvals to demand and the risks to price in."
        crumbs={crumbs}
        badges={[
          "About ₹22,000 per sq yd",
          "Plots ₹1,450–₹2,050 per sq ft",
          "VMRDA & RERA checks",
          "Market estimates, mid-2026",
        ]}
      />

      <Section>
        <div className="container-page flex flex-col gap-8">
          <QuickAnswer question="How much does real estate in Bhogapuram cost?">
            <p>
              Land along the Bhogapuram airport corridor is quoted at roughly ₹22,000 per
              square yard in mid-2026, with nearby Denkada around ₹15,000. Plot rates broadly
              run ₹1,450–₹2,050 per square foot and flats average about ₹1,800 per square
              foot, against roughly ₹5,200 per square foot in Visakhapatnam city. These are
              market estimates, not official rates.
            </p>
          </QuickAnswer>

          <Alert className="p-4">
            <InfoIcon />
            <AlertTitle>Every price here is a market estimate as of mid-2026</AlertTitle>
            <AlertDescription>
              <p>
                The figures on this page come from broker quotes, listing portals and press
                reporting in mid-2026. They are not official government rates, not valuations
                and not offers, and we deliberately do not name projects, builders or
                individual listings. Registered sale-deed values at the sub-registrar office
                are usually lower than asking prices — check them, and get independent legal
                advice, before you commit money.
              </p>
            </AlertDescription>
          </Alert>

          <StatGrid items={stats} />

          <p className="max-w-3xl leading-relaxed text-muted-foreground">
            The reason anyone is discussing real estate in Bhogapuram at all is the airport.
            Alluri Sitarama Raju International Airport was inaugurated on 1 August 2026 and
            begins commercial flights on 17 August 2026, built on 2,203 acres at a cost of
            ₹5,640 crore with a 3,800 m runway and Phase 1 capacity of 6 million passengers a
            year. Read the{" "}
            <Link
              href="/airport"
              className="font-medium text-primary underline underline-offset-4"
            >
              full ASR International Airport guide
            </Link>{" "}
            for the specifications, and our analysis of the{" "}
            <Link
              href="/blog/bhogapuram-aerotropolis-jobs-economic-impact"
              className="font-medium text-primary underline underline-offset-4"
            >
              aerotropolis, jobs and economic impact
            </Link>{" "}
            for what actually has to happen before land values follow.
          </p>
        </div>
      </Section>

      <Section className="bg-muted/40" aria-labelledby="micro-markets-heading">
        <div className="container-page flex flex-col gap-10">
          <SectionHeading
            eyebrow="Price map"
            title={
              <span id="micro-markets-heading" className="scroll-mt-28">
                What are land rates in each Bhogapuram micro-market?
              </span>
            }
            description="Plots for sale in Bhogapuram are quoted by the square yard, and the rate falls away sharply as you move inland from the terminal before rising again towards Visakhapatnam. Bhogapuram tops the corridor at about ₹22,000 per square yard; Nellimarla and Natavalasa sit at the value end; the Bhimli coast and NH-16 frontage carry their own premiums."
          />

          <div className="flex flex-col gap-3">
            <div className="overflow-x-auto rounded-2xl border bg-card">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="border-b bg-primary px-5 py-3 text-left font-heading text-sm font-bold text-primary-foreground">
                  Bhogapuram area land rates by micro-market — market estimates, mid-2026
                </caption>
                <thead className="bg-muted/60">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Micro-market
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Indicative rate
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Character
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Who it suits
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {microMarkets.map((market) => (
                    <tr
                      key={market.slug}
                      className="border-b last:border-b-0 even:bg-muted/40"
                    >
                      <th
                        scope="row"
                        id={`market-${market.slug}`}
                        className="scroll-mt-28 px-4 py-3 align-top font-semibold text-foreground"
                      >
                        {market.name}
                      </th>
                      <td className="px-4 py-3 align-top font-medium text-foreground">
                        {market.rate}
                      </td>
                      <td className="px-4 py-3 align-top text-muted-foreground">
                        {market.character}
                      </td>
                      <td className="px-4 py-3 align-top text-muted-foreground">
                        {market.suits}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Only the Bhogapuram and Denkada figures are widely reported; the rest are
              broker-quoted bands, cross-checked against the ₹1,450–₹2,050 per sq ft plot
              range. One square yard is nine square feet, so ₹18,000 per sq yd is ₹2,000 per
              sq ft — always confirm which unit a seller is quoting. Our{" "}
              <Link
                href="/blog/bhogapuram-land-plot-prices-investment-guide"
                className="font-medium text-primary underline underline-offset-4"
              >
                Bhogapuram land and plot price investment guide
              </Link>{" "}
              tracks how these numbers have moved.
            </p>
          </div>

          <KeyFacts
            caption="Bhogapuram property market at a glance"
            rows={marketFacts}
          />
        </div>
      </Section>

      <Section aria-labelledby="property-types-heading">
        <div className="container-page flex flex-col gap-10">
          <SectionHeading
            eyebrow="What to buy"
            title={
              <span id="property-types-heading" className="scroll-mt-28">
                Which property type makes sense near Bhogapuram airport?
              </span>
            }
            description="Approved residential plots near Bhogapuram airport are the default choice, because the entry ticket is small and there is nothing to maintain. Flats suit end users, commercial land suits operators, and farmland suits only those who can wait years for conversion and for a buyer."
          />

          <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {propertyTypes.map((type) => {
              const Icon = type.icon;
              return (
                <Card key={type.name} className="h-full">
                  <CardHeader>
                    <Icon className="size-5 text-gold" aria-hidden />
                    <CardTitle>
                      <h3 className="font-semibold">{type.name}</h3>
                    </CardTitle>
                    <CardDescription>{type.ticket}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-3">
                    <div className="flex flex-col gap-1.5">
                      <Badge variant="secondary">Strengths</Badge>
                      <p className="leading-relaxed text-foreground/85">{type.pros}</p>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Badge variant="outline">Watch out</Badge>
                      <p className="leading-relaxed text-muted-foreground">{type.cons}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </Stagger>
        </div>
      </Section>

      <Section className="bg-muted/40" aria-labelledby="buyers-heading">
        <div className="container-page flex flex-col gap-10">
          <SectionHeading
            eyebrow="Demand side"
            title={
              <span id="buyers-heading" className="scroll-mt-28">
                Who is buying in Bhogapuram, and why?
              </span>
            }
            description="Property investment around Bhogapuram is driven by five groups: end users who want a house on the corridor, local investors trading plots, NRIs from the Telugu diaspora holding land for the long term, developers assembling layouts, and operators who need land because of the airport itself."
          />

          <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {buyers.map((buyer) => {
              const Icon = buyer.icon;
              return (
                <Card key={buyer.name} className="h-full">
                  <CardHeader>
                    <Icon className="size-5 text-gold" aria-hidden />
                    <CardTitle>
                      <h3 className="font-semibold">{buyer.name}</h3>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="leading-relaxed text-muted-foreground">{buyer.body}</p>
                  </CardContent>
                </Card>
              );
            })}
          </Stagger>

          <p className="max-w-3xl leading-relaxed text-muted-foreground">
            The occupier demand worth watching is hospitality. Rooms near the terminal are
            scarce enough today that most travellers stay in Bhimli, Rushikonda or
            Visakhapatnam — see{" "}
            <Link
              href="/hotels"
              className="font-medium text-primary underline underline-offset-4"
            >
              hotels and stays near Bhogapuram airport
            </Link>{" "}
            for the current picture. Tourism along the same coast, covered in our{" "}
            <Link
              href="/tourist-places"
              className="font-medium text-primary underline underline-offset-4"
            >
              guide to tourist places around Bhogapuram
            </Link>
            , is the other reason resort and second-home land near Bhimli trades at a
            premium to farmland only a few kilometres inland.
          </p>
        </div>
      </Section>

      <Section aria-labelledby="risks-heading">
        <div className="container-page flex flex-col gap-8">
          <SectionHeading
            eyebrow="Read this before you buy"
            title={
              <span id="risks-heading" className="scroll-mt-28">
                What are the risks of buying property in Bhogapuram?
              </span>
            }
            description="The airport is real and finished. The risks are equally real: Bhogapuram is still semi-rural, the payoff is years out, airport-zone rules constrain what you can build, unapproved layouts are everywhere, and some pockets have already priced in the good news."
          />

          <Stagger className="grid gap-4 md:grid-cols-2">
            {risks.map((risk) => {
              const Icon = risk.icon;
              return (
                <Alert key={risk.title} variant={risk.variant} className="h-full p-4">
                  <Icon />
                  <AlertTitle>{risk.title}</AlertTitle>
                  <AlertDescription>
                    <p>{risk.body}</p>
                  </AlertDescription>
                </Alert>
              );
            })}
          </Stagger>

          <Alert variant="destructive" className="p-4">
            <TriangleAlertIcon />
            <AlertTitle>Verify the title and the approvals yourself</AlertTitle>
            <AlertDescription>
              <p>
                The single most expensive mistake in this market is trusting a seller&apos;s
                paperwork. Ask for a 30-year encumbrance certificate, the link documents back
                to the mother deed, current 1B and adangal records, the FMB sketch, the layout
                LP number and the AP RERA registration number. Rule out assigned, endowment
                and ceiling-surplus land, and be sceptical of any sale executed on a general
                power of attorney.
              </p>
            </AlertDescription>
          </Alert>

          <p className="max-w-3xl leading-relaxed text-muted-foreground">
            None of this is an argument against buying near Alluri Sitarama Raju
            International Airport. It is an argument for buying with a lawyer, a surveyor and
            a horizon — and for treating any promise of quick, effortless appreciation as a
            sales pitch rather than a forecast.
          </p>

          <Separator />

          <Card>
            <CardHeader>
              <FileCheckIcon className="size-5 text-gold" aria-hidden />
              <CardTitle>
                <h3 className="font-semibold">
                  Due diligence: the six checks that matter most
                </h3>
              </CardTitle>
              <CardDescription>
                Work through these before any advance payment, in this order.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <ul className="flex flex-col gap-3">
                {dueDiligence.map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed">
                    <CircleCheckIcon
                      className="mt-0.5 size-4 shrink-0 text-gold"
                      aria-hidden
                    />
                    <span className="text-foreground/85">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="leading-relaxed text-muted-foreground">
                Each of these has a specific office, form and fee behind it. Our{" "}
                <Link
                  href="/blog/buying-plots-in-bhogapuram-legal-checklist"
                  className="font-medium text-primary underline underline-offset-4"
                >
                  legal checklist for buying plots in Bhogapuram
                </Link>{" "}
                walks through the documents one by one, including who issues them and what a
                clean copy should look like.
              </p>
            </CardContent>
          </Card>
        </div>
      </Section>

      <FaqSection
        items={faqs}
        title="Bhogapuram real estate: frequently asked questions"
        description="Land rates, flat prices, VMRDA and RERA approvals, NRI rules and the documents to verify before you buy near Alluri Sitarama Raju International Airport."
        headingId="real-estate-faq"
        className="container-page pb-16"
      />

      <Section className="pt-0">
        <div className="container-page">
          <CtaBand
            title="Selling land, plots or flats around Bhogapuram airport?"
            description="We publish area guides and price references, not paid listings dressed up as advice. If you own or represent property on the Bhogapuram corridor, send us the location, extent, approval status and asking rate, and we will consider it for these pages."
            primary={{ label: "List a property with us", href: "/contact" }}
            secondary={{
              label: "Read the land price guide",
              href: "/blog/bhogapuram-land-plot-prices-investment-guide",
            }}
          />
        </div>
      </Section>

      <JsonLd
        data={graph(
          breadcrumbSchema(crumbs),
          faqSchema(faqs),
          itemListSchema(
            "Bhogapuram real estate micro-markets and indicative land rates",
            microMarkets.map((market) => ({
              name: market.name,
              url: `/real-estate#market-${market.slug}`,
              description: `${market.rate}. ${market.character} Suits: ${market.suits}. Market estimate, mid-2026.`,
            }))
          )
        )}
      />
    </>
  );
}
