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
import { LeadPanel } from "@/components/lead-panel";
import { PageHeader } from "@/components/page-header";
import { PostCard } from "@/components/post-card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getFeaturedPosts } from "@/lib/blog";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { localizePosts } from "@/lib/i18n/localize-post";
import { pickCopy } from "@/lib/i18n/pick";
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

type NewsItem = {
  id: string;
  /** Machine-readable value for <time dateTime>. */
  date: string;
  dateLabel: string;
  category: string;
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
      "Commercial flights begin on Sunday, 17 August 2026, sixteen days after the inauguration. The gap between the two dates is normal for a new airport: it allows the operator to complete trials, staffing and systems checks before passengers arrive. Until 16 August 2026, scheduled flights continue to operate from the Visakhapatnam civil enclave at INS Dega.",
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

const enCopy = {
  crumb: "News",
  lastUpdatedLabel: LAST_UPDATED_LABEL,
  newsItems,
  whatsNext,
  faqs,
  timelineRows,
  header: {
    eyebrow: "News & updates",
    title: "Bhogapuram Airport News",
    description:
      "Verified updates on Alluri Sitarama Raju International Airport (ASR International Airport, IATA: VTZ) at Bhogapuram — the inauguration, the code transfer from INS Dega, the start of commercial flights and what each change means for travellers.",
    badges: [
      "Inauguration 1 Aug 2026",
      "Flights from 17 Aug 2026",
      "IATA: VTZ",
      "Operator: GMR / GVIAL",
    ],
    lastUpdated: "Last updated",
    source:
      "Sourced from Ministry of Civil Aviation gazette notifications and national press reporting.",
  },
  quickAnswerQuestion: "What is the latest on Bhogapuram airport?",
  quickAnswer:
    "Alluri Sitarama Raju International Airport (ASR International Airport, IATA: VTZ) at Bhogapuram is inaugurated by Prime Minister Narendra Modi on Saturday, 1 August 2026, alongside projects worth over ₹17,900 crore. Commercial flights begin on Sunday, 17 August 2026, when the VTZ code transfers from the Visakhapatnam civil enclave at INS Dega at 12:01 am.",
  stats: [
    { value: "1 Aug 2026", label: "inauguration", hint: "By PM Narendra Modi" },
    {
      value: "17 Aug 2026",
      label: "first commercial flights",
      hint: "Scheduled services begin",
    },
    { value: "12:01 am", label: "VTZ code transfer", hint: "From INS Dega, 17 August" },
    { value: "₹5,640 cr", label: "project cost", hint: "GMR-built, PPP on DBFOT basis" },
  ],
  alert: {
    title: "Flying to or from Visakhapatnam this month? Check which airport.",
    body: (
      <>
        Until 16 August 2026, scheduled flights use the civil enclave at INS Dega inside
        Visakhapatnam. From 12:01 am on 17 August 2026, VTZ means Bhogapuram, roughly 40–45 km
        from the city and about an hour away by road on NH-16. Confirm the airport printed on
        your booking, and plan the drive using our guide on{" "}
        <Link href="/blog/how-to-reach-bhogapuram-airport-from-visakhapatnam">
          how to reach Bhogapuram airport from Visakhapatnam
        </Link>
        .
      </>
    ),
  },
  timeline: {
    eyebrow: "Timeline",
    title: "What has happened so far at Bhogapuram?",
    description:
      "Two gazette notifications, one inauguration and one hard switchover date. Everything below is dated, sourced from the fact sheet we maintain for this site, and updated as new confirmations arrive.",
    factsCaption: "Bhogapuram airport: the dates that matter",
  },
  coverage: {
    eyebrow: "In depth",
    title: "Read our in-depth coverage",
    description:
      "Each story above has a longer guide behind it — the inauguration schedule, the flight and code switchover, road access from Visakhapatnam, and what the airport is doing to land prices in the corridor.",
    action: "View all guides",
  },
  outlook: {
    eyebrow: "Outlook",
    title: "What happens next at Bhogapuram?",
    description:
      "After 17 August 2026 the story becomes an operational one: how fast airlines add routes, whether cargo picks up, and how much of the promised aerotropolis around the airport actually gets built.",
    body: (
      <>
        The knock-on effects reach well beyond the terminal. Hotel supply along the corridor
        is the immediate constraint for anyone arriving before dawn — see{" "}
        <Link href="/hotels" className="font-medium text-primary hover:underline">
          hotels and stays near Bhogapuram airport
        </Link>{" "}
        for what exists today. The land market is moving faster than the infrastructure,
        which is why our{" "}
        <Link href="/real-estate" className="font-medium text-primary hover:underline">
          Bhogapuram real estate guide
        </Link>{" "}
        treats the corridor as a five to seven year play rather than a ready-to-move suburb.
        And if you are flying in with a day to spare, the beaches, temples and hill stations
        in our guide to{" "}
        <Link href="/tourist-places" className="font-medium text-primary hover:underline">
          tourist places near Bhogapuram
        </Link>{" "}
        start about 20 km from the terminal.
      </>
    ),
  },
  faqTitle: "Bhogapuram airport news: frequently asked questions",
  faqDescription: "The dates, the code change and the switchover from INS Dega, answered in full.",
  cta: {
    title: "Following the Bhogapuram airport story?",
    description:
      "The airport guide keeps every verified specification in one place, and the blog goes deeper on flights, road access, property and travel across North Andhra.",
    primary: "Read the airport guide",
    secondary: "Browse all guides",
  },
};

const teCopy = {
  crumb: "వార్తలు",
  lastUpdatedLabel: "31 జులై 2026",
  newsItems: [
    {
      id: "inauguration",
      date: "2026-08-01",
      dateLabel: "1 ఆగస్టు 2026",
      category: "ప్రారంభం",
      headline:
        "Bhogapuramలో Alluri Sitarama Raju International Airportను ప్రారంభించిన ప్రధాని Narendra Modi",
      summary:
        "ప్రధాని Narendra Modi 1 ఆగస్టు 2026 శనివారం Bhogapuramలో Alluri Sitarama Raju International Airportను ప్రారంభించారు. ఉదయం 10:45కు చేరుకుని, సుమారు 11 గంటలకు టెర్మినల్‌ను పరిశీలించి, 11:30 సమయంలో విమానాశ్రయాన్ని ప్రారంభించారు. మధ్యాహ్నం 12:55 వరకు బహిరంగ సభ జరిగింది. అదే కార్యక్రమంలో ఆంధ్రప్రదేశ్ వ్యాప్తంగా ₹17,900 కోట్లకు పైగా విలువైన అభివృద్ధి ప్రాజెక్టులను జాతికి అంకితం చేశారు. ముఖ్యమంత్రి N. Chandrababu Naidu, ఉప ముఖ్యమంత్రి Pawan Kalyan, గవర్నర్ S. Abdul Nazeer, కేంద్ర పౌర విమానయాన మంత్రి K. Ram Mohan Naidu తదితరులు హాజరయ్యారు.",
      link: {
        label: "పూర్తి ప్రారంభోత్సవ గైడ్ చదవండి",
        href: "/blog/bhogapuram-airport-inauguration-pm-modi",
      },
    },
    {
      id: "dhimsa-rehearsal",
      date: "2026-07-31",
      dateLabel: "31 జులై 2026",
      category: "ప్రారంభం",
      headline: "ధింసా స్వాగతానికి 13,000 మందికి పైగా గిరిజన మహిళలు, విద్యార్థుల రిహార్సల్",
      summary:
        "ప్రారంభానికి ముందు రోజు Bhogapuramలో తుది ఏర్పాట్లు పూర్తయ్యాయి. ప్రధానమంత్రికి స్వాగతం పలికే సంప్రదాయ ధింసా నృత్యం కోసం సుమారు 13,000–13,500 మంది గిరిజన మహిళలు, విద్యార్థులు రిహార్సల్ చేశారు. ఇది కార్యక్రమానికి ప్రధాన ఆకర్షణ. విమానాశ్రయం Visakhapatnam నుంచి సుమారు 40–45 కి.మీ, NH-16లో రోడ్డు మార్గంలో దాదాపు గంట దూరంలో ఉంది. కార్యక్రమం రోజు ఎక్కువ మంది ఇదే మార్గం వాడతారు.",
      link: {
        label: "Visakhapatnam నుంచి విమానాశ్రయానికి ఎలా చేరాలి",
        href: "/blog/how-to-reach-bhogapuram-airport-from-visakhapatnam",
      },
    },
    {
      id: "vtz-code-transfer",
      date: "2026-07-30",
      dateLabel: "30 జులై 2026",
      category: "గెజిట్ నోటిఫికేషన్",
      headline: "గెజిట్ నోటిఫికేషన్: 17 ఆగస్టు అర్ధరాత్రి 12:01కు VTZ కోడ్ Bhogapuramకు",
      summary:
        "పౌర విమానయాన మంత్రిత్వ శాఖ గెజిట్ నోటిఫికేషన్ ప్రకారం VTZ IATA కోడ్ 17 ఆగస్టు 2026 ఆదివారం అర్ధరాత్రి 12:01కు INS Degaలోని Visakhapatnam సివిల్ ఎన్‌క్లేవ్ నుంచి కొత్త Bhogapuram విమానాశ్రయానికి మారుతుంది. ఆ క్షణం నుంచి టికెట్‌పై VTZ ఉంటే పాత విమానాశ్రయం కాదు, Bhogapuram అని అర్థం. ఆ తేదీ లేదా తర్వాత ప్రయాణించే వారు బయలుదేరే ముందు బుకింగ్‌లో విమానాశ్రయ చిరునామా చూడాలి.",
      link: {
        label: "VTZ కోడ్ మార్పు మీ టికెట్‌కు ఏం చెబుతుంది",
        href: "/blog/bhogapuram-airport-flights-vtz-code-shift",
      },
    },
    {
      id: "renaming",
      date: "2026-07-30",
      dateLabel: "30 జులై 2026",
      category: "గెజిట్ నోటిఫికేషన్",
      headline:
        "Bhogapuram గ్రీన్‌ఫీల్డ్ విమానాశ్రయానికి Alluri Sitarama Raju International Airportగా అధికారిక పేరు",
      summary:
        "పౌర విమానయాన మంత్రిత్వ శాఖ గెజిట్ నోటిఫికేషన్ ద్వారా Bhogapuram గ్రీన్‌ఫీల్డ్ విమానాశ్రయానికి ఆంధ్రప్రదేశ్ గిరిజన స్వాతంత్ర్య సమరయోధుడు Alluri Sitarama Raju పేరు పెట్టారు. సాధారణంగా ASR International Airport అని సంక్షిప్తంగా అంటారు. పాత వార్తల్లో Bhogapuram International Airport లేదా Bhogapuram Greenfield Airport అన్నా ఇదే విమానాశ్రయం.",
      link: {
        label: "Alluri Sitarama Raju ఎవరు?",
        href: "/blog/who-was-alluri-sitarama-raju",
      },
    },
    {
      id: "commercial-operations",
      date: "2026-07-28",
      dateLabel: "28 జులై 2026",
      category: "విమానాలు",
      headline:
        "17 ఆగస్టు నుంచి వాణిజ్య సేవలు; INS Dega సివిల్ ఎన్‌క్లేవ్‌లో షెడ్యూల్డ్ విమానాలకు ముగింపు",
      summary:
        "ప్రారంభోత్సవం జరిగిన రెండు వారాలకు పైగా తర్వాత, 17 ఆగస్టు 2026 ఆదివారం Bhogapuramలో వాణిజ్య విమాన సేవలు మొదలవుతాయని నిర్ధారించారు. అదే తేదీ నుంచి INS Degaలోని Visakhapatnam సివిల్ ఎన్‌క్లేవ్‌లో షెడ్యూల్డ్ వాణిజ్య సేవలు 30 ఏళ్లపాటు నిలుస్తాయి; నాన్-షెడ్యూల్డ్, చార్టర్, సైనిక కార్యకలాపాలు కొనసాగుతాయి. 17 ఆగస్టు లేదా ఆ తర్వాత విమానం ఉన్న ప్రయాణికులు ఎయిర్‌లైన్‌తో బయలుదేరే విమానాశ్రయాన్ని నిర్ధారించుకోవాలి.",
      link: {
        label: "పూర్తి ASR విమానాశ్రయ గైడ్ చదవండి",
        href: "/blog/asr-international-airport-complete-guide",
      },
    },
    {
      id: "land-prices",
      date: "2026-06",
      dateLabel: "2026 మధ్యకాలం",
      category: "రియల్ ఎస్టేట్",
      headline: "విమానాశ్రయ కారిడార్‌లో కీలక ప్రాంతాల భూమి ధరలు 20–30% పెరిగినట్లు నివేదికలు",
      summary:
        "ధ్రువీకరణ విమానం తర్వాత వచ్చిన మార్కెట్ నివేదికలు Bhogapuram విమానాశ్రయ కారిడార్‌లో కీలక ప్రాంతాల భూమి ధరలు 20–30% పెరిగాయని చెబుతున్నాయి; అంతకుముందు ఏడాదిలో సుమారు 12.5% పెరుగుదలకు ఇది అదనం. విమానాశ్రయం దగ్గర చదరపు గజం సుమారు ₹22,000, పక్కనే Denkadaలో ₹15,000గా కోట్ చేస్తున్నారు. ఇవి అధికారిక గణాంకాలు కాదు, రియల్టర్ అంచనాలు. ఏ నిర్ణయం తీసుకునే ముందూ ప్రస్తుత ధరలు, లేఅవుట్ అనుమతులు, టైటిళ్లు తనిఖీ చేయండి.",
      link: {
        label: "Bhogapuram భూమి, ప్లాట్ ధరల గైడ్",
        href: "/blog/bhogapuram-land-plot-prices-investment-guide",
      },
    },
    {
      id: "construction-complete",
      date: "2026",
      dateLabel: "2026",
      category: "మౌలిక వసతులు",
      headline: "2,203 ఎకరాల్లో 3,800 మీ రన్‌వే, 78,000 చ.మీ టెర్మినల్‌తో విమానాశ్రయం పూర్తి",
      summary:
        "GMR Visakhapatnam International Airport Limited (GVIAL) పబ్లిక్-ప్రైవేట్ భాగస్వామ్యంలో DBFOT పద్ధతిలో ₹5,640 కోట్లతో విమానాశ్రయాన్ని నిర్మించింది. 2,203 ఎకరాల్లో ఉన్న 3,800 మీ Code 4E రన్‌వే భారత్‌లోని పొడవైన రన్‌వేలలో ఒకటి; Boeing 777, Boeing 787 Dreamliner, Airbus A350, Airbus A330 విమానాలను నిర్వహించగలదు. 78,000 చ.మీ ఫేజ్ 1 టెర్మినల్ ఏడాదికి 60 లక్షల మందికి సరిపోతుంది. గాజు ముఖభాగం గంటకు 275 కి.మీ వరకు తుపాను గాలులను తట్టుకునేలా రూపొందించారు.",
      link: { label: "విమానాశ్రయ సాంకేతిక వివరాలు, సదుపాయాలు", href: "/airport" },
    },
  ],
  whatsNext: [
    {
      title: "కొత్త రూట్ల ప్రకటనలు",
      icon: PlaneTakeoffIcon,
      body:
        "17 ఆగస్టు 2026 తర్వాత VTZలో ఎయిర్‌లైన్లు ఎంత వేగంగా షెడ్యూల్‌లు పెంచుతాయనేది చూడాలి. నిర్ధారణ అయ్యే వరకు ఇక్కడ ఏ రూట్ లేదా ఎయిర్‌లైన్‌ను ప్రచురించం. ఊహాగానాలపై కాకుండా మీ ఎయిర్‌లైన్ షెడ్యూల్, బుకింగ్‌ను చూడండి.",
    },
    {
      title: "కార్గో కార్యకలాపాలు",
      icon: PackageIcon,
      body:
        "ఏడాదికి సుమారు 25,000 మెట్రిక్ టన్నుల సామర్థ్యంతో 5,000 చ.మీ కార్గో టెర్మినల్ ఈ ప్రాంతానికి నేరుగా ఎయిర్ ఫ్రైట్ సౌకర్యం తెస్తుంది. విమానాశ్రయ తక్షణ పరిధిలోని Pusapatirega, Pydibhimavaram ఫార్మా తయారీ కేంద్రాలకు ఇది అత్యంత కీలకం.",
    },
    {
      title: "ఏరోట్రోపాలిస్",
      icon: BuildingIcon,
      body:
        "విమానాశ్రయం చుట్టూ ఏవియేషన్ యూనివర్సిటీ, హాస్పిటాలిటీ అభివృద్ధి వంటి ప్రతిపాదనలతో ఏరోట్రోపాలిస్‌ను GMR సూచించింది. 2,203 ఎకరాల్లో సుమారు 500 ఎకరాలను భవిష్యత్ విస్తరణ కోసం ఉంచారు; మాస్టర్ ప్లాన్ పెరగడానికి ఇదే స్థలం ఇస్తుంది.",
    },
    {
      title: "ఫేజ్ 2, ఆ తర్వాత",
      icon: TrendingUpIcon,
      body:
        "ఫేజ్ 1లో ఏడాదికి 60 లక్షల మంది సామర్థ్యం ఉంది. ప్రచురించిన ప్రణాళిక ప్రకారం ఫేజ్ 2లో 1.2 కోట్లు, ఫేజ్ 3లో 1.8 కోట్లు, చివరకు ఏడాదికి 4 కోట్ల మందికి పైగా పెరుగుతుంది. నిర్ణీత క్యాలెండర్‌కు కాకుండా డిమాండ్‌కు అనుగుణంగా విస్తరిస్తారు.",
    },
  ],
  faqs: [
    {
      question: "Bhogapuram విమానాశ్రయం ఎప్పుడు ప్రారంభమైంది?",
      answer:
        "ప్రధాని Narendra Modi 1 ఆగస్టు 2026 శనివారం Bhogapuramలో Alluri Sitarama Raju International Airportను ప్రారంభించారు. షెడ్యూల్ ప్రకారం ప్రధాని ఉదయం 10:45కు చేరుకుని, 11 గంటల సమయంలో టెర్మినల్‌ను పరిశీలించి, సుమారు 11:30కు విమానాశ్రయాన్ని ప్రారంభించారు. మధ్యాహ్నం 12:55 వరకు బహిరంగ సభ జరిగింది. అదే రోజు ఆంధ్రప్రదేశ్‌లో ₹17,900 కోట్లకు పైగా విలువైన అభివృద్ధి ప్రాజెక్టులను జాతికి అంకితం చేశారు.",
    },
    {
      question: "Bhogapuram విమానాశ్రయంలో వాణిజ్య విమానాలు ఎప్పుడు మొదలవుతాయి?",
      answer:
        "ప్రారంభోత్సవం జరిగిన 16 రోజుల తర్వాత 17 ఆగస్టు 2026 ఆదివారం వాణిజ్య విమానాలు మొదలవుతాయి. కొత్త విమానాశ్రయానికి ఈ విరామం సాధారణమే: ప్రయాణికులు రాకముందు ట్రయల్స్, సిబ్బంది నియామకం, వ్యవస్థల తనిఖీలు పూర్తి చేసేందుకు సమయం ఇస్తుంది. 16 ఆగస్టు 2026 వరకు షెడ్యూల్డ్ విమానాలు INS Degaలోని Visakhapatnam సివిల్ ఎన్‌క్లేవ్ నుంచే నడుస్తాయి.",
    },
    {
      question: "ఇప్పుడు VTZ కోడ్ ఏ విమానాశ్రయానికి?",
      answer:
        "పౌర విమానయాన మంత్రిత్వ శాఖ గెజిట్ నోటిఫికేషన్ ప్రకారం VTZ IATA కోడ్ 17 ఆగస్టు 2026 ఆదివారం అర్ధరాత్రి 12:01కు INS Degaలోని Visakhapatnam సివిల్ ఎన్‌క్లేవ్ నుంచి Bhogapuram విమానాశ్రయానికి మారుతుంది. అంతకుముందు VTZ అంటే పాత విమానాశ్రయం; ఆ క్షణం నుంచి Visakhapatnam నగరానికి సుమారు 40–45 కి.మీ దూరంలోని Bhogapuram Alluri Sitarama Raju International Airport.",
    },
    {
      question: "INS Degaలోని పాత Visakhapatnam విమానాశ్రయానికి ఏమవుతుంది?",
      answer:
        "INS Degaలోని Visakhapatnam సివిల్ ఎన్‌క్లేవ్‌లో షెడ్యూల్డ్ వాణిజ్య సేవలు 17 ఆగస్టు 2026 నుంచి 30 ఏళ్లపాటు నిలుస్తాయి. నాన్-షెడ్యూల్డ్, చార్టర్ విమానాలు ఎన్‌క్లేవ్‌ను ఉపయోగించవచ్చు; INS Dega నౌకాదళ వైమానిక స్థావరంగా కొనసాగుతుంది. అంటే 16 ఆగస్టు 2026 తర్వాత తేదీకి షెడ్యూల్డ్ ఎయిర్‌లైన్ టికెట్ బుక్ చేస్తే మీరు Bhogapuram నుంచే ప్రయాణిస్తారు.",
    },
    {
      question: "దీనికి Alluri Sitarama Raju International Airport అని ఎందుకు పేరు పెట్టారు?",
      answer:
        "2026 జులైలో పౌర విమానయాన మంత్రిత్వ శాఖ గెజిట్ నోటిఫికేషన్ ద్వారా Bhogapuram గ్రీన్‌ఫీల్డ్ విమానాశ్రయానికి ఆంధ్రప్రదేశ్ గిరిజన స్వాతంత్ర్య సమరయోధుడు Alluri Sitarama Raju పేరు పెట్టారు. సాధారణంగా ASR International Airport అని సంక్షిప్తంగా అంటారు. పాత నివేదికలు, బుకింగ్ వ్యవస్థల్లో Bhogapuram International Airport లేదా Bhogapuram Greenfield Airport అని ఉండవచ్చు — అన్నీ ఇదే విమానాశ్రయాన్ని సూచిస్తాయి.",
    },
    {
      question: "కొత్త విమానాశ్రయం Visakhapatnam నుంచి ఎంత దూరం?",
      answer:
        "Bhogapuramలోని Alluri Sitarama Raju International Airport Visakhapatnam నగరం నుంచి సుమారు 40–45 కి.మీ; NH-16లో రోడ్డు మార్గంలో దాదాపు గంట. పాత INS Dega సివిల్ ఎన్‌క్లేవ్ నగరంలోనే ఉంది కాబట్టి మీరు అలవాటుపడిన దానికంటే ఎక్కువ ప్రయాణ సమయం ఉంచండి. Bhogapuramలో రైల్వే స్టేషన్ లేదు; Vizianagaram Junction, Nellimarla ఒక్కొక్కటి రోడ్డు మార్గంలో 20–30 నిమిషాల దూరంలో ఉన్నాయి.",
    },
    {
      question: "Bhogapuram విమానాశ్రయాన్ని ఎవరు నిర్మించి నిర్వహిస్తున్నారు?",
      answer:
        "GMR Group అనుబంధ సంస్థ GMR Visakhapatnam International Airport Limited (GVIAL) పబ్లిక్-ప్రైవేట్ భాగస్వామ్యంలో Design-Build-Finance-Operate-Transfer (DBFOT) పద్ధతిలో విమానాశ్రయాన్ని అభివృద్ధి చేసి నిర్వహిస్తోంది. ప్రాజెక్ట్ వ్యయం ₹5,640 కోట్లు; ప్రధాన ప్రాజెక్ట్ పరిధికి కొన్ని నివేదికలు సుమారు ₹4,700 కోట్లు చెబుతున్నాయి. 2014 రాష్ట్ర విభజన తర్వాత ఆంధ్రప్రదేశ్‌లో నిర్మించిన తొలి అంతర్జాతీయ విమానాశ్రయం ఇదే.",
    },
    {
      question: "Bhogapuram విమానాశ్రయం ఎంతమంది ప్రయాణికులను నిర్వహించగలదు?",
      answer:
        "78,000 చ.మీ ఇంటిగ్రేటెడ్ టెర్మినల్ ద్వారా ఫేజ్ 1లో ఏడాదికి 60 లక్షల మందిని నిర్వహించవచ్చు. పక్కనే ఏడాదికి సుమారు 25,000 మెట్రిక్ టన్నుల సామర్థ్యంతో 5,000 చ.మీ కార్గో టెర్మినల్ ఉంది. విస్తరణ ప్రణాళిక ప్రకారం ఫేజ్ 2లో 1.2 కోట్లు, ఫేజ్ 3లో 1.8 కోట్లు, చివరకు ఏడాదికి 4 కోట్ల మందికి పైగా సామర్థ్యం ఉంటుంది. ఈ వృద్ధికి సుమారు 500 ఎకరాలు కేటాయించారు.",
    },
  ],
  timelineRows: [
    { label: "ప్రారంభం", value: "1 ఆగస్టు 2026, Narendra Modi చేత" },
    { label: "జాతికి అంకితం చేసిన ప్రాజెక్టులు", value: "ఆంధ్రప్రదేశ్‌లో ₹17,900 కోట్లకు పైగా అభివృద్ధి ప్రాజెక్టులు" },
    { label: "వాణిజ్య విమానాలు ప్రారంభం", value: "17 ఆగస్టు 2026" },
    { label: "IATA కోడ్", value: "VTZ — 17 ఆగస్టు 2026 అర్ధరాత్రి 12:01కు INS Dega నుంచి బదిలీ" },
    {
      label: "పాత విమానాశ్రయం",
      value: "INS Degaలోని Visakhapatnam సివిల్ ఎన్‌క్లేవ్ — షెడ్యూల్డ్ వాణిజ్య సేవలు 30 ఏళ్లపాటు నిలిపివేత",
    },
    { label: "డెవలపర్ / ఆపరేటర్", value: "GMR Visakhapatnam International Airport Limited (GVIAL)" },
    { label: "ప్రాజెక్ట్ వ్యయం", value: "₹5,640 కోట్లు" },
    { label: "Visakhapatnam నుంచి దూరం", value: "సుమారు 40–45 కి.మీ; NH-16లో దాదాపు గంట" },
  ],
  header: {
    eyebrow: "వార్తలు & అప్‌డేట్‌లు",
    title: "Bhogapuram విమానాశ్రయ వార్తలు",
    description:
      "Bhogapuramలోని Alluri Sitarama Raju International Airport (ASR International Airport, IATA: VTZ)పై ధ్రువీకరించిన అప్‌డేట్‌లు — ప్రారంభోత్సవం, INS Dega నుంచి కోడ్ మార్పు, వాణిజ్య విమానాల ప్రారంభం, ప్రతి మార్పు ప్రయాణికులకు ఏం చెబుతుందో.",
    badges: [
      "ప్రారంభం: 1 ఆగస్టు 2026",
      "విమానాలు: 17 ఆగస్టు 2026 నుంచి",
      "IATA: VTZ",
      "ఆపరేటర్: GMR / GVIAL",
    ],
    lastUpdated: "చివరిగా నవీకరించినది",
    source:
      "పౌర విమానయాన మంత్రిత్వ శాఖ గెజిట్ నోటిఫికేషన్లు, జాతీయ పత్రికా కథనాలు ఆధారం.",
  },
  quickAnswerQuestion: "Bhogapuram విమానాశ్రయంపై తాజా సమాచారం ఏమిటి?",
  quickAnswer:
    "Bhogapuramలోని Alluri Sitarama Raju International Airport (ASR International Airport, IATA: VTZ)ను ప్రధాని Narendra Modi 1 ఆగస్టు 2026 శనివారం ప్రారంభించారు; అదే కార్యక్రమంలో ₹17,900 కోట్లకు పైగా ప్రాజెక్టులను జాతికి అంకితం చేశారు. 17 ఆగస్టు 2026 ఆదివారం వాణిజ్య విమానాలు మొదలవుతాయి. అదే రోజు అర్ధరాత్రి 12:01కు VTZ కోడ్ INS Degaలోని Visakhapatnam సివిల్ ఎన్‌క్లేవ్ నుంచి ఇక్కడికి మారుతుంది.",
  stats: [
    { value: "1 ఆగస్టు 2026", label: "ప్రారంభం", hint: "ప్రధాని Narendra Modi చేత" },
    {
      value: "17 ఆగస్టు 2026",
      label: "తొలి వాణిజ్య విమానాలు",
      hint: "షెడ్యూల్డ్ సేవలు ప్రారంభం",
    },
    { value: "అర్ధరాత్రి 12:01", label: "VTZ కోడ్ బదిలీ", hint: "17 ఆగస్టున INS Dega నుంచి" },
    { value: "₹5,640 కోట్లు", label: "ప్రాజెక్ట్ వ్యయం", hint: "GMR నిర్మాణం; DBFOT పద్ధతిలో PPP" },
  ],
  alert: {
    title: "ఈ నెల Visakhapatnamకు లేదా అక్కడి నుంచి విమాన ప్రయాణమా? ఏ విమానాశ్రయమో చూడండి.",
    body: (
      <>
        16 ఆగస్టు 2026 వరకు షెడ్యూల్డ్ విమానాలు Visakhapatnam నగరంలోని INS Dega సివిల్
        ఎన్‌క్లేవ్‌ను ఉపయోగిస్తాయి. 17 ఆగస్టు 2026 అర్ధరాత్రి 12:01 నుంచి VTZ అంటే నగరం నుంచి
        సుమారు 40–45 కి.మీ, NH-16లో దాదాపు గంట దూరంలోని Bhogapuram. మీ బుకింగ్‌లో ఉన్న
        విమానాశ్రయాన్ని నిర్ధారించి, డ్రైవ్ ప్రణాళికకు మా{" "}
        <Link href="/blog/how-to-reach-bhogapuram-airport-from-visakhapatnam">
          Visakhapatnam నుంచి Bhogapuram విమానాశ్రయానికి ఎలా చేరాలి
        </Link>{" "}
        గైడ్ చూడండి.
      </>
    ),
  },
  timeline: {
    eyebrow: "కాలక్రమం",
    title: "Bhogapuramలో ఇప్పటివరకు ఏం జరిగింది?",
    description:
      "రెండు గెజిట్ నోటిఫికేషన్లు, ఒక ప్రారంభోత్సవం, ఒక ఖచ్చితమైన మార్పు తేదీ. కింద ప్రతి అంశానికి తేదీ ఉంది; ఈ సైట్ కోసం నిర్వహించే ధ్రువీకరించిన ఫ్యాక్ట్ షీట్ ఆధారం. కొత్త నిర్ధారణలు వచ్చినప్పుడు అప్‌డేట్ చేస్తాం.",
    factsCaption: "Bhogapuram విమానాశ్రయం: ముఖ్యమైన తేదీలు",
  },
  coverage: {
    eyebrow: "లోతైన విశ్లేషణ",
    title: "మా సమగ్ర కథనాలు చదవండి",
    description:
      "పైన ప్రతి వార్తకు ఒక వివరణాత్మక గైడ్ ఉంది — ప్రారంభ షెడ్యూల్, విమానాలు–కోడ్ మార్పు, Visakhapatnam నుంచి రోడ్డు మార్గం, కారిడార్ భూమి ధరలపై విమానాశ్రయ ప్రభావం.",
    action: "అన్ని గైడ్‌లు చూడండి",
  },
  outlook: {
    eyebrow: "ముందున్నది",
    title: "Bhogapuramలో తర్వాత ఏం జరుగుతుంది?",
    description:
      "17 ఆగస్టు 2026 తర్వాత అసలు కథ కార్యకలాపాలదే: ఎయిర్‌లైన్లు ఎంత వేగంగా రూట్లు పెంచుతాయి, కార్గో పుంజుకుంటుందా, విమానాశ్రయం చుట్టూ హామీ ఇచ్చిన ఏరోట్రోపాలిస్‌లో ఎంత నిర్మాణం జరుగుతుంది.",
    body: (
      <>
        ప్రభావం టెర్మినల్‌ను దాటి చాలా దూరం వెళ్తుంది. తెల్లవారుజామున వచ్చే వారికి కారిడార్‌లో
        హోటల్ గదుల కొరత తక్షణ సమస్య — ప్రస్తుతం ఉన్న ఎంపికలకు{" "}
        <Link href="/hotels" className="font-medium text-primary hover:underline">
          Bhogapuram విమానాశ్రయం దగ్గర హోటళ్లు, స్టేలు
        </Link>{" "}
        చూడండి. మౌలిక వసతుల కంటే భూమి మార్కెట్ వేగంగా కదులుతోంది. అందుకే మా{" "}
        <Link href="/real-estate" className="font-medium text-primary hover:underline">
          Bhogapuram రియల్ ఎస్టేట్ గైడ్
        </Link>{" "}
        కారిడార్‌ను వెంటనే నివసించగల శివారు ప్రాంతంగా కాకుండా ఐదు నుంచి ఏడు సంవత్సరాల
        అవకాశంగా చూస్తుంది. ఒక రోజు ఖాళీతో విమానంలో వస్తే, మా{" "}
        <Link href="/tourist-places" className="font-medium text-primary hover:underline">
          Bhogapuram దగ్గర పర్యాటక ప్రదేశాల
        </Link>{" "}
        గైడ్‌లోని బీచ్‌లు, ఆలయాలు, హిల్ స్టేషన్లు టెర్మినల్ నుంచి సుమారు 20 కి.మీ వద్దే
        మొదలవుతాయి.
      </>
    ),
  },
  faqTitle: "Bhogapuram విమానాశ్రయ వార్తలు: తరచు అడిగే ప్రశ్నలు",
  faqDescription: "తేదీలు, కోడ్ మార్పు, INS Dega నుంచి సేవల బదిలీపై పూర్తి సమాధానాలు.",
  cta: {
    title: "Bhogapuram విమానాశ్రయ పరిణామాలను గమనిస్తున్నారా?",
    description:
      "విమానాశ్రయ గైడ్‌లో ధ్రువీకరించిన ప్రతి సాంకేతిక వివరమూ ఒకే చోట ఉంటుంది. విమానాలు, రోడ్డు మార్గం, ఆస్తులు, ఉత్తరాంధ్ర ప్రయాణంపై బ్లాగ్ మరింత లోతుగా వివరిస్తుంది.",
    primary: "విమానాశ్రయ గైడ్ చదవండి",
    secondary: "అన్ని గైడ్‌లు చూడండి",
  },
};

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

export default async function NewsPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const copy = pickCopy(locale, enCopy, teCopy);
  const posts = localizePosts(getFeaturedPosts(6), locale);
  const crumbs = [
    { name: dict.common.home, href: "/" },
    { name: copy.crumb, href: "/news" },
  ];

  return (
    <>
      <PageHeader
        eyebrow={copy.header.eyebrow}
        title={copy.header.title}
        description={copy.header.description}
        crumbs={crumbs}
        badges={copy.header.badges}
      >
        <p className="text-sm text-ink-foreground/70">
          {copy.header.lastUpdated}{" "}
          <time dateTime={LAST_UPDATED}>{copy.lastUpdatedLabel}</time> · {copy.header.source}
        </p>
      </PageHeader>

      <Section>
        <div className="container-page flex flex-col gap-10">
          <QuickAnswer question={copy.quickAnswerQuestion} label={dict.common.quickAnswer}>
            <p>{copy.quickAnswer}</p>
          </QuickAnswer>

          <StatGrid items={copy.stats} />

          <Alert>
            <CircleAlertIcon />
            <AlertTitle>{copy.alert.title}</AlertTitle>
            <AlertDescription>
              <p>{copy.alert.body}</p>
            </AlertDescription>
          </Alert>
        </div>
      </Section>

      <Section className="bg-muted/40" aria-labelledby="timeline">
        <div className="container-page flex flex-col gap-10">
          <SectionHeading
            eyebrow={copy.timeline.eyebrow}
            title={<span id="timeline">{copy.timeline.title}</span>}
            description={copy.timeline.description}
          />

          <ol className="timeline flex flex-col">
            {copy.newsItems.map((item) => (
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

          <KeyFacts caption={copy.timeline.factsCaption} rows={copy.timelineRows} />
        </div>
      </Section>

      <Section aria-labelledby="coverage">
        <div className="container-page">
          <SectionHeading
            eyebrow={copy.coverage.eyebrow}
            title={<span id="coverage">{copy.coverage.title}</span>}
            description={copy.coverage.description}
            action={{ label: copy.coverage.action, href: "/blog" }}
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
            eyebrow={copy.outlook.eyebrow}
            title={<span id="whats-next">{copy.outlook.title}</span>}
            description={copy.outlook.description}
          />

          <Stagger className="grid gap-5 sm:grid-cols-2">
            {copy.whatsNext.map((item) => {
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
            {copy.outlook.body}
          </p>
        </div>
      </Section>

      <Section className="bg-muted/40">
        <div className="container-page flex flex-col gap-16">
          <FaqSection
            items={copy.faqs}
            title={copy.faqTitle}
            description={copy.faqDescription}
            headingId="news-faq"
          />

          <LeadPanel enquiryType="news-tip" source="/news" />

          <CtaBand
            title={copy.cta.title}
            description={copy.cta.description}
            primary={{ label: copy.cta.primary, href: "/airport" }}
            secondary={{ label: copy.cta.secondary, href: "/blog" }}
          />
        </div>
      </Section>

      <JsonLd
        data={graph(
          breadcrumbSchema(crumbs),
          faqSchema(copy.faqs),
          itemListSchema(
            "Bhogapuram airport news timeline",
            copy.newsItems.map((item) => ({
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
