import type { Metadata } from "next";
import Link from "next/link";

import { CtaBand, KeyFacts, QuickAnswer, Section } from "@/components/content-blocks";
import { Stagger } from "@/components/motion/reveal";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";
import {
  AIRPORT_ID,
  ORG_ID,
  SITE_ID,
  absoluteUrl,
  breadcrumbSchema,
  buildMetadata,
  faqSchema,
  graph,
} from "@/lib/seo";
import { keywordsFor } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Bhogapuram & ASR Airport FAQ",
  description:
    "Forty answers about Bhogapuram and Alluri Sitarama Raju (ASR) International Airport: opening date, VTZ flights, how to reach it, hotels, land prices and travel.",
  path: "/faq",
  keywords: keywordsFor("airport", "travel", "stay", "realEstate", "local"),
});

type FaqGroup = {
  id: string;
  title: string;
  description: string;
  items: { question: string; answer: string }[];
  further: { label: string; href: string }[];
};

const faqGroups: FaqGroup[] = [
  {
    id: "faq-airport",
    title: "The airport: name, location, dates and specifications",
    description:
      "Everything about Alluri Sitarama Raju International Airport (ASR International Airport, IATA: VTZ) at Bhogapuram — what it is called, when it opened, and how big it is.",
    items: [
      {
        question: "What is the official name of Bhogapuram airport?",
        answer:
          "The official name is Alluri Sitarama Raju International Airport, shortened to ASR International Airport. The Ministry of Civil Aviation confirmed the renaming in a gazette notification in July 2026; until then the project was known as Bhogapuram International Airport or the Bhogapuram Greenfield Airport. It is named after Alluri Sitarama Raju, the tribal freedom fighter of Andhra Pradesh, and it operates under the IATA code VTZ.",
      },
      {
        question: "Is Bhogapuram airport started?",
        answer:
          "Yes. Alluri Sitarama Raju International Airport at Bhogapuram is open. It was inaugurated on 1 August 2026 by Prime Minister Narendra Modi, and scheduled commercial flights began on 17 August 2026 under the IATA code VTZ. The old Visakhapatnam civil enclave at INS Dega no longer handles scheduled passenger flights.",
      },
      {
        question: "Bhogapuram airport started in which year?",
        answer:
          "2026. The airport was inaugurated on 1 August 2026 and started scheduled commercial flights on 17 August 2026. Main construction ran from November 2023 through 2026.",
      },
      {
        question: "Where is Bhogapuram Airport situated?",
        answer:
          "Alluri Sitarama Raju International Airport is situated at Bhogapuram in Vizianagaram district, Andhra Pradesh, India, off National Highway 16, PIN 535216, about 40 to 45 km north-east of Visakhapatnam. Coordinates are approximately 17°58′34″N 83°30′14″E.",
      },
      {
        question: "Bhogapuram airport which district?",
        answer:
          "Vizianagaram district, Andhra Pradesh — not Visakhapatnam district. Tickets often still say Visakhapatnam (VTZ) because that IATA city label transferred with the code on 17 August 2026.",
      },
      {
        question: "Which city is near to Bhogapuram airport?",
        answer:
          "Visakhapatnam (Vizag) is the nearest major city, about 40 to 45 km away. Vizianagaram town is closer by drive time, roughly 20 to 30 minutes. Bheemunipatnam (Bhimli) is about 30 minutes, and Srikakulam about 75 to 85 km north on NH-16.",
      },
      {
        question: "Where exactly is Alluri Sitarama Raju International Airport?",
        answer:
          "Alluri Sitarama Raju International Airport (ASR International Airport, IATA: VTZ) is at Bhogapuram in Vizianagaram district, Andhra Pradesh, PIN code 535216. The site lies on the coastal belt between Visakhapatnam and Srikakulam, roughly 40 to 45 km north-east of Visakhapatnam city and about an hour by road along NH-16. The airport occupies 2,203 acres, including around 500 acres held back for future expansion.",
      },
      {
        question: "When did Bhogapuram airport open?",
        answer:
          "Alluri Sitarama Raju International Airport at Bhogapuram was inaugurated on Saturday, 1 August 2026 by Prime Minister Narendra Modi. Scheduled commercial flights began a fortnight later, on Sunday, 17 August 2026, when the IATA code VTZ transferred across from the existing Visakhapatnam airport. The inauguration date and the first-flight date are two separate events, two weeks apart.",
      },
      {
        question: "Who inaugurated Bhogapuram airport and what was the programme?",
        answer:
          "Prime Minister Narendra Modi inaugurated Alluri Sitarama Raju International Airport at Bhogapuram on Saturday, 1 August 2026. The Prime Minister arrived at 10:45 am, walked through the terminal from about 11:00 am, inaugurated the airport at around 11:30 am and addressed a public meeting until 12:55 pm before departing at 1:10 pm. Chief Minister N. Chandrababu Naidu, Deputy Chief Minister Pawan Kalyan, Governor S. Abdul Nazeer and Union Civil Aviation Minister K. Ram Mohan Naidu attended.",
      },
      {
        question: "What else did the Prime Minister launch at Bhogapuram on 1 August 2026?",
        answer:
          "Alongside Alluri Sitarama Raju International Airport, Prime Minister Narendra Modi dedicated development projects worth over ₹17,900 crore across Andhra Pradesh on 1 August 2026. The ceremony at Bhogapuram was staged on a large scale, with roughly 13,000 to 13,500 tribal women and students performing the traditional Dhimsa dance of the Eastern Ghats for the assembled dignitaries and the public gathering.",
      },
      {
        question: "What is the airport code for Bhogapuram airport?",
        answer:
          "The IATA code is VTZ and the ICAO code is VOVI. VTZ transferred from the existing Visakhapatnam airport at 12:01 am on 17 August 2026. If you are booking a flight to or from Visakhapatnam after that date, VTZ means Bhogapuram rather than the civil enclave at INS Dega.",
      },
      {
        question: "How long is the runway at Bhogapuram airport?",
        answer:
          "Alluri Sitarama Raju International Airport has a single 3,800 m Code 4E runway, among the longest in India, with a full-length parallel taxiway. It is equipped with a CAT I Instrument Landing System and advanced LED airfield lighting. The runway and apron are built for wide-body aircraft, including the Boeing 777, the Boeing 787 Dreamliner, the Airbus A350 and the Airbus A330.",
      },
      {
        question: "How big is the terminal at ASR International Airport?",
        answer:
          "Phase 1 of Alluri Sitarama Raju International Airport has a 78,000 sq m integrated passenger terminal that uses regional heritage design motifs, plus a separate 5,000 sq m cargo terminal rated at about 25,000 metric tonnes of freight a year. The terminal's glass façade is engineered to withstand cyclonic winds of up to 275 kmph, which matters on this stretch of the Bay of Bengal coast.",
      },
      {
        question: "How many passengers can Bhogapuram airport handle?",
        answer:
          "Phase 1 of Alluri Sitarama Raju International Airport is designed for 6 million passengers a year. The master plan then steps up to 12 million passengers in Phase 2 and 18 million in Phase 3, with an ultimate design capacity of more than 40 million passengers a year. That roadmap is why 2,203 acres were acquired and around 500 acres reserved for expansion.",
      },
      {
        question: "Who built and operates Bhogapuram airport?",
        answer:
          "Alluri Sitarama Raju International Airport is developed and operated by GMR Visakhapatnam International Airport Limited (GVIAL), a subsidiary of GMR Airports, part of the GMR Group. The project was awarded on a Public-Private Partnership basis under a DBFOT — design, build, finance, operate and transfer — concession, so GMR runs the airport commercially for the length of the concession period.",
      },
      {
        question: "How much did Bhogapuram airport cost to build?",
        answer:
          "The project cost of Alluri Sitarama Raju International Airport at Bhogapuram is reported at ₹5,640 crore, although some reports cite around ₹4,700 crore for the core project scope, depending on what is counted. It was built under a Public-Private Partnership on a DBFOT basis by GMR Visakhapatnam International Airport Limited rather than being funded entirely from the public purse.",
      },
      {
        question: "Why is Bhogapuram airport significant for Andhra Pradesh?",
        answer:
          "Alluri Sitarama Raju International Airport is the first international airport built in Andhra Pradesh after the 2014 state bifurcation, and it replaces a civil enclave inside a naval air station with a full commercial airport that has room to grow. It runs an AI-enabled Airport Operations Control Centre, biometric passenger processing and automated baggage handling, and GMR plans an aerotropolis around the site, with proposals for an aviation university and hospitality development.",
      },
    ],
    further: [
      { label: "Is the airport started?", href: "/blog/is-bhogapuram-airport-started" },
      { label: "Opening date", href: "/blog/bhogapuram-airport-opening-date" },
      { label: "Full ASR International Airport guide", href: "/airport" },
      { label: "Complete airport guide", href: "/blog/asr-international-airport-complete-guide" },
      { label: "Inauguration day explained", href: "/blog/bhogapuram-airport-inauguration-pm-modi" },
      { label: "Who was Alluri Sitarama Raju?", href: "/blog/who-was-alluri-sitarama-raju" },
      { label: "Latest airport news", href: "/news" },
    ],
  },
  {
    id: "faq-flights",
    title: "Flights, transfers and getting to the airport",
    description:
      "When flights start, what happens to the old Visakhapatnam airport, and how to actually reach Bhogapuram by road or rail.",
    items: [
      {
        question: "When did flights start from Bhogapuram airport?",
        answer:
          "Scheduled commercial flights started from Alluri Sitarama Raju International Airport at Bhogapuram on Sunday, 17 August 2026. The IATA code VTZ moved across from the existing Visakhapatnam airport at 12:01 am that day. The first arrival was IndiGo 6E 6408 from Hyderabad. Always confirm the departure airport shown on your booking before you travel.",
      },
      {
        question: "What happens to the old Visakhapatnam airport at INS Dega?",
        answer:
          "The Visakhapatnam civil enclave at INS Dega stops handling scheduled commercial flights from 17 August 2026, and is set to stay closed to scheduled commercial operations for 30 years. Non-scheduled and charter movements continue there, and INS Dega remains an operational military air station. All scheduled passenger traffic for Visakhapatnam shifts to Alluri Sitarama Raju International Airport at Bhogapuram.",
      },
      {
        question: "How far is Bhogapuram airport from Visakhapatnam?",
        answer:
          "Alluri Sitarama Raju International Airport at Bhogapuram is approximately 40 to 45 km from Visakhapatnam city, which is roughly an hour by road on NH-16 in normal traffic. The drive takes longer in peak hours through Madhurawada and Anandapuram, so allow a buffer. Bhogapuram lies in Vizianagaram district, north-east of Visakhapatnam along the coast towards Srikakulam.",
      },
      {
        question: "How do I reach Bhogapuram airport from Visakhapatnam?",
        answer:
          "The only practical way to reach Alluri Sitarama Raju International Airport at Bhogapuram is by road. Most travellers take NH-16 north-east from Visakhapatnam via Madhurawada and Anandapuram, about an hour by taxi, app cab or private vehicle. The coastal Bhimli beach road is a slower, more scenic alternative. Book your pick-up the night before for early-morning departures and allow extra time in the monsoon.",
      },
      {
        question: "What is the nearest railway station to Bhogapuram airport?",
        answer:
          "There is no railway station in Bhogapuram itself. The nearest usable stations are Vizianagaram Junction (VZM) and Nellimarla, both around a 20 to 30 minute drive from Alluri Sitarama Raju International Airport. Visakhapatnam Junction is the largest station in the region but sits about an hour away by road. Plan a taxi or a pre-booked transfer for the last leg of the journey.",
      },
      {
        question: "Is there parking at Bhogapuram airport?",
        answer:
          "Alluri Sitarama Raju International Airport has kerbside drop-off and on-site car parking as part of its Phase 1 landside plan, alongside the 78,000 sq m passenger terminal. Detailed parking tariffs and long-stay options had not been published by the operator, GMR Visakhapatnam International Airport Limited, as of 31 July 2026. If you are leaving a car for several days, confirm current rates with the operator first.",
      },
      {
        question: "Which airlines offer flights from Bhogapuram Airport?",
        answer:
          "IndiGo, Air India, Air India Express, Scoot and India One Air have offered flights from Bhogapuram since 17 August 2026. IndiGo operated the first arrival from Hyderabad and flies Abu Dhabi; Scoot operates Singapore; Air India shifted its Visakhapatnam network including Delhi. Confirm live timings on the airline website — routes change.",
      },
      {
        question: "Will Bhogapuram airport have international flights?",
        answer:
          "Alluri Sitarama Raju International Airport is designated an international airport and is physically built for long-haul operations: a 3,800 m Code 4E runway, a CAT I Instrument Landing System, and a terminal sized for 6 million passengers a year that can handle Boeing 777, Boeing 787, Airbus A350 and Airbus A330 aircraft. Specific international routes depend on airline announcements, so confirm with the carrier.",
      },
    ],
    further: [
      { label: "Flights from Bhogapuram", href: "/blog/flights-from-bhogapuram-airport" },
      { label: "Airport code VTZ / VOVI", href: "/blog/bhogapuram-airport-code" },
      { label: "Which airlines fly", href: "/blog/which-airlines-offer-flights-from-bhogapuram-airport" },
      { label: "Flights and the VTZ code shift", href: "/blog/bhogapuram-airport-flights-vtz-code-shift" },
      { label: "How to reach the airport from Vizag", href: "/blog/how-to-reach-bhogapuram-airport-from-visakhapatnam" },
      { label: "Airport facilities and terminal", href: "/airport" },
      { label: "Latest flight news", href: "/news" },
    ],
  },
  {
    id: "faq-stays",
    title: "Hotels, OYO, Airbnb and where to stay nearby",
    description:
      "Bhogapuram is still semi-rural, so knowing which town to book in matters more than the star rating.",
    items: [
      {
        question: "Are there hotels near Bhogapuram airport?",
        answer:
          "Bhogapuram itself is still semi-rural and has very little branded hotel stock, so most travellers stay in one of three clusters: Bheemunipatnam (Bhimli), the closest beach town to the airport corridor; Rushikonda, which has the resorts; or Visakhapatnam city, about an hour away, which offers the widest choice of business and budget hotels. Vizianagaram town is a practical low-cost base close to the terminal.",
      },
      {
        question: "Can I book an OYO near Bhogapuram airport?",
        answer:
          "Budget rooms listed on OYO around Alluri Sitarama Raju International Airport are concentrated in Vizianagaram town, Bhimli and Visakhapatnam rather than in Bhogapuram village itself. Quality varies a great deal between properties, so read recent reviews, confirm by phone that the property is accepting your booking, and check the real road distance to the airport rather than the straight-line distance shown in the app.",
      },
      {
        question: "Is there an Airbnb near Bhogapuram airport?",
        answer:
          "Homestays, serviced apartments and villas listed on Airbnb near Alluri Sitarama Raju International Airport are mostly in Bhimli, Rushikonda and Visakhapatnam, with a small number of farm-stay style properties along the Bhogapuram and Tagarapuvalasa corridor. Confirm the cancellation policy, ask whether the host arranges airport transfers, and check the actual driving time on NH-16 before you book anything.",
      },
      {
        question: "Where is the best area to stay near ASR International Airport?",
        answer:
          "For beach and quiet, stay at Bheemunipatnam (Bhimli), the closest beach town to Alluri Sitarama Raju International Airport. For resorts and sea views, choose Rushikonda. For the widest hotel choice, restaurants and business facilities, stay in Visakhapatnam city, roughly an hour away on NH-16. For an inexpensive bed close to both the airport and the railway, Vizianagaram town works well.",
      },
      {
        question: "Where should I stay for an early-morning flight from Bhogapuram?",
        answer:
          "For a departure before 8 am from Alluri Sitarama Raju International Airport, stay within about 30 minutes of the terminal — Bhimli, Vizianagaram town, or the Tagarapuvalasa and Bhogapuram stretch of NH-16 — rather than in central Visakhapatnam, which is roughly an hour away. Confirm 24-hour reception, ask about early check-out, and book your cab the previous evening.",
      },
      {
        question: "Can I stay in Visakhapatnam and still catch a flight from Bhogapuram?",
        answer:
          "Yes. Alluri Sitarama Raju International Airport is approximately 40 to 45 km from Visakhapatnam city, about an hour by road on NH-16. Staying in Visakhapatnam is comfortable for daytime flights and gives you far more hotel and restaurant choice. For very early departures, leave at least two and a half hours before your flight to absorb traffic through Madhurawada and Anandapuram.",
      },
    ],
    further: [
      { label: "Hotels and stays near the airport", href: "/hotels" },
      { label: "Hotel guide: where to book", href: "/blog/hotels-near-bhogapuram-airport" },
      { label: "Things to do nearby", href: "/tourist-places" },
      { label: "Airport transfers explained", href: "/blog/how-to-reach-bhogapuram-airport-from-visakhapatnam" },
    ],
  },
  {
    id: "faq-property",
    title: "Real estate, land prices and investment",
    description:
      "Prices below are market estimates gathered from local listings and brokers, not official rates. Verify everything on the ground before you buy.",
    items: [
      {
        question: "How much does land cost near Bhogapuram airport?",
        answer:
          "Land along the Bhogapuram airport corridor is quoted at around ₹22,000 per square yard, with nearby Denkada closer to ₹15,000 per square yard. Plot rates broadly run between ₹1,450 and ₹2,050 per square foot, and the average flat rate is about ₹1,800 per square foot. These are market estimates from local listings and brokers, not official rates, so verify current prices before committing.",
      },
      {
        question: "How much have Bhogapuram land prices risen?",
        answer:
          "Land prices in key pockets around Alluri Sitarama Raju International Airport rose roughly 20 to 30 per cent after the airport's validation flight, and about 12.5 per cent over the past year. Realtors project a compound annual growth rate of 18 to 22 per cent to 2028. Treat that projection as an estimate from interested parties rather than a guarantee — much of the near-term news is already in the price.",
      },
      {
        question: "What does a plot or a flat near Bhogapuram actually cost?",
        answer:
          "As an indicative guide, a 1,000 sq ft residential plot in the Bhogapuram belt works out at roughly ₹18 lakh, a 2BHK flat at about ₹16.2 lakh and a 1BHK at about ₹10.8 lakh, based on prevailing per-square-foot rates. Prices vary sharply with approval status, road frontage and distance from NH-16, so treat these as starting points for negotiation rather than fixed rates.",
      },
      {
        question: "Which localities near Bhogapuram airport are best to buy in?",
        answer:
          "The active corridors around Alluri Sitarama Raju International Airport are Bhogapuram itself, Denkada, Natavalasa, Nellimarla, Kothavalasa, Tagarapuvalasa, Anandapuram and the Bheemili (Bhimli) belt, plus frontage along NH-16. Denkada is cheaper than Bhogapuram; Anandapuram and Tagarapuvalasa are closer to Visakhapatnam and more developed. Proximity to NH-16 and to the pharma hubs at Pusapatirega and Pydibhimavaram supports rental demand.",
      },
      {
        question: "Is Bhogapuram a good investment?",
        answer:
          "Bhogapuram is a five to seven year play, not a ready-to-move suburb. The catalysts are real: a 6 million passenger airport, GMR's planned aerotropolis, and pharmaceutical employment at Pusapatirega and Pydibhimavaram. But the area is still semi-rural, social infrastructure lags, and prices have already moved 20 to 30 per cent in key pockets. Buy approved land you can afford to hold, not a quick flip.",
      },
      {
        question: "What approvals should I check before buying a plot in Bhogapuram?",
        answer:
          "Insist on a VMRDA-approved layout and, for anything sold as a project by a developer, RERA registration. Verify the title chain and confirm that the permitted land use matches what you intend to build. Prefer CREDAI Vizianagaram member developers, have every document examined by an independent local advocate, and never rely on a brochure, a layout board or a broker's verbal assurance.",
      },
      {
        question: "What are the risks of buying property near Bhogapuram airport?",
        answer:
          "The main risks are unapproved layouts sold as approved, unclear titles on converted agricultural land, and paying a price that already assumes years of future growth after the 20 to 30 per cent run-up. Bhogapuram is semi-rural, so rental yields are thin and resale can be slow. Treat any purchase as illiquid capital you can leave untouched for five to seven years.",
      },
      {
        question: "How do Bhogapuram property prices compare with Visakhapatnam?",
        answer:
          "Bhogapuram is far cheaper. The average flat rate in the Bhogapuram belt is around ₹1,800 per square foot, against roughly ₹5,200 per square foot across Visakhapatnam city. You pay about a third of the price, and in exchange you take on the risk that the airport-driven growth story plays out over the next five to seven years rather than immediately.",
      },
    ],
    further: [
      { label: "Bhogapuram real estate hub", href: "/real-estate" },
      { label: "Land and plot price guide", href: "/blog/bhogapuram-land-plot-prices-investment-guide" },
      { label: "Legal checklist before you buy", href: "/blog/buying-plots-in-bhogapuram-legal-checklist" },
      { label: "Aerotropolis, jobs and impact", href: "/blog/bhogapuram-aerotropolis-jobs-economic-impact" },
    ],
  },
  {
    id: "faq-bhogapuram",
    title: "About Bhogapuram, the town and the region",
    description:
      "Where Bhogapuram sits, what the area is known for, and what is worth seeing within a few hours of the terminal.",
    items: [
      {
        question: "Where is Bhogapuram?",
        answer:
          "Bhogapuram is a coastal mandal in Vizianagaram district in the north of Andhra Pradesh, on the Bay of Bengal between Visakhapatnam and Srikakulam. It sits about 40 to 45 km north-east of Visakhapatnam city along NH-16, roughly an hour by road, and is now best known as the site of Alluri Sitarama Raju International Airport.",
      },
      {
        question: "Which district is Bhogapuram in and what is its PIN code?",
        answer:
          "Bhogapuram is in Vizianagaram district, Andhra Pradesh, and its PIN code is 535216. The area is part of North Andhra, also called Uttarandhra, the region made up of Visakhapatnam, Vizianagaram and Srikakulam districts. The nearest large town is Vizianagaram, about 20 to 30 minutes away by road, and the nearest big city is Visakhapatnam.",
      },
      {
        question: "What is Bhogapuram known for?",
        answer:
          "Bhogapuram is known today for Alluri Sitarama Raju International Airport, Andhra Pradesh's first international airport built after the 2014 state bifurcation. Before the airport it was a quiet coastal mandal of farmland and fishing villages. The wider belt also has pharmaceutical manufacturing at Pusapatirega and Pydibhimavaram, and the old beach town of Bheemunipatnam (Bhimli) lies just down the coast.",
      },
      {
        question: "What are the best tourist places near Bhogapuram airport?",
        answer:
          "The closest attractions to Alluri Sitarama Raju International Airport are Bheemunipatnam (Bhimli) beach and, in Vizianagaram, the 15-acre bow-shaped Ramanarayanam temple complex and Vizianagaram Fort. Within a two to three hour drive are Simhachalam temple, Borra Caves in the Ananthagiri hills about 88 km from Visakhapatnam, Araku Valley at 115 to 120 km, and the Srikakulam temples at Srikurmam and Arasavalli.",
      },
      {
        question: "Is there a beach near Bhogapuram?",
        answer:
          "Yes. Bheemunipatnam, usually called Bhimli, is the closest beach town to the Bhogapuram airport corridor and an easy drive from the terminal. Further south towards Visakhapatnam are Rushikonda, RK Beach and Yarada. North along the coast in Srikakulam district lie the quieter beaches of Kalingapatnam and Baruva. Currents on this coast can be strong, so swim only where the beach is supervised.",
      },
      {
        question: "When is the best time to visit Bhogapuram and North Andhra?",
        answer:
          "The comfortable season on the North Andhra coast runs from October to February, when the weather is dry and mild — the right window for Bhimli, Rushikonda and the Vizianagaram and Srikakulam temples. Araku Valley and Borra Caves are pleasant for most of the year, and Lambasingi, the coldest place in Andhra Pradesh, is at its best in December and January.",
      },
    ],
    further: [
      { label: "Tourist places in North Andhra", href: "/tourist-places" },
      { label: "Places to visit near the airport", href: "/blog/tourist-places-near-bhogapuram-airport" },
      { label: "Who was Alluri Sitarama Raju?", href: "/blog/who-was-alluri-sitarama-raju" },
      { label: "About Bhogaapuram.com", href: "/about" },
    ],
  },
];

const allFaqItems = faqGroups.flatMap((group) => group.items);

const fastFacts = [
  { label: "Official name", value: "Alluri Sitarama Raju International Airport (ASR International Airport)" },
  { label: "IATA code", value: "VTZ — transferred from Visakhapatnam at 12:01 am on 17 August 2026" },
  { label: "Location", value: "Bhogapuram, Vizianagaram district, Andhra Pradesh — PIN 535216" },
  { label: "Inaugurated", value: "Saturday, 1 August 2026 by Prime Minister Narendra Modi" },
  { label: "Commercial flights from", value: "Sunday, 17 August 2026" },
  { label: "Distance from Visakhapatnam", value: "40–45 km, about 1 hour by road on NH-16" },
  { label: "Runway", value: "3,800 m, Code 4E, with CAT I ILS and a full-length parallel taxiway" },
  { label: "Terminal & capacity", value: "78,000 sq m terminal, 6 million passengers a year in Phase 1" },
  { label: "Developer", value: "GMR Visakhapatnam International Airport Limited (GVIAL), PPP on DBFOT basis" },
  { label: "Project cost", value: "₹5,640 crore" },
];

const proseLink =
  "font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary";

function FurtherReading({ links }: { links: { label: string; href: string }[] }) {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-2xl border bg-muted/40 px-4 py-3.5">
      <span className="pr-1 text-sm font-semibold text-foreground">Go deeper:</span>
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "h-auto bg-card py-1.5 text-left whitespace-normal"
          )}
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
}

export default function FaqPage() {
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "FAQ", href: "/faq" },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Answers, not marketing"
        title="Bhogapuram & ASR Airport FAQ"
        description="Forty questions about Bhogapuram and Alluri Sitarama Raju International Airport, answered plainly and sourced from Ministry of Civil Aviation notifications and established national press."
        crumbs={crumbs}
        badges={[
          "40 questions answered",
          "Updated 31 July 2026",
          "Airport · Flights · Hotels · Property",
        ]}
      />

      <Section>
        <div className="container-page flex flex-col gap-10">
          <QuickAnswer question="What is Bhogapuram airport, and when does it start flying?">
            <p>
              Alluri Sitarama Raju International Airport (ASR International Airport, IATA: VTZ) at
              Bhogapuram in Vizianagaram district, Andhra Pradesh, was inaugurated by Prime Minister
              Narendra Modi on Saturday, 1 August 2026, and scheduled commercial flights begin on
              Sunday, 17 August 2026. It is 40 to 45 km from Visakhapatnam, built by GMR for ₹5,640
              crore, and has a 3,800 m runway and capacity for 6 million passengers a year.
            </p>
          </QuickAnswer>

          <Stagger className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div className="flex flex-col gap-4">
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                This page collects the questions people actually ask about Bhogapuram — the airport,
                the flights, the hotels, the land prices and the region itself. Every answer is
                written to stand on its own, so you can read a single one and stop. Where a topic
                deserves more room, we link to the full guide: the{" "}
                <Link href="/airport" className={proseLink}>
                  ASR International Airport guide
                </Link>
                , the{" "}
                <Link href="/real-estate" className={proseLink}>
                  Bhogapuram real estate hub
                </Link>
                , our{" "}
                <Link href="/hotels" className={proseLink}>
                  hotels and stays directory
                </Link>{" "}
                and the{" "}
                <Link href="/tourist-places" className={proseLink}>
                  tourist places round-up
                </Link>
                .
              </p>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                Airport facts come from Ministry of Civil Aviation notifications and national press
                reporting. Property prices are market estimates, not official rates — please verify
                them before you make a decision. Spotted something out of date?{" "}
                <Link href="/contact" className={proseLink}>
                  Tell us
                </Link>{" "}
                and we will correct it.
              </p>
            </div>

            <KeyFacts caption="Bhogapuram airport at a glance" rows={fastFacts} />
          </Stagger>

          <nav aria-label="Jump to an FAQ topic" className="rounded-2xl border bg-card p-5 sm:p-6">
            <p className="pb-3 text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase">
              Jump to a topic
            </p>
            <ul className="flex flex-wrap gap-2">
              {faqGroups.map((group) => (
                <li key={group.id}>
                  <a
                    href={`#${group.id}`}
                    className={cn(buttonVariants({ variant: "secondary", size: "sm" }), "h-auto py-1.5 whitespace-normal")}
                  >
                    {group.title}
                    <span className="pl-1.5 text-muted-foreground">({group.items.length})</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Section>

      <Section className="bg-muted/40">
        <div className="container-page flex flex-col gap-14">
          {faqGroups.map((group) => (
            <div key={group.id} className="flex flex-col gap-5">
              <FaqSection
                items={group.items}
                title={group.title}
                description={group.description}
                headingId={group.id}
              />
              <FurtherReading links={group.further} />
            </div>
          ))}

          <CtaBand
            title="Still have a question about Bhogapuram?"
            description="Ask us directly, or send a correction if you spot something out of date. We read everything and update the page."
            primary={{ label: "Contact us", href: "/contact" }}
            secondary={{ label: "Read the airport guide", href: "/airport" }}
          />
        </div>
      </Section>

      <JsonLd
        data={graph(
          breadcrumbSchema(crumbs),
          faqSchema(allFaqItems),
          {
            "@type": "WebPage",
            "@id": `${absoluteUrl("/faq")}#webpage`,
            url: absoluteUrl("/faq"),
            name: "Bhogapuram & ASR Airport FAQ — Your Questions Answered",
            description:
              "Forty answers about Bhogapuram and Alluri Sitarama Raju (ASR) International Airport: opening date, VTZ flights, how to reach it, hotels, land prices and travel.",
            inLanguage: "en-IN",
            isPartOf: { "@id": SITE_ID },
            about: { "@id": AIRPORT_ID },
            publisher: { "@id": ORG_ID },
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
              absoluteUrl("/news"),
            ],
          }
        )}
      />
    </>
  );
}
