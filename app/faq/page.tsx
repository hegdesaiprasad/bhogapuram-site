import type { Metadata } from "next";
import Link from "next/link";

import { CtaBand, KeyFacts, QuickAnswer, Section } from "@/components/content-blocks";
import { Stagger } from "@/components/motion/reveal";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { LeadPanel } from "@/components/lead-panel";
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
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { pickCopy } from "@/lib/i18n/pick";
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

const enCopy = {
  faqGroups: [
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
  ] as FaqGroup[],

  fastFacts: [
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
  ],
  page: {
    crumb: "FAQ",
    eyebrow: "Answers, not marketing",
    title: "Bhogapuram & ASR Airport FAQ",
    description:
      "Forty questions about Bhogapuram and Alluri Sitarama Raju International Airport, answered plainly and sourced from Ministry of Civil Aviation notifications and established national press.",
    badges: [
      "40 questions answered",
      "Updated 31 July 2026",
      "Airport · Flights · Hotels · Property",
    ],
    quickQuestion: "What is Bhogapuram airport, and when does it start flying?",
    quickAnswer:
      "Alluri Sitarama Raju International Airport (ASR International Airport, IATA: VTZ) at Bhogapuram in Vizianagaram district, Andhra Pradesh, was inaugurated by Prime Minister Narendra Modi on Saturday, 1 August 2026, and scheduled commercial flights begin on Sunday, 17 August 2026. It is 40 to 45 km from Visakhapatnam, built by GMR for ₹5,640 crore, and has a 3,800 m runway and capacity for 6 million passengers a year.",
    introStart:
      "This page collects the questions people actually ask about Bhogapuram — the airport, the flights, the hotels, the land prices and the region itself. Every answer is written to stand on its own, so you can read a single one and stop. Where a topic deserves more room, we link to the full guide: the",
    airportLink: "ASR International Airport guide",
    afterAirportLink: ", the",
    realEstateLink: "Bhogapuram real estate hub",
    afterRealEstateLink: ", our",
    hotelsLink: "hotels and stays directory",
    beforeTouristLink: "and the",
    touristLink: "tourist places round-up",
    sourcesStart:
      "Airport facts come from Ministry of Civil Aviation notifications and national press reporting. Property prices are market estimates, not official rates — please verify them before you make a decision. Spotted something out of date?",
    tellUs: "Tell us",
    sourcesEnd: "and we will correct it.",
    factsCaption: "Bhogapuram airport at a glance",
    navAria: "Jump to an FAQ topic",
    jumpTo: "Jump to a topic",
    ctaTitle: "Still have a question about Bhogapuram?",
    ctaDescription:
      "Ask us directly, or send a correction if you spot something out of date. We read everything and update the page.",
    ctaPrimary: "Contact us",
    ctaSecondary: "Read the airport guide",
  },
};

const teCopy: typeof enCopy = {
  faqGroups: [
    {
      id: "faq-airport",
      title: "విమానాశ్రయం: పేరు, స్థానం, తేదీలు మరియు సాంకేతిక వివరాలు",
      description:
        "Bhogapuramలోని Alluri Sitarama Raju International Airport (ASR అంతర్జాతీయ విమానాశ్రయం, IATA: VTZ) గురించి అన్నీ — దాని పేరు, ఎప్పుడు తెరుచుకుంది, ఎంత పెద్దది.",
      items: [
        {
          question: "Bhogapuram విమానాశ్రయం అధికారిక పేరు ఏమిటి?",
          answer:
            "దాని అధికారిక పేరు Alluri Sitarama Raju International Airport; సంక్షిప్తంగా ASR అంతర్జాతీయ విమానాశ్రయం. పౌర విమానయాన మంత్రిత్వ శాఖ 2026 జూలైలో గెజిట్ నోటిఫికేషన్ ద్వారా పేరు మార్పును ధృవీకరించింది; అప్పటివరకు ఈ ప్రాజెక్టును Bhogapuram అంతర్జాతీయ విమానాశ్రయం లేదా Bhogapuram గ్రీన్‌ఫీల్డ్ విమానాశ్రయం అని పిలిచేవారు. ఆంధ్రప్రదేశ్ గిరిజన స్వాతంత్ర్య సమరయోధుడు అల్లూరి సీతారామరాజు పేరును దీనికి పెట్టారు; ఇది IATA కోడ్ VTZతో పనిచేస్తుంది.",
        },
        {
          question: "Alluri Sitarama Raju International Airport సరిగ్గా ఎక్కడ ఉంది?",
          answer:
            "Alluri Sitarama Raju International Airport (ASR అంతర్జాతీయ విమానాశ్రయం, IATA: VTZ) ఆంధ్రప్రదేశ్‌లోని Vizianagaram జిల్లా Bhogapuramలో, పిన్ కోడ్ 535216 వద్ద ఉంది. Visakhapatnam, Srikakulam మధ్య తీర ప్రాంతంలో ఉన్న ఈ స్థలం Visakhapatnam నగరానికి ఈశాన్యంగా సుమారు 40 నుంచి 45 కి.మీ, NH-16పై రోడ్డు మార్గంలో దాదాపు గంట దూరంలో ఉంది. భవిష్యత్ విస్తరణ కోసం నిల్వ ఉంచిన సుమారు 500 ఎకరాలతో కలిపి విమానాశ్రయం 2,203 ఎకరాల్లో విస్తరించింది.",
        },
        {
          question: "Bhogapuram విమానాశ్రయం ఎప్పుడు తెరుచుకుంది?",
          answer:
            "Bhogapuramలోని Alluri Sitarama Raju International Airportను ప్రధానమంత్రి నరేంద్ర మోదీ శనివారం, 1 ఆగస్టు 2026న ప్రారంభించారు. రెండు వారాల తర్వాత ఆదివారం, 17 ఆగస్టు 2026న షెడ్యూల్డ్ వాణిజ్య విమానాలు మొదలవుతాయి; అదే రోజు IATA కోడ్ VTZ ప్రస్తుత Visakhapatnam విమానాశ్రయం నుంచి ఇక్కడికి బదిలీ అవుతుంది. ప్రారంభోత్సవ తేదీ, మొదటి విమాన తేదీ వేర్వేరు; వాటి మధ్య రెండు వారాల వ్యత్యాసం ఉంది.",
        },
        {
          question: "Bhogapuram విమానాశ్రయాన్ని ఎవరు ప్రారంభించారు, కార్యక్రమం ఎలా జరిగింది?",
          answer:
            "Bhogapuramలోని Alluri Sitarama Raju International Airportను ప్రధానమంత్రి నరేంద్ర మోదీ శనివారం, 1 ఆగస్టు 2026న ప్రారంభించారు. ప్రధానమంత్రి ఉదయం 10:45కు చేరుకుని, సుమారు 11:00 నుంచి టెర్మినల్‌ను పరిశీలించారు, దాదాపు 11:30కు విమానాశ్రయాన్ని ప్రారంభించి మధ్యాహ్నం 12:55 వరకు బహిరంగ సభలో ప్రసంగించారు; మధ్యాహ్నం 1:10కు బయలుదేరారు. ముఖ్యమంత్రి ఎన్. చంద్రబాబు నాయుడు, ఉప ముఖ్యమంత్రి పవన్ కళ్యాణ్, గవర్నర్ ఎస్. అబ్దుల్ నజీర్, కేంద్ర పౌర విమానయాన మంత్రి కె. రామ్మోహన్ నాయుడు హాజరయ్యారు.",
        },
        {
          question: "1 ఆగస్టు 2026న Bhogapuramలో ప్రధానమంత్రి మరేం ప్రారంభించారు?",
          answer:
            "Alluri Sitarama Raju International Airportతో పాటు, ప్రధానమంత్రి నరేంద్ర మోదీ 1 ఆగస్టు 2026న ఆంధ్రప్రదేశ్ వ్యాప్తంగా ₹17,900 కోట్లకు పైగా విలువైన అభివృద్ధి ప్రాజెక్టులను జాతికి అంకితం చేశారు. Bhogapuramలో కార్యక్రమాన్ని భారీ స్థాయిలో నిర్వహించారు; సుమారు 13,000 నుంచి 13,500 మంది గిరిజన మహిళలు, విద్యార్థులు హాజరైన ప్రముఖులు, ప్రజల ముందు తూర్పు కనుమల సంప్రదాయ ధింసా నృత్యం ప్రదర్శించారు.",
        },
        {
          question: "Bhogapuram విమానాశ్రయ కోడ్ ఏమిటి?",
          answer:
            "Bhogapuramలోని Alluri Sitarama Raju International Airport IATA కోడ్ VTZ. ఈ కోడ్ కొత్తగా సృష్టించలేదు: షెడ్యూల్డ్ వాణిజ్య కార్యకలాపాలు Bhogapuramకు మారే రోజు 17 ఆగస్టు 2026 అర్ధరాత్రి 12:01కు ప్రస్తుత Visakhapatnam విమానాశ్రయం నుంచి బదిలీ అయింది. ఆ తేదీ తర్వాత Visakhapatnamకు లేదా అక్కడి నుంచి విమానం బుక్ చేస్తే, VTZ అంటే INS Degaలోని సివిల్ ఎన్‌క్లేవ్ కాకుండా Bhogapuram.",
        },
        {
          question: "Bhogapuram విమానాశ్రయ రన్‌వే పొడవు ఎంత?",
          answer:
            "Alluri Sitarama Raju International Airportలో భారతదేశంలోని పొడవైన రన్‌వేలలో ఒకటైన 3,800 మీటర్ల Code 4E రన్‌వే, పూర్తి పొడవు సమాంతర టాక్సీవే ఉన్నాయి. దీనికి CAT I Instrument Landing System, ఆధునిక LED ఎయిర్‌ఫీల్డ్ లైటింగ్ అమర్చారు. రన్‌వే, ఏప్రాన్‌లు Boeing 777, Boeing 787 Dreamliner, Airbus A350, Airbus A330 సహా వైడ్-బాడీ విమానాలకు అనుకూలంగా నిర్మించారు.",
        },
        {
          question: "ASR అంతర్జాతీయ విమానాశ్రయ టెర్మినల్ ఎంత పెద్దది?",
          answer:
            "Alluri Sitarama Raju International Airport ఫేజ్ 1లో ప్రాంతీయ వారసత్వ డిజైన్ అంశాలతో 78,000 చ.మీ సమీకృత ప్రయాణికుల టెర్మినల్, సంవత్సరానికి సుమారు 25,000 మెట్రిక్ టన్నుల సరుకు నిర్వహించగల ప్రత్యేక 5,000 చ.మీ కార్గో టెర్మినల్ ఉన్నాయి. బంగాళాఖాతం తీరంలోని ఈ ప్రాంతానికి ముఖ్యమైన విధంగా, టెర్మినల్ గాజు ముఖభాగం గంటకు 275 కి.మీ వరకు తుపాను గాలులను తట్టుకునేలా రూపొందించారు.",
        },
        {
          question: "Bhogapuram విమానాశ్రయం ఎంతమంది ప్రయాణికులను నిర్వహించగలదు?",
          answer:
            "Alluri Sitarama Raju International Airport ఫేజ్ 1ను సంవత్సరానికి 60 లక్షల మంది ప్రయాణికుల కోసం రూపొందించారు. మాస్టర్ ప్లాన్ ప్రకారం ఫేజ్ 2లో 1.2 కోట్లు, ఫేజ్ 3లో 1.8 కోట్లకు సామర్థ్యం పెరుగుతుంది; చివరికి సంవత్సరానికి 4 కోట్లకు పైగా ప్రయాణికుల సామర్థ్యం ఉంటుంది. అందుకే 2,203 ఎకరాలు సేకరించి, విస్తరణ కోసం సుమారు 500 ఎకరాలు రిజర్వ్ చేశారు.",
        },
        {
          question: "Bhogapuram విమానాశ్రయాన్ని ఎవరు నిర్మించి, నిర్వహిస్తున్నారు?",
          answer:
            "Alluri Sitarama Raju International Airportను GMR Groupలోని GMR Airports అనుబంధ సంస్థ GMR Visakhapatnam International Airport Limited (GVIAL) అభివృద్ధి చేసి నిర్వహిస్తోంది. DBFOT — డిజైన్, బిల్డ్, ఫైనాన్స్, ఆపరేట్, ట్రాన్స్‌ఫర్ — కన్సెషన్ కింద పబ్లిక్-ప్రైవేట్ భాగస్వామ్య పద్ధతిలో ప్రాజెక్ట్ అప్పగించారు; కన్సెషన్ కాలమంతా GMR విమానాశ్రయాన్ని వాణిజ్యపరంగా నిర్వహిస్తుంది.",
        },
        {
          question: "Bhogapuram విమానాశ్రయ నిర్మాణ వ్యయం ఎంత?",
          answer:
            "Bhogapuramలోని Alluri Sitarama Raju International Airport ప్రాజెక్ట్ వ్యయం ₹5,640 కోట్లుగా నివేదించారు; అయితే ఏ అంశాలను లెక్కిస్తారనే దానిపై ఆధారపడి ప్రధాన ప్రాజెక్ట్ పరిధికి కొన్ని నివేదికలు సుమారు ₹4,700 కోట్లని పేర్కొంటాయి. పూర్తిగా ప్రభుత్వ నిధులతో కాకుండా, GMR Visakhapatnam International Airport Limited DBFOT పద్ధతిలో పబ్లిక్-ప్రైవేట్ భాగస్వామ్యంగా నిర్మించింది.",
        },
        {
          question: "ఆంధ్రప్రదేశ్‌కు Bhogapuram విమానాశ్రయం ఎందుకు ముఖ్యమైనది?",
          answer:
            "Alluri Sitarama Raju International Airport 2014 రాష్ట్ర విభజన తర్వాత ఆంధ్రప్రదేశ్‌లో నిర్మించిన తొలి అంతర్జాతీయ విమానాశ్రయం. నౌకాదళ వైమానిక స్థావరంలోని సివిల్ ఎన్‌క్లేవ్ స్థానంలో విస్తరణకు స్థలమున్న పూర్తి వాణిజ్య విమానాశ్రయం వచ్చింది. AI ఆధారిత Airport Operations Control Centre, బయోమెట్రిక్ ప్రయాణికుల ప్రాసెసింగ్, ఆటోమేటెడ్ బ్యాగేజ్ హ్యాండ్లింగ్ ఇక్కడ ఉన్నాయి; విమానయాన విశ్వవిద్యాలయం, ఆతిథ్య అభివృద్ధి ప్రతిపాదనలతో స్థలం చుట్టూ ఏరోట్రోపాలిస్‌ను GMR ప్రణాళిక చేస్తోంది.",
        },
      ],
      further: [
        { label: "పూర్తి ASR అంతర్జాతీయ విమానాశ్రయ గైడ్", href: "/airport" },
        { label: "సమగ్ర విమానాశ్రయ గైడ్", href: "/blog/asr-international-airport-complete-guide" },
        { label: "ప్రారంభోత్సవ రోజు వివరణ", href: "/blog/bhogapuram-airport-inauguration-pm-modi" },
        { label: "అల్లూరి సీతారామరాజు ఎవరు?", href: "/blog/who-was-alluri-sitarama-raju" },
        { label: "తాజా విమానాశ్రయ వార్తలు", href: "/news" },
      ],
    },
    {
      id: "faq-flights",
      title: "విమానాలు, బదిలీలు మరియు విమానాశ్రయానికి చేరుకోవడం",
      description:
        "విమానాలు ఎప్పుడు మొదలవుతాయి, పాత Visakhapatnam విమానాశ్రయానికి ఏమవుతుంది, రోడ్డు లేదా రైలు మార్గంలో Bhogapuramకు ఎలా చేరుకోవాలి.",
      items: [
        {
          question: "Bhogapuram విమానాశ్రయం నుంచి విమానాలు ఎప్పుడు మొదలవుతాయి?",
          answer:
            "Bhogapuramలోని Alluri Sitarama Raju International Airport నుంచి షెడ్యూల్డ్ వాణిజ్య విమానాలు ఆదివారం, 17 ఆగస్టు 2026న మొదలవుతాయి. అదే రోజు IATA కోడ్ VTZ ప్రస్తుత Visakhapatnam విమానాశ్రయం నుంచి బదిలీ అవుతుంది; కాబట్టి 17 ఆగస్టు 2026 నుంచి VTZకు జారీ చేసిన టికెట్లు Bhogapuramకే. ప్రయాణానికి ముందు మీ బుకింగ్‌లో చూపిన బయలుదేరే విమానాశ్రయాన్ని, మీ ఎయిర్‌లైన్‌తోనూ తప్పనిసరిగా నిర్ధారించండి.",
        },
        {
          question: "INS Degaలోని పాత Visakhapatnam విమానాశ్రయానికి ఏమవుతుంది?",
          answer:
            "INS Degaలోని Visakhapatnam సివిల్ ఎన్‌క్లేవ్ 17 ఆగస్టు 2026 నుంచి షెడ్యూల్డ్ వాణిజ్య విమానాలను నిర్వహించడం ఆపుతుంది; 30 సంవత్సరాలు షెడ్యూల్డ్ వాణిజ్య కార్యకలాపాలకు మూసి ఉంచనున్నారు. నాన్-షెడ్యూల్డ్, చార్టర్ విమానాలు అక్కడ కొనసాగుతాయి; INS Dega క్రియాశీల సైనిక వైమానిక స్థావరంగానే ఉంటుంది. Visakhapatnamకు సంబంధించిన షెడ్యూల్డ్ ప్రయాణికుల రాకపోకలన్నీ Bhogapuramలోని Alluri Sitarama Raju International Airportకు మారతాయి.",
        },
        {
          question: "Bhogapuram విమానాశ్రయం Visakhapatnam నుంచి ఎంత దూరంలో ఉంది?",
          answer:
            "Bhogapuramలోని Alluri Sitarama Raju International Airport Visakhapatnam నగరం నుంచి సుమారు 40 నుంచి 45 కి.మీ; సాధారణ ట్రాఫిక్‌లో NH-16పై రోడ్డు మార్గంలో దాదాపు గంట పడుతుంది. రద్దీ సమయాల్లో Madhurawada, Anandapuram మీదుగా ప్రయాణం ఎక్కువసేపు పడుతుంది కాబట్టి అదనపు సమయం ఉంచుకోండి. Bhogapuram, Visakhapatnamకు ఈశాన్యంగా Srikakulam వైపు తీరంలో Vizianagaram జిల్లాలో ఉంది.",
        },
        {
          question: "Visakhapatnam నుంచి Bhogapuram విమానాశ్రయానికి ఎలా చేరుకోవాలి?",
          answer:
            "Bhogapuramలోని Alluri Sitarama Raju International Airportకు చేరుకోవడానికి ఆచరణాత్మక మార్గం రోడ్డు ప్రయాణమే. చాలా మంది Visakhapatnam నుంచి Madhurawada, Anandapuram మీదుగా NH-16పై ఈశాన్యంగా టాక్సీ, యాప్ క్యాబ్ లేదా సొంత వాహనంలో దాదాపు గంట ప్రయాణిస్తారు. తీరంలోని Bhimli బీచ్ రోడ్డు నెమ్మదైనప్పటికీ అందమైన ప్రత్యామ్నాయం. తెల్లవారుజాము విమానాల కోసం ముందురాత్రే వాహనం బుక్ చేసి, వర్షాకాలంలో అదనపు సమయం కేటాయించండి.",
        },
        {
          question: "Bhogapuram విమానాశ్రయానికి దగ్గర రైల్వే స్టేషన్ ఏది?",
          answer:
            "Bhogapuramలో రైల్వే స్టేషన్ లేదు. ఉపయోగించదగిన దగ్గరి స్టేషన్లు Vizianagaram Junction (VZM), Nellimarla; రెండూ Alluri Sitarama Raju International Airport నుంచి సుమారు 20 నుంచి 30 నిమిషాల డ్రైవ్ దూరంలో ఉన్నాయి. Visakhapatnam Junction ఈ ప్రాంతంలో అతిపెద్ద స్టేషన్, కానీ రోడ్డు మార్గంలో దాదాపు గంట దూరం. చివరి దశ ప్రయాణానికి టాక్సీ లేదా ముందుగా బుక్ చేసిన బదిలీని ఏర్పాటు చేసుకోండి.",
        },
        {
          question: "Bhogapuram విమానాశ్రయంలో పార్కింగ్ ఉందా?",
          answer:
            "Alluri Sitarama Raju International Airport ఫేజ్ 1 ల్యాండ్‌సైడ్ ప్రణాళికలో 78,000 చ.మీ ప్రయాణికుల టెర్మినల్‌తో పాటు కర్బ్‌సైడ్ డ్రాప్-ఆఫ్, ప్రాంగణంలో కార్ పార్కింగ్ ఉన్నాయి. 31 జూలై 2026 నాటికి ఆపరేటర్ GMR Visakhapatnam International Airport Limited వివరణాత్మక పార్కింగ్ టారిఫ్‌లు, దీర్ఘకాల పార్కింగ్ ఎంపికలను ప్రకటించలేదు. కారును కొన్ని రోజులు ఉంచాలనుకుంటే, ప్రస్తుత రేట్లను ముందుగా ఆపరేటర్‌తో నిర్ధారించండి.",
        },
        {
          question: "Bhogapuram విమానాశ్రయం నుంచి ఏ ఎయిర్‌లైన్లు నడుస్తాయి?",
          answer:
            "17 ఆగస్టు 2026న వాణిజ్య కార్యకలాపాలు మొదలయ్యే సమయానికి దగ్గరగా Alluri Sitarama Raju International Airport షెడ్యూల్లను ఎయిర్‌లైన్లు ప్రకటిస్తాయి. IATA కోడ్ VTZ ప్రస్తుత Visakhapatnam విమానాశ్రయం నుంచి బదిలీ అవుతుంది కాబట్టి, ప్రస్తుతం Visakhapatnam విమానాలుగా చూపుతున్న సేవలు ఆ తేదీ నుంచి Bhogapuram నుంచి నడుస్తాయని భావిస్తున్నారు. రూట్లు, సమయాలు మారవచ్చు; బుకింగ్‌కు ముందు నేరుగా ఎయిర్‌లైన్‌తో తనిఖీ చేయండి లేదా మా వార్తల పేజీని చూడండి.",
        },
        {
          question: "Bhogapuram విమానాశ్రయం నుంచి అంతర్జాతీయ విమానాలు ఉంటాయా?",
          answer:
            "Alluri Sitarama Raju International Airportకు అంతర్జాతీయ విమానాశ్రయ హోదా ఉంది; దీర్ఘదూర కార్యకలాపాలకు అనువుగా 3,800 మీటర్ల Code 4E రన్‌వే, CAT I Instrument Landing System, సంవత్సరానికి 60 లక్షల ప్రయాణికుల సామర్థ్యమున్న టెర్మినల్ ఉన్నాయి. Boeing 777, Boeing 787, Airbus A350, Airbus A330 విమానాలను నిర్వహించగలదు. నిర్దిష్ట అంతర్జాతీయ రూట్లు ఎయిర్‌లైన్ ప్రకటనలపై ఆధారపడతాయి కాబట్టి, సంబంధిత సంస్థతో నిర్ధారించండి.",
        },
      ],
      further: [
        { label: "విమానాలు మరియు VTZ కోడ్ మార్పు", href: "/blog/bhogapuram-airport-flights-vtz-code-shift" },
        { label: "Vizag నుంచి విమానాశ్రయానికి ఎలా చేరాలి", href: "/blog/how-to-reach-bhogapuram-airport-from-visakhapatnam" },
        { label: "విమానాశ్రయ సౌకర్యాలు మరియు టెర్మినల్", href: "/airport" },
        { label: "తాజా విమాన వార్తలు", href: "/news" },
      ],
    },
    {
      id: "faq-stays",
      title: "హోటళ్లు, OYO, Airbnb మరియు దగ్గరలో ఎక్కడ బస చేయాలి",
      description:
        "Bhogapuram ఇంకా సెమీ-గ్రామీణ ప్రాంతం; అందువల్ల స్టార్ రేటింగ్ కంటే ఏ పట్టణంలో బుక్ చేస్తున్నారనేదే ముఖ్యం.",
      items: [
        {
          question: "Bhogapuram విమానాశ్రయం దగ్గర హోటళ్లు ఉన్నాయా?",
          answer:
            "Bhogapuram ఇంకా సెమీ-గ్రామీణ ప్రాంతం; బ్రాండెడ్ హోటళ్లు చాలా తక్కువ. అందువల్ల చాలామంది మూడు ప్రాంతాల్లో ఒకదానిలో బస చేస్తారు: విమానాశ్రయ కారిడార్‌కు దగ్గర బీచ్ పట్టణమైన Bheemunipatnam (Bhimli); రిసార్ట్‌లు ఉన్న Rushikonda; లేదా దాదాపు గంట దూరంలోని, బిజినెస్ మరియు బడ్జెట్ హోటళ్లు అత్యధికంగా దొరికే Visakhapatnam నగరం. టెర్మినల్‌కు దగ్గరలో తక్కువ ఖర్చుతో ఉండేందుకు Vizianagaram పట్టణం ఆచరణాత్మక ఎంపిక.",
        },
        {
          question: "Bhogapuram విమానాశ్రయం దగ్గర OYO బుక్ చేయవచ్చా?",
          answer:
            "Alluri Sitarama Raju International Airport చుట్టూ OYOలో కనిపించే బడ్జెట్ గదులు Bhogapuram గ్రామంలో కాకుండా Vizianagaram పట్టణం, Bhimli, Visakhapatnamలో ఎక్కువగా ఉన్నాయి. వసతుల మధ్య నాణ్యతలో చాలా తేడా ఉంటుంది; తాజా సమీక్షలు చదవండి, మీ బుకింగ్‌ను వసతి అంగీకరిస్తోందో ఫోన్‌లో నిర్ధారించండి, యాప్ చూపే సరళరేఖ దూరం కాకుండా విమానాశ్రయానికి నిజమైన రోడ్డు దూరాన్ని తనిఖీ చేయండి.",
        },
        {
          question: "Bhogapuram విమానాశ్రయం దగ్గర Airbnb ఉందా?",
          answer:
            "Alluri Sitarama Raju International Airport దగ్గర Airbnbలో ఉన్న హోమ్‌స్టేలు, సర్వీస్డ్ అపార్ట్‌మెంట్లు, విల్లాలు ఎక్కువగా Bhimli, Rushikonda, Visakhapatnamలో ఉన్నాయి; Bhogapuram, Tagarapuvalasa కారిడార్‌లో కొన్ని ఫార్మ్-స్టే తరహా వసతులు ఉన్నాయి. ఏదైనా బుక్ చేసే ముందు రద్దు విధానాన్ని నిర్ధారించండి, హోస్ట్ విమానాశ్రయ బదిలీ ఏర్పాటు చేస్తారా అని అడగండి, NH-16పై నిజమైన డ్రైవింగ్ సమయాన్ని తనిఖీ చేయండి.",
        },
        {
          question: "ASR అంతర్జాతీయ విమానాశ్రయం దగ్గర బసకు ఉత్తమ ప్రాంతం ఏది?",
          answer:
            "బీచ్, ప్రశాంతత కోసం Alluri Sitarama Raju International Airportకు దగ్గర బీచ్ పట్టణమైన Bheemunipatnam (Bhimli)లో ఉండండి. రిసార్ట్‌లు, సముద్ర దృశ్యాల కోసం Rushikondaను ఎంచుకోండి. ఎక్కువ హోటల్ ఎంపికలు, రెస్టారెంట్లు, వ్యాపార సదుపాయాల కోసం NH-16పై దాదాపు గంట దూరంలోని Visakhapatnam నగరంలో ఉండండి. విమానాశ్రయం, రైల్వే రెండింటికీ దగ్గరలో చవకైన మంచం కావాలంటే Vizianagaram పట్టణం అనుకూలం.",
        },
        {
          question: "Bhogapuram నుంచి తెల్లవారుజాము విమానానికి ఎక్కడ బస చేయాలి?",
          answer:
            "Alluri Sitarama Raju International Airport నుంచి ఉదయం 8 గంటలలోపు విమానం ఉంటే, దాదాపు గంట దూరంలోని మధ్య Visakhapatnamకు బదులు టెర్మినల్ నుంచి సుమారు 30 నిమిషాల పరిధిలోని Bhimli, Vizianagaram పట్టణం లేదా NH-16పై Tagarapuvalasa–Bhogapuram ప్రాంతంలో ఉండండి. 24 గంటల రిసెప్షన్ ఉందో నిర్ధారించండి, ముందస్తు చెక్-అవుట్ గురించి అడగండి, ముందురాత్రే క్యాబ్ బుక్ చేయండి.",
        },
        {
          question: "Visakhapatnamలో బస చేసి Bhogapuram నుంచి విమానం అందుకోవచ్చా?",
          answer:
            "అవును. Alluri Sitarama Raju International Airport Visakhapatnam నగరం నుంచి సుమారు 40 నుంచి 45 కి.మీ, NH-16పై రోడ్డు మార్గంలో దాదాపు గంట దూరం. పగటి విమానాలకు Visakhapatnamలో బస సౌకర్యవంతం; హోటళ్లు, రెస్టారెంట్ల ఎంపిక కూడా చాలా ఎక్కువ. చాలా తెల్లవారుజామున బయలుదేరే విమానాలకు Madhurawada, Anandapuram ట్రాఫిక్‌ను పరిగణనలోకి తీసుకుని విమాన సమయానికి కనీసం రెండున్నర గంటల ముందు బయలుదేరండి.",
        },
      ],
      further: [
        { label: "విమానాశ్రయం దగ్గర హోటళ్లు మరియు బస", href: "/hotels" },
        { label: "హోటల్ గైడ్: ఎక్కడ బుక్ చేయాలి", href: "/blog/hotels-near-bhogapuram-airport" },
        { label: "దగ్గరలో చేయదగినవి", href: "/tourist-places" },
        { label: "విమానాశ్రయ బదిలీల వివరణ", href: "/blog/how-to-reach-bhogapuram-airport-from-visakhapatnam" },
      ],
    },
    {
      id: "faq-property",
      title: "రియల్ ఎస్టేట్, భూమి ధరలు మరియు పెట్టుబడి",
      description:
        "కింద ఇచ్చిన ధరలు స్థానిక లిస్టింగ్‌లు, బ్రోకర్ల నుంచి సేకరించిన మార్కెట్ అంచనాలు; అధికారిక రేట్లు కావు. కొనేముందు ప్రతిదాన్నీ క్షేత్రస్థాయిలో నిర్ధారించండి.",
      items: [
        {
          question: "Bhogapuram విమానాశ్రయం దగ్గర భూమి ధర ఎంత?",
          answer:
            "Bhogapuram విమానాశ్రయ కారిడార్‌లో భూమిని చదరపు గజానికి సుమారు ₹22,000గా, దగ్గరి Denkadaలో సుమారు ₹15,000గా చెబుతున్నారు. ప్లాట్ రేట్లు సాధారణంగా చదరపు అడుగుకు ₹1,450 నుంచి ₹2,050 మధ్య, సగటు ఫ్లాట్ రేటు చదరపు అడుగుకు సుమారు ₹1,800. ఇవి స్థానిక లిస్టింగ్‌లు, బ్రోకర్ల నుంచి వచ్చిన మార్కెట్ అంచనాలు మాత్రమే; అధికారిక రేట్లు కావు. నిర్ణయం తీసుకునే ముందు ప్రస్తుత ధరలను నిర్ధారించండి.",
        },
        {
          question: "Bhogapuram భూమి ధరలు ఎంత పెరిగాయి?",
          answer:
            "Alluri Sitarama Raju International Airport వాలిడేషన్ ఫ్లైట్ తర్వాత కీలక ప్రాంతాల్లో భూమి ధరలు సుమారు 20 నుంచి 30 శాతం పెరిగాయి; గత ఏడాదిలో సుమారు 12.5 శాతం పెరుగుదల ఉంది. 2028 వరకు 18 నుంచి 22 శాతం సమ్మిళిత వార్షిక వృద్ధి రేటు ఉంటుందని రియల్టర్లు అంచనా వేస్తున్నారు. దీనిని హామీగా కాకుండా ఆసక్తి ఉన్న వర్గాల అంచనాగా మాత్రమే చూడండి — సమీపకాల వార్తల్లో చాలా భాగం ఇప్పటికే ధరలో ప్రతిబింబించింది.",
        },
        {
          question: "Bhogapuram దగ్గర ప్లాట్ లేదా ఫ్లాట్ నిజంగా ఎంత ఖర్చవుతుంది?",
          answer:
            "సూచనాత్మకంగా, ప్రస్తుత చదరపు అడుగు రేట్ల ప్రకారం Bhogapuram ప్రాంతంలో 1,000 చ.అ నివాస ప్లాట్ సుమారు ₹18 లక్షలు, 2BHK ఫ్లాట్ సుమారు ₹16.2 లక్షలు, 1BHK సుమారు ₹10.8 లక్షలు. అనుమతి స్థితి, రోడ్డు ముఖభాగం, NH-16 నుంచి దూరాన్ని బట్టి ధరల్లో పెద్ద తేడా ఉంటుంది; కాబట్టి వీటిని స్థిర ధరలుగా కాకుండా చర్చలకు ప్రారంభ అంచనాలుగా చూడండి.",
        },
        {
          question: "Bhogapuram విమానాశ్రయం దగ్గర కొనడానికి ఉత్తమ ప్రాంతాలు ఏవి?",
          answer:
            "Alluri Sitarama Raju International Airport చుట్టూ చురుకైన కారిడార్లు Bhogapuram, Denkada, Natavalasa, Nellimarla, Kothavalasa, Tagarapuvalasa, Anandapuram, Bheemili (Bhimli) ప్రాంతం, అలాగే NH-16 రోడ్డు ముఖభాగం. Denkada ధర Bhogapuram కంటే తక్కువ; Anandapuram, Tagarapuvalasaలు Visakhapatnamకు దగ్గరగా, మరింత అభివృద్ధి చెందాయి. NH-16కు, Pusapatirega, Pydibhimavaram ఫార్మా కేంద్రాలకు దగ్గరగా ఉండటం అద్దె డిమాండ్‌కు మద్దతిస్తుంది.",
        },
        {
          question: "Bhogapuram మంచి పెట్టుబడినా?",
          answer:
            "Bhogapuram ఐదు నుంచి ఏడు సంవత్సరాల పెట్టుబడి; వెంటనే నివసించడానికి సిద్ధమైన శివారు కాదు. ప్రేరకాలు నిజమైనవే: 60 లక్షల ప్రయాణికుల విమానాశ్రయం, GMR ప్రణాళికలోని ఏరోట్రోపాలిస్, Pusapatirega, Pydibhimavaramలో ఔషధ రంగ ఉద్యోగాలు. కానీ ప్రాంతం ఇంకా సెమీ-గ్రామీణం, సామాజిక మౌలిక సదుపాయాలు వెనుకబడి ఉన్నాయి, కీలక ప్రాంతాల్లో ధరలు ఇప్పటికే 20 నుంచి 30 శాతం పెరిగాయి. త్వరగా తిరిగి అమ్మాలనే ఉద్దేశంతో కాకుండా, దీర్ఘకాలం ఉంచగల అనుమతి పొందిన భూమినే కొనండి.",
        },
        {
          question: "Bhogapuramలో ప్లాట్ కొనేముందు ఏ అనుమతులు తనిఖీ చేయాలి?",
          answer:
            "VMRDA ఆమోదించిన లేఅవుట్ తప్పనిసరిగా ఉండాలి; డెవలపర్ ప్రాజెక్టుగా విక్రయించే దేనికైనా RERA రిజిస్ట్రేషన్ ఉండాలి. టైటిల్ చైన్‌ను తనిఖీ చేసి, అనుమతించిన భూమి వినియోగం మీరు నిర్మించాలనుకునే దానికి సరిపోతుందో నిర్ధారించండి. CREDAI Vizianagaram సభ్య డెవలపర్లకు ప్రాధాన్యం ఇవ్వండి, ప్రతి పత్రాన్నీ స్వతంత్ర స్థానిక న్యాయవాదితో పరిశీలించండి; బ్రోచర్, లేఅవుట్ బోర్డు లేదా బ్రోకర్ మౌఖిక హామీపై ఎప్పుడూ ఆధారపడవద్దు.",
        },
        {
          question: "Bhogapuram విమానాశ్రయం దగ్గర ఆస్తి కొనడంలో రిస్క్‌లు ఏమిటి?",
          answer:
            "ప్రధాన రిస్క్‌లు: అనుమతి లేని లేఅవుట్లను అనుమతి ఉన్నవిగా విక్రయించడం, మార్పిడి చేసిన వ్యవసాయ భూములపై అస్పష్టమైన టైటిళ్లు, 20 నుంచి 30 శాతం పెరుగుదల తర్వాత ఎన్నో ఏళ్ల భవిష్యత్ వృద్ధిని ముందే కలుపుకున్న ధర చెల్లించడం. Bhogapuram సెమీ-గ్రామీణ ప్రాంతం కాబట్టి అద్దె రాబడి తక్కువగా, తిరిగి అమ్మకం నెమ్మదిగా ఉండవచ్చు. కొనుగోలును ఐదు నుంచి ఏడు సంవత్సరాలు తాకకుండా ఉంచగల లిక్విడ్ కాని మూలధనంగా చూడండి.",
        },
        {
          question: "Bhogapuram ఆస్తి ధరలు Visakhapatnamతో పోలిస్తే ఎలా ఉన్నాయి?",
          answer:
            "Bhogapuram చాలా చవక. Bhogapuram ప్రాంతంలో సగటు ఫ్లాట్ రేటు చదరపు అడుగుకు సుమారు ₹1,800; Visakhapatnam నగరమంతటా అది సుమారు ₹5,200. దాదాపు మూడో వంతు ధర చెల్లిస్తారు; ప్రతిగా విమానాశ్రయ ఆధారిత వృద్ధి వెంటనే కాకుండా వచ్చే ఐదు నుంచి ఏడు సంవత్సరాల్లో జరుగుతుందనే రిస్క్‌ను తీసుకుంటారు.",
        },
      ],
      further: [
        { label: "Bhogapuram రియల్ ఎస్టేట్ కేంద్రం", href: "/real-estate" },
        { label: "భూమి మరియు ప్లాట్ ధరల గైడ్", href: "/blog/bhogapuram-land-plot-prices-investment-guide" },
        { label: "కొనేముందు చట్టపరమైన చెక్‌లిస్ట్", href: "/blog/buying-plots-in-bhogapuram-legal-checklist" },
        { label: "ఏరోట్రోపాలిస్, ఉద్యోగాలు మరియు ప్రభావం", href: "/blog/bhogapuram-aerotropolis-jobs-economic-impact" },
      ],
    },
    {
      id: "faq-bhogapuram",
      title: "Bhogapuram పట్టణం మరియు ప్రాంతం గురించి",
      description:
        "Bhogapuram ఎక్కడ ఉంది, ఈ ప్రాంతం దేనికి ప్రసిద్ధి, టెర్మినల్ నుంచి కొన్ని గంటల్లో చూడదగినవి ఏమిటి.",
      items: [
        {
          question: "Bhogapuram ఎక్కడ ఉంది?",
          answer:
            "Bhogapuram ఆంధ్రప్రదేశ్ ఉత్తర భాగంలోని Vizianagaram జిల్లాలో, బంగాళాఖాతం తీరంలో Visakhapatnam, Srikakulam మధ్య ఉన్న తీర మండలం. NH-16 వెంబడి Visakhapatnam నగరానికి ఈశాన్యంగా సుమారు 40 నుంచి 45 కి.మీ, రోడ్డు మార్గంలో దాదాపు గంట దూరంలో ఉంది; ఇప్పుడు Alluri Sitarama Raju International Airport ఉన్న ప్రాంతంగా ఎక్కువగా ప్రసిద్ధి చెందింది.",
        },
        {
          question: "Bhogapuram ఏ జిల్లాలో ఉంది, దాని పిన్ కోడ్ ఏమిటి?",
          answer:
            "Bhogapuram ఆంధ్రప్రదేశ్‌లోని Vizianagaram జిల్లాలో ఉంది; దాని పిన్ కోడ్ 535216. ఈ ప్రాంతం ఉత్తరాంధ్రలో భాగం; Visakhapatnam, Vizianagaram, Srikakulam జిల్లాలు కలిపిన ప్రాంతాన్నే ఉత్తరాంధ్ర అంటారు. దగ్గరి పెద్ద పట్టణం Vizianagaram — రోడ్డు మార్గంలో సుమారు 20 నుంచి 30 నిమిషాలు; దగ్గరి పెద్ద నగరం Visakhapatnam.",
        },
        {
          question: "Bhogapuram దేనికి ప్రసిద్ధి?",
          answer:
            "Bhogapuram ప్రస్తుతం 2014 రాష్ట్ర విభజన తర్వాత ఆంధ్రప్రదేశ్‌లో నిర్మించిన తొలి అంతర్జాతీయ విమానాశ్రయమైన Alluri Sitarama Raju International Airportకు ప్రసిద్ధి. విమానాశ్రయానికి ముందు ఇది వ్యవసాయ భూములు, మత్స్యకార గ్రామాలున్న ప్రశాంత తీర మండలం. విస్తృత ప్రాంతంలో Pusapatirega, Pydibhimavaram వద్ద ఔషధ తయారీ పరిశ్రమ ఉంది; పాత బీచ్ పట్టణం Bheemunipatnam (Bhimli) తీరంలో కొద్దిదూరంలోనే ఉంది.",
        },
        {
          question: "Bhogapuram విమానాశ్రయం దగ్గర ఉత్తమ పర్యాటక ప్రదేశాలు ఏవి?",
          answer:
            "Alluri Sitarama Raju International Airportకు దగ్గరి ఆకర్షణలు Bheemunipatnam (Bhimli) బీచ్; Vizianagaramలో 15 ఎకరాల విల్లు ఆకారంలోని రామనారాయణం ఆలయ సముదాయం, Vizianagaram Fort. రెండు నుంచి మూడు గంటల డ్రైవ్‌లో సింహాచలం ఆలయం, Visakhapatnam నుంచి సుమారు 88 కి.మీ దూరంలోని అనంతగిరి కొండల బొర్రా గుహలు, 115 నుంచి 120 కి.మీ దూరంలోని అరకు లోయ, Srikakulamలోని శ్రీకూర్మం, అరసవల్లి ఆలయాలు ఉన్నాయి.",
        },
        {
          question: "Bhogapuram దగ్గర బీచ్ ఉందా?",
          answer:
            "ఉంది. సాధారణంగా Bhimliగా పిలిచే Bheemunipatnam, Bhogapuram విమానాశ్రయ కారిడార్‌కు దగ్గర బీచ్ పట్టణం; టెర్మినల్ నుంచి సులభంగా చేరవచ్చు. దక్షిణంగా Visakhapatnam వైపు Rushikonda, RK Beach, Yarada ఉన్నాయి. ఉత్తరంగా Srikakulam జిల్లా తీరంలో ప్రశాంతమైన Kalingapatnam, Baruva బీచ్‌లు ఉన్నాయి. ఈ తీరంలో ప్రవాహాలు బలంగా ఉండవచ్చు; పర్యవేక్షణ ఉన్న చోట మాత్రమే ఈదండి.",
        },
        {
          question: "Bhogapuram, ఉత్తరాంధ్రను సందర్శించడానికి ఉత్తమ సమయం ఎప్పుడు?",
          answer:
            "ఉత్తరాంధ్ర తీరంలో అక్టోబర్ నుంచి ఫిబ్రవరి వరకు వాతావరణం పొడిగా, మృదువుగా ఉంటుంది; Bhimli, Rushikonda, Vizianagaram, Srikakulam ఆలయాల సందర్శనకు ఇదే సరైన కాలం. అరకు లోయ, బొర్రా గుహలు ఏడాదిలో ఎక్కువ కాలం ఆహ్లాదకరంగా ఉంటాయి; ఆంధ్రప్రదేశ్‌లో అత్యంత చల్లని ప్రాంతమైన లంబసింగి డిసెంబర్, జనవరిలో అత్యుత్తమంగా ఉంటుంది.",
        },
      ],
      further: [
        { label: "ఉత్తరాంధ్రలో పర్యాటక ప్రదేశాలు", href: "/tourist-places" },
        { label: "విమానాశ్రయం దగ్గర సందర్శించదగిన ప్రదేశాలు", href: "/blog/tourist-places-near-bhogapuram-airport" },
        { label: "అల్లూరి సీతారామరాజు ఎవరు?", href: "/blog/who-was-alluri-sitarama-raju" },
        { label: "Bhogaapuram.com గురించి", href: "/about" },
      ],
    },
  ],
  fastFacts: [
    { label: "అధికారిక పేరు", value: "Alluri Sitarama Raju International Airport (ASR అంతర్జాతీయ విమానాశ్రయం)" },
    { label: "IATA కోడ్", value: "VTZ — 17 ఆగస్టు 2026 అర్ధరాత్రి 12:01కు Visakhapatnam నుంచి బదిలీ" },
    { label: "స్థానం", value: "Bhogapuram, Vizianagaram జిల్లా, ఆంధ్రప్రదేశ్ — పిన్ 535216" },
    { label: "ప్రారంభోత్సవం", value: "శనివారం, 1 ఆగస్టు 2026న ప్రధానమంత్రి నరేంద్ర మోదీ" },
    { label: "వాణిజ్య విమానాలు", value: "ఆదివారం, 17 ఆగస్టు 2026 నుంచి" },
    { label: "Visakhapatnam నుంచి దూరం", value: "40–45 కి.మీ, NH-16పై రోడ్డు మార్గంలో సుమారు 1 గంట" },
    { label: "రన్‌వే", value: "3,800 మీ, Code 4E, CAT I ILS మరియు పూర్తి పొడవు సమాంతర టాక్సీవే" },
    { label: "టెర్మినల్ & సామర్థ్యం", value: "78,000 చ.మీ టెర్మినల్, ఫేజ్ 1లో సంవత్సరానికి 60 లక్షల ప్రయాణికులు" },
    { label: "డెవలపర్", value: "GMR Visakhapatnam International Airport Limited (GVIAL), DBFOT పద్ధతిలో PPP" },
    { label: "ప్రాజెక్ట్ వ్యయం", value: "₹5,640 కోట్లు" },
  ],
  page: {
    crumb: "తరచు అడిగే ప్రశ్నలు",
    eyebrow: "మార్కెటింగ్ కాదు, సమాధానాలు",
    title: "Bhogapuram & ASR విమానాశ్రయ FAQ",
    description:
      "Bhogapuram, Alluri Sitarama Raju International Airport గురించి నలభై ప్రశ్నలకు సూటి సమాధానాలు — పౌర విమానయాన మంత్రిత్వ శాఖ నోటిఫికేషన్లు, స్థిరపడిన జాతీయ పత్రికల ఆధారాలతో.",
    badges: [
      "40 ప్రశ్నలకు సమాధానాలు",
      "31 జూలై 2026న నవీకరణ",
      "విమానాశ్రయం · విమానాలు · హోటళ్లు · ఆస్తి",
    ],
    quickQuestion: "Bhogapuram విమానాశ్రయం అంటే ఏమిటి, విమానాలు ఎప్పుడు మొదలవుతాయి?",
    quickAnswer:
      "ఆంధ్రప్రదేశ్‌లోని Vizianagaram జిల్లా Bhogapuramలో ఉన్న Alluri Sitarama Raju International Airport (ASR అంతర్జాతీయ విమానాశ్రయం, IATA: VTZ)ను ప్రధానమంత్రి నరేంద్ర మోదీ శనివారం, 1 ఆగస్టు 2026న ప్రారంభించారు; షెడ్యూల్డ్ వాణిజ్య విమానాలు ఆదివారం, 17 ఆగస్టు 2026న మొదలవుతాయి. ఇది Visakhapatnam నుంచి 40 నుంచి 45 కి.మీ దూరంలో ఉంది; GMR ₹5,640 కోట్లతో నిర్మించింది; 3,800 మీటర్ల రన్‌వే, సంవత్సరానికి 60 లక్షల ప్రయాణికుల సామర్థ్యం ఉన్నాయి.",
    introStart:
      "Bhogapuram గురించి ప్రజలు నిజంగా అడిగే ప్రశ్నలను ఈ పేజీ ఒకచోట చేర్చింది — విమానాశ్రయం, విమానాలు, హోటళ్లు, భూమి ధరలు, ప్రాంతం. ప్రతి సమాధానాన్నీ విడిగా చదివినా పూర్తిగా అర్థమయ్యేలా రాశాం. ఒక అంశానికి మరింత వివరణ అవసరమైతే పూర్తి గైడ్‌కు లింక్ ఇస్తాం:",
    airportLink: "ASR అంతర్జాతీయ విమానాశ్రయ గైడ్",
    afterAirportLink: ",",
    realEstateLink: "Bhogapuram రియల్ ఎస్టేట్ కేంద్రం",
    afterRealEstateLink: ", మా",
    hotelsLink: "హోటళ్లు మరియు బస డైరెక్టరీ",
    beforeTouristLink: "మరియు",
    touristLink: "పర్యాటక ప్రదేశాల సమగ్ర జాబితా",
    sourcesStart:
      "విమానాశ్రయ వివరాలు పౌర విమానయాన మంత్రిత్వ శాఖ నోటిఫికేషన్లు, జాతీయ పత్రికా కథనాల నుంచి వస్తాయి. ఆస్తి ధరలు మార్కెట్ అంచనాలు మాత్రమే, అధికారిక రేట్లు కావు — నిర్ణయం తీసుకునే ముందు నిర్ధారించండి. పాతబడిన సమాచారం కనిపించిందా?",
    tellUs: "మాకు చెప్పండి",
    sourcesEnd: "మేము సరిచేస్తాం.",
    factsCaption: "Bhogapuram విమానాశ్రయం ఒక చూపులో",
    navAria: "FAQ అంశానికి వెళ్లండి",
    jumpTo: "ఒక అంశానికి వెళ్లండి",
    ctaTitle: "Bhogapuram గురించి ఇంకా ప్రశ్న ఉందా?",
    ctaDescription:
      "మమ్మల్ని నేరుగా అడగండి లేదా పాతబడిన సమాచారం కనిపిస్తే సవరణ పంపండి. ప్రతిదాన్నీ చదివి పేజీని నవీకరిస్తాం.",
    ctaPrimary: "మమ్మల్ని సంప్రదించండి",
    ctaSecondary: "విమానాశ్రయ గైడ్ చదవండి",
  },
};

const proseLink =
  "font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary";

function FurtherReading({
  links,
  label,
}: {
  links: { label: string; href: string }[];
  label: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-2xl border bg-muted/40 px-4 py-3.5">
      <span className="pr-1 text-sm font-semibold text-foreground">{label}</span>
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

export default async function FaqPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const copy = pickCopy(locale, enCopy, teCopy);
  const { faqGroups, fastFacts, page } = copy;
  const allFaqItems = faqGroups.flatMap((group) => group.items);
  const crumbs = [
    { name: dict.common.home, href: "/" },
    { name: page.crumb, href: "/faq" },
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
        <div className="container-page flex flex-col gap-10">
          <QuickAnswer question={page.quickQuestion} label={dict.common.quickAnswer}>
            <p>{page.quickAnswer}</p>
          </QuickAnswer>

          <Stagger className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div className="flex flex-col gap-4">
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                {page.introStart}{" "}
                <Link href="/airport" className={proseLink}>
                  {page.airportLink}
                </Link>
                {page.afterAirportLink}{" "}
                <Link href="/real-estate" className={proseLink}>
                  {page.realEstateLink}
                </Link>
                {page.afterRealEstateLink}{" "}
                <Link href="/hotels" className={proseLink}>
                  {page.hotelsLink}
                </Link>{" "}
                {page.beforeTouristLink}{" "}
                <Link href="/tourist-places" className={proseLink}>
                  {page.touristLink}
                </Link>
                .
              </p>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                {page.sourcesStart}{" "}
                <Link href="/contact" className={proseLink}>
                  {page.tellUs}
                </Link>{" "}
                {page.sourcesEnd}
              </p>
            </div>

            <KeyFacts caption={page.factsCaption} rows={fastFacts} />
          </Stagger>

          <nav aria-label={page.navAria} className="rounded-2xl border bg-card p-5 sm:p-6">
            <p className="pb-3 text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase">
              {page.jumpTo}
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
              <FurtherReading links={group.further} label={dict.common.goDeeper} />
            </div>
          ))}

          <LeadPanel enquiryType="general" source="/faq" />

          <CtaBand
            title={page.ctaTitle}
            description={page.ctaDescription}
            primary={{ label: page.ctaPrimary, href: "/contact?type=general&source=%2Ffaq" }}
            secondary={{ label: page.ctaSecondary, href: "/airport" }}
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
