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
import { LeadPanel } from "@/components/lead-panel";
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
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { pickCopy } from "@/lib/i18n/pick";
import { keywordsFor } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Bhogapuram Real Estate 2026: Land & Plot Prices",
  description:
    "Bhogapuram real estate 2026: land rates near the airport (about ₹22,000 per sq yd), plot and flat prices, micro-markets, VMRDA and RERA checks, and the risks.",
  path: "/real-estate",
  keywords: keywordsFor("realEstate", "local"),
  absoluteTitle: true,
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

const enCopy = {
  microMarkets,
  propertyTypes,
  buyers,
  risks,
  dueDiligence,
  stats,
  marketFacts,
  faqs,
  page: {
    crumb: "Real Estate",
    headerEyebrow: "Property & investment",
    headerTitle: "Bhogapuram Real Estate: Land, Plots & Flats Near the Airport",
    headerDescription:
      "What real estate in Bhogapuram actually costs — land, plots and flats around Alluri Sitarama Raju International Airport (ASR International Airport, IATA: VTZ), micro-market by micro-market, with the approvals to demand and the risks to price in.",
    headerBadges: [
      "About ₹22,000 per sq yd",
      "Plots ₹1,450–₹2,050 per sq ft",
      "VMRDA & RERA checks",
      "Market estimates, mid-2026",
    ],
    quickQuestion: "How much does real estate in Bhogapuram cost?",
    quickBody:
      "Land along the Bhogapuram airport corridor is quoted at roughly ₹22,000 per square yard in mid-2026, with nearby Denkada around ₹15,000. Plot rates broadly run ₹1,450–₹2,050 per square foot and flats average about ₹1,800 per square foot, against roughly ₹5,200 per square foot in Visakhapatnam city. These are market estimates, not official rates.",
    estimateTitle: "Every price here is a market estimate as of mid-2026",
    estimateBody:
      "The figures on this page come from broker quotes, listing portals and press reporting in mid-2026. They are not official government rates, not valuations and not offers, and we deliberately do not name projects, builders or individual listings. Registered sale-deed values at the sub-registrar office are usually lower than asking prices — check them, and get independent legal advice, before you commit money.",
    airportIntro:
      "The reason anyone is discussing real estate in Bhogapuram at all is the airport. Alluri Sitarama Raju International Airport was inaugurated on 1 August 2026 and begins commercial flights on 17 August 2026, built on 2,203 acres at a cost of ₹5,640 crore with a 3,800 m runway and Phase 1 capacity of 6 million passengers a year. Read the",
    airportGuideLink: "full ASR International Airport guide",
    airportIntroMiddle: "for the specifications, and our analysis of the",
    impactLink: "aerotropolis, jobs and economic impact",
    airportIntroEnd: "for what actually has to happen before land values follow.",
    marketsEyebrow: "Price map",
    marketsTitle: "What are land rates in each Bhogapuram micro-market?",
    marketsDescription:
      "Plots for sale in Bhogapuram are quoted by the square yard, and the rate falls away sharply as you move inland from the terminal before rising again towards Visakhapatnam. Bhogapuram tops the corridor at about ₹22,000 per square yard; Nellimarla and Natavalasa sit at the value end; the Bhimli coast and NH-16 frontage carry their own premiums.",
    marketsCaption:
      "Bhogapuram area land rates by micro-market — market estimates, mid-2026",
    marketHeaders: ["Micro-market", "Indicative rate", "Character", "Who it suits"],
    marketNote:
      "Only the Bhogapuram and Denkada figures are widely reported; the rest are broker-quoted bands, cross-checked against the ₹1,450–₹2,050 per sq ft plot range. One square yard is nine square feet, so ₹18,000 per sq yd is ₹2,000 per sq ft — always confirm which unit a seller is quoting. Our",
    marketGuideLink: "Bhogapuram land and plot price investment guide",
    marketNoteEnd: "tracks how these numbers have moved.",
    marketFactsCaption: "Bhogapuram property market at a glance",
    propertyEyebrow: "What to buy",
    propertyTitle: "Which property type makes sense near Bhogapuram airport?",
    propertyDescription:
      "Approved residential plots near Bhogapuram airport are the default choice, because the entry ticket is small and there is nothing to maintain. Flats suit end users, commercial land suits operators, and farmland suits only those who can wait years for conversion and for a buyer.",
    strengths: "Strengths",
    watchOut: "Watch out",
    buyersEyebrow: "Demand side",
    buyersTitle: "Who is buying in Bhogapuram, and why?",
    buyersDescription:
      "Property investment around Bhogapuram is driven by five groups: end users who want a house on the corridor, local investors trading plots, NRIs from the Telugu diaspora holding land for the long term, developers assembling layouts, and operators who need land because of the airport itself.",
    occupierIntro:
      "The occupier demand worth watching is hospitality. Rooms near the terminal are scarce enough today that most travellers stay in Bhimli, Rushikonda or Visakhapatnam — see",
    hotelsLink: "hotels and stays near Bhogapuram airport",
    occupierMiddle: "for the current picture. Tourism along the same coast, covered in our",
    touristLink: "guide to tourist places around Bhogapuram",
    occupierEnd:
      ", is the other reason resort and second-home land near Bhimli trades at a premium to farmland only a few kilometres inland.",
    risksEyebrow: "Read this before you buy",
    risksTitle: "What are the risks of buying property in Bhogapuram?",
    risksDescription:
      "The airport is real and finished. The risks are equally real: Bhogapuram is still semi-rural, the payoff is years out, airport-zone rules constrain what you can build, unapproved layouts are everywhere, and some pockets have already priced in the good news.",
    verifyTitle: "Verify the title and the approvals yourself",
    verifyBody:
      "The single most expensive mistake in this market is trusting a seller's paperwork. Ask for a 30-year encumbrance certificate, the link documents back to the mother deed, current 1B and adangal records, the FMB sketch, the layout LP number and the AP RERA registration number. Rule out assigned, endowment and ceiling-surplus land, and be sceptical of any sale executed on a general power of attorney.",
    riskConclusion:
      "None of this is an argument against buying near Alluri Sitarama Raju International Airport. It is an argument for buying with a lawyer, a surveyor and a horizon — and for treating any promise of quick, effortless appreciation as a sales pitch rather than a forecast.",
    dueTitle: "Due diligence: the six checks that matter most",
    dueDescription: "Work through these before any advance payment, in this order.",
    dueIntro: "Each of these has a specific office, form and fee behind it. Our",
    dueLink: "legal checklist for buying plots in Bhogapuram",
    dueEnd:
      "walks through the documents one by one, including who issues them and what a clean copy should look like.",
    faqTitle: "Bhogapuram real estate: frequently asked questions",
    faqDescription:
      "Land rates, flat prices, VMRDA and RERA approvals, NRI rules and the documents to verify before you buy near Alluri Sitarama Raju International Airport.",
    ctaTitle: "Selling land, plots or flats around Bhogapuram airport?",
    ctaDescription:
      "We publish area guides and price references, not paid listings dressed up as advice. If you own or represent property on the Bhogapuram corridor, send us the location, extent, approval status and asking rate, and we will consider it for these pages.",
    ctaPrimary: "List a property with us",
    ctaSecondary: "Read the land price guide",
  },
};

const teCopy = {
  microMarkets: [
    {
      slug: "bhogapuram",
      name: "Bhogapuram",
      rate: "చ.గజానికి సుమారు ₹22,000 (చ.అడుగుకు ≈ ₹2,450)",
      character:
        "ఈ కారిడార్‌లో అగ్రస్థానం. టెర్మినల్, దాని అప్రోచ్ రోడ్ల చుట్టూ వెంటనే వ్యవసాయ భూములు, గ్రామాలు ఉన్నాయి.",
      suits: "విమానాశ్రయ చిరునామానే కోరుకునే దీర్ఘకాల పెట్టుబడిదారులకు",
    },
    {
      slug: "denkada",
      name: "Denkada",
      rate: "చ.గజానికి సుమారు ₹15,000",
      character:
        "పక్కనే ఉన్న మండలం — అదే కారిడార్‌లో స్పష్టమైన తక్కువ ధర, కానీ పౌర సదుపాయాలు ఇంకా పరిమితం.",
      suits: "అభివృద్ధి నెమ్మదిగా జరిగినా సరే అనుకునే బడ్జెట్ కొనుగోలుదారులకు",
    },
    {
      slug: "natavalasa",
      name: "Natavalasa",
      rate: "చ.గజానికి ₹12,000–₹16,000 (బ్రోకర్ కోట్‌లు)",
      character:
        "Vizianagaram వైపు జంక్షన్ గ్రామం; లింక్ రోడ్ల వెంట లేఅవుట్ కార్యకలాపాలు పెరుగుతున్నాయి.",
      suits: "Bhogapuramలో ధర అందని ప్లాట్ కొనుగోలుదారులకు",
    },
    {
      slug: "nellimarla",
      name: "Nellimarla",
      rate: "చ.గజానికి ₹10,000–₹14,000 (బ్రోకర్ కోట్‌లు)",
      character:
        "రైల్వే స్టేషన్, పాఠశాలలు, దుకాణాలు ఉన్న స్థిరపడిన చిన్న పట్టణం; టెర్మినల్‌కు 20–30 నిమిషాల దూరం.",
      suits: "2032 కోసం కాకుండా ఇప్పుడే అక్కడ నివసించాలనుకునే వారికి",
    },
    {
      slug: "tagarapuvalasa",
      name: "Tagarapuvalasa",
      rate: "చ.గజానికి ₹18,000–₹25,000 (బ్రోకర్ కోట్‌లు)",
      character:
        "Visakhapatnam వైపు NH-16 పట్టణం; నది తీరం, కళాశాలలు, వాస్తవ పౌర మౌలిక సదుపాయాలు ఉన్నాయి.",
      suits: "కేవలం విలువ పెరుగుదల కాకుండా ఇప్పుడే అద్దె ఆదాయం కోరుకునే వారికి",
    },
    {
      slug: "anandapuram",
      name: "Anandapuram",
      rate: "చ.గజానికి ₹20,000–₹30,000 (బ్రోకర్ కోట్‌లు)",
      character:
        "కారిడార్‌లో అత్యంత అభివృద్ధి చెందిన కేంద్రం, ప్రధాన NH-16 జంక్షన్ — అదే సమయంలో ప్రతి రూపాయికి మిగిలిన పెరుగుదల అవకాశమూ తక్కువ.",
      suits: "తక్కువ రిస్క్ కోరుకునే కొనుగోలుదారులు, వాణిజ్య వినియోగదారులకు",
    },
    {
      slug: "bhimli-belt",
      name: "Bhimli (Bheemunipatnam) belt",
      rate: "బీచ్ దగ్గర చ.గజానికి ₹25,000–₹40,000 (బ్రోకర్ కోట్‌లు)",
      character:
        "తీర ప్రాంత ప్రీమియం: Bhimli నుంచి విమానాశ్రయ కారిడార్ మధ్య రెండో ఇళ్లు, విల్లాలు, హాస్పిటాలిటీ భూమి.",
      suits: "ప్రీమియం రెండో ఇళ్లు, రిసార్ట్ కొనుగోలుదారులకు",
    },
    {
      slug: "nh-16-frontage",
      name: "NH-16 frontage (ఏ గ్రామమైనా)",
      rate: "అదే గ్రామంలోని లోపలి భూమికంటే 30–60% ప్రీమియం",
      character:
        "హైవే నుంచి కనిపించడం, వాణిజ్య భూ వినియోగ అవకాశం; అయితే శబ్దం, సెట్‌బ్యాక్ నిబంధనలు, యాక్సెస్ పరిమితులు ఉంటాయి.",
      suits: "రిటైల్, గిడ్డంగులు, ఇంధనం, షోరూమ్, హోటల్ ప్రాజెక్టులకు",
    },
  ],
  propertyTypes: [
    {
      name: "నివాస ప్లాట్లు (ఓపెన్ ప్లాట్లు)",
      icon: LandPlotIcon,
      ticket: "1,000 చ.అడుగులకు ≈ ₹18 లక్షలు; 200 చ.గజాల ప్లాట్‌కు ₹30–45 లక్షలు",
      pros: "కారిడార్‌లో ప్రవేశానికి అత్యల్ప ఖర్చు, నిర్వహణ అవసరం లేదు, పట్టుకుని ఉన్నంతకాలం నిర్మాణ రిస్క్ లేదు.",
      cons: "నిర్మించే లేదా అమ్మే వరకు ఆదాయం ఉండదు; స్థానికంగా చూసేవారు లేకపోతే హద్దులు, ఆక్రమణ రిస్క్; మళ్లీ అమ్మడం పూర్తిగా లేఅవుట్ అనుమతిపై ఆధారపడుతుంది.",
    },
    {
      name: "గేటెడ్ కమ్యూనిటీ ప్లాట్లు",
      icon: ShieldCheckIcon,
      ticket: "అదే ప్రాంతంలోని ఓపెన్ ప్లాట్ ధరలకంటే 10–25% ఎక్కువ",
      pros: "అంతర్గత రోడ్లు, డ్రైనేజీ, కాంపౌండ్ వాల్, స్పష్టమైన పత్రాలు, సులభమైన బ్యాంకు రుణం.",
      cons: "మొదటి రోజు నుంచే నిర్వహణ ఛార్జీలు; తగినంత మంది నివసించిన తర్వాతే సదుపాయాలు పూర్తిగా పనిచేస్తాయి.",
    },
    {
      name: "అపార్ట్‌మెంట్లు & ఫ్లాట్లు",
      icon: Building2Icon,
      ticket:
        "చ.అడుగుకు ≈ ₹1,800 — 900 చ.అడుగుల 2BHK సుమారు ₹16.2 లక్షలు, 600 చ.అడుగుల 1BHK సుమారు ₹10.8 లక్షలు",
      pros: "వెంటనే నివసించడానికి లేదా అద్దెకు ఇవ్వడానికి వీలు, RERA నమోదు; Visakhapatnam నగర సగటు చ.అడుగుకు సుమారు ₹5,200 కంటే చాలా తక్కువ ధర.",
      cons: "Bhogapuram దగ్గర సరఫరా తక్కువ, అద్దె డిమాండ్ ఇప్పుడే ఏర్పడుతోంది, పునర్విక్రయం బిల్డర్ పూర్తి చేసిన రికార్డుపై ఆధారపడుతుంది.",
    },
    {
      name: "విల్లాలు & స్వతంత్ర ఇళ్లు",
      icon: HouseIcon,
      ticket: "భూమి ధరతో పాటు చ.అడుగుకు సుమారు ₹2,000 నిర్మాణ వ్యయం — సాధారణంగా ₹70 లక్షల నుంచి ₹1 కోటి",
      pros: "విమానాశ్రయం, ఏవియేషన్ సేవల ఉద్యోగాల కోసం మారే కుటుంబాలకు బాగా సరిపోతుంది; NRI కొనుగోలుదారులు ఎక్కువగా అడిగే రూపం.",
      cons: "అత్యధిక పెట్టుబడి, అత్యంత నెమ్మదైన పునర్విక్రయం, నిర్మాణాన్ని మీరే పర్యవేక్షించాలి — వేరే నగరం లేదా దేశం నుంచి కష్టం.",
    },
    {
      name: "వాణిజ్య & రిటైల్",
      icon: StoreIcon,
      ticket: "ధరలు విస్తృతంగా మారుతాయి; NH-16 frontageకు అత్యధిక ప్రీమియం",
      pros: "17 ఆగస్టు 2026న వాణిజ్య విమానాలు మొదలైనప్పటి నుంచి హోటళ్లు, గిడ్డంగులు, ఇంధనం, ఆహారం, క్యాబ్ ఫ్లీట్ల డిమాండ్ పెరుగుతుంది.",
      cons: "వాణిజ్య భూ వినియోగం, అనుమతులు అవసరం; ప్రయాణికుల సంఖ్య ఫేజ్ 1 వార్షిక 60 లక్షల సామర్థ్యానికి పెరిగేకొద్దీ మాత్రమే ఆదాయం వస్తుంది.",
    },
    {
      name: "వ్యవసాయ భూమి",
      icon: TractorIcon,
      ticket: "కారిడార్‌లో చదరపు గజానికి అత్యల్ప ధర",
      pros: "ఏరోట్రోపాలిస్ అభివృద్ధి జరిగే వరకు విమానాశ్రయం దగ్గర పెద్ద భూభాగాన్ని పట్టుకోవడానికి అతి తక్కువ ఖర్చు.",
      cons: "నిర్మించడానికి ముందు మార్పిడి అవసరం; వ్యవసాయ భూమి కొనుగోలుపై అర్హత నిబంధనలు ఉంటాయి; లిక్విడిటీ తక్కువ — కొనుగోలుదారులు కొద్దిమంది, త్వరగా అమ్మాలంటే పెద్ద డిస్కౌంట్ తప్పదు.",
    },
  ],
  buyers: [
    {
      name: "స్వయంగా నివసించేవారు",
      icon: HouseIcon,
      body: "మూడు నుంచి ఐదు సంవత్సరాల్లో ఇల్లు కట్టుకోవడానికి ప్లాట్ కొనుగోలు చేసే Visakhapatnam, Vizianagaram కుటుంబాలు. నీరు, పాఠశాలలు, ఆసుపత్రులు ఇప్పటికే ఉన్న Tagarapuvalasa, Anandapuram లేదా Nellimarlaను ఎక్కువగా ఎంచుకుంటారు.",
    },
    {
      name: "స్థానిక పెట్టుబడిదారులు",
      icon: TrendingUpIcon,
      body: "Madhurawada, Anandapuram ధరల చక్రాలను ఇప్పటికే చూసిన కొనుగోలుదారులు; 200–500 చ.గజాల ప్లాట్లలో పెట్టుబడి పెట్టి, నిర్మాణానికి ముందే తరచూ అమ్మేస్తారు. వీరి వల్ల అడిగే ధరలు రిజిస్టర్ ధరలకంటే వేగంగా పెరుగుతాయి.",
    },
    {
      name: "తెలుగు ప్రవాస NRIలు",
      icon: GlobeIcon,
      body: "అమెరికా, గల్ఫ్‌లోని ప్రవాస కొనుగోలుదారులు Bhogapuram దగ్గర భూమిని దీర్ఘకాలం ఉంచి, కుటుంబంతో స్థానికంగా నిర్వహింపజేస్తారు. FEMA నిబంధనల ప్రకారం NRIలు నివాస, వాణిజ్య ఆస్తి కొనవచ్చు; వ్యవసాయ భూమి, ప్లాంటేషన్ లేదా ఫార్మ్‌హౌస్‌లు కొనలేరు.",
    },
    {
      name: "డెవలపర్లు & లేఅవుట్ ప్రమోటర్లు",
      icon: HardHatIcon,
      body: "చాలామంది CREDAI Vizianagaram సభ్యులైన బిల్డర్లు వ్యవసాయ భూమిని VMRDA అనుమతిగల ప్లాటెడ్ లేఅవుట్లుగా సమీకరిస్తున్నారు; కొందరు అపార్ట్‌మెంట్లు, సర్వీస్ అపార్ట్‌మెంట్లు, హోటళ్లను పరిశీలిస్తున్నారు.",
    },
    {
      name: "విమానాశ్రయంతో ముడిపడిన వాణిజ్య డిమాండ్",
      icon: WarehouseIcon,
      body: "హాస్పిటాలిటీ, కార్గో హ్యాండ్లింగ్, గిడ్డంగులు, ఇంధనం, క్యాబ్ ఫ్లీట్లు, సిబ్బంది నివాసం. ఫేజ్ 1లో ఏటా 60 లక్షల ప్రయాణికులు, 5,000 చ.మీ కార్గో టెర్మినల్ ఉంటాయి; Pusapatirega, Pydibhimavaram ఫార్మా కేంద్రాలు ఊహాజనితం కాని ఆక్యుపైయర్ డిమాండ్‌ను పెంచుతాయి.",
    },
  ],
  risks: [
    {
      title: "ఇప్పటికీ సెమీ-గ్రామీణ ప్రాంతమే, నగర శివారు కాదు",
      icon: MapPinIcon,
      variant: "default" as const,
      body: "Bhogapuram, Denkada వ్యవసాయ భూములతో చుట్టుముట్టిన గ్రామాలు. డ్రైనేజీ పరిమితం, నీటి సరఫరా అస్థిరం, దగ్గరలో పాఠశాలలు, ఆసుపత్రులు తక్కువ. రోజువారీ అవసరాలకు ఇంకా Tagarapuvalasa, Vizianagaram లేదా Visakhapatnam వెళ్లాలి.",
    },
    {
      title: "ఇది ఐదు నుంచి ఏడు సంవత్సరాల పెట్టుబడి",
      icon: ClockIcon,
      variant: "default" as const,
      body: "కొత్త విమానాశ్రయం దగ్గర భూమి ధర దశలవారీగా కదులుతుంది: ప్రకటన, ప్రారంభం, ఆపై రోడ్లు, నీరు, ఉద్యోగాలు, పౌర సేవలు వచ్చే వరకు దీర్ఘ విరామం. వేచి ఉన్నప్పుడు ప్లాట్ అద్దె ఇవ్వదు, నిర్వహణ ఖర్చులు మాత్రం ఉంటాయి.",
    },
    {
      title: "విమానాశ్రయ జోన్ ఎత్తు, భూ వినియోగ పరిమితులు",
      icon: PlaneTakeoffIcon,
      variant: "default" as const,
      body: "అప్రోచ్ ఫన్నెల్‌లు, నాయిస్ జోన్‌లోని భూమిపై ఎత్తు పరిమితులు, నిర్మాణానికి ముందు నో-ఆబ్జెక్షన్ అవసరాలు ఉంటాయి. కొనుగోలు తర్వాత కాదు, ముందే ఆ సర్వే నంబరులో చట్టబద్ధంగా ఏం కట్టవచ్చో నిర్ధారించండి.",
    },
    {
      title: "అనుమతి లేని లేఅవుట్లు",
      icon: TriangleAlertIcon,
      variant: "destructive" as const,
      body: "ఇక్కడ చాలా భూమిని VMRDA అనుమతి, LP నంబరు లేకుండానే “లేఅవుట్”గా అమ్ముతున్నారు. అనుమతి లేని ప్లాట్లు చౌకగా ఉండటానికి కారణం ఉంది: బ్యాంకులు రుణం ఇవ్వవు, ప్లాన్ అనుమతి కష్టం, తర్వాతి కొనుగోలుదారు భారీ డిస్కౌంట్ అడుగుతారు లేదా వెనక్కి వెళ్తారు.",
    },
    {
      title: "ఇప్పటికే పెరిగిపోయిన ధరలు",
      icon: TrendingUpIcon,
      variant: "destructive" as const,
      body: "వాలిడేషన్ ఫ్లైట్ తర్వాత వేడిగా ఉన్న ప్రాంతాల్లో ధరలు 20–30%, గత ఏడాదిలో సుమారు 12.5% పెరిగాయి. అక్కడ అడిగే ధరలో ఏరోట్రోపాలిస్ సమయానికి పూర్తవుతుందనే అంచనా ఇప్పటికే ఉంది. కోట్‌ను అంగీకరించే ముందు గత ఆరు నెలల రిజిస్టర్ విక్రయ డీడ్‌లను చూడండి.",
    },
    {
      title: "వ్యవసాయ భూమిలో తక్కువ లిక్విడిటీ",
      icon: TractorIcon,
      variant: "destructive" as const,
      body: "వ్యవసాయ భూమి ప్రవేశానికి చౌక, బయటకు రావడానికి కష్టం. కొనుగోలుదారులు తక్కువ, మార్పిడికి సమయం, డబ్బు పడుతుంది; పెట్టుబడి త్వరగా వెనక్కి కావాలంటే సాధారణంగా పెద్ద డిస్కౌంట్ అంగీకరించాలి.",
    },
  ],
  dueDiligence: [
    "బ్రోచర్ మ్యాప్ మాత్రమే కాకుండా లైసెన్స్డ్ సర్వేయర్, FMB స్కెచ్‌తో సర్వే నంబరును స్థలంలో నడిచి తనిఖీ చేయండి.",
    "సబ్-రిజిస్ట్రార్ నుంచి 30 ఏళ్ల ఎన్‌కంబ్రెన్స్ సర్టిఫికెట్ తీసుకుని, మదర్ డీడ్ వరకు లింక్ పత్రాలు చదవండి.",
    "లేఅవుట్ VMRDA అనుమతి, LP నంబరు, ప్రాజెక్ట్ AP RERA నమోదు నంబరును నిర్ధారించండి.",
    "భూమి వర్గీకరణ, మార్పిడి స్థితిని తనిఖీ చేసి, అసైన్డ్, ఎండోమెంట్, సీలింగ్-సర్‌ప్లస్ భూమి కాదని నిర్ధారించండి.",
    "విమానాశ్రయ అప్రోచ్ జోన్‌ల కారణంగా ఆ సర్వే నంబరుకు వర్తించే ఎత్తు, భూ వినియోగ స్థితిని రాతపూర్వకంగా పొందండి.",
    "న్యాయమైన మార్కెట్ విలువకు సేల్ డీడ్ రిజిస్టర్ చేసి, స్టాంప్ డ్యూటీ సరిగా చెల్లించి, రెవెన్యూ రికార్డును మీ పేరుకు మార్చండి.",
  ],
  stats: [
    {
      value: "₹22,000 / చ.గజం",
      label: "Bhogapuram విమానాశ్రయ కారిడార్ దగ్గర భూమి",
      hint: "చ.అడుగుకు సుమారు ₹2,450; Denkadaలో చ.గజానికి సుమారు ₹15,000",
    },
    {
      value: "20–30%",
      label: "వాలిడేషన్ ఫ్లైట్ తర్వాత కీలక ప్రాంతాల్లో పెరుగుదల",
      hint: "గత ఏడాదిలో సుమారు 12.5%",
    },
    {
      value: "18–22%",
      label: "2028 వరకు అంచనా CAGR",
      hint: "రియల్టర్ అంచనాలు మాత్రమే, హామీ కాదు",
    },
    {
      value: "60 లక్షలు",
      label: "ఫేజ్ 1లో ఏటా ప్రయాణికులు",
      hint: "ఈ పేజీలోని ప్రతి ధర వెనుక ఉన్న డిమాండ్ కారణం",
    },
  ],
  marketFacts: [
    {
      label: "విమానాశ్రయ కారిడార్ భూమి ధర",
      value: "చదరపు గజానికి సుమారు ₹22,000 (చ.అడుగుకు దాదాపు ₹2,450)",
    },
    { label: "Denkada భూమి ధర", value: "చదరపు గజానికి సుమారు ₹15,000" },
    { label: "సాధారణ ప్లాట్ ధరలు", value: "చదరపు అడుగుకు ₹1,450–₹2,050" },
    {
      label: "సగటు ఫ్లాట్ ధర",
      value:
        "చ.అడుగుకు సుమారు ₹1,800 — 2BHK సుమారు ₹16.2 లక్షలు, 1BHK సుమారు ₹10.8 లక్షలు",
    },
    {
      label: "సూచనాత్మక ప్లాట్ మొత్తం",
      value: "1,000 చ.అడుగుల నివాస ప్లాట్ సుమారు ₹18 లక్షలు",
    },
    {
      label: "Visakhapatnam నగరంతో పోలిక",
      value: "చ.అడుగుకు సుమారు ₹5,200 — Bhogapuram ఫ్లాట్ ధరకు దాదాపు మూడు రెట్లు",
    },
    {
      label: "ఇటీవలి కదలిక",
      value:
        "వాలిడేషన్ ఫ్లైట్ తర్వాత కీలక ప్రాంతాల్లో 20–30% పెరుగుదల; గత ఏడాదిలో సుమారు 12.5%",
    },
    {
      label: "అంచనా విలువ పెరుగుదల",
      value: "రియల్టర్ అంచనాల ప్రకారం 2028 వరకు 18–22% CAGR",
    },
    {
      label: "తప్పనిసరిగా కోరాల్సిన అనుమతులు",
      value:
        "LP నంబరుతో VMRDA అనుమతిగల లేఅవుట్, AP RERA నమోదు, స్పష్టమైన 30 ఏళ్ల టైటిల్",
    },
    {
      label: "డిమాండ్ ఉన్న కారిడార్లు",
      value:
        "Bhogapuram, Denkada, Natavalasa, Nellimarla, Kothavalasa, Tagarapuvalasa, Anandapuram, Bhimli belt, NH-16 frontage",
    },
    { label: "స్థానిక డెవలపర్ సంస్థ", value: "CREDAI Vizianagaram" },
    {
      label: "వాస్తవిక కాలపరిమితి",
      value: "ఇప్పటికీ సెమీ-గ్రామీణం — వెంటనే నివసించే నగర శివారు కాదు, ఐదు నుంచి ఏడు సంవత్సరాల పెట్టుబడి",
    },
  ],
  faqs: [
    {
      question: "Bhogapuramలో భూమి ధర ఎంత?",
      answer:
        "2026 మధ్యలో Bhogapuram విమానాశ్రయ కారిడార్‌లో చదరపు గజం భూమి ధర సుమారు ₹22,000గా కోట్ అవుతోంది; అంటే చ.అడుగుకు దాదాపు ₹2,450. పక్కనే ఉన్న Denkadaలో చ.గజానికి సుమారు ₹15,000, విస్తృత కారిడార్‌లో ప్లాట్ ధరలు చ.అడుగుకు ₹1,450–₹2,050. ఇవి బ్రోకర్లు, లిస్టింగ్ పోర్టళ్ల మార్కెట్ అంచనాలు; అధికారిక ప్రభుత్వ ధరలు కావు.",
    },
    {
      question: "Bhogapuram విమానాశ్రయం దగ్గర ఫ్లాట్లు, అపార్ట్‌మెంట్ల ధర ఎంత?",
      answer:
        "Bhogapuramలో ఫ్లాట్ల సగటు చ.అడుగుకు సుమారు ₹1,800. అందువల్ల 900 చ.అడుగుల 2BHK సుమారు ₹16.2 లక్షలు, 600 చ.అడుగుల 1BHK సుమారు ₹10.8 లక్షలు. పోలిస్తే Visakhapatnam నగర సగటు చ.అడుగుకు దాదాపు ₹5,200. విమానాశ్రయం దగ్గర సరఫరా ఇంకా తక్కువ కాబట్టి కార్పెట్ ఏరియా, RERA నమోదు, బిల్డర్ డెలివరీ రికార్డును తనిఖీ చేయండి.",
    },
    {
      question: "Bhogapuram మంచి రియల్ ఎస్టేట్ పెట్టుబడేనా?",
      answer:
        "ఓపిక ఉన్న కొనుగోలుదారుకు సరిపోవచ్చు. Alluri Sitarama Raju International Airport ఏటా 60 లక్షల ప్రయాణికుల సామర్థ్యంతో తెరుచుకుంది; రియల్టర్లు 2028 వరకు 18–22% CAGR అంచనా వేస్తున్నారు. కానీ Bhogapuram ఇంకా సెమీ-గ్రామీణం, అద్దె ఆదాయం ప్రస్తుతం చాలా తక్కువ, వేడిగా ఉన్న ప్రాంతాల్లో వాలిడేషన్ ఫ్లైట్ తర్వాత ధరలు ఇప్పటికే 20–30% పెరిగాయి. ఐదు నుంచి ఏడు సంవత్సరాల పెట్టుబడిగా చూడండి.",
    },
    {
      question: "Bhogapuram విమానాశ్రయం దగ్గర ఆస్తి ధరలు ఎంత పెరిగాయి?",
      answer:
        "వాలిడేషన్ ఫ్లైట్ తర్వాత Bhogapuram చుట్టూ కీలక ప్రాంతాల్లో భూమి ధరలు 20–30%, గత ఏడాదిలో సుమారు 12.5% పెరిగాయి. రియల్టర్ అంచనాలు 2028 వరకు 18–22% CAGRను సూచిస్తున్నాయి. ఇవి అంచనాలు మాత్రమే; కోట్ చేసిన ధరను సబ్-రిజిస్ట్రార్ కార్యాలయంలో గత ఆరు నెలల రిజిస్టర్ సేల్ డీడ్‌లతో పోల్చండి.",
    },
    {
      question: "VMRDA అనుమతిగల లేఅవుట్ అంటే ఏమిటి, అది ఎందుకు ముఖ్యం?",
      answer:
        "VMRDA అనుమతిగల లేఅవుట్‌ను Visakhapatnam Metropolitan Region Development Authority ఆమోదిస్తుంది. ఇది రోడ్ల వెడల్పు, ఖాళీ స్థలం, ప్లాట్ హద్దులు నిర్ణయించి LP నంబరు ఇస్తుంది. అనుమతి ఉన్న ప్లాట్లకు బ్యాంకు రుణం, భవన ప్లాన్ అనుమతి సులభం; పునర్విక్రయంలో ప్రీమియం లభిస్తుంది. అందుకే అనుమతి లేని ప్లాట్లు డిస్కౌంట్‌లో అమ్ముతారు.",
    },
    {
      question: "Bhogapuram దగ్గర ప్లాట్లకు RERA నమోదు అవసరమా?",
      answer:
        "చట్టంలో పేర్కొన్న పరిమాణం దాటిన ప్లాటెడ్ డెవలప్‌మెంట్లు, అపార్ట్‌మెంట్ ప్రాజెక్టులు మార్కెటింగ్ లేదా విక్రయానికి ముందు Andhra Pradesh RERAలో నమోదు కావాలి. నమోదు నంబరు అడిగి, AP RERA పోర్టల్‌లో అనుమతిగల ప్లాన్, ప్రమోటర్ పేరు, ప్రకటించిన పూర్తి తేదీతో స్వయంగా తనిఖీ చేయండి. నమోదు లేకపోతే లేదా గడువు ముగిసితే కొనుగోలు నుంచి వెనక్కి వెళ్లండి.",
    },
    {
      question: "NRIలు Bhogapuramలో ఆస్తి కొనవచ్చా?",
      answer:
        "అవును. FEMA నిబంధనల ప్రకారం ప్రవాస భారతీయులు, భారతీయ మూలం ఉన్న వ్యక్తులు Bhogapuramలో నివాస, వాణిజ్య ఆస్తి కొనవచ్చు; వ్యవసాయ భూమి, ప్లాంటేషన్ ఆస్తి లేదా ఫార్మ్‌హౌస్‌లు కొనలేరు. NRE, NRO లేదా FCNR ఖాతాల ద్వారా నిధులు చెల్లించండి; ప్రయాణించలేకపోతే జాగ్రత్తగా రూపొందించిన రిజిస్టర్డ్ పవర్ ఆఫ్ అటార్నీ వాడండి; అమ్మేటప్పుడు TDS, రిపాట్రియేషన్ పరిమితులను ముందే ప్లాన్ చేయండి.",
    },
    {
      question: "Bhogapuram విమానాశ్రయం దగ్గర ఏ ప్రాంతాల్లో కొనడం మంచిది?",
      answer:
        "మీ కాలపరిమితిపై ఆధారపడుతుంది. Bhogapuram, Denkada వరుసగా చ.గజానికి సుమారు ₹22,000, ₹15,000 వద్ద నేరుగా విమానాశ్రయ పెట్టుబడి అవకాశాన్ని ఇస్తాయి. Tagarapuvalasa, Anandapuram ధర ఎక్కువైనా పౌర మౌలిక సదుపాయాలు ఉన్నాయి. Bhimli belt రెండో ఇళ్లకు తీర ప్రీమియం కలిగి ఉంది; NH-16 frontage వాణిజ్య వినియోగానికి సరిపోతుంది. Nellimarla, Natavalasa తక్కువ ధర ఎంపికలు.",
    },
    {
      question: "Bhogapuramలో ప్లాట్ కొనే ముందు ఏ పత్రాలు తనిఖీ చేయాలి?",
      answer:
        "30 ఏళ్ల ఎన్‌కంబ్రెన్స్ సర్టిఫికెట్, మదర్ డీడ్ వరకు లింక్ పత్రాలు, ప్రస్తుత 1B, అడంగల్ రికార్డులు, FMB స్కెచ్, LP నంబరుతో లేఅవుట్ అనుమతి, AP RERA నమోదు నంబరు తప్పనిసరిగా చూడండి. భూమి అసైన్డ్, ఎండోమెంట్ లేదా సీలింగ్-సర్‌ప్లస్ కాదని నిర్ధారించండి; విమానాశ్రయ ఎత్తు, భూ వినియోగ స్థితిని తనిఖీ చేయండి; జనరల్ పవర్ ఆఫ్ అటార్నీపై జరిగే ఒప్పందాలను నివారించండి.",
    },
    {
      question: "Bhogapuram విమానాశ్రయం దగ్గర వ్యవసాయ భూమి కొనాలా?",
      answer:
        "స్థానిక సహాయం, నిజమైన ఓపిక ఉంటే మాత్రమే. విమానాశ్రయం దగ్గర పెద్ద భూభాగాన్ని పట్టుకోవడానికి వ్యవసాయ భూమి చౌకైన మార్గం; కానీ భూ వినియోగం మారే వరకు నిర్మించలేరు, ఎవరు కొనవచ్చనే పరిమితులు ఉంటాయి, కొనుగోలుదారులు తక్కువ కాబట్టి లిక్విడిటీ బలహీనంగా ఉంటుంది. స్పష్టమైన ఎగ్జిట్ కావాలనుకునే పెట్టుబడిదారులకు అనుమతిగల ప్లాట్ మెరుగైన ఎంపిక.",
    },
  ],
  page: {
    crumb: "రియల్ ఎస్టేట్",
    headerEyebrow: "ఆస్తి & పెట్టుబడి",
    headerTitle: "Bhogapuram రియల్ ఎస్టేట్: విమానాశ్రయం దగ్గర భూమి, ప్లాట్లు & ఫ్లాట్లు",
    headerDescription:
      "Alluri Sitarama Raju International Airport (ASR International Airport, IATA: VTZ) చుట్టూ Bhogapuramలో భూమి, ప్లాట్లు, ఫ్లాట్ల వాస్తవ ధరలు — ప్రతి మైక్రో-మార్కెట్‌కు విడిగా, తప్పనిసరిగా కోరాల్సిన అనుమతులు, ధరలో లెక్కించాల్సిన రిస్క్‌లతో.",
    headerBadges: [
      "చ.గజానికి సుమారు ₹22,000",
      "ప్లాట్లు చ.అడుగుకు ₹1,450–₹2,050",
      "VMRDA & RERA తనిఖీలు",
      "2026 మధ్యకాల మార్కెట్ అంచనాలు",
    ],
    quickQuestion: "Bhogapuramలో రియల్ ఎస్టేట్ ధర ఎంత?",
    quickBody:
      "2026 మధ్యలో Bhogapuram విమానాశ్రయ కారిడార్‌లో భూమి చదరపు గజానికి సుమారు ₹22,000గా కోట్ అవుతోంది; దగ్గరి Denkadaలో సుమారు ₹15,000. ప్లాట్ ధరలు సాధారణంగా చ.అడుగుకు ₹1,450–₹2,050, ఫ్లాట్లు సగటున ₹1,800; Visakhapatnam నగరంలో ఇది సుమారు ₹5,200. ఇవి మార్కెట్ అంచనాలు, అధికారిక ధరలు కావు.",
    estimateTitle: "ఇక్కడి ప్రతి ధర 2026 మధ్యకాల మార్కెట్ అంచనా మాత్రమే",
    estimateBody:
      "ఈ పేజీలోని సంఖ్యలు 2026 మధ్యకాల బ్రోకర్ కోట్‌లు, లిస్టింగ్ పోర్టళ్లు, పత్రికా కథనాల నుంచి తీసుకున్నవి. ఇవి అధికారిక ప్రభుత్వ ధరలు, వాల్యుయేషన్లు లేదా ఆఫర్లు కావు; మేము ఉద్దేశపూర్వకంగా ప్రాజెక్టులు, బిల్డర్లు, వ్యక్తిగత లిస్టింగ్‌ల పేర్లు చెప్పడం లేదు. సబ్-రిజిస్ట్రార్ కార్యాలయంలోని రిజిస్టర్డ్ సేల్ డీడ్ విలువలు సాధారణంగా అడిగే ధరలకంటే తక్కువగా ఉంటాయి — డబ్బు పెట్టే ముందు వాటిని తనిఖీ చేసి, స్వతంత్ర న్యాయ సలహా తీసుకోండి.",
    airportIntro:
      "Bhogapuram రియల్ ఎస్టేట్ గురించి చర్చకు ప్రధాన కారణం విమానాశ్రయం. Alluri Sitarama Raju International Airport 1 ఆగస్టు 2026న ప్రారంభమై, 17 ఆగస్టు 2026న వాణిజ్య విమానాలు మొదలయ్యాయి. ₹5,640 కోట్ల వ్యయంతో 2,203 ఎకరాల్లో నిర్మించిన దీనికి 3,800 మీ రన్‌వే, ఫేజ్ 1లో ఏటా 60 లక్షల ప్రయాణికుల సామర్థ్యం ఉన్నాయి. పూర్తి వివరాల కోసం",
    airportGuideLink: "ASR International Airport పూర్తి గైడ్",
    airportIntroMiddle: "చదవండి; భూమి విలువలు నిజంగా పెరగడానికి ఏం జరగాలో తెలుసుకోవడానికి",
    impactLink: "ఏరోట్రోపాలిస్, ఉద్యోగాలు, ఆర్థిక ప్రభావ విశ్లేషణ",
    airportIntroEnd: "చూడండి.",
    marketsEyebrow: "ధరల మ్యాప్",
    marketsTitle: "ప్రతి Bhogapuram మైక్రో-మార్కెట్‌లో భూమి ధర ఎంత?",
    marketsDescription:
      "Bhogapuramలో అమ్మకానికి ఉన్న ప్లాట్లను చదరపు గజాల ప్రకారం కోట్ చేస్తారు. టెర్మినల్ నుంచి లోపలికి వెళ్లేకొద్దీ ధర బాగా తగ్గి, Visakhapatnam వైపు మళ్లీ పెరుగుతుంది. Bhogapuramలో చ.గజానికి సుమారు ₹22,000తో కారిడార్‌లో అగ్రస్థానం; Nellimarla, Natavalasa తక్కువ ధర వైపు; Bhimli తీరం, NH-16 frontageకు ప్రత్యేక ప్రీమియం ఉంటుంది.",
    marketsCaption:
      "Bhogapuram ప్రాంత భూమి ధరలు — మైక్రో-మార్కెట్ వారీగా, 2026 మధ్యకాల అంచనాలు",
    marketHeaders: ["మైక్రో-మార్కెట్", "సూచనాత్మక ధర", "ప్రాంత స్వభావం", "ఎవరికి సరిపోతుంది"],
    marketNote:
      "Bhogapuram, Denkada ధరలే విస్తృతంగా ప్రచారంలో ఉన్నాయి; మిగతావి చ.అడుగుకు ₹1,450–₹2,050 ప్లాట్ పరిధితో పోల్చి చూసిన బ్రోకర్ కోట్‌లు. ఒక చదరపు గజం తొమ్మిది చదరపు అడుగులు; కాబట్టి చ.గజానికి ₹18,000 అంటే చ.అడుగుకు ₹2,000 — విక్రేత ఏ యూనిట్‌లో చెబుతున్నారో ఎప్పుడూ నిర్ధారించండి. ధరల కదలిక కోసం మా",
    marketGuideLink: "Bhogapuram భూమి, ప్లాట్ ధరల పెట్టుబడి గైడ్",
    marketNoteEnd: "చదవండి.",
    marketFactsCaption: "Bhogapuram ఆస్తి మార్కెట్ — ఒక చూపులో",
    propertyEyebrow: "ఏం కొనాలి",
    propertyTitle: "Bhogapuram విమానాశ్రయం దగ్గర ఏ ఆస్తి రకం సరిపోతుంది?",
    propertyDescription:
      "Bhogapuram విమానాశ్రయం దగ్గర అనుమతిగల నివాస ప్లాట్లు సాధారణ ఎంపిక; ప్రారంభ పెట్టుబడి తక్కువ, నిర్వహణ అవసరం లేదు. ఫ్లాట్లు స్వయంగా నివసించేవారికి, వాణిజ్య భూమి ఆపరేటర్లకు, వ్యవసాయ భూమి మార్పిడి, కొనుగోలుదారు కోసం ఏళ్ల తరబడి వేచి ఉండగల వారికి మాత్రమే సరిపోతాయి.",
    strengths: "ప్రయోజనాలు",
    watchOut: "జాగ్రత్తలు",
    buyersEyebrow: "డిమాండ్ వైపు",
    buyersTitle: "Bhogapuramలో ఎవరు కొంటున్నారు, ఎందుకు?",
    buyersDescription:
      "Bhogapuram చుట్టూ ఆస్తి పెట్టుబడిని ఐదు వర్గాలు నడిపిస్తున్నాయి: కారిడార్‌లో ఇల్లు కోరుకునే కుటుంబాలు, ప్లాట్లు కొనుగోలు చేసి అమ్మే స్థానిక పెట్టుబడిదారులు, దీర్ఘకాలం భూమి ఉంచే తెలుగు ప్రవాస NRIలు, లేఅవుట్లు అభివృద్ధి చేసే డెవలపర్లు, విమానాశ్రయం వల్ల భూమి అవసరమైన ఆపరేటర్లు.",
    occupierIntro:
      "గమనించాల్సిన ఆక్యుపైయర్ డిమాండ్ హాస్పిటాలిటీలో ఉంది. టెర్మినల్ దగ్గర గదులు తక్కువగా ఉండటంతో చాలా మంది ప్రయాణికులు Bhimli, Rushikonda లేదా Visakhapatnamలో ఉంటున్నారు — ప్రస్తుత పరిస్థితి కోసం",
    hotelsLink: "Bhogapuram విమానాశ్రయం దగ్గర హోటళ్లు, స్టేలు",
    occupierMiddle: "చూడండి. ఇదే తీరంలోని పర్యాటకం గురించి మా",
    touristLink: "Bhogapuram చుట్టూ పర్యాటక ప్రదేశాల గైడ్",
    occupierEnd:
      "వివరిస్తుంది; అందుకే Bhimli దగ్గర రిసార్ట్, రెండో ఇళ్ల భూమి కొన్ని కిలోమీటర్ల లోపలి వ్యవసాయ భూమికంటే ప్రీమియంతో అమ్ముడవుతోంది.",
    risksEyebrow: "కొనే ముందు ఇది చదవండి",
    risksTitle: "Bhogapuramలో ఆస్తి కొనడంలో రిస్క్‌లు ఏమిటి?",
    risksDescription:
      "విమానాశ్రయం వాస్తవం, పూర్తయింది. రిస్క్‌లూ అంతే వాస్తవం: Bhogapuram ఇంకా సెమీ-గ్రామీణం, ఫలితం రావడానికి ఏళ్లు పడుతుంది, విమానాశ్రయ జోన్ నిబంధనలు నిర్మాణాన్ని పరిమితం చేస్తాయి, అనుమతి లేని లేఅవుట్లు విస్తృతంగా ఉన్నాయి, కొన్ని ప్రాంతాల ధరల్లో మంచి వార్త ఇప్పటికే కలిసిపోయింది.",
    verifyTitle: "టైటిల్, అనుమతులను మీరే తనిఖీ చేయండి",
    verifyBody:
      "ఈ మార్కెట్‌లో అత్యంత ఖరీదైన తప్పు విక్రేత పత్రాలను నమ్మడం. 30 ఏళ్ల ఎన్‌కంబ్రెన్స్ సర్టిఫికెట్, మదర్ డీడ్ వరకు లింక్ పత్రాలు, ప్రస్తుత 1B, అడంగల్ రికార్డులు, FMB స్కెచ్, లేఅవుట్ LP నంబరు, AP RERA నమోదు నంబరు అడగండి. అసైన్డ్, ఎండోమెంట్, సీలింగ్-సర్‌ప్లస్ భూమిని మినహాయించండి; జనరల్ పవర్ ఆఫ్ అటార్నీపై జరిగే విక్రయంపై అనుమానం ఉంచండి.",
    riskConclusion:
      "ఇవేవీ Alluri Sitarama Raju International Airport దగ్గర కొనొద్దనే వాదన కాదు. న్యాయవాది, సర్వేయర్ సహాయంతో, స్పష్టమైన కాలపరిమితితో కొనాలనే సూచన — త్వరగా, శ్రమ లేకుండా ధర పెరుగుతుందనే హామీని అంచనాగా కాకుండా అమ్మకాల మాటగా చూడండి.",
    dueTitle: "డ్యూ డిలిజెన్స్: అత్యంత ముఖ్యమైన ఆరు తనిఖీలు",
    dueDescription: "అడ్వాన్స్ చెల్లించే ముందు ఈ క్రమంలో అన్నింటినీ పూర్తి చేయండి.",
    dueIntro: "వీటిలో ప్రతి దానికి ప్రత్యేక కార్యాలయం, ఫారం, ఫీజు ఉన్నాయి. మా",
    dueLink: "Bhogapuramలో ప్లాట్లు కొనడానికి చట్టపరమైన చెక్‌లిస్ట్",
    dueEnd:
      "ప్రతి పత్రాన్ని ఎవరు జారీ చేస్తారు, శుభ్రమైన కాపీ ఎలా ఉండాలి అనే వివరాలతో ఒక్కొక్కటిగా వివరిస్తుంది.",
    faqTitle: "Bhogapuram రియల్ ఎస్టేట్: తరచు అడిగే ప్రశ్నలు",
    faqDescription:
      "Alluri Sitarama Raju International Airport దగ్గర కొనడానికి ముందు తెలుసుకోవాల్సిన భూమి ధరలు, ఫ్లాట్ ధరలు, VMRDA, RERA అనుమతులు, NRI నిబంధనలు, తనిఖీ చేయాల్సిన పత్రాలు.",
    ctaTitle: "Bhogapuram విమానాశ్రయం చుట్టూ భూమి, ప్లాట్లు లేదా ఫ్లాట్లు అమ్ముతున్నారా?",
    ctaDescription:
      "మేము ప్రకటనలను సలహాల్లా చూపించకుండా ప్రాంత గైడ్‌లు, ధరల సూచనలు ప్రచురిస్తాం. Bhogapuram కారిడార్‌లో మీకు ఆస్తి ఉంటే లేదా మీరు ప్రతినిధి అయితే, స్థానం, విస్తీర్ణం, అనుమతి స్థితి, అడిగే ధర పంపండి; ఈ పేజీలలో చేర్చడాన్ని పరిశీలిస్తాం.",
    ctaPrimary: "మాతో ఆస్తిని జాబితా చేయండి",
    ctaSecondary: "భూమి ధరల గైడ్ చదవండి",
  },
};

export default async function RealEstatePage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const copy = pickCopy(locale, enCopy, teCopy);
  const {
    microMarkets,
    propertyTypes,
    buyers,
    risks,
    dueDiligence,
    stats,
    marketFacts,
    faqs,
    page,
  } = copy;
  const crumbs = [
    { name: dict.common.home, href: "/" },
    { name: page.crumb, href: "/real-estate" },
  ];

  return (
    <>
      <PageHeader
        eyebrow={page.headerEyebrow}
        title={page.headerTitle}
        description={page.headerDescription}
        crumbs={crumbs}
        badges={page.headerBadges}
      />

      <Section>
        <div className="container-page flex flex-col gap-8">
          <QuickAnswer question={page.quickQuestion} label={dict.common.quickAnswer}>
            <p>{page.quickBody}</p>
          </QuickAnswer>

          <Alert className="p-4">
            <InfoIcon />
            <AlertTitle>{page.estimateTitle}</AlertTitle>
            <AlertDescription>
              <p>{page.estimateBody}</p>
            </AlertDescription>
          </Alert>

          <StatGrid items={stats} />

          <p className="max-w-3xl leading-relaxed text-muted-foreground">
            {page.airportIntro}{" "}
            <Link
              href="/airport"
              className="font-medium text-primary underline underline-offset-4"
            >
              {page.airportGuideLink}
            </Link>{" "}
            {page.airportIntroMiddle}{" "}
            <Link
              href="/blog/bhogapuram-aerotropolis-jobs-economic-impact"
              className="font-medium text-primary underline underline-offset-4"
            >
              {page.impactLink}
            </Link>{" "}
            {page.airportIntroEnd}
          </p>
        </div>
      </Section>

      <Section className="bg-muted/40" aria-labelledby="micro-markets-heading">
        <div className="container-page flex flex-col gap-10">
          <SectionHeading
            eyebrow={page.marketsEyebrow}
            title={
              <span id="micro-markets-heading" className="scroll-mt-28">
                {page.marketsTitle}
              </span>
            }
            description={page.marketsDescription}
          />

          <div className="flex flex-col gap-3">
            <div className="overflow-x-auto rounded-2xl border bg-card">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="border-b bg-primary px-5 py-3 text-left font-heading text-sm font-bold text-primary-foreground">
                  {page.marketsCaption}
                </caption>
                <thead className="bg-muted/60">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      {page.marketHeaders[0]}
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      {page.marketHeaders[1]}
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      {page.marketHeaders[2]}
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      {page.marketHeaders[3]}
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
              {page.marketNote}{" "}
              <Link
                href="/blog/bhogapuram-land-plot-prices-investment-guide"
                className="font-medium text-primary underline underline-offset-4"
              >
                {page.marketGuideLink}
              </Link>{" "}
              {page.marketNoteEnd}
            </p>
          </div>

          <KeyFacts
            caption={page.marketFactsCaption}
            rows={marketFacts}
          />
        </div>
      </Section>

      <Section aria-labelledby="property-types-heading">
        <div className="container-page flex flex-col gap-10">
          <SectionHeading
            eyebrow={page.propertyEyebrow}
            title={
              <span id="property-types-heading" className="scroll-mt-28">
                {page.propertyTitle}
              </span>
            }
            description={page.propertyDescription}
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
                      <Badge variant="secondary">{page.strengths}</Badge>
                      <p className="leading-relaxed text-foreground/85">{type.pros}</p>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Badge variant="outline">{page.watchOut}</Badge>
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
            eyebrow={page.buyersEyebrow}
            title={
              <span id="buyers-heading" className="scroll-mt-28">
                {page.buyersTitle}
              </span>
            }
            description={page.buyersDescription}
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
            {page.occupierIntro}{" "}
            <Link
              href="/hotels"
              className="font-medium text-primary underline underline-offset-4"
            >
              {page.hotelsLink}
            </Link>{" "}
            {page.occupierMiddle}{" "}
            <Link
              href="/tourist-places"
              className="font-medium text-primary underline underline-offset-4"
            >
              {page.touristLink}
            </Link>
            {page.occupierEnd}
          </p>
        </div>
      </Section>

      <Section aria-labelledby="risks-heading">
        <div className="container-page flex flex-col gap-8">
          <SectionHeading
            eyebrow={page.risksEyebrow}
            title={
              <span id="risks-heading" className="scroll-mt-28">
                {page.risksTitle}
              </span>
            }
            description={page.risksDescription}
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
            <AlertTitle>{page.verifyTitle}</AlertTitle>
            <AlertDescription>
              <p>{page.verifyBody}</p>
            </AlertDescription>
          </Alert>

          <p className="max-w-3xl leading-relaxed text-muted-foreground">
            {page.riskConclusion}
          </p>

          <Separator />

          <Card>
            <CardHeader>
              <FileCheckIcon className="size-5 text-gold" aria-hidden />
              <CardTitle>
                <h3 className="font-semibold">{page.dueTitle}</h3>
              </CardTitle>
              <CardDescription>{page.dueDescription}</CardDescription>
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
                {page.dueIntro}{" "}
                <Link
                  href="/blog/buying-plots-in-bhogapuram-legal-checklist"
                  className="font-medium text-primary underline underline-offset-4"
                >
                  {page.dueLink}
                </Link>{" "}
                {page.dueEnd}
              </p>
            </CardContent>
          </Card>
        </div>
      </Section>

      <FaqSection
        items={faqs}
        title={page.faqTitle}
        description={page.faqDescription}
        headingId="real-estate-faq"
        className="container-page pb-16"
      />

      <Section className="pt-0">
        <div className="container-page flex flex-col gap-10">
          <LeadPanel enquiryType="property" source="/real-estate" />
          <CtaBand
            title={page.ctaTitle}
            description={page.ctaDescription}
            primary={{
              label: page.ctaPrimary,
              href: "/contact?type=property&source=%2Freal-estate",
            }}
            secondary={{
              label: page.ctaSecondary,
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
