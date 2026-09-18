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
import { LeadPanel } from "@/components/lead-panel";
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
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { getAirportFactRows } from "@/lib/i18n/nav";
import { pickCopy } from "@/lib/i18n/pick";
import { airport, keywordsFor } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Bhogapuram Airport (VTZ): ASR Complete Travel Guide",
  description:
    "Alluri Sitarama Raju International Airport at Bhogapuram: IATA code VTZ, 3,800 m runway, terminal capacity, flights, hotels and routes from Vizag.",
  path: "/airport",
  keywords: keywordsFor("airport", "local", "travel"),
  absoluteTitle: true,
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

const enCopy = {
  crumb: "Airport",
  stats,
  capacityPhases,
  timeline,
  features,
  faqs,
  header: {
    eyebrow: "Alluri Sitarama Raju International Airport",
    title: "Bhogapuram Airport: the complete guide",
    description:
      "Everything about the Alluri Sitarama Raju International Airport (ASR International Airport, IATA: VTZ) at Bhogapuram, Vizianagaram district — how it was built, what it can handle, and what it changes for North Andhra.",
    badges: [
      "Inaugurated 1 August 2026",
      "Flights from 17 August 2026",
      "IATA: VTZ",
      "Vizianagaram district",
    ],
  },
  quickAnswerQuestion: "What is the Bhogapuram airport?",
  quickAnswer: (
    <p>
      The <strong>Alluri Sitarama Raju International Airport</strong> (ASR International
      Airport, IATA: <strong>VTZ</strong>) at Bhogapuram in Vizianagaram district is Andhra
      Pradesh&apos;s first international airport built after the 2014 state bifurcation. Prime
      Minister Narendra Modi inaugurated it on <strong>1 August 2026</strong>, and commercial
      flights began on <strong>17 August 2026</strong>. Built by GMR for about{" "}
      <strong>₹5,640 crore</strong>, it handles six million passengers a year.
    </p>
  ),
  overview: {
    eyebrow: "Overview",
    title: "Why this airport matters",
    description:
      "For seventy years, air travel in North Andhra ran through a civil enclave inside a naval air station. Bhogapuram ends that constraint.",
    body: (
      <>
        <p>
          Visakhapatnam&apos;s old airport was a civil enclave at INS Dega. It worked, but it
          was hemmed in by defence land and urban development, with effectively no room to
          lengthen the runway, build a larger terminal or add aircraft parking bays. Passenger
          growth had nowhere to go.
        </p>
        <p>
          Bhogapuram was the answer: a greenfield site of{" "}
          <strong className="text-foreground">2,203 acres</strong> about 40 to 45 km north-east
          of Visakhapatnam, with roughly 500 acres deliberately held back for future expansion.
          That headroom is the whole point. The airport opens with capacity for six million
          passengers a year and a master plan that scales past 40 million.
        </p>
        <p>
          The knock-on effects are already visible. Land along the{" "}
          <Link href="/real-estate">Bhogapuram airport corridor</Link> has re-rated sharply,
          hospitality operators are moving into the{" "}
          <Link href="/hotels">Bhimli and Rushikonda belt</Link>, and the{" "}
          <Link href="/tourist-places">Araku, Borra and Buddhist circuits</Link> gain an
          international gateway an hour away.
        </p>
      </>
    ),
    factsCaption: "Alluri Sitarama Raju International Airport — key facts",
  },
  infrastructure: {
    eyebrow: "Infrastructure",
    title: "What has actually been built",
    description:
      "The specifications that determine which aircraft can land here, and how many people can move through the terminal.",
  },
  history: {
    eyebrow: "Timeline",
    title: "How Bhogapuram airport came together",
  },
  capacity: {
    eyebrow: "Capacity roadmap",
    title: "How big can it get?",
    description:
      "The 2,203-acre site was sized so that each expansion phase is a build-out, not a rebuild.",
    phase: "Phase",
    capacity: "Capacity",
    scope: "Scope",
    alertTitle: "Cargo is the quiet story",
    alertBody: (
      <>
        The 5,000 sq m cargo terminal, sized at roughly 25,000 metric tonnes a year, gives
        North Andhra&apos;s seafood exporters and the pharmaceutical clusters at Pydibhimavaram
        and Pusapatirega a direct air freight route for the first time. Read more in our{" "}
        <Link href="/blog/bhogapuram-aerotropolis-jobs-economic-impact">
          aerotropolis and economic impact guide
        </Link>
        .
      </>
    ),
  },
  gettingThere: {
    eyebrow: "Getting there",
    title: "Where is Bhogapuram airport and how do you reach it?",
    description:
      "Short answer: about 40 to 45 km north-east of Visakhapatnam, roughly an hour by road on NH-16.",
    road: {
      title: "By road",
      description: "The default option",
      body:
        "NH-16 runs from Visakhapatnam through Madhurawada, Anandapuram and Tagarapuvalasa towards Bhogapuram. Taxis, app cabs and bus services operate on the corridor. Allow generous buffer time until traffic patterns settle.",
    },
    rail: {
      title: "By rail",
      description: "Nearest stations",
      body:
        "There is no railway station at Bhogapuram itself. Vizianagaram Junction (VZM) and Nellimarla are the closest, each a 20 to 30 minute drive from the airport.",
    },
    stay: {
      title: "Where to stay",
      description: "Before an early flight",
      body: (
        <>
          Bhogapuram itself still has thin hotel inventory. Bhimli is the closest town with
          real choice, with Rushikonda and Visakhapatnam city further along. See our{" "}
          <Link href="/hotels">guide to hotels and stays near the airport</Link>.
        </>
      ),
    },
    readNext: "Read next",
    transportGuide: "Full transport guide: distances, routes and travel times →",
  },
  faqTitle: "Bhogapuram airport: frequently asked questions",
  faqDescription:
    "Direct answers to what people most often ask about the Alluri Sitarama Raju International Airport.",
  cta: {
    title: "Bhogapuram is changing fast. Keep up with it.",
    description:
      "Airport milestones, land price movements, new hotels and travel guidance — all in one place.",
    primary: "Read the latest news",
    secondary: "Browse every guide",
  },
};

const teCopy = {
  crumb: "విమానాశ్రయం",
  stats: [
    { value: "₹5,640 కోట్లు", label: "ప్రాజెక్ట్ వ్యయం", hint: "PPP, DBFOT పద్ధతిలో" },
    { value: "3,800 మీ", label: "Code 4E రన్‌వే", hint: "భారత్‌లోని పొడవైన రన్‌వేలలో ఒకటి" },
    { value: "60 లక్షలు", label: "ఏడాదికి ప్రయాణికులు", hint: "ఫేజ్ 1 సామర్థ్యం" },
    { value: "2,203 ఎకరాలు", label: "మొత్తం స్థలం", hint: "విస్తరణ కోసం సుమారు 500 ఎకరాలు" },
  ],
  capacityPhases: [
    {
      phase: "ఫేజ్ 1 (ఇప్పుడు ప్రారంభం)",
      capacity: "ఏడాదికి 60 లక్షల మంది",
      detail: "78,000 చ.మీ ఇంటిగ్రేటెడ్ టెర్మినల్",
    },
    {
      phase: "ఫేజ్ 2",
      capacity: "ఏడాదికి 1.2 కోట్ల మంది",
      detail: "మాస్టర్ ప్లాన్ ప్రకారం టెర్మినల్ విస్తరణ",
    },
    {
      phase: "ఫేజ్ 3",
      capacity: "ఏడాదికి 1.8 కోట్ల మంది",
      detail: "ఎయిర్‌సైడ్, ల్యాండ్‌సైడ్‌లో మరింత నిర్మాణం",
    },
    {
      phase: "అంతిమ దశ",
      capacity: "ఏడాదికి 4 కోట్ల మందికి పైగా",
      detail: "పూర్తి మాస్టర్ ప్లాన్ అభివృద్ధి",
    },
  ],
  timeline: [
    {
      date: "27 జనవరి 2016",
      title: "స్థల అనుమతి మంజూరు",
      detail:
        "Bhogapuram గ్రీన్‌ఫీల్డ్ ప్రాజెక్టుకు కేంద్ర స్థల అనుమతి వచ్చింది. కొత్త విమానాశ్రయం ప్రారంభమైన తర్వాత Visakhapatnam సివిల్ ఎన్‌క్లేవ్‌లో షెడ్యూల్డ్ వాణిజ్య సేవలు నిలిపివేయాలనే షరతు దీనిలో ఉంది.",
    },
    {
      date: "2024 – 2026",
      title: "నిర్మాణ పనులు వేగం పుంజుకున్నాయి",
      detail:
        "GMR Visakhapatnam International Airport Limited (GVIAL) టెర్మినల్, 3,800 మీ రన్‌వే, ల్యాండ్‌సైడ్ మౌలిక వసతులను మొదటి లక్ష్య తేదీ కంటే ముందే పూర్తి చేసింది.",
    },
    {
      date: "జులై 2026",
      title: "పేరు మార్పు, ధ్రువీకరణ",
      detail:
        "పౌర విమానయాన మంత్రిత్వ శాఖ గెజిట్ నోటిఫికేషన్‌తో విమానాశ్రయానికి Alluri Sitarama Raju International Airportగా అధికారికంగా పేరు మార్చింది. ధ్రువీకరణ విమానం విజయవంతంగా దిగింది; కారిడార్‌లో భూమి ధరలు పెరిగాయి.",
    },
    {
      date: "1 ఆగస్టు 2026",
      title: "ప్రధాని Narendra Modi చేత ప్రారంభం",
      detail:
        "ముఖ్యమంత్రి N. Chandrababu Naidu, ఉప ముఖ్యమంత్రి Pawan Kalyan, గవర్నర్ S. Abdul Nazeer, కేంద్ర పౌర విమానయాన మంత్రి K. Ram Mohan Naidu సమక్షంలో ప్రధానమంత్రి విమానాశ్రయాన్ని ప్రారంభించి, ₹17,900 కోట్లకు పైగా విలువైన ప్రాజెక్టులను జాతికి అంకితం చేశారు.",
    },
    {
      date: "17 ఆగస్టు 2026",
      title: "వాణిజ్య విమానాలు ప్రారంభం",
      detail:
        "అర్ధరాత్రి 12:01 గంటలకు విమానాశ్రయం సేవల్లోకి వచ్చింది. VTZ IATA కోడ్ INS Degaలోని Visakhapatnam సివిల్ ఎన్‌క్లేవ్ నుంచి ఇక్కడికి మారింది; అక్కడ షెడ్యూల్డ్ వాణిజ్య సేవలు 30 ఏళ్లపాటు నిలిచిపోయాయి.",
    },
  ],
  features: [
    {
      Icon: BuildingIcon,
      title: "78,000 చ.మీ ప్రయాణికుల టెర్మినల్",
      body:
        "ప్రాంతీయ వారసత్వ రూపాల స్ఫూర్తితో ఫేజ్ 1 ఇంటిగ్రేటెడ్ టెర్మినల్‌ను రూపొందించారు. పాత Vizag టెర్మినల్‌లో ఎదురైన రద్దీ లేకుండా ఏడాదికి 60 లక్షల మంది ప్రయాణించేలా నిర్మించారు.",
    },
    {
      Icon: PlaneIcon,
      title: "3,800 మీ Code 4E రన్‌వే",
      body:
        "భారత్‌లోని పొడవైన రన్‌వేలలో ఇది ఒకటి. పూర్తి పొడవు సమాంతర ట్యాక్సీవే, CAT I ఇన్‌స్ట్రుమెంట్ ల్యాండింగ్ సిస్టమ్, ఆధునిక LED ఎయిర్‌ఫీల్డ్ లైటింగ్ ఉన్నాయి. Boeing 777, Boeing 787 Dreamliner, Airbus A350, Airbus A330 వంటి వైడ్‌బాడీ విమానాలు దిగగలవు.",
    },
    {
      Icon: PackageIcon,
      title: "5,000 చ.మీ కార్గో టెర్మినల్",
      body:
        "ఏడాదికి సుమారు 25,000 మెట్రిక్ టన్నుల ప్రత్యేక కార్గో సామర్థ్యం ఉంది. కోల్డ్-చైన్ సదుపాయం ఉత్తరాంధ్ర మత్స్య ఎగుమతిదారులకు, Pydibhimavaram–Pusapatirega ఫార్మా బెల్ట్‌కు కీలకం.",
    },
    {
      Icon: CpuIcon,
      title: "AI ఆధారిత కార్యకలాపాలు",
      body:
        "కృత్రిమ మేధతో పనిచేసే ఎయిర్‌పోర్ట్ ఆపరేషన్స్ కంట్రోల్ సెంటర్, బిల్డింగ్ ఇన్ఫర్మేషన్ మోడలింగ్, Airside 4.0 వ్యవస్థలు, బయోమెట్రిక్ ప్రయాణికుల ప్రాసెసింగ్, ఆటోమేటెడ్ బ్యాగేజ్ హ్యాండ్లింగ్ ఉన్నాయి.",
    },
    {
      Icon: ShieldCheckIcon,
      title: "తుపాన్లను తట్టుకునే నిర్మాణం",
      body:
        "విస్తారమైన గాజు ముఖభాగం గంటకు 275 కి.మీ వేగంతో వీచే గాలులను తట్టుకునేలా రూపొందించారు — తీవ్ర తుపాన్లు తరచూ వచ్చే ఈ తీరానికి ఇది తప్పనిసరి ప్రమాణం.",
    },
    {
      Icon: LeafIcon,
      title: "డిజైన్‌లోనే సుస్థిరత",
      body:
        "టెర్మినల్ జీవితకాల నిర్వహణ భారాన్ని తగ్గించేందుకు ఇంధన సామర్థ్యం గల హీటింగ్, వెంటిలేషన్, కూలింగ్‌తో పాటు ఇతర సుస్థిరత సదుపాయాలు ఉన్నాయి.",
    },
  ],
  faqs: [
    {
      question: "కొత్త Bhogapuram విమానాశ్రయం పేరు ఏమిటి?",
      answer:
        "Bhogapuramలోని విమానాశ్రయం అధికారిక పేరు Alluri Sitarama Raju International Airport. సంక్షిప్తంగా ASR International Airport అంటారు. తూర్పు కనుమల్లో రంప తిరుగుబాటుకు నాయకత్వం వహించిన గిరిజన స్వాతంత్ర్య సమరయోధుడు Alluri Sitarama Raju గౌరవార్థం 2026 జులైలో పౌర విమానయాన మంత్రిత్వ శాఖ గెజిట్ నోటిఫికేషన్ ద్వారా Bhogapuram Greenfield Airport పేరును మార్చారు.",
    },
    {
      question: "Bhogapuram విమానాశ్రయం ఎప్పుడు తెరిచింది?",
      answer:
        "ప్రధాని Narendra Modi 1 ఆగస్టు 2026 శనివారం Bhogapuramలోని Alluri Sitarama Raju International Airportను ప్రారంభించారు. దాదాపు రెండు వారాల తర్వాత 17 ఆగస్టు 2026 ఆదివారం షెడ్యూల్డ్ వాణిజ్య విమానాలు మొదలయ్యాయి. అదే రోజు అర్ధరాత్రి 12:01 గంటలకు విమానాశ్రయం అధికారికంగా సేవల్లోకి వచ్చింది.",
    },
    {
      question: "Bhogapuram విమానాశ్రయం IATA కోడ్ ఏమిటి?",
      answer:
        "IATA కోడ్ VTZ. ఇది గతంలో INS Degaలోని Visakhapatnam సివిల్ ఎన్‌క్లేవ్‌కు ఉండేది. 17 ఆగస్టు 2026 అర్ధరాత్రి 12:01 గంటల నుంచి Bhogapuramలోని Alluri Sitarama Raju International Airportకు బదిలీ అయింది. ఇప్పుడు ఎయిర్‌లైన్, బుకింగ్ వ్యవస్థల్లో VTZ అంటే కొత్త విమానాశ్రయమే.",
    },
    {
      question: "Bhogapuram విమానాశ్రయం సరిగ్గా ఎక్కడ ఉంది?",
      answer:
        "విమానాశ్రయం ఆంధ్రప్రదేశ్‌లోని Vizianagaram జిల్లా Bhogapuramలో, Visakhapatnamకు ఈశాన్యంగా తీరప్రాంతంలో ఉంది. Visakhapatnam నగరం నుంచి NH-16 మీదుగా సుమారు 40–45 కి.మీ, రోడ్డు మార్గంలో దాదాపు గంట ప్రయాణం. Bhogapuram పిన్ కోడ్ 535216.",
    },
    {
      question: "Bhogapuram విమానాశ్రయాన్ని ఎవరు నిర్మించి నిర్వహిస్తున్నారు?",
      answer:
        "GMR Group అనుబంధ సంస్థ GMR Visakhapatnam International Airport Limited (GVIAL) విమానాశ్రయాన్ని అభివృద్ధి చేసి నిర్వహిస్తోంది. సుమారు ₹5,640 కోట్ల వ్యయంతో పబ్లిక్-ప్రైవేట్ భాగస్వామ్యంలో Design, Build, Finance, Operate and Transfer (DBFOT) పద్ధతిలో నిర్మించారు.",
    },
    {
      question: "Bhogapuram విమానాశ్రయం రన్‌వే ఎంత పొడవు?",
      answer:
        "రన్‌వే పొడవు 3,800 మీటర్లు, రేటింగ్ Code 4E. ఇది భారత్‌లోని పొడవైన రన్‌వేలలో ఒకటి. పూర్తి పొడవు సమాంతర ట్యాక్సీవే, CAT I ఇన్‌స్ట్రుమెంట్ ల్యాండింగ్ సిస్టమ్, LED ఎయిర్‌ఫీల్డ్ లైటింగ్ ఉన్నాయి. Boeing 777, Boeing 787 Dreamliner, Airbus A350, Airbus A330 వంటి వైడ్‌బాడీ విమానాలను నిర్వహించగలదు.",
    },
    {
      question: "పాత Visakhapatnam విమానాశ్రయానికి ఏమైంది?",
      answer:
        "INS Degaలోని Visakhapatnam సివిల్ ఎన్‌క్లేవ్‌లో షెడ్యూల్డ్ వాణిజ్య విమానాలు 17 ఆగస్టు 2026 నుంచి నిలిచిపోయాయి; Bhogapuram స్థల అనుమతి షరతు ప్రకారం 30 ఏళ్లపాటు అక్కడ ఆ సేవలు ఉండవు. INS Dega నౌకాదళ వైమానిక స్థావరంగా కొనసాగుతుంది. చార్టర్ వంటి నాన్-షెడ్యూల్డ్ విమానాలు సివిల్ ఎన్‌క్లేవ్‌ను ఉపయోగించవచ్చు.",
    },
    {
      question: "Bhogapuram విమానాశ్రయం ఎంతమంది ప్రయాణికులను నిర్వహించగలదు?",
      answer:
        "78,000 చ.మీ ఇంటిగ్రేటెడ్ టెర్మినల్ ద్వారా ఫేజ్ 1లో ఏడాదికి 60 లక్షల మందిని నిర్వహించవచ్చు. మాస్టర్ ప్లాన్ ప్రకారం ఫేజ్ 2లో 1.2 కోట్లు, ఫేజ్ 3లో 1.8 కోట్లకు సామర్థ్యం పెరుగుతుంది. 2,203 ఎకరాల స్థలంలో అంతిమ సామర్థ్యం ఏడాదికి 4 కోట్ల మందికి పైగా ఉంటుంది.",
    },
    {
      question: "Bhogapuram విమానాశ్రయం అంతర్జాతీయ విమానాశ్రయమేనా?",
      answer:
        "అవును. Alluri Sitarama Raju International Airport పూర్తి స్థాయి అంతర్జాతీయ విమానాశ్రయం. 2014 రాష్ట్ర విభజన తర్వాత ఆంధ్రప్రదేశ్‌లో నిర్మించిన తొలి అంతర్జాతీయ విమానాశ్రయం ఇదే. 3,800 మీ Code 4E రన్‌వే, వైడ్‌బాడీ సామర్థ్యం ఉత్తరాంధ్ర నుంచి సుదూర అంతర్జాతీయ సేవలకు అనువుగా ఉన్నాయి.",
    },
    {
      question: "Visakhapatnam నుంచి Bhogapuram విమానాశ్రయానికి ఎలా వెళ్లాలి?",
      answer:
        "విమానాశ్రయం Visakhapatnam నగరం నుంచి సుమారు 40–45 కి.మీ; Madhurawada, Anandapuram, Bheemunipatnam బెల్ట్ మీదుగా NH-16లో దాదాపు గంట ప్రయాణం. ట్యాక్సీలు, యాప్ క్యాబ్‌లు, బస్సులు అందుబాటులో ఉన్నాయి. Bhogapuramలో రైల్వే స్టేషన్ లేదు; Vizianagaram Junction, Nellimarla సమీప స్టేషన్లు. అక్కడి నుంచి కారులో 20–30 నిమిషాలు పడుతుంది.",
    },
  ],
  header: {
    eyebrow: "Alluri Sitarama Raju International Airport",
    title: "Bhogapuram విమానాశ్రయం: పూర్తి గైడ్",
    description:
      "Vizianagaram జిల్లా Bhogapuramలోని Alluri Sitarama Raju International Airport (ASR International Airport, IATA: VTZ) ఎలా నిర్మించారు, దాని సామర్థ్యం ఎంత, ఉత్తరాంధ్రకు అది తెచ్చే మార్పులేమిటి — పూర్తి వివరాలు.",
    badges: [
      "ప్రారంభం: 1 ఆగస్టు 2026",
      "విమానాలు: 17 ఆగస్టు 2026 నుంచి",
      "IATA: VTZ",
      "Vizianagaram జిల్లా",
    ],
  },
  quickAnswerQuestion: "Bhogapuram విమానాశ్రయం అంటే ఏమిటి?",
  quickAnswer: (
    <p>
      Vizianagaram జిల్లా Bhogapuramలోని{" "}
      <strong>Alluri Sitarama Raju International Airport</strong> (ASR International Airport,
      IATA: <strong>VTZ</strong>) 2014 రాష్ట్ర విభజన తర్వాత ఆంధ్రప్రదేశ్‌లో నిర్మించిన తొలి
      అంతర్జాతీయ విమానాశ్రయం. ప్రధాని Narendra Modi దీనిని{" "}
      <strong>1 ఆగస్టు 2026</strong>న ప్రారంభించారు; వాణిజ్య విమానాలు{" "}
      <strong>17 ఆగస్టు 2026</strong>న మొదలయ్యాయి. GMR సుమారు{" "}
      <strong>₹5,640 కోట్లతో</strong> నిర్మించిన ఈ విమానాశ్రయం ఏడాదికి 60 లక్షల మంది
      ప్రయాణికులను నిర్వహించగలదు.
    </p>
  ),
  overview: {
    eyebrow: "అవలోకనం",
    title: "ఈ విమానాశ్రయం ఎందుకు కీలకం",
    description:
      "డెబ్బై ఏళ్లుగా ఉత్తరాంధ్ర విమాన ప్రయాణం నౌకాదళ వైమానిక స్థావరంలోని సివిల్ ఎన్‌క్లేవ్ మీద ఆధారపడింది. ఆ పరిమితికి Bhogapuram ముగింపు పలికింది.",
    body: (
      <>
        <p>
          Visakhapatnam పాత విమానాశ్రయం INS Degaలోని సివిల్ ఎన్‌క్లేవ్. అది సేవలందించినా,
          రక్షణ భూములు, నగర విస్తరణ మధ్య చిక్కుకుపోయింది. రన్‌వే పొడిగించడానికి, పెద్ద టెర్మినల్
          కట్టడానికి లేదా విమానాల పార్కింగ్ బేలు పెంచడానికి స్థలం లేదు. పెరుగుతున్న ప్రయాణికుల
          అవసరాలను తీర్చడం కష్టమైంది.
        </p>
        <p>
          దీనికి పరిష్కారమే Bhogapuram: Visakhapatnamకు ఈశాన్యంగా 40–45 కి.మీ దూరంలో{" "}
          <strong className="text-foreground">2,203 ఎకరాల</strong> గ్రీన్‌ఫీల్డ్ స్థలం.
          భవిష్యత్ విస్తరణ కోసం సుమారు 500 ఎకరాలను ఉంచారు. అదే దీని ప్రధాన బలం. ప్రారంభంలో
          ఏడాదికి 60 లక్షల మంది సామర్థ్యంతో మొదలై, మాస్టర్ ప్లాన్ ప్రకారం 4 కోట్ల మందికి పైగా
          విస్తరించవచ్చు.
        </p>
        <p>
          దీని ప్రభావం ఇప్పటికే కనిపిస్తోంది.{" "}
          <Link href="/real-estate">Bhogapuram విమానాశ్రయ కారిడార్</Link>లో భూమి ధరలు
          వేగంగా పెరిగాయి; హాస్పిటాలిటీ సంస్థలు{" "}
          <Link href="/hotels">Bhimli, Rushikonda బెల్ట్</Link>కు వస్తున్నాయి;{" "}
          <Link href="/tourist-places">Araku, Borra, బౌద్ధ పర్యాటక సర్క్యూట్‌లకు</Link>{" "}
          గంట దూరంలోనే అంతర్జాతీయ గేట్‌వే అందుబాటులోకి వచ్చింది.
        </p>
      </>
    ),
    factsCaption: "Alluri Sitarama Raju International Airport — ముఖ్య వివరాలు",
  },
  infrastructure: {
    eyebrow: "మౌలిక వసతులు",
    title: "నిజంగా ఏం నిర్మించారు",
    description:
      "ఏ విమానాలు దిగగలవు, టెర్మినల్ ద్వారా ఎంతమంది ప్రయాణించగలరు అనేది నిర్ణయించే సాంకేతిక వివరాలు.",
  },
  history: {
    eyebrow: "కాలక్రమం",
    title: "Bhogapuram విమానాశ్రయం రూపుదిద్దుకున్న తీరు",
  },
  capacity: {
    eyebrow: "సామర్థ్య ప్రణాళిక",
    title: "ఇది ఎంత పెద్దదవుతుంది?",
    description:
      "ప్రతి దశలో పాతది కూల్చి మళ్లీ కట్టాల్సిన అవసరం లేకుండా విస్తరించేందుకు 2,203 ఎకరాల స్థలాన్ని ఎంపిక చేశారు.",
    phase: "దశ",
    capacity: "సామర్థ్యం",
    scope: "పరిధి",
    alertTitle: "కార్గోలోనూ పెద్ద అవకాశం",
    alertBody: (
      <>
        ఏడాదికి సుమారు 25,000 మెట్రిక్ టన్నుల సామర్థ్యంతో ఉన్న 5,000 చ.మీ కార్గో టెర్మినల్
        ఉత్తరాంధ్ర మత్స్య ఎగుమతిదారులకు, Pydibhimavaram–Pusapatirega ఫార్మా క్లస్టర్లకు
        తొలిసారి నేరుగా ఎయిర్ ఫ్రైట్ మార్గం ఇస్తోంది. మరిన్ని వివరాలకు మా{" "}
        <Link href="/blog/bhogapuram-aerotropolis-jobs-economic-impact">
          ఏరోట్రోపాలిస్, ఆర్థిక ప్రభావం గైడ్
        </Link>{" "}
        చదవండి.
      </>
    ),
  },
  gettingThere: {
    eyebrow: "ఎలా చేరాలి",
    title: "Bhogapuram విమానాశ్రయం ఎక్కడ ఉంది, ఎలా వెళ్లాలి?",
    description:
      "సంక్షిప్తంగా: Visakhapatnamకు ఈశాన్యంగా 40–45 కి.మీ; NH-16లో రోడ్డు మార్గంలో దాదాపు గంట.",
    road: {
      title: "రోడ్డు మార్గంలో",
      description: "ఎక్కువ మంది ఎంచుకునే మార్గం",
      body:
        "NH-16 Visakhapatnam నుంచి Madhurawada, Anandapuram, Tagarapuvalasa మీదుగా Bhogapuramకు వెళ్తుంది. ఈ కారిడార్‌లో ట్యాక్సీలు, యాప్ క్యాబ్‌లు, బస్సులు నడుస్తాయి. ట్రాఫిక్ తీరు స్థిరపడే వరకు అదనపు సమయం ఉంచుకోండి.",
    },
    rail: {
      title: "రైలు మార్గంలో",
      description: "సమీప స్టేషన్లు",
      body:
        "Bhogapuramలో రైల్వే స్టేషన్ లేదు. Vizianagaram Junction (VZM), Nellimarla సమీప స్టేషన్లు; ఒక్కోటి విమానాశ్రయం నుంచి కారులో 20–30 నిమిషాల దూరంలో ఉన్నాయి.",
    },
    stay: {
      title: "ఎక్కడ ఉండాలి",
      description: "ఉదయం తొందరగా విమానం ఉంటే",
      body: (
        <>
          Bhogapuramలో హోటళ్ల సంఖ్య ఇప్పటికీ తక్కువ. సరైన ఎంపికలు ఉన్న సమీప పట్టణం Bhimli;
          ఆ తర్వాత Rushikonda, Visakhapatnam నగరం. మా{" "}
          <Link href="/hotels">విమానాశ్రయం దగ్గర హోటళ్లు, స్టేల గైడ్</Link> చూడండి.
        </>
      ),
    },
    readNext: "తర్వాత చదవండి",
    transportGuide: "పూర్తి రవాణా గైడ్: దూరాలు, మార్గాలు, ప్రయాణ సమయాలు →",
  },
  faqTitle: "Bhogapuram విమానాశ్రయం: తరచు అడిగే ప్రశ్నలు",
  faqDescription:
    "Alluri Sitarama Raju International Airport గురించి ఎక్కువగా అడిగే ప్రశ్నలకు నేరుగా సమాధానాలు.",
  cta: {
    title: "Bhogapuram వేగంగా మారుతోంది. అప్‌డేట్‌గా ఉండండి.",
    description:
      "విమానాశ్రయ మైలురాళ్లు, భూమి ధరల కదలికలు, కొత్త హోటళ్లు, ప్రయాణ సమాచారం — అన్నీ ఒకే చోట.",
    primary: "తాజా వార్తలు చదవండి",
    secondary: "అన్ని గైడ్‌లు చూడండి",
  },
};

export default async function AirportPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const copy = pickCopy(locale, enCopy, teCopy);
  const airportFactRows = getAirportFactRows(dict);
  const crumbs = [
    { name: dict.common.home, href: "/" },
    { name: copy.crumb, href: "/airport" },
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
        <Countdown />
      </PageHeader>

      <Section className="pb-0">
        <div className="container-page flex flex-col gap-10">
          <QuickAnswer question={copy.quickAnswerQuestion} label={dict.common.quickAnswer}>
            {copy.quickAnswer}
          </QuickAnswer>

          <StatGrid items={copy.stats} />
        </div>
      </Section>

      <Section>
        <div className="container-page grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-start">
          <div className="flex flex-col gap-5 lg:sticky lg:top-24">
            <SectionHeading
              eyebrow={copy.overview.eyebrow}
              title={copy.overview.title}
              description={copy.overview.description}
            />
            <div className="flex flex-col gap-4 text-[1.02rem] leading-relaxed text-muted-foreground">
              {copy.overview.body}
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
            caption={copy.overview.factsCaption}
            rows={airportFactRows}
          />
        </div>
      </Section>

      <Section className="bg-muted/40">
        <div className="container-page">
          <SectionHeading
            eyebrow={copy.infrastructure.eyebrow}
            title={copy.infrastructure.title}
            description={copy.infrastructure.description}
          />
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {copy.features.map(({ Icon, title, body }) => (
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
              eyebrow={copy.history.eyebrow}
              title={copy.history.title}
              as="h2"
            />
            <ol className="flex flex-col gap-0">
              {copy.timeline.map((entry, index) => (
                <li key={entry.date} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span className="mt-1.5 size-3 shrink-0 rounded-full border-2 border-gold bg-background" />
                    {index < copy.timeline.length - 1 ? (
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
              eyebrow={copy.capacity.eyebrow}
              title={copy.capacity.title}
              as="h2"
              description={copy.capacity.description}
            />
            <div className="overflow-hidden rounded-2xl border bg-card">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-primary text-primary-foreground">
                  <tr>
                    <th className="px-5 py-3 font-semibold">{copy.capacity.phase}</th>
                    <th className="px-5 py-3 font-semibold">{copy.capacity.capacity}</th>
                    <th className="hidden px-5 py-3 font-semibold sm:table-cell">
                      {copy.capacity.scope}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {copy.capacityPhases.map((row, index) => (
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
              <AlertTitle>{copy.capacity.alertTitle}</AlertTitle>
              <AlertDescription>{copy.capacity.alertBody}</AlertDescription>
            </Alert>
          </div>
        </div>
      </Section>

      <Section className="bg-muted/40">
        <div className="container-page">
          <SectionHeading
            eyebrow={copy.gettingThere.eyebrow}
            title={copy.gettingThere.title}
            description={copy.gettingThere.description}
          />
          <Stagger className="grid gap-5 md:grid-cols-3">
            <Card>
              <CardHeader>
                <div className="mb-1 grid size-10 place-items-center rounded-xl bg-sea/15 text-sea">
                  <MapPinIcon className="size-5" />
                </div>
                <CardTitle className="text-base">{copy.gettingThere.road.title}</CardTitle>
                <CardDescription>{copy.gettingThere.road.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {copy.gettingThere.road.body}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="mb-1 grid size-10 place-items-center rounded-xl bg-sea/15 text-sea">
                  <PlaneIcon className="size-5" />
                </div>
                <CardTitle className="text-base">{copy.gettingThere.rail.title}</CardTitle>
                <CardDescription>{copy.gettingThere.rail.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {copy.gettingThere.rail.body}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="mb-1 grid size-10 place-items-center rounded-xl bg-sea/15 text-sea">
                  <BuildingIcon className="size-5" />
                </div>
                <CardTitle className="text-base">{copy.gettingThere.stay.title}</CardTitle>
                <CardDescription>{copy.gettingThere.stay.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {copy.gettingThere.stay.body}
                </p>
              </CardContent>
            </Card>
          </Stagger>

          <div className="mt-8 flex flex-wrap gap-2">
            <Badge variant="secondary">{copy.gettingThere.readNext}</Badge>
            <Link
              href="/blog/how-to-reach-bhogapuram-airport-from-visakhapatnam"
              className="text-sm font-medium text-primary hover:underline"
            >
              {copy.gettingThere.transportGuide}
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
            items={copy.faqs}
            title={copy.faqTitle}
            description={copy.faqDescription}
          />

          <Separator className="my-14" />

          <LeadPanel enquiryType="general" source="/airport" className="mb-10" />

          <CtaBand
            title={copy.cta.title}
            description={copy.cta.description}
            primary={{ label: copy.cta.primary, href: "/news" }}
            secondary={{ label: copy.cta.secondary, href: "/blog" }}
          />
        </div>
      </Section>

      <JsonLd
        data={graph(
          airportSchema(),
          inaugurationEventSchema(),
          breadcrumbSchema(crumbs),
          faqSchema(copy.faqs),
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
