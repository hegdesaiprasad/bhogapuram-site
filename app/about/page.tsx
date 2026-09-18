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

import { CtaBand, QuickAnswer, Section, SectionHeading, StatGrid } from "@/components/content-blocks";
import { Stagger } from "@/components/motion/reveal";
import { JsonLd } from "@/components/json-ld";
import { LeadPanel } from "@/components/lead-panel";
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
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { pickCopy } from "@/lib/i18n/pick";
import { keywordsFor, siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "About Bhogaapuram.com — Who We Are & How We Work",
  description:
    "Bhogaapuram.com is an independent portal covering Bhogapuram, ASR International Airport, real estate, hotels and travel across North Andhra. Our sources and editorial standards.",
  path: "/about",
  keywords: keywordsFor("local", "airport"),
});

const enCopy = {
  sections: [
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
  ],

  standards: [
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
  ],

  stats: [
    { value: "4", label: "core coverage areas", hint: "Airport, property, stays, travel" },
    { value: "3", label: "districts covered", hint: "Visakhapatnam, Vizianagaram, Srikakulam" },
    { value: "40", label: "questions answered", hint: "On the FAQ page alone" },
    { value: "2026", label: "the year it all changes", hint: "Airport opened 1 August 2026" },
  ],
  page: {
    crumb: "About",
    eyebrow: "About us",
    title: "About Bhogaapuram.com",
    description:
      "An independent information portal covering Bhogapuram, Alluri Sitarama Raju International Airport, and the property, hotel and travel landscape across North Andhra.",
    badges: ["Independent", "Sourced & dated", "North Andhra focus"],
    quickQuestion: "What is Bhogaapuram.com?",
    quickAnswer:
      "Bhogaapuram.com is an independent information portal about Bhogapuram in Vizianagaram district, Andhra Pradesh, and Alluri Sitarama Raju International Airport (ASR International Airport, IATA: VTZ). It covers airport news and flight changes, land and property prices, hotels and stays, and tourist places across North Andhra — Visakhapatnam, Vizianagaram and Srikakulam. It is not affiliated with GMR, the Airports Authority of India, or any government body.",
    coverageTitle: "What does this site cover?",
    coverage: {
      start: "Four things, in depth. First, the airport itself: what",
      airportLink: "Alluri Sitarama Raju International Airport",
      afterAirport:
        "actually is, when flights start, and what happens to the old Visakhapatnam civil enclave at INS Dega. Second,",
      propertyLink: "property",
      afterProperty:
        "— what land costs along the airport corridor, which approvals matter, and where the risk sits. Third,",
      stayLink: "where to stay",
      afterStay:
        ", which in a semi-rural mandal is a more interesting question than it sounds. Fourth,",
      seeLink: "what to see",
      afterSee:
        "once you land, from Bhimli beach to Borra Caves and Araku Valley.",
    },
    audience:
      "The audience is deliberately mixed: travellers working out which airport their ticket is for, home buyers and NRIs weighing a plot, hotel and homestay owners trying to be found, and people who simply live in Vizianagaram and Visakhapatnam districts and want to know what is being built next door.",
    siteMapEyebrow: "Site map",
    siteMapTitle: "What will you find here?",
    siteMapDescription:
      "Eight sections, each written to be read on its own. Start wherever your question is.",
    standardsEyebrow: "Editorial standards",
    standardsTitle: "How do we source and check our facts?",
    standardsDescription:
      "A page about a brand-new airport and a fast-moving land market is only useful if you can tell where the numbers came from. Here is how we work.",
    affiliationTitle: "Are we affiliated with GMR, AAI or the government?",
    affiliationAlert: "No. Bhogaapuram.com is independently owned and operated.",
    affiliationBody:
      "This site is not affiliated with, endorsed by, or speaking for GMR Visakhapatnam International Airport Limited (GVIAL), GMR Airports, the Airports Authority of India, the Ministry of Civil Aviation, the Government of Andhra Pradesh or any of its agencies. For official announcements — flight schedules, tariffs, tenders, notifications — always go to the operator or the relevant authority. Where we describe their decisions, we are reporting on them, not for them.",
    linksBodyStart:
      "We also link out to booking sites, developers and property listings for your convenience. Those links are not endorsements, and we do not verify the offers behind them. Our",
    privacyLink: "privacy policy",
    linksBodyEnd: "explains how outbound links and analytics are handled.",
    whyTitle: "Why does this site exist?",
    whyBody1:
      "Because North Andhra is changing faster than the information about it. In the space of a fortnight in August 2026, a region that had one civil enclave inside a naval air station got a ₹5,640 crore international airport with a 3,800 m runway, and the airport code VTZ moved 45 km up the coast. Land prices in a handful of villages moved 20 to 30 per cent. Meanwhile the practical questions — which airport is my flight from, how long is the drive from Vizag, is this layout approved, where can I sleep before a 6 am departure — were scattered across news clippings, WhatsApp forwards and broker brochures.",
    whyBody2:
      "This site consolidates that into one place, in plain English, with the source and the date attached. If a fact is uncertain, we say it is uncertain. If a price is a broker estimate, we call it a broker estimate. That is the whole editorial idea.",
    correctionTitle: "How do I suggest a correction?",
    correctionStart: "Use the",
    contactLink: "contact page",
    correctionMiddle: "or write to",
    correctionEnd:
      ". Tell us the page, the line and what it should say — a link to a source helps most of all. Corrections that change a fact are made on the page itself, with the updated date, rather than tucked away.",
    correctionBody2Start:
      "The same address works for news tips, for hotel and homestay owners who want to be listed, and for property developers with a project in the Bhogapuram, Denkada or Tagarapuvalasa corridor. If you are looking for answers rather than sending them, the",
    faqLink: "FAQ page",
    correctionBody2End: "is the fastest place to start.",
    ctaTitle: "Have something to tell us?",
    ctaDescription:
      "Corrections, news tips, listing enquiries and advertising — all of it comes through one form, and we read every message.",
    ctaPrimary: "Contact us",
    ctaSecondary: "Browse the FAQ",
  },
};

const teCopy: typeof enCopy = {
  sections: [
    {
      title: "ASR అంతర్జాతీయ విమానాశ్రయం",
      href: "/airport",
      icon: PlaneTakeoffIcon,
      description:
        "Alluri Sitarama Raju International Airport (IATA: VTZ)పై పూర్తి గైడ్ — రన్‌వే, టెర్మినల్ వివరాలు, సామర్థ్య దశలు, GMR కన్సెషన్, 17 ఆగస్టు 2026 నుంచి ప్రయాణికులకు మారే అంశాలు.",
    },
    {
      title: "రియల్ ఎస్టేట్ & భూమి ధరలు",
      href: "/real-estate",
      icon: TrendingUpIcon,
      description:
        "Bhogapuram, Denkada, Tagarapuvalasa, Anandapuram కారిడార్లలో ప్లాట్, ఫ్లాట్ ధరలు, VMRDA మరియు RERA తనిఖీలు, ఇప్పటికే ధరల్లో ప్రతిబింబించిన అంశాలపై నిజాయితీగల విశ్లేషణ.",
    },
    {
      title: "హోటళ్లు & బస",
      href: "/hotels",
      icon: BedDoubleIcon,
      description:
        "విమానాశ్రయం దగ్గర నిజంగా ఎక్కడ బస చేయాలి — Bhimli, Rushikonda, Vizianagaram పట్టణం, Visakhapatnam నగరం — తెల్లవారుజాము విమానాలు, విమానాశ్రయ బదిలీలపై సూచనలు.",
    },
    {
      title: "పర్యాటక ప్రదేశాలు",
      href: "/tourist-places",
      icon: MapPinnedIcon,
      description:
        "బొర్రా గుహలు, అరకు లోయ, సింహాచలం, రామనారాయణం, శ్రీకూర్మం, అరసవల్లి, Bhimli నుంచి బారువా వరకు బీచ్‌లు — విమానాశ్రయ కారిడార్ నుంచి దూరాలతో.",
    },
    {
      title: "వార్తలు",
      href: "/news",
      icon: NewspaperIcon,
      description:
        "విమానాశ్రయ మైలురాళ్లు, విమానాలు మరియు రూట్ల ప్రకటనలు, మౌలిక సదుపాయాల నిర్ణయాలు, భూమి ధరల కదలికలు వెలువడిన వెంటనే.",
    },
    {
      title: "గైడ్‌లు & విశ్లేషణ",
      href: "/blog",
      icon: BookOpenIcon,
      description:
        "వివరణాత్మక గైడ్‌లు: ప్రారంభోత్సవం, VTZ కోడ్ మార్పు, విమానాశ్రయానికి చేరే విధానం, ప్లాట్ కొనేముందు చట్టపరమైన చెక్‌లిస్ట్, ఏరోట్రోపాలిస్ ఉద్యోగాల కథనం.",
    },
    {
      title: "తరచు అడిగే ప్రశ్నలు",
      href: "/faq",
      icon: CircleHelpIcon,
      description:
        "Bhogapuram గురించి ప్రజలు నిజంగా అడిగే ప్రశ్నలకు నలభై సంక్షిప్త, స్వతంత్ర సమాధానాలు — విమానాశ్రయం, విమానాలు, హోటళ్లు, భూమి, ప్రాంతం.",
    },
    {
      title: "సంప్రదింపు & లిస్టింగ్‌లు",
      href: "/contact",
      icon: PencilLineIcon,
      description:
        "సవరణ పంపండి, వార్తా సూచన ఇవ్వండి లేదా సైట్‌లో ఆస్తి, హోటల్ లేదా హోమ్‌స్టేను జాబితా చేయడం గురించి అడగండి.",
    },
  ],
  standards: [
    {
      icon: ShieldCheckIcon,
      title: "మా విమానాశ్రయ వివరాలు ఎక్కడి నుంచి వస్తాయి",
      body: "అధికారిక పేరు, IATA కోడ్ బదిలీ, ప్రారంభోత్సవ తేదీ, రన్‌వే మరియు టెర్మినల్ వివరాలు, సామర్థ్యం, ప్రాజెక్ట్ వ్యయం వంటి విమానాశ్రయ సమాచారం పౌర విమానయాన మంత్రిత్వ శాఖ గెజిట్ నోటిఫికేషన్లు, The Hindu, The Times of India, The New Indian Express, Deccan Chronicle వంటి స్థిరపడిన జాతీయ పత్రికల కథనాల నుంచి తీసుకుంటాం. ప్రాజెక్ట్ వ్యయం విషయంలోలాగా నివేదికలు భిన్నంగా ఉంటే, రెండు గణాంకాలనూ ఇచ్చి ఆ విషయాన్ని స్పష్టంగా చెబుతాం.",
    },
    {
      icon: ScaleIcon,
      title: "ఆస్తి ధరలు అంచనాలు మాత్రమే, అధికారిక రేట్లు కావు",
      body: "ఈ సైట్‌లోని ప్రతి భూమి, ప్లాట్, ఫ్లాట్ రేటు స్థానిక లిస్టింగ్‌లు, బ్రోకర్లు, రియల్టర్ వ్యాఖ్యల నుంచి తీసుకున్న మార్కెట్ అంచనా. అవి ప్రభుత్వం ప్రకటించిన విలువలు కావు, వాల్యుయేషన్లు కావు, ఆఫర్ కూడా కాదు. Bhogapuram ప్రాంతంలో రేట్లు వేగంగా మారతాయి; అనుమతి స్థితి, రోడ్డు ముఖభాగాన్ని బట్టి వీధివీధికీ తేడా ఉంటుంది. ఏదైనా చెల్లించే ముందు ప్రస్తుత ధరలను క్షేత్రస్థాయిలో నిర్ధారించి, పత్రాలను స్వతంత్ర స్థానిక న్యాయవాదితో తనిఖీ చేయించండి.",
    },
    {
      icon: PencilLineIcon,
      title: "ప్రతిదానికీ తేదీ ఇస్తాం, తప్పులను సరిచేస్తాం",
      body: "వేగంగా మారే కథనం త్వరగా పాతబడుతుంది కాబట్టి పేజీలపై చివరి నవీకరణ తేదీ స్పష్టంగా ఉంటుంది. విమాన షెడ్యూల్, ధర లేదా మైలురాయి మారితే తప్పును అలాగే వదిలేయకుండా పేజీని నవీకరిస్తాం. తప్పు కనిపిస్తే సంప్రదింపు పేజీ ద్వారా చెప్పండి; మేము సరిచేస్తాం — ఇలాంటి సైట్ చదవదగినదిగా ఉండటానికి సవరణలే అత్యంత సులభమైన మార్గం.",
    },
    {
      icon: TrendingUpIcon,
      title: "అసౌకర్యమైన అంశాలతో సహా సమతుల్య దృక్పథం",
      body: "Bhogapuram నిజంగానే ఆశాజనకమైనది, అదే సమయంలో ఇంకా ప్రారంభ దశలో ఉంది. రెండు వైపులనూ ప్రచురిస్తాం: ఒకవైపు 60 లక్షల ప్రయాణికుల సామర్థ్యమున్న విమానాశ్రయం, ప్రణాళికలోని ఏరోట్రోపాలిస్; మరోవైపు పరిమిత సామాజిక మౌలిక సదుపాయాలున్న సెమీ-గ్రామీణ ప్రాంతం, ఇప్పటికే 20 నుంచి 30 శాతం పెరిగిన ధరలు. ఒక నిర్ణయానికి హెచ్చరిక అవసరమైతే, అది ఫుట్‌నోట్‌లో కాకుండా ప్రధాన వచనంలోనే ఉంటుంది.",
    },
  ],
  stats: [
    { value: "4", label: "ప్రధాన కవరేజ్ అంశాలు", hint: "విమానాశ్రయం, ఆస్తి, బస, ప్రయాణం" },
    { value: "3", label: "కవర్ చేసే జిల్లాలు", hint: "Visakhapatnam, Vizianagaram, Srikakulam" },
    { value: "40", label: "సమాధానమిచ్చిన ప్రశ్నలు", hint: "FAQ పేజీలోనే" },
    { value: "2026", label: "అన్నీ మారే సంవత్సరం", hint: "విమానాశ్రయం 1 ఆగస్టు 2026న తెరుచుకుంది" },
  ],
  page: {
    crumb: "మా గురించి",
    eyebrow: "మా గురించి",
    title: "Bhogaapuram.com గురించి",
    description:
      "Bhogapuram, Alluri Sitarama Raju International Airport, ఉత్తరాంధ్రలోని ఆస్తి, హోటల్, ప్రయాణ రంగాలను కవర్ చేసే స్వతంత్ర సమాచార పోర్టల్.",
    badges: ["స్వతంత్రం", "మూలాలు & తేదీలతో", "ఉత్తరాంధ్రపై దృష్టి"],
    quickQuestion: "Bhogaapuram.com అంటే ఏమిటి?",
    quickAnswer:
      "Bhogaapuram.com అనేది ఆంధ్రప్రదేశ్‌లోని Vizianagaram జిల్లా Bhogapuram, Alluri Sitarama Raju International Airport (ASR అంతర్జాతీయ విమానాశ్రయం, IATA: VTZ) గురించి స్వతంత్ర సమాచార పోర్టల్. విమానాశ్రయ వార్తలు, విమాన మార్పులు, భూమి మరియు ఆస్తి ధరలు, హోటళ్లు మరియు బస, ఉత్తరాంధ్రలోని పర్యాటక ప్రదేశాలు — Visakhapatnam, Vizianagaram, Srikakulam — గురించి ఇది కవర్ చేస్తుంది. దీనికి GMR, Airports Authority of India లేదా ఏ ప్రభుత్వ సంస్థతోనూ అనుబంధం లేదు.",
    coverageTitle: "ఈ సైట్ ఏ అంశాలను కవర్ చేస్తుంది?",
    coverage: {
      start: "నాలుగు అంశాలను లోతుగా కవర్ చేస్తాం. మొదట, విమానాశ్రయం:",
      airportLink: "Alluri Sitarama Raju International Airport",
      afterAirport:
        "అసలు ఏమిటి, విమానాలు ఎప్పుడు మొదలవుతాయి, INS Degaలోని పాత Visakhapatnam సివిల్ ఎన్‌క్లేవ్‌కు ఏమవుతుంది. రెండవది,",
      propertyLink: "ఆస్తి",
      afterProperty:
        "— విమానాశ్రయ కారిడార్‌లో భూమి ధరలు, ముఖ్యమైన అనుమతులు, రిస్క్ ఎక్కడ ఉంది. మూడవది,",
      stayLink: "ఎక్కడ బస చేయాలి",
      afterStay:
        "— సెమీ-గ్రామీణ మండలంలో ఇది వినిపించినదానికంటే ఆసక్తికరమైన ప్రశ్న. నాలుగవది,",
      seeLink: "ఏం చూడాలి",
      afterSee:
        "— దిగిన తర్వాత Bhimli బీచ్ నుంచి బొర్రా గుహలు, అరకు లోయ వరకు.",
    },
    audience:
      "మా పాఠకులు విభిన్నులు: తమ టికెట్ ఏ విమానాశ్రయానిదో తెలుసుకునే ప్రయాణికులు, ప్లాట్ కొనాలా అని ఆలోచించే ఇల్లు కొనుగోలుదారులు మరియు NRIలు, తమ సేవలు కనిపించాలని కోరుకునే హోటల్ మరియు హోమ్‌స్టే యజమానులు, అలాగే Vizianagaram, Visakhapatnam జిల్లాల్లో నివసిస్తూ తమ పక్కనే ఏమి నిర్మిస్తున్నారో తెలుసుకోవాలనుకునేవారు.",
    siteMapEyebrow: "సైట్ మ్యాప్",
    siteMapTitle: "ఇక్కడ మీకు ఏమి దొరుకుతుంది?",
    siteMapDescription:
      "ఎనిమిది విభాగాలు; ప్రతి ఒక్కటీ విడిగా చదివేలా రాశాం. మీ ప్రశ్న ఎక్కడ ఉంటే అక్కడి నుంచి మొదలుపెట్టండి.",
    standardsEyebrow: "సంపాదకీయ ప్రమాణాలు",
    standardsTitle: "వాస్తవాలకు మూలాలు ఎలా సేకరించి, తనిఖీ చేస్తాం?",
    standardsDescription:
      "కొత్త విమానాశ్రయం, వేగంగా మారే భూమి మార్కెట్‌పై పేజీ ఉపయోగపడాలంటే గణాంకాలు ఎక్కడి నుంచి వచ్చాయో తెలియాలి. మేము ఇలా పనిచేస్తాం.",
    affiliationTitle: "మాకు GMR, AAI లేదా ప్రభుత్వంతో అనుబంధం ఉందా?",
    affiliationAlert: "లేదు. Bhogaapuram.com స్వతంత్ర యాజమాన్యంలో, స్వతంత్రంగా నిర్వహించబడుతుంది.",
    affiliationBody:
      "ఈ సైట్‌కు GMR Visakhapatnam International Airport Limited (GVIAL), GMR Airports, Airports Authority of India, పౌర విమానయాన మంత్రిత్వ శాఖ, ఆంధ్రప్రదేశ్ ప్రభుత్వం లేదా దాని ఏ సంస్థతోనూ అనుబంధం లేదు; వాటి ఆమోదం లేదు; వాటి తరఫున మాట్లాడదు. విమాన షెడ్యూల్లు, టారిఫ్‌లు, టెండర్లు, నోటిఫికేషన్లు వంటి అధికారిక ప్రకటనల కోసం ఎల్లప్పుడూ ఆపరేటర్ లేదా సంబంధిత అధికార సంస్థనే సంప్రదించండి. వారి నిర్ణయాలను మేము వివరించినప్పుడు, వాటిపై వార్త అందిస్తున్నామే తప్ప వారి తరఫున కాదు.",
    linksBodyStart:
      "మీ సౌలభ్యం కోసం బుకింగ్ సైట్లు, డెవలపర్లు, ఆస్తి లిస్టింగ్‌లకు లింకులు కూడా ఇస్తాం. ఆ లింకులు మా ఆమోదం కావు; వాటి వెనుక ఉన్న ఆఫర్లను మేము నిర్ధారించము. మా",
    privacyLink: "గోప్యతా విధానం",
    linksBodyEnd: "బయటి లింకులు, అనలిటిక్స్‌ను ఎలా నిర్వహిస్తామో వివరిస్తుంది.",
    whyTitle: "ఈ సైట్ ఎందుకు ఉంది?",
    whyBody1:
      "ఉత్తరాంధ్ర గురించిన సమాచారం కంటే ఈ ప్రాంతం వేగంగా మారుతోంది కాబట్టి. 2026 ఆగస్టులో రెండు వారాల వ్యవధిలో, నౌకాదళ వైమానిక స్థావరంలోని ఒక సివిల్ ఎన్‌క్లేవ్ మాత్రమే ఉన్న ప్రాంతానికి ₹5,640 కోట్ల అంతర్జాతీయ విమానాశ్రయం, 3,800 మీటర్ల రన్‌వే వచ్చాయి; VTZ విమానాశ్రయ కోడ్ తీరం వెంబడి 45 కి.మీ మారింది. కొన్ని గ్రామాల్లో భూమి ధరలు 20 నుంచి 30 శాతం పెరిగాయి. ఇదే సమయంలో — నా విమానం ఏ విమానాశ్రయం నుంచి, Vizag నుంచి డ్రైవ్ ఎంతసేపు, ఈ లేఅవుట్‌కు అనుమతి ఉందా, ఉదయం 6 గంటల విమానానికి ముందు ఎక్కడ బస చేయాలి — వంటి ఆచరణాత్మక ప్రశ్నల సమాధానాలు వార్తా క్లిప్పింగ్‌లు, WhatsApp ఫార్వర్డ్‌లు, బ్రోకర్ బ్రోచర్లలో చెల్లాచెదురుగా ఉండేవి.",
    whyBody2:
      "ఈ సైట్ వాటన్నింటినీ మూలం, తేదీతో సహా సులభమైన భాషలో ఒకచోట చేర్చుతుంది. ఒక వాస్తవం అనిశ్చితంగా ఉంటే అలాగే చెబుతాం. ఒక ధర బ్రోకర్ అంచనా అయితే దానిని బ్రోకర్ అంచనాగానే పేర్కొంటాం. మా సంపాదకీయ ఆలోచన అంతే.",
    correctionTitle: "సవరణను ఎలా సూచించాలి?",
    correctionStart: "",
    contactLink: "సంప్రదింపు పేజీని ఉపయోగించండి",
    correctionMiddle: "లేదా ఈ చిరునామాకు రాయండి:",
    correctionEnd:
      ". ఏ పేజీ, ఏ వాక్యం, దానిలో ఏమి ఉండాలో చెప్పండి — మూలానికి లింక్ ఇస్తే అత్యంత ఉపయోగకరం. వాస్తవాన్ని మార్చే సవరణలను దాచకుండా, నవీకరించిన తేదీతో అదే పేజీలో చేస్తాం.",
    correctionBody2Start:
      "వార్తా సూచనలు, జాబితాలో చేరాలనుకునే హోటల్ మరియు హోమ్‌స్టే యజమానులు, Bhogapuram, Denkada లేదా Tagarapuvalasa కారిడార్‌లో ప్రాజెక్ట్ ఉన్న ఆస్తి డెవలపర్లు కూడా ఇదే చిరునామాను ఉపయోగించవచ్చు. సమాధానాలు పంపడం కాకుండా వాటిని వెతుకుతున్నట్లయితే,",
    faqLink: "FAQ పేజీ",
    correctionBody2End: "ప్రారంభించడానికి అత్యంత వేగమైన చోటు.",
    ctaTitle: "మాకు ఏదైనా చెప్పాలనుకుంటున్నారా?",
    ctaDescription:
      "సవరణలు, వార్తా సూచనలు, లిస్టింగ్ విచారణలు, ప్రకటనలు — అన్నీ ఒకే ఫారం ద్వారా వస్తాయి; ప్రతి సందేశాన్నీ చదువుతాం.",
    ctaPrimary: "మమ్మల్ని సంప్రదించండి",
    ctaSecondary: "FAQ చూడండి",
  },
};

const proseLink =
  "font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary";

export default async function AboutPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const copy = pickCopy(locale, enCopy, teCopy);
  const { page } = copy;
  const crumbs = [
    { name: dict.common.home, href: "/" },
    { name: page.crumb, href: "/about" },
  ];

  return (
    <>
      <PageHeader
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        crumbs={crumbs}
        badges={page.badges}
      />

      <Section>
        <div className="container-page flex flex-col gap-12">
          <QuickAnswer question={page.quickQuestion} label={dict.common.quickAnswer}>
            <p>{page.quickAnswer}</p>
          </QuickAnswer>

          <Stagger className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div className="flex flex-col gap-4">
              <h2 className="text-2xl font-bold sm:text-3xl">{page.coverageTitle}</h2>
              <p className="text-base leading-relaxed text-foreground/85 sm:text-lg">
                {page.coverage.start}{" "}
                <Link href="/airport" className={proseLink}>
                  {page.coverage.airportLink}
                </Link>{" "}
                {page.coverage.afterAirport}{" "}
                <Link href="/real-estate" className={proseLink}>
                  {page.coverage.propertyLink}
                </Link>{" "}
                {page.coverage.afterProperty}{" "}
                <Link href="/hotels" className={proseLink}>
                  {page.coverage.stayLink}
                </Link>
                {page.coverage.afterStay}{" "}
                <Link href="/tourist-places" className={proseLink}>
                  {page.coverage.seeLink}
                </Link>{" "}
                {page.coverage.afterSee}
              </p>
              <p className="text-base leading-relaxed text-foreground/85 sm:text-lg">
                {page.audience}
              </p>
            </div>

            <StatGrid items={copy.stats} />
          </Stagger>
        </div>
      </Section>

      <Section className="bg-muted/40">
        <div className="container-page">
          <SectionHeading
            eyebrow={page.siteMapEyebrow}
            title={page.siteMapTitle}
            description={page.siteMapDescription}
          />
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {copy.sections.map((section) => {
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
            eyebrow={page.standardsEyebrow}
            title={page.standardsTitle}
            description={page.standardsDescription}
          />

          <div id="editorial-standards" className="grid scroll-mt-28 gap-5 sm:grid-cols-2">
            {copy.standards.map((standard) => {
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
            {page.affiliationTitle}
          </h2>
          <Alert className="mt-4">
            <ShieldCheckIcon />
            <AlertTitle>{page.affiliationAlert}</AlertTitle>
            <AlertDescription>
              <p>{page.affiliationBody}</p>
              <p>
                {page.linksBodyStart} <Link href="/privacy">{page.privacyLink}</Link>{" "}
                {page.linksBodyEnd}
              </p>
            </AlertDescription>
          </Alert>
        </div>
      </Section>

      <Section className="bg-muted/40">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold sm:text-3xl">{page.whyTitle}</h2>
            <p className="text-base leading-relaxed text-foreground/85 sm:text-lg">
              {page.whyBody1}
            </p>
            <p className="text-base leading-relaxed text-foreground/85 sm:text-lg">
              {page.whyBody2}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold sm:text-3xl">{page.correctionTitle}</h2>
            <p className="text-base leading-relaxed text-foreground/85 sm:text-lg">
              {page.correctionStart}{" "}
              <Link href="/contact" className={proseLink}>
                {page.contactLink}
              </Link>{" "}
              {page.correctionMiddle}{" "}
              <a href={`mailto:${siteConfig.email}`} className={proseLink}>
                {siteConfig.email}
              </a>
              {page.correctionEnd}
            </p>
            <p className="text-base leading-relaxed text-foreground/85 sm:text-lg">
              {page.correctionBody2Start}{" "}
              <Link href="/faq" className={proseLink}>
                {page.faqLink}
              </Link>{" "}
              {page.correctionBody2End}
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="container-page flex flex-col gap-10">
          <LeadPanel enquiryType="general" source="/about" />
          <CtaBand
            title={page.ctaTitle}
            description={page.ctaDescription}
            primary={{ label: page.ctaPrimary, href: "/contact?type=general&source=%2Fabout" }}
            secondary={{ label: page.ctaSecondary, href: "/faq" }}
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
