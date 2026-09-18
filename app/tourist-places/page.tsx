import type { Metadata } from "next";
import Link from "next/link";
import {
  BinocularsIcon,
  CompassIcon,
  LandmarkIcon,
  LightbulbIcon,
  MapPinIcon,
  MountainSnowIcon,
  RouteIcon,
  SunIcon,
  WavesIcon,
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
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { pickCopy } from "@/lib/i18n/pick";
import { breadcrumbSchema, buildMetadata, faqSchema, graph, itemListSchema } from "@/lib/seo";
import { keywordsFor } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Tourist Places Near Bhogapuram Airport",
  description:
    "Beaches, temples, Buddhist stupas and Eastern Ghats hill stations near Bhogapuram airport, with approximate distances, drive times, itineraries and the best time to visit.",
  path: "/tourist-places",
  keywords: keywordsFor("travel", "local"),
});

/* -------------------------------------------------------------------------- */
/*  Data                                                                       */
/* -------------------------------------------------------------------------- */

type Place = {
  name: string;
  type: string;
  distance: string;
  why: string;
  tip: string;
};

const beaches: Place[] = [
  {
    name: "Bheemunipatnam (Bhimli)",
    type: "Beach town",
    distance: "~20 km · about 30 min",
    why: "The closest beach town to the airport corridor and the easiest first stop after landing. A wide, shallow bay sits beside the old Dutch cemetery and the remains of one of the earliest European settlements on this coast.",
    tip: "Go early. The light is best before 9 am, and the Bhimli–Rushikonda beach road is one of the finest coastal drives in India.",
  },
  {
    name: "Rushikonda Beach",
    type: "Beach",
    distance: "~30 km · about 45 min",
    why: "The best-equipped beach near Visakhapatnam: soft sand, a sheltered cove and water-sports operators. Choose it when you want a beach day with facilities rather than solitude.",
    tip: "Weekday mornings are far calmer than weekends. Swim only where lifeguards are on duty.",
  },
  {
    name: "RK Beach, Visakhapatnam",
    type: "Promenade",
    distance: "~45 km · about 1 hr 15 min",
    why: "Ramakrishna Beach is the city's promenade — the submarine museum, the aircraft museum and a long line of food carts sit along it. A walking-and-watching beach rather than a swimming one.",
    tip: "Come for sunrise or after 5 pm. The undertow here is strong, so treat it as a promenade, not a swim.",
  },
  {
    name: "Yarada Beach",
    type: "Beach",
    distance: "~60 km · about 1 hr 45 min",
    why: "A crescent of sand held between headlands beyond Dolphin's Nose, reached on a hill road with long views over the Bay of Bengal. Much quieter than anything inside the city.",
    tip: "The final stretch is a narrow ghat road. Avoid it after dark and during heavy rain.",
  },
  {
    name: "Kalingapatnam",
    type: "Historic port",
    distance: "~90 km · about 2 hrs",
    why: "An old trading port at the mouth of the Vamsadhara in Srikakulam district, with an empty sweep of beach, a dargah and traces of Dutch-era commerce.",
    tip: "Facilities are minimal — carry water and food, and loop it together with Salihundam and Srikurmam in one day.",
  },
  {
    name: "Baruva",
    type: "Beach",
    distance: "~150 km · about 3 hrs",
    why: "Close to the Odisha border, where the Mahendra Tanaya river meets the sea between casuarina groves. One of the least developed and most peaceful beaches in Andhra Pradesh.",
    tip: "Better as an overnight stop on a northern coastal run than as a day trip from the airport.",
  },
];

const temples: Place[] = [
  {
    name: "Simhachalam Temple",
    type: "Temple",
    distance: "~40 km · about 1 hr",
    why: "The hilltop shrine of Varaha Lakshmi Narasimha, roughly 30 km from Visakhapatnam city, is the best known temple in North Andhra. The deity stays covered in sandalwood paste all year except on Chandanotsavam.",
    tip: "Arrive before 8 am to stay ahead of the queues. The hill road is steep but paved the whole way up.",
  },
  {
    name: "Ramanarayanam, Vizianagaram",
    type: "Temple complex",
    distance: "~30 km · about 45 min",
    why: "A bow-shaped temple complex spread across 15 acres on Korukonda Road, about 6 km from Vizianagaram town, retelling the Ramayana in sculpture across the grounds.",
    tip: "Laser shows run at 6:30 pm, 7:30 pm and 8:30 pm. Entry is ₹10 in the morning and ₹60 in the evening.",
  },
  {
    name: "Srikurmam Temple",
    type: "Temple",
    distance: "~85 km · about 2 hrs",
    why: "One of very few temples in India dedicated to Kurma, the tortoise avatar of Vishnu. The pillared corridors near Srikakulam carry inscriptions from several dynasties.",
    tip: "Pair it with Arasavalli and Salihundam — all three sit within about 30 km of each other.",
  },
  {
    name: "Arasavalli Sun Temple",
    type: "Temple",
    distance: "~75 km · about 1 hr 45 min",
    why: "One of India's oldest surviving Sun temples, dedicated to Suryanarayana Swamy on the edge of Srikakulam town, and still an active place of worship rather than a monument.",
    tip: "Ratha Saptami, in January or February, is the biggest festival here. Expect very large crowds on that day.",
  },
  {
    name: "Sri Mukhalingam",
    type: "Heritage temple",
    distance: "~110 km · about 2 hr 30 min",
    why: "A group of Shiva temples in fine Kalinga architecture, built under the Eastern Gangas, with some of the most accomplished stone carving anywhere in Andhra Pradesh.",
    tip: "Rarely crowded, and rarely served by shops. Carry cash, water and your own food.",
  },
  {
    name: "Pydithalli Ammavari Temple",
    type: "Temple",
    distance: "~25 km · about 40 min",
    why: "The temple of Vizianagaram's presiding goddess, and the focus of Sirimanotsavam, the town's biggest annual festival, which fills the streets around the fort.",
    tip: "Sirimanotsavam falls shortly after Vijayadashami in October. Book any stay in Vizianagaram weeks ahead.",
  },
  {
    name: "Vizianagaram Fort & Gantastambham",
    type: "Heritage",
    distance: "~25 km · about 40 min",
    why: "The Pusapati family's fort, its gateways and the clock tower in the middle of town make a compact walking tour of Vizianagaram's princely past.",
    tip: "Walk it in the cool of the morning and save Ramanarayanam for the same evening.",
  },
];

const buddhist: Place[] = [
  {
    name: "Thotlakonda",
    type: "Buddhist site",
    distance: "~30 km · about 45 min",
    why: "A Hinayana monastery on a hill above the Bay of Bengal, excavated to reveal stupas, a congregation hall, rock-cut cisterns and monks' cells. The sea view alone justifies the climb.",
    tip: "There is almost no shade on the hill — go before 10 am and carry water. It sits on the Bhimli beach road.",
  },
  {
    name: "Salihundam",
    type: "Buddhist site",
    distance: "~90 km · about 2 hrs",
    why: "Stupas and monastery remains on a hill above the Vamsadhara river near Srikakulam, once a major centre of Buddhist learning on the east coast.",
    tip: "Morning light is best from the hilltop. Combine it with Kalingapatnam, about 20 km further downriver.",
  },
];

const hills: Place[] = [
  {
    name: "Borra Caves",
    type: "Caves",
    distance: "~105 km · about 3 hrs",
    why: "Million-year-old limestone caves in the Ananthagiri hills at an elevation of about 705 m, with chambers reaching depths of 80 m. They are the largest caves in India, and lit walkways run through the main formations.",
    tip: "The Visakhapatnam–Araku passenger train stops here and is by far the most scenic way to arrive.",
  },
  {
    name: "Araku Valley",
    type: "Hill station",
    distance: "~130 km · about 3 hr 30 min",
    why: "A coffee-growing valley in the Eastern Ghats, roughly 115–120 km from Visakhapatnam, with tribal museums, waterfalls and cool air even in May. The best overnight trip from Bhogapuram.",
    tip: "Book accommodation well ahead for December and January weekends — the valley genuinely sells out.",
  },
  {
    name: "Lambasingi",
    type: "Hill village",
    distance: "~140 km · about 4 hrs",
    why: "Known as the 'Kashmir of Andhra' and the coldest place in the state, where winter mornings occasionally bring frost to the fields.",
    tip: "Only worth the drive between November and January. There is little to do beyond the cold, the mist and the views.",
  },
  {
    name: "Ananthagiri coffee plantations",
    type: "Plantations",
    distance: "~100 km · about 2 hr 45 min",
    why: "The coffee slopes and viewpoints on the climb to Araku, with plantation walks, small estate cafés and the best of the ghat-road scenery.",
    tip: "Stop on the way up rather than on the way down: better light, cooler air and less traffic.",
  },
];

const cityAttractions: Place[] = [
  {
    name: "Kailasagiri",
    type: "Hilltop park",
    distance: "~40 km · about 1 hr 15 min",
    why: "A hilltop park above Visakhapatnam with a ropeway, a toy train and the widest view of the coastline and the harbour available anywhere in the city.",
    tip: "Ride the ropeway up and walk down. Evenings and weekends are crowded; mid-morning is not.",
  },
  {
    name: "Tenneti Park",
    type: "Coastal park",
    distance: "~35 km · about 1 hr",
    why: "A cliff-top park on the Beach Road where rock outcrops drop straight to the sea. One of the finest sunrise spots on this coast.",
    tip: "It sits directly on the beach-road route between the airport and the city — an easy 30-minute add-on.",
  },
  {
    name: "Ross Hill Church",
    type: "Heritage",
    distance: "~50 km · about 1 hr 30 min",
    why: "A hilltop church above the harbour, with a dargah and a temple crowning the neighbouring hills — a landmark of the old port city and a superb viewpoint over the docks.",
    tip: "Check visiting hours before making a special trip; the approach passes through port areas.",
  },
  {
    name: "Telineelapuram bird sanctuary",
    type: "Wildlife",
    distance: "~120 km · about 2 hr 30 min",
    why: "A wetland near Tekkali in Srikakulam district where painted storks and grey pelicans arrive in numbers each year to nest in the village trees.",
    tip: "The birds are present from roughly September to March. Early morning is the only time worth going.",
  },
];

const distanceRows: { place: string; distance: string; drive: string; plan: string }[] = [
  { place: "Bheemunipatnam (Bhimli) beach", distance: "~20 km", drive: "~30 min", plan: "Layover or half-day" },
  { place: "Vizianagaram town & fort", distance: "~25 km", drive: "~40 min", plan: "Half-day" },
  { place: "Ramanarayanam temple complex", distance: "~30 km", drive: "~45 min", plan: "Evening (laser show)" },
  { place: "Thotlakonda Buddhist complex", distance: "~30 km", drive: "~45 min", plan: "Half-day" },
  { place: "Rushikonda beach", distance: "~30 km", drive: "~45 min", plan: "Half-day" },
  { place: "Kailasagiri & Tenneti Park", distance: "~35–40 km", drive: "~1 hr", plan: "Half-day" },
  { place: "Simhachalam temple", distance: "~40 km", drive: "~1 hr", plan: "Morning" },
  { place: "RK Beach, Visakhapatnam", distance: "~45 km", drive: "~1 hr 15 min", plan: "Evening" },
  { place: "Arasavalli Sun Temple, Srikakulam", distance: "~75 km", drive: "~1 hr 45 min", plan: "Full day" },
  { place: "Srikurmam temple", distance: "~85 km", drive: "~2 hrs", plan: "Full day" },
  { place: "Salihundam & Kalingapatnam", distance: "~90 km", drive: "~2 hrs", plan: "Full day" },
  { place: "Borra Caves, Ananthagiri", distance: "~105 km", drive: "~3 hrs", plan: "Overnight" },
  { place: "Araku Valley", distance: "~130 km", drive: "~3 hr 30 min", plan: "Overnight" },
  { place: "Lambasingi", distance: "~140 km", drive: "~4 hrs", plan: "Overnight (Nov–Jan)" },
  { place: "Baruva beach", distance: "~150 km", drive: "~3 hrs", plan: "Overnight" },
];

const itineraries: { title: string; length: string; steps: string[]; note: string }[] = [
  {
    title: "The layover plan",
    length: "4–6 hours",
    steps: [
      "Taxi from the terminal to Bhimli, roughly 30 minutes each way.",
      "Walk the bay and the old Dutch cemetery, then take the beach road south.",
      "Stop at Thotlakonda for the hilltop stupas and the sea view.",
      "Coffee at Tenneti Park before turning back to the airport.",
    ],
    note: "Leave a 90-minute buffer for the return drive and check-in. Keep the taxi with you rather than booking one-way rides.",
  },
  {
    title: "The weekend",
    length: "2 days",
    steps: [
      "Day 1 morning: Bhimli, Thotlakonda and Rushikonda along the beach road.",
      "Day 1 evening: sunset from Kailasagiri, night in Visakhapatnam or Bhimli.",
      "Day 2 morning: Simhachalam before 8 am, then drive north to Vizianagaram.",
      "Day 2 evening: the fort and Gantastambham, then the 6:30 pm laser show at Ramanarayanam.",
    ],
    note: "This covers the coast, one major temple and one princely town without a single long drive.",
  },
  {
    title: "The North Andhra circuit",
    length: "4 days",
    steps: [
      "Day 1: the coast — Bhimli, Rushikonda, RK Beach and Kailasagiri.",
      "Day 2: Vizianagaram in the morning, then climb to Araku via Borra Caves.",
      "Day 3: Araku Valley and the Ananthagiri coffee slopes; return to the coast by evening.",
      "Day 4: the Srikakulam temple run — Arasavalli, Srikurmam, Salihundam and Kalingapatnam.",
    ],
    note: "Add Lambasingi as a fifth day if you are travelling between November and January.",
  },
];

const seasonRows = [
  {
    label: "October – February",
    value:
      "Peak season. Dry, sunny and roughly 20–30 °C on the coast — the right window for beaches, temple towns and the Araku ghat road alike.",
  },
  {
    label: "March – May",
    value:
      "Hot and humid at sea level, often above 35 °C by midday. Start at dawn, or head up to Araku and Ananthagiri, which stay noticeably cooler.",
  },
  {
    label: "June – September",
    value:
      "Southwest monsoon. Heavy rain, rough seas and slippery ghat roads, but the Eastern Ghats are at their greenest and waterfalls run full.",
  },
  {
    label: "October – November",
    value:
      "Cyclone watch on the Bay of Bengal. Trips are usually unaffected, but check IMD warnings and your airline before travelling in this window.",
  },
  {
    label: "November – January",
    value:
      "The only sensible time for Lambasingi, when night temperatures in the hills drop close to freezing. Book hill accommodation early.",
  },
];

const faqs = [
  {
    question: "What are the best tourist places near Bhogapuram airport?",
    answer:
      "The closest highlights are Bheemunipatnam (Bhimli) beach at roughly 20 km, Vizianagaram fort and the 15-acre Ramanarayanam temple complex at about 25–30 km, the Thotlakonda Buddhist site at about 30 km and Simhachalam temple at about 40 km. Further out lie Borra Caves at roughly 105 km, Araku Valley at about 130 km and the Srikakulam temple towns of Arasavalli, Srikurmam and Sri Mukhalingam.",
  },
  {
    question: "Which is the nearest beach to Bhogapuram airport?",
    answer:
      "Bheemunipatnam, usually called Bhimli, is the closest beach town to the Alluri Sitarama Raju International Airport corridor at roughly 20 km, or about 30 minutes by road. It has a wide, shallow bay, an old Dutch cemetery and the remains of an early European settlement. Rushikonda, the better-equipped beach with water sports, is about 30 km from the airport.",
  },
  {
    question: "How far is Araku Valley from Bhogapuram airport?",
    answer:
      "Araku Valley is roughly 130 km from Bhogapuram by road, which realistically takes three and a half to four hours because the last stretch is a winding ghat climb into the Eastern Ghats. Araku is about 115–120 km from Visakhapatnam city. Treat it as an overnight trip rather than a day trip, and book accommodation well ahead in December and January.",
  },
  {
    question: "How far are Borra Caves from Bhogapuram airport?",
    answer:
      "Borra Caves are roughly 105 km from the airport, about three hours by road, in the Ananthagiri hills at an elevation of around 705 m. The limestone chambers reach depths of up to 80 m and are the largest caves in India. Most visitors combine them with Araku Valley, which lies a further 30-odd kilometres up the same road, or arrive on the Visakhapatnam–Araku passenger train.",
  },
  {
    question: "Can I visit a temple or a beach during a layover at Bhogapuram?",
    answer:
      "Yes, if you have four hours or more outside security. Bhimli beach is about 30 minutes each way and is the safest choice; Ramanarayanam at Vizianagaram is about 45 minutes each way and worth it for the 6:30 pm laser show. Simhachalam is about an hour each way and needs a longer gap. Always keep a 90-minute buffer before check-in.",
  },
  {
    question: "What is there to see in Vizianagaram?",
    answer:
      "Vizianagaram town, about 25 km from the airport, has the Pusapati family's fort and its gateways, the Gantastambham clock tower and the Pydithalli Ammavari temple, whose Sirimanotsavam festival in October fills the town. Six kilometres out on Korukonda Road is Ramanarayanam, a bow-shaped temple complex over 15 acres with evening laser shows at 6:30, 7:30 and 8:30 pm.",
  },
  {
    question: "When is the best time to visit Bhogapuram and North Andhra?",
    answer:
      "October to February is peak season: dry, sunny and roughly 20–30 °C on the coast, which suits beaches, temple towns and the hills equally. March to May is hot and humid at sea level, though Araku stays cool. The southwest monsoon from June to September brings heavy rain and rough seas, and cyclone risk on the Bay of Bengal peaks in October and November.",
  },
  {
    question: "How do I get around — do I need a car?",
    answer:
      "A car is the practical choice. Most sights are spread across three districts and public transport between them is slow, though APSRTC buses connect the main towns and Vizianagaram Junction is about 20–30 minutes from the airport by road. Hire a taxi for the day rather than point to point, agree the fare in advance, and allow extra time for Visakhapatnam city traffic.",
  },
  {
    question: "Is Bhogapuram itself a tourist destination?",
    answer:
      "Not yet, and it is worth being honest about that. Bhogapuram in Vizianagaram district is still largely semi-rural; the airport and the corridor around it are what is new. What Bhogapuram offers travellers is position — Bhimli beach within 20 km, Vizianagaram within 25 km, Simhachalam within 40 km and the Eastern Ghats within a morning's drive.",
  },
  {
    question: "Which temples in Srikakulam district are worth the drive?",
    answer:
      "Three stand out. Srikurmam, about 85 km from the airport, is one of very few temples in India dedicated to Kurma, the tortoise avatar of Vishnu. Arasavalli, about 75 km away, is one of India's oldest Sun temples. Sri Mukhalingam, around 110 km out, has outstanding Kalinga-style stone carving. All three can be seen in one long day with an early start.",
  },
];

const enCopy = {
  beaches,
  temples,
  buddhist,
  hills,
  cityAttractions,
  distanceRows,
  itineraries,
  seasonRows,
  faqs,
  stats: [
    { value: "~20 km", label: "to Bhimli beach", hint: "Closest beach town to the airport" },
    {
      value: "~30 km",
      label: "to Vizianagaram",
      hint: "Fort, Gantastambham, Ramanarayanam",
    },
    { value: "~105 km", label: "to Borra Caves", hint: "Largest caves in India" },
    { value: "~130 km", label: "to Araku Valley", hint: "Overnight, not a day trip" },
  ],
  page: {
    crumb: "Tourist Places",
    headerEyebrow: "North Andhra travel",
    headerTitle: "Tourist Places Near Bhogapuram",
    headerDescription:
      "The Bhogapuram surroundings are the best travel country in North Andhra — quiet beaches north and south, ancient temples across Vizianagaram and Srikakulam, Buddhist hilltops above the sea, and the Eastern Ghats at Araku, Borra and Lambasingi. Here is what to see, how far it is and how to fit it into the time you actually have.",
    headerBadges: [
      "Beaches",
      "Temples & heritage",
      "Buddhist circuit",
      "Araku & Borra",
      "Ready-made itineraries",
    ],
    quickQuestion: "What is there to see near Bhogapuram?",
    quickBody:
      "Within an hour of Alluri Sitarama Raju International Airport (VTZ) at Bhogapuram you can reach Bhimli beach (~20 km), Vizianagaram fort and the Ramanarayanam temple complex (~30 km) and Simhachalam temple (~40 km). Longer drives open up Borra Caves (~105 km), Araku Valley (~130 km), Lambasingi and the Srikakulam temple towns of Srikurmam and Arasavalli.",
    intro:
      "Every distance on this page is an approximate road distance from the airport by the usual route, rounded to the nearest five kilometres. Drive times across the Bhogapuram surroundings assume normal traffic and add up quickly once you enter Visakhapatnam city, so build in a margin. If you are working out how to get from the terminal to the coast, our guide on",
    reachLink: "how to reach Bhogapuram airport from Visakhapatnam",
    introMiddle: "covers taxis, buses and the NH-16 route in both directions, and the",
    airportLink: "ASR International Airport guide",
    introEnd: "has terminal and transport details.",
    beachesEyebrow: "Coast",
    beachesTitle: "Which beaches are closest to Bhogapuram airport?",
    beachesDescription:
      "Bheemunipatnam (Bhimli) is the closest beach town to the airport at roughly 20 km, and the whole Bhimli–Rushikonda stretch is under an hour away. North of the airport, Srikakulam district's Kalingapatnam and Baruva are quieter, wilder and worth the longer drive.",
    beachSafety:
      "The Bay of Bengal has a strong undertow along this coast. Swim only at beaches with lifeguards, stay out of the water in the monsoon months, and never swim at river mouths such as Kalingapatnam or Baruva.",
    templesEyebrow: "Temples & heritage",
    templesTitle: "Which temples near Bhogapuram are worth the drive?",
    templesDescription:
      "Simhachalam, about 40 km from the airport, is the best known temple in the region, and Vizianagaram's Ramanarayanam is the most spectacular after dark. Srikakulam district then holds three temples of genuine national importance: Srikurmam, Arasavalli and Sri Mukhalingam.",
    templeAdvice:
      "Dress modestly at all of these temples, remove footwear before entering, and expect photography to be restricted inside the sanctum. Many keep a long afternoon break, so plan for mornings before 12 noon or evenings after 4 pm.",
    buddhistEyebrow: "Buddhist circuit",
    buddhistTitle: "Where can you see Buddhist heritage near Bhogapuram?",
    buddhistDescription:
      "Two sites stand out. Thotlakonda is a hilltop monastery above the Bhimli beach road, roughly 30 km from the airport, and Salihundam is a stupa complex overlooking the Vamsadhara river in Srikakulam district, about 90 km away.",
    hillsEyebrow: "Eastern Ghats",
    hillsTitle: "How far are Araku Valley, Borra Caves and Lambasingi?",
    hillsDescription:
      "Araku Valley is roughly 130 km from the airport and Borra Caves about 105 km. Both are three hours or more on ghat roads, so treat them as an overnight trip rather than a stopover. Lambasingi, the coldest place in Andhra Pradesh, is further still at around 140 km.",
    hillSafety:
      "Ghat roads to Araku and Lambasingi are narrow, and mist reduces visibility sharply after dark and through the monsoon. Start early, finish the climb in daylight and avoid driving the descent at night.",
    cityEyebrow: "Visakhapatnam",
    cityTitle: "What is worth seeing in Visakhapatnam itself?",
    cityDescription:
      "With a spare half-day in the city, Kailasagiri's hilltop park and the beach road from Tenneti Park to Bhimli are the two best uses of it. Bird watchers should look north instead, to the Telineelapuram wetland in Srikakulam district.",
    cityHistory:
      "Visakhapatnam is also where the region's history is easiest to trace. If you are curious about the freedom fighter the airport is named after, read",
    alluriLink: "who was Alluri Sitarama Raju",
    cityHistoryEnd: "before you head into the Ghats he fought in.",
    distancesEyebrow: "Distance table",
    distancesTitle: "How far is each attraction from Bhogapuram airport?",
    distancesDescription:
      "Bhimli is the nearest beach at roughly 20 km, Vizianagaram is about 25 km, and the Eastern Ghats hill stations sit between 100 km and 140 km out. All figures are approximate road distances by the usual route.",
    distanceCaption:
      "Approximate distances from Alluri Sitarama Raju International Airport (VTZ), Bhogapuram",
    distanceHeaders: ["Destination", "Approx. distance", "Approx. drive", "Plan it as"],
    distanceNote:
      "Distances are measured from the airport at Bhogapuram, which is itself roughly 40–45 km from Visakhapatnam city along NH-16. Anything routed through the city will take longer than the kilometre figure suggests during morning and evening peaks. If you would rather stay close to the terminal and drive out from there, compare the options in our guide to",
    hotelsLink: "hotels and stays near Bhogapuram airport",
    itinerariesEyebrow: "Plans that work",
    itinerariesTitle: "What can you fit into a layover, a weekend or four days?",
    itinerariesDescription:
      "A four-hour gap is enough for Bhimli and the beach road. A weekend covers the coast plus Vizianagaram. Four days gets you the full North Andhra circuit, including Araku and the Srikakulam temple towns.",
    suggestedRoute: "Suggested route",
    timingEyebrow: "Timing",
    timingTitle: "When is the best time to visit Bhogapuram and North Andhra?",
    timingDescription:
      "October to February is peak season — dry, roughly 20–30 °C on the coast, and comfortable for beaches and temples alike. Summer is hot and humid at sea level but pleasant in the hills, and the southwest monsoon brings heavy rain and rough seas.",
    seasonCaption: "Season by season in North Andhra",
    weatherAdvice:
      "The coast here is humid all year. Even in December, midday sun on an open beach or a temple hill is stronger than the temperature suggests — carry water, and plan sightseeing for the first and last three hours of daylight.",
    festivalAdvice:
      "Festivals are worth planning around rather than avoiding. Sirimanotsavam at Vizianagaram in October, Chandanotsavam at Simhachalam and Ratha Saptami at Arasavalli each fill their towns, so book accommodation early or visit on a quieter day either side.",
    closingIntro:
      "Bhogapuram itself is changing fast around the new airport, and the corridor is still semi-rural rather than a resort town. If you are looking at the area with more than a holiday in mind, our",
    realEstateLink: "Bhogapuram real estate guide",
    closingMiddle: "sets out what the land market actually looks like, and the longer",
    touristGuideLink: "tourist places near Bhogapuram airport",
    closingEnd: "article goes deeper on each destination listed here.",
    faqTitle: "Tourist places near Bhogapuram: frequently asked questions",
    faqDescription: "Distances, timings and practical answers for travellers landing at Bhogapuram.",
    ctaTitle: "Planning a North Andhra trip around your flight?",
    ctaDescription:
      "Find a base near the terminal, then build the itinerary from the beaches, temples and hill stations covered on this page.",
    ctaPrimary: "Find hotels near the airport",
    ctaSecondary: "Read the full travel guide",
  },
};

const teCopy = {
  beaches: [
    {
      name: "Bheemunipatnam (Bhimli)",
      type: "బీచ్ పట్టణం",
      distance: "~20 కి.మీ · సుమారు 30 నిమిషాలు",
      why: "విమానాశ్రయ కారిడార్‌కు అత్యంత దగ్గరి బీచ్ పట్టణం; దిగిన తర్వాత సులభమైన మొదటి స్టాప్. విశాలమైన, లోతు తక్కువ గల బే పక్కనే పాత Dutch సమాధుల ప్రదేశం, ఈ తీరంలోని తొలి యూరోపియన్ స్థావరాల్లో ఒకదాని అవశేషాలు ఉన్నాయి.",
      tip: "ఉదయాన్నే వెళ్లండి. ఉదయం 9 గంటలలోపు వెలుతురు బాగుంటుంది; Bhimli–Rushikonda బీచ్ రోడ్ భారతదేశంలోని అందమైన తీర డ్రైవ్‌లలో ఒకటి.",
    },
    {
      name: "Rushikonda Beach",
      type: "బీచ్",
      distance: "~30 కి.మీ · సుమారు 45 నిమిషాలు",
      why: "Visakhapatnam దగ్గర మంచి సదుపాయాలున్న బీచ్: మృదువైన ఇసుక, రక్షిత కోవ్, వాటర్ స్పోర్ట్స్ ఆపరేటర్లు. ఏకాంతం కంటే సదుపాయాలతో బీచ్ రోజు కావాలంటే దీనిని ఎంచుకోండి.",
      tip: "వారాంతాల కంటే వారపు రోజుల ఉదయాలు ప్రశాంతంగా ఉంటాయి. లైఫ్‌గార్డులు విధుల్లో ఉన్న చోట మాత్రమే ఈత కొట్టండి.",
    },
    {
      name: "RK Beach, Visakhapatnam",
      type: "ప్రొమెనేడ్",
      distance: "~45 కి.మీ · సుమారు 1 గం 15 నిమిషాలు",
      why: "Ramakrishna Beach నగర ప్రొమెనేడ్ — సబ్‌మరైన్ మ్యూజియం, ఎయిర్‌క్రాఫ్ట్ మ్యూజియం, వరుసగా ఫుడ్ కార్ట్లు ఉన్నాయి. ఇది ఈతకు కాకుండా నడవడానికి, నగరాన్ని చూడడానికి అనువైన బీచ్.",
      tip: "సూర్యోదయానికి లేదా సాయంత్రం 5 తర్వాత రండి. ఇక్కడ అండర్‌టో బలంగా ఉంటుంది; ఈత ప్రదేశంగా కాకుండా ప్రొమెనేడ్‌గా చూడండి.",
    },
    {
      name: "Yarada Beach",
      type: "బీచ్",
      distance: "~60 కి.మీ · సుమారు 1 గం 45 నిమిషాలు",
      why: "Dolphin's Nose అవతల రెండు కొండ అంచుల మధ్య వంపుగా ఉన్న ఇసుక తీరం. Bay of Bengalపై విస్తృత దృశ్యాలు కనిపించే కొండ రోడ్డులో చేరాలి. నగరంలోని బీచ్‌లకంటే చాలా ప్రశాంతం.",
      tip: "చివరి భాగం సన్నని ఘాట్ రోడ్. చీకటి తర్వాత, భారీ వర్షంలో ప్రయాణించవద్దు.",
    },
    {
      name: "Kalingapatnam",
      type: "చారిత్రక ఓడరేవు",
      distance: "~90 కి.మీ · సుమారు 2 గంటలు",
      why: "Srikakulam జిల్లాలో Vamsadhara నది సముద్రంలో కలిసే చోట ఉన్న పాత వాణిజ్య ఓడరేవు. విశాలమైన ఖాళీ బీచ్, దర్గా, Dutch కాలపు వాణిజ్య ఆనవాళ్లు ఉన్నాయి.",
      tip: "సదుపాయాలు చాలా తక్కువ — నీరు, ఆహారం తీసుకెళ్లండి; Salihundam, Srikurmamతో కలిపి ఒకే రోజు ప్లాన్ చేయండి.",
    },
    {
      name: "Baruva",
      type: "బీచ్",
      distance: "~150 కి.మీ · సుమారు 3 గంటలు",
      why: "Odisha సరిహద్దు దగ్గర సరుగుడు తోటల మధ్య Mahendra Tanaya నది సముద్రంలో కలిసే ప్రదేశం. Andhra Pradeshలో తక్కువగా అభివృద్ధి చెందిన, అత్యంత ప్రశాంతమైన బీచ్‌లలో ఒకటి.",
      tip: "విమానాశ్రయం నుంచి ఒకరోజు పర్యటన కంటే ఉత్తర తీర ప్రయాణంలో రాత్రి బసకు బాగా సరిపోతుంది.",
    },
  ],
  temples: [
    {
      name: "Simhachalam Temple",
      type: "ఆలయం",
      distance: "~40 కి.మీ · సుమారు 1 గంట",
      why: "కొండపై ఉన్న Varaha Lakshmi Narasimha ఆలయం Visakhapatnam నగరానికి దాదాపు 30 కి.మీ దూరంలో, ఉత్తరాంధ్రలో అత్యంత ప్రసిద్ధ ఆలయం. Chandanotsavam రోజు తప్ప ఏడాది పొడవునా మూలవిరాట్ చందనం పూతతో ఉంటుంది.",
      tip: "క్యూలు పెరగకముందే ఉదయం 8లోపు చేరండి. కొండ రోడ్ ఏటవాలుగా ఉన్నా పై వరకు పూర్తిగా పేవ్ చేశారు.",
    },
    {
      name: "Ramanarayanam, Vizianagaram",
      type: "ఆలయ సముదాయం",
      distance: "~30 కి.మీ · సుమారు 45 నిమిషాలు",
      why: "Vizianagaram పట్టణానికి సుమారు 6 కి.మీ దూరంలో Korukonda Roadపై 15 ఎకరాల్లో విస్తరించిన విల్లు ఆకారపు ఆలయ సముదాయం. ప్రాంగణమంతా శిల్పాల ద్వారా Ramayana కథను చెబుతుంది.",
      tip: "లేజర్ షోలు సాయంత్రం 6:30, 7:30, 8:30కు జరుగుతాయి. ఉదయం ప్రవేశం ₹10, సాయంత్రం ₹60.",
    },
    {
      name: "Srikurmam Temple",
      type: "ఆలయం",
      distance: "~85 కి.మీ · సుమారు 2 గంటలు",
      why: "Vishnu కూర్మావతారానికి అంకితమైన భారతదేశంలోని అతి కొద్ది ఆలయాల్లో ఒకటి. Srikakulam దగ్గరి స్తంభాల మండపాల్లో అనేక రాజవంశాల శాసనాలు ఉన్నాయి.",
      tip: "Arasavalli, Salihundamతో కలిపి చూడండి — మూడు ప్రదేశాలు ఒకదానికొకటి సుమారు 30 కి.మీ పరిధిలో ఉన్నాయి.",
    },
    {
      name: "Arasavalli Sun Temple",
      type: "ఆలయం",
      distance: "~75 కి.మీ · సుమారు 1 గం 45 నిమిషాలు",
      why: "Srikakulam పట్టణ అంచున Suryanarayana Swamyకి అంకితమైన, ఇప్పటికీ పూజలు జరిగే భారతదేశపు పురాతన సూర్య ఆలయాల్లో ఒకటి.",
      tip: "జనవరి లేదా ఫిబ్రవరిలో వచ్చే Ratha Saptami ఇక్కడ అతిపెద్ద పండుగ. ఆ రోజు భారీ రద్దీ ఉంటుంది.",
    },
    {
      name: "Sri Mukhalingam",
      type: "వారసత్వ ఆలయం",
      distance: "~110 కి.మీ · సుమారు 2 గం 30 నిమిషాలు",
      why: "Eastern Ganga రాజుల కాలంలో నిర్మించిన అద్భుత Kalinga వాస్తుశైలిలోని Shiva ఆలయాల సమూహం. Andhra Pradeshలో అత్యుత్తమ రాతి శిల్పాల్లో కొన్ని ఇక్కడ కనిపిస్తాయి.",
      tip: "రద్దీ చాలా అరుదు; దుకాణాలూ తక్కువ. నగదు, నీరు, ఆహారం తీసుకెళ్లండి.",
    },
    {
      name: "Pydithalli Ammavari Temple",
      type: "ఆలయం",
      distance: "~25 కి.మీ · సుమారు 40 నిమిషాలు",
      why: "Vizianagaram అధిష్ఠాన దేవత ఆలయం; కోట చుట్టూ వీధులను నింపే పట్టణపు అతిపెద్ద వార్షిక పండుగ Sirimanotsavamకు కేంద్రం.",
      tip: "Sirimanotsavam అక్టోబర్‌లో Vijayadashami తర్వాత కొద్దిరోజులకు వస్తుంది. Vizianagaramలో బసను కొన్ని వారాల ముందే బుక్ చేయండి.",
    },
    {
      name: "Vizianagaram Fort & Gantastambham",
      type: "వారసత్వం",
      distance: "~25 కి.మీ · సుమారు 40 నిమిషాలు",
      why: "Pusapati కుటుంబ కోట, దాని ద్వారాలు, పట్టణ మధ్యలోని క్లాక్ టవర్ కలిసి Vizianagaram రాజవంశ చరిత్రను చూపే చిన్న వాకింగ్ టూర్‌గా ఉంటాయి.",
      tip: "ఉదయం చల్లగా ఉన్నప్పుడు నడవండి; అదే సాయంత్రం Ramanarayanamను ప్లాన్ చేయండి.",
    },
  ],
  buddhist: [
    {
      name: "Thotlakonda",
      type: "బౌద్ధ క్షేత్రం",
      distance: "~30 కి.మీ · సుమారు 45 నిమిషాలు",
      why: "Bay of Bengal పైన కొండపై ఉన్న Hinayana విహారం. తవ్వకాల్లో స్తూపాలు, సభా మందిరం, రాతి నీటి తొట్టెలు, భిక్షువుల గదులు బయటపడ్డాయి. సముద్ర దృశ్యమే కొండ ఎక్కడానికి తగిన కారణం.",
      tip: "కొండపై నీడ దాదాపు లేదు — ఉదయం 10లోపు వెళ్లి నీరు తీసుకెళ్లండి. ఇది Bhimli బీచ్ రోడ్డుపైనే ఉంది.",
    },
    {
      name: "Salihundam",
      type: "బౌద్ధ క్షేత్రం",
      distance: "~90 కి.మీ · సుమారు 2 గంటలు",
      why: "Srikakulam దగ్గర Vamsadhara నది పైన కొండపై స్తూపాలు, విహార అవశేషాలు ఉన్నాయి. ఒకప్పుడు ఇది తూర్పు తీరంలో ప్రధాన బౌద్ధ విద్యా కేంద్రం.",
      tip: "కొండపై నుంచి ఉదయపు వెలుతురు ఉత్తమం. నది దిగువన సుమారు 20 కి.మీ దూరంలోని Kalingapatnamతో కలిపి చూడండి.",
    },
  ],
  hills: [
    {
      name: "Borra Caves",
      type: "గుహలు",
      distance: "~105 కి.మీ · సుమారు 3 గంటలు",
      why: "Ananthagiri కొండల్లో సముద్రమట్టానికి సుమారు 705 మీ ఎత్తులో, లక్షల ఏళ్ల నాటి సున్నపురాయి గుహలు; గదులు 80 మీ లోతు వరకు ఉంటాయి. ఇవి భారతదేశంలోని అతిపెద్ద గుహలు; ప్రధాన ఆకృతుల మధ్య వెలుగులతో నడక మార్గాలు ఉన్నాయి.",
      tip: "Visakhapatnam–Araku ప్యాసింజర్ రైలు ఇక్కడ ఆగుతుంది; చేరడానికి ఇదే అత్యంత అందమైన మార్గం.",
    },
    {
      name: "Araku Valley",
      type: "హిల్ స్టేషన్",
      distance: "~130 కి.మీ · సుమారు 3 గం 30 నిమిషాలు",
      why: "Eastern Ghatsలో కాఫీ పండించే లోయ; Visakhapatnam నుంచి సుమారు 115–120 కి.మీ. గిరిజన మ్యూజియాలు, జలపాతాలు, మేలో కూడా చల్లని గాలి ఉంటాయి. Bhogapuram నుంచి ఉత్తమ రాత్రి బస పర్యటన.",
      tip: "డిసెంబర్, జనవరి వారాంతాలకు బసను చాలా ముందే బుక్ చేయండి — లోయలో గదులు నిజంగానే పూర్తిగా నిండిపోతాయి.",
    },
    {
      name: "Lambasingi",
      type: "కొండ గ్రామం",
      distance: "~140 కి.మీ · సుమారు 4 గంటలు",
      why: "‘Kashmir of Andhra’గా, రాష్ట్రంలో అత్యంత చల్లని ప్రదేశంగా పేరుంది; శీతాకాల ఉదయాల్లో అప్పుడప్పుడు పొలాలపై మంచు ఏర్పడుతుంది.",
      tip: "నవంబర్ నుంచి జనవరి మధ్య మాత్రమే ఈ దూర ప్రయాణానికి తగినది. చలి, మంచు పొగ, దృశ్యాలు తప్ప చేయడానికి ఎక్కువేమీ లేదు.",
    },
    {
      name: "Ananthagiri coffee plantations",
      type: "తోటలు",
      distance: "~100 కి.మీ · సుమారు 2 గం 45 నిమిషాలు",
      why: "Araku ఎక్కే దారిలోని కాఫీ కొండలు, వ్యూ పాయింట్లు; ప్లాంటేషన్ వాక్‌లు, చిన్న ఎస్టేట్ కేఫేలు, ఘాట్ రోడ్‌లోని ఉత్తమ దృశ్యాలు ఉన్నాయి.",
      tip: "దిగేటప్పుడు కాకుండా ఎక్కేటప్పుడు ఆగండి: వెలుతురు మెరుగ్గా, గాలి చల్లగా, ట్రాఫిక్ తక్కువగా ఉంటుంది.",
    },
  ],
  cityAttractions: [
    {
      name: "Kailasagiri",
      type: "కొండపై పార్క్",
      distance: "~40 కి.మీ · సుమారు 1 గం 15 నిమిషాలు",
      why: "Visakhapatnam పైన కొండపై ఉన్న పార్క్; రోప్‌వే, టాయ్ ట్రైన్, నగరంలోనే అత్యంత విస్తృతమైన తీరం, హార్బర్ దృశ్యం ఉన్నాయి.",
      tip: "రోప్‌వేలో పైకి వెళ్లి నడుచుకుంటూ దిగండి. సాయంత్రాలు, వారాంతాలు రద్దీ; మధ్య ఉదయం ప్రశాంతం.",
    },
    {
      name: "Tenneti Park",
      type: "తీర పార్క్",
      distance: "~35 కి.మీ · సుమారు 1 గంట",
      why: "Beach Roadపై కొండ అంచున ఉన్న పార్క్; రాతి అంచులు నేరుగా సముద్రంలోకి దిగుతాయి. ఈ తీరంలోని ఉత్తమ సూర్యోదయ ప్రదేశాల్లో ఒకటి.",
      tip: "విమానాశ్రయం నుంచి నగరానికి బీచ్ రోడ్ మార్గంలోనే ఉంది — సులభంగా 30 నిమిషాలు అదనంగా కేటాయించవచ్చు.",
    },
    {
      name: "Ross Hill Church",
      type: "వారసత్వం",
      distance: "~50 కి.మీ · సుమారు 1 గం 30 నిమిషాలు",
      why: "హార్బర్ పైన కొండపై చర్చి; పక్క కొండలపై దర్గా, ఆలయం ఉన్నాయి. పాత పోర్ట్ నగరానికి గుర్తుగా, డాక్స్‌పై అద్భుత వ్యూ పాయింట్‌గా నిలుస్తుంది.",
      tip: "ప్రత్యేకంగా వెళ్లే ముందు సందర్శన సమయాలు చూసుకోండి; చేరుకునే మార్గం పోర్ట్ ప్రాంతాల గుండా వెళ్తుంది.",
    },
    {
      name: "Telineelapuram bird sanctuary",
      type: "వన్యప్రాణులు",
      distance: "~120 కి.మీ · సుమారు 2 గం 30 నిమిషాలు",
      why: "Srikakulam జిల్లాలో Tekkali దగ్గరి చిత్తడి నేల; పెయింటెడ్ స్టార్క్‌లు, గ్రే పెలికాన్‌లు ప్రతి సంవత్సరం పెద్ద సంఖ్యలో వచ్చి గ్రామ చెట్లపై గూళ్లు కడతాయి.",
      tip: "పక్షులు సాధారణంగా సెప్టెంబర్ నుంచి మార్చి వరకు ఉంటాయి. తెల్లవారుజామునే వెళ్లడం విలువైనది.",
    },
  ],
  distanceRows: [
    {
      place: "Bheemunipatnam (Bhimli) beach",
      distance: "~20 కి.మీ",
      drive: "~30 నిమిషాలు",
      plan: "లేఓవర్ లేదా అర్ధ రోజు",
    },
    {
      place: "Vizianagaram town & fort",
      distance: "~25 కి.మీ",
      drive: "~40 నిమిషాలు",
      plan: "అర్ధ రోజు",
    },
    {
      place: "Ramanarayanam temple complex",
      distance: "~30 కి.మీ",
      drive: "~45 నిమిషాలు",
      plan: "సాయంత్రం (లేజర్ షో)",
    },
    {
      place: "Thotlakonda Buddhist complex",
      distance: "~30 కి.మీ",
      drive: "~45 నిమిషాలు",
      plan: "అర్ధ రోజు",
    },
    {
      place: "Rushikonda beach",
      distance: "~30 కి.మీ",
      drive: "~45 నిమిషాలు",
      plan: "అర్ధ రోజు",
    },
    {
      place: "Kailasagiri & Tenneti Park",
      distance: "~35–40 కి.మీ",
      drive: "~1 గంట",
      plan: "అర్ధ రోజు",
    },
    {
      place: "Simhachalam temple",
      distance: "~40 కి.మీ",
      drive: "~1 గంట",
      plan: "ఉదయం",
    },
    {
      place: "RK Beach, Visakhapatnam",
      distance: "~45 కి.మీ",
      drive: "~1 గం 15 నిమిషాలు",
      plan: "సాయంత్రం",
    },
    {
      place: "Arasavalli Sun Temple, Srikakulam",
      distance: "~75 కి.మీ",
      drive: "~1 గం 45 నిమిషాలు",
      plan: "పూర్తి రోజు",
    },
    {
      place: "Srikurmam temple",
      distance: "~85 కి.మీ",
      drive: "~2 గంటలు",
      plan: "పూర్తి రోజు",
    },
    {
      place: "Salihundam & Kalingapatnam",
      distance: "~90 కి.మీ",
      drive: "~2 గంటలు",
      plan: "పూర్తి రోజు",
    },
    {
      place: "Borra Caves, Ananthagiri",
      distance: "~105 కి.మీ",
      drive: "~3 గంటలు",
      plan: "రాత్రి బస",
    },
    {
      place: "Araku Valley",
      distance: "~130 కి.మీ",
      drive: "~3 గం 30 నిమిషాలు",
      plan: "రాత్రి బస",
    },
    {
      place: "Lambasingi",
      distance: "~140 కి.మీ",
      drive: "~4 గంటలు",
      plan: "రాత్రి బస (నవం–జన)",
    },
    {
      place: "Baruva beach",
      distance: "~150 కి.మీ",
      drive: "~3 గంటలు",
      plan: "రాత్రి బస",
    },
  ],
  itineraries: [
    {
      title: "లేఓవర్ ప్లాన్",
      length: "4–6 గంటలు",
      steps: [
        "టెర్మినల్ నుంచి Bhimliకి టాక్సీ — ఒక వైపు సుమారు 30 నిమిషాలు.",
        "బే, పాత Dutch సమాధుల ప్రదేశం చూసి, బీచ్ రోడ్డులో దక్షిణం వైపు వెళ్లండి.",
        "కొండపై స్తూపాలు, సముద్ర దృశ్యం కోసం Thotlakondaలో ఆగండి.",
        "విమానాశ్రయానికి తిరిగే ముందు Tenneti Parkలో కాఫీ తాగండి.",
      ],
      note: "తిరుగు ప్రయాణం, చెక్-ఇన్ కోసం 90 నిమిషాల అదనపు సమయం ఉంచండి. వన్-వే రైడ్‌లు బుక్ చేయకుండా టాక్సీని మీతోనే ఉంచుకోండి.",
    },
    {
      title: "వారాంతపు ప్లాన్",
      length: "2 రోజులు",
      steps: [
        "1వ రోజు ఉదయం: బీచ్ రోడ్డులో Bhimli, Thotlakonda, Rushikonda.",
        "1వ రోజు సాయంత్రం: Kailasagiri నుంచి సూర్యాస్తమయం; Visakhapatnam లేదా Bhimliలో రాత్రి బస.",
        "2వ రోజు ఉదయం: 8లోపు Simhachalam; ఆపై ఉత్తరంగా Vizianagaramకు డ్రైవ్.",
        "2వ రోజు సాయంత్రం: కోట, Gantastambham; తర్వాత Ramanarayanamలో 6:30 లేజర్ షో.",
      ],
      note: "ఒక్క పెద్ద డ్రైవ్ కూడా లేకుండా తీరం, ఒక ప్రధాన ఆలయం, ఒక రాజవంశ పట్టణాన్ని ఈ ప్లాన్ కవర్ చేస్తుంది.",
    },
    {
      title: "ఉత్తరాంధ్ర సర్క్యూట్",
      length: "4 రోజులు",
      steps: [
        "1వ రోజు: తీరం — Bhimli, Rushikonda, RK Beach, Kailasagiri.",
        "2వ రోజు: ఉదయం Vizianagaram; తర్వాత Borra Caves మీదుగా Arakuకు ఎక్కండి.",
        "3వ రోజు: Araku Valley, Ananthagiri కాఫీ కొండలు; సాయంత్రానికి తీరానికి తిరిగి రండి.",
        "4వ రోజు: Srikakulam ఆలయ మార్గం — Arasavalli, Srikurmam, Salihundam, Kalingapatnam.",
      ],
      note: "నవంబర్ నుంచి జనవరి మధ్య ప్రయాణిస్తే ఐదో రోజుగా Lambasingiని చేర్చండి.",
    },
  ],
  seasonRows: [
    {
      label: "అక్టోబర్ – ఫిబ్రవరి",
      value:
        "పీక్ సీజన్. పొడిగా, ఎండగా, తీరంలో సుమారు 20–30 °C — బీచ్‌లు, ఆలయ పట్టణాలు, Araku ఘాట్ రోడ్ అన్నింటికీ సరైన సమయం.",
    },
    {
      label: "మార్చి – మే",
      value:
        "సముద్రమట్టంలో వేడి, తేమ; మధ్యాహ్నానికి తరచూ 35 °C దాటుతుంది. తెల్లవారుజామున మొదలుపెట్టండి లేదా మరింత చల్లగా ఉండే Araku, Ananthagiriకి వెళ్లండి.",
    },
    {
      label: "జూన్ – సెప్టెంబర్",
      value:
        "నైరుతి రుతుపవనాలు. భారీ వర్షం, అల్లకల్లోల సముద్రం, జారే ఘాట్ రోడ్లు; అయితే Eastern Ghats అత్యంత పచ్చగా, జలపాతాలు నిండుగా ఉంటాయి.",
    },
    {
      label: "అక్టోబర్ – నవంబర్",
      value:
        "Bay of Bengalలో తుఫాను అప్రమత్తత కాలం. సాధారణంగా ప్రయాణాలకు ఆటంకం ఉండదు; అయినా బయలుదేరే ముందు IMD హెచ్చరికలు, మీ ఎయిర్‌లైన్ సమాచారం చూడండి.",
    },
    {
      label: "నవంబర్ – జనవరి",
      value:
        "Lambasingiకి వెళ్లడానికి సరైన ఏకైక సమయం; కొండల్లో రాత్రి ఉష్ణోగ్రతలు గడ్డకట్టే స్థాయికి దగ్గరవుతాయి. బస ముందుగానే బుక్ చేయండి.",
    },
  ],
  faqs: [
    {
      question: "Bhogapuram విమానాశ్రయం దగ్గర ఉత్తమ పర్యాటక ప్రదేశాలు ఏవి?",
      answer:
        "అత్యంత దగ్గరగా సుమారు 20 కి.మీ వద్ద Bheemunipatnam (Bhimli) beach, 25–30 కి.మీ వద్ద Vizianagaram fort, 15 ఎకరాల Ramanarayanam ఆలయ సముదాయం, సుమారు 30 కి.మీ వద్ద Thotlakonda బౌద్ధ క్షేత్రం, 40 కి.మీ వద్ద Simhachalam ఆలయం ఉన్నాయి. మరింత దూరంలో సుమారు 105 కి.మీ వద్ద Borra Caves, 130 కి.మీ వద్ద Araku Valley, Srikakulam జిల్లాలో Arasavalli, Srikurmam, Sri Mukhalingam ఆలయాలు ఉన్నాయి.",
    },
    {
      question: "Bhogapuram విమానాశ్రయానికి అత్యంత దగ్గరి బీచ్ ఏది?",
      answer:
        "సాధారణంగా Bhimli అని పిలిచే Bheemunipatnam, Alluri Sitarama Raju International Airport కారిడార్‌కు అత్యంత దగ్గరి బీచ్ పట్టణం — సుమారు 20 కి.మీ లేదా రోడ్డులో 30 నిమిషాలు. విశాలమైన, లోతు తక్కువ బే, పాత Dutch సమాధుల ప్రదేశం, తొలి యూరోపియన్ స్థావర అవశేషాలు ఉన్నాయి. వాటర్ స్పోర్ట్స్, మెరుగైన సదుపాయాలున్న Rushikonda విమానాశ్రయం నుంచి సుమారు 30 కి.మీ.",
    },
    {
      question: "Bhogapuram విమానాశ్రయం నుంచి Araku Valley ఎంత దూరం?",
      answer:
        "Bhogapuram నుంచి Araku Valley రోడ్డులో సుమారు 130 కి.మీ. చివరి భాగం Eastern Ghatsలో వంకర ఘాట్ ఎక్కడం వల్ల వాస్తవంగా మూడున్నర నుంచి నాలుగు గంటలు పడుతుంది. Visakhapatnam నగరం నుంచి Araku సుమారు 115–120 కి.మీ. ఒకరోజు పర్యటనగా కాకుండా రాత్రి బసగా ప్లాన్ చేసి, డిసెంబర్, జనవరిలో బసను ముందే బుక్ చేయండి.",
    },
    {
      question: "Bhogapuram విమానాశ్రయం నుంచి Borra Caves ఎంత దూరం?",
      answer:
        "Borra Caves విమానాశ్రయం నుంచి సుమారు 105 కి.మీ, రోడ్డులో మూడు గంటలు; Ananthagiri కొండల్లో సుమారు 705 మీ ఎత్తులో ఉన్నాయి. సున్నపురాయి గదులు 80 మీ లోతు వరకు ఉండి, ఇవి భారతదేశపు అతిపెద్ద గుహలు. ఎక్కువ మంది ఇదే రోడ్డులో మరో 30 కి.మీ దూరంలోని Araku Valleyతో కలిపి చూస్తారు లేదా Visakhapatnam–Araku ప్యాసింజర్ రైలులో వస్తారు.",
    },
    {
      question: "Bhogapuramలో లేఓవర్ సమయంలో ఆలయం లేదా బీచ్ చూడవచ్చా?",
      answer:
        "సెక్యూరిటీ బయట కనీసం నాలుగు గంటలు ఉంటే చూడవచ్చు. Bhimli beach ఒక వైపు సుమారు 30 నిమిషాలు, అత్యంత సురక్షిత ఎంపిక. Vizianagaramలో Ramanarayanam ఒక వైపు సుమారు 45 నిమిషాలు; సాయంత్రం 6:30 లేజర్ షో చూడదగినది. Simhachalam ఒక వైపు సుమారు గంట, కాబట్టి ఎక్కువ విరామం అవసరం. చెక్-ఇన్ ముందు ఎప్పుడూ 90 నిమిషాల అదనపు సమయం ఉంచండి.",
    },
    {
      question: "Vizianagaramలో చూడదగినవి ఏమిటి?",
      answer:
        "విమానాశ్రయం నుంచి సుమారు 25 కి.మీ దూరంలోని Vizianagaram పట్టణంలో Pusapati కుటుంబ కోట, దాని ద్వారాలు, Gantastambham క్లాక్ టవర్, అక్టోబర్ Sirimanotsavamకు కేంద్రంగా ఉండే Pydithalli Ammavari ఆలయం ఉన్నాయి. Korukonda Roadపై 6 కి.మీ దూరంలో 15 ఎకరాల విల్లు ఆకారపు Ramanarayanam ఆలయ సముదాయం ఉంది; సాయంత్రం 6:30, 7:30, 8:30కు లేజర్ షోలు జరుగుతాయి.",
    },
    {
      question: "Bhogapuram, ఉత్తరాంధ్ర సందర్శనకు ఉత్తమ సమయం ఎప్పుడు?",
      answer:
        "అక్టోబర్ నుంచి ఫిబ్రవరి పీక్ సీజన్: పొడిగా, ఎండగా, తీరంలో సుమారు 20–30 °C ఉండి బీచ్‌లు, ఆలయ పట్టణాలు, కొండలకు సమానంగా అనుకూలం. మార్చి నుంచి మే వరకు సముద్రమట్టంలో వేడి, తేమ ఎక్కువైనా Araku చల్లగా ఉంటుంది. జూన్ నుంచి సెప్టెంబర్ నైరుతి రుతుపవనాలు భారీ వర్షం, అల్లకల్లోల సముద్రం తెస్తాయి; Bay of Bengalలో తుఫాను ప్రమాదం అక్టోబర్, నవంబర్‌లో ఎక్కువ.",
    },
    {
      question: "చుట్టూ తిరగడానికి కారు అవసరమా?",
      answer:
        "కారు అత్యంత సౌకర్యవంతమైన ఎంపిక. ప్రదేశాలు మూడు జిల్లాల్లో విస్తరించి ఉండటం వల్ల వాటి మధ్య ప్రజా రవాణా నెమ్మదిగా ఉంటుంది; APSRTC బస్సులు ప్రధాన పట్టణాలను కలుపుతాయి, Vizianagaram Junction విమానాశ్రయం నుంచి రోడ్డులో సుమారు 20–30 నిమిషాలు. పాయింట్-టు-పాయింట్ కాకుండా రోజంతా టాక్సీ అద్దెకు తీసుకుని, ధర ముందే నిర్ణయించి, Visakhapatnam నగర ట్రాఫిక్‌కు అదనపు సమయం ఉంచండి.",
    },
    {
      question: "Bhogapuram స్వయంగా పర్యాటక ప్రదేశమా?",
      answer:
        "ఇంకా కాదు; ఈ విషయంలో నిజాయితీగా ఉండాలి. Vizianagaram జిల్లాలోని Bhogapuram ఇప్పటికీ ఎక్కువగా సెమీ-గ్రామీణం; విమానాశ్రయం, దాని చుట్టూ కారిడారే కొత్తవి. ప్రయాణికులకు Bhogapuram ఇచ్చేది స్థానం — 20 కి.మీ లోపు Bhimli beach, 25 కి.మీ లోపు Vizianagaram, 40 కి.మీ లోపు Simhachalam, ఉదయం ప్రయాణంలో చేరగల Eastern Ghats.",
    },
    {
      question: "Srikakulam జిల్లాలో ఏ ఆలయాలకు వెళ్లడం విలువైనది?",
      answer:
        "మూడు ప్రత్యేకంగా నిలుస్తాయి. విమానాశ్రయం నుంచి సుమారు 85 కి.మీ దూరంలోని Srikurmam, Vishnu కూర్మావతారానికి అంకితమైన భారతదేశంలోని అతి కొద్ది ఆలయాల్లో ఒకటి. సుమారు 75 కి.మీ దూరంలోని Arasavalli భారతదేశపు పురాతన సూర్య ఆలయాల్లో ఒకటి. సుమారు 110 కి.మీ దూరంలోని Sri Mukhalingamలో అద్భుత Kalinga శైలి రాతి శిల్పాలు ఉన్నాయి. తెల్లవారుజామున బయలుదేరితే మూడింటినీ ఒక పొడవైన రోజులో చూడవచ్చు.",
    },
  ],
  stats: [
    {
      value: "~20 కి.మీ",
      label: "Bhimli beach వరకు",
      hint: "విమానాశ్రయానికి అత్యంత దగ్గరి బీచ్ పట్టణం",
    },
    {
      value: "~30 కి.మీ",
      label: "Vizianagaram వరకు",
      hint: "కోట, Gantastambham, Ramanarayanam",
    },
    {
      value: "~105 కి.మీ",
      label: "Borra Caves వరకు",
      hint: "భారతదేశపు అతిపెద్ద గుహలు",
    },
    {
      value: "~130 కి.మీ",
      label: "Araku Valley వరకు",
      hint: "ఒకరోజు పర్యటన కాదు, రాత్రి బస",
    },
  ],
  page: {
    crumb: "పర్యాటక ప్రదేశాలు",
    headerEyebrow: "ఉత్తరాంధ్ర ప్రయాణం",
    headerTitle: "Bhogapuram దగ్గర పర్యాటక ప్రదేశాలు",
    headerDescription:
      "Bhogapuram పరిసరాలు ఉత్తరాంధ్రలో అద్భుత ప్రయాణ ప్రాంతం — ఉత్తరం, దక్షిణంలో ప్రశాంత బీచ్‌లు; Vizianagaram, Srikakulam అంతటా పురాతన ఆలయాలు; సముద్రంపై బౌద్ధ కొండలు; Araku, Borra, Lambasingi వద్ద Eastern Ghats. ఏం చూడాలి, ఎంత దూరం, మీ సమయానికి ఎలా సరిపెట్టాలో ఇక్కడ తెలుసుకోండి.",
    headerBadges: [
      "బీచ్‌లు",
      "ఆలయాలు & వారసత్వం",
      "బౌద్ధ సర్క్యూట్",
      "Araku & Borra",
      "సిద్ధమైన ప్రయాణ ప్రణాళికలు",
    ],
    quickQuestion: "Bhogapuram దగ్గర ఏం చూడవచ్చు?",
    quickBody:
      "Bhogapuramలోని Alluri Sitarama Raju International Airport (VTZ) నుంచి గంటలోపు Bhimli beach (~20 కి.మీ), Vizianagaram fort, Ramanarayanam ఆలయ సముదాయం (~30 కి.మీ), Simhachalam ఆలయం (~40 కి.మీ) చేరవచ్చు. ఎక్కువ దూరం ప్రయాణిస్తే Borra Caves (~105 కి.మీ), Araku Valley (~130 కి.మీ), Lambasingi, Srikakulam జిల్లాలోని Srikurmam, Arasavalli ఆలయ పట్టణాలు చూడవచ్చు.",
    intro:
      "ఈ పేజీలోని ప్రతి దూరం విమానాశ్రయం నుంచి సాధారణ మార్గంలో సుమారు రోడ్డు దూరం; దగ్గరి ఐదు కిలోమీటర్లకు రౌండ్ చేశాం. Bhogapuram పరిసరాల్లో డ్రైవ్ సమయాలు సాధారణ ట్రాఫిక్‌ను ఆధారంగా తీసుకున్నవి; Visakhapatnam నగరంలోకి వెళ్లగానే సమయం వేగంగా పెరుగుతుంది కాబట్టి అదనపు సమయం ఉంచండి. టెర్మినల్ నుంచి తీరానికి ఎలా వెళ్లాలో తెలుసుకోవడానికి మా",
    reachLink: "Visakhapatnam నుంచి Bhogapuram విమానాశ్రయానికి ఎలా చేరాలి",
    introMiddle: "గైడ్‌లో టాక్సీలు, బస్సులు, రెండు దిశల్లో NH-16 మార్గం ఉన్నాయి; మా",
    airportLink: "ASR International Airport గైడ్‌లో",
    introEnd: "టెర్మినల్, రవాణా వివరాలు ఉన్నాయి.",
    beachesEyebrow: "తీరం",
    beachesTitle: "Bhogapuram విమానాశ్రయానికి అత్యంత దగ్గరి బీచ్‌లు ఏవి?",
    beachesDescription:
      "Bheemunipatnam (Bhimli) సుమారు 20 కి.మీ వద్ద విమానాశ్రయానికి అత్యంత దగ్గరి బీచ్ పట్టణం; Bhimli–Rushikonda తీరం మొత్తం గంటలోపు చేరవచ్చు. విమానాశ్రయానికి ఉత్తరంగా Srikakulam జిల్లాలోని Kalingapatnam, Baruva మరింత ప్రశాంతంగా, సహజంగా ఉంటాయి; ఎక్కువ దూరం ప్రయాణించడం విలువైనది.",
    beachSafety:
      "ఈ తీరంలో Bay of Bengal అండర్‌టో బలంగా ఉంటుంది. లైఫ్‌గార్డులు ఉన్న బీచ్‌లలో మాత్రమే ఈత కొట్టండి, రుతుపవనాల నెలల్లో నీటిలోకి వెళ్లవద్దు, Kalingapatnam లేదా Baruva వంటి నదీముఖాల్లో ఎప్పుడూ ఈత కొట్టవద్దు.",
    templesEyebrow: "ఆలయాలు & వారసత్వం",
    templesTitle: "Bhogapuram దగ్గర ఏ ఆలయాలకు వెళ్లడం విలువైనది?",
    templesDescription:
      "విమానాశ్రయం నుంచి సుమారు 40 కి.మీ దూరంలోని Simhachalam ఈ ప్రాంతంలో అత్యంత ప్రసిద్ధ ఆలయం; రాత్రి వెలుగుల్లో Vizianagaramలోని Ramanarayanam అత్యంత ఆకర్షణీయంగా ఉంటుంది. Srikakulam జిల్లాలో జాతీయ ప్రాముఖ్యత కలిగిన మూడు ఆలయాలు ఉన్నాయి: Srikurmam, Arasavalli, Sri Mukhalingam.",
    templeAdvice:
      "ఈ ఆలయాలన్నింటికీ మర్యాదపూర్వక దుస్తులతో వెళ్లండి, ప్రవేశించే ముందు పాదరక్షలు తీసేయండి, గర్భగుడిలో ఫోటోగ్రఫీపై పరిమితులు ఉంటాయని గుర్తుంచుకోండి. చాలాచోట్ల మధ్యాహ్నం ఎక్కువసేపు మూసి ఉంచుతారు; మధ్యాహ్నం 12లోపు లేదా సాయంత్రం 4 తర్వాత ప్లాన్ చేయండి.",
    buddhistEyebrow: "బౌద్ధ సర్క్యూట్",
    buddhistTitle: "Bhogapuram దగ్గర బౌద్ధ వారసత్వాన్ని ఎక్కడ చూడవచ్చు?",
    buddhistDescription:
      "రెండు ప్రదేశాలు ప్రత్యేకం. విమానాశ్రయం నుంచి సుమారు 30 కి.మీ వద్ద Bhimli బీచ్ రోడ్ పైన కొండపై Thotlakonda విహారం ఉంది; సుమారు 90 కి.మీ దూరంలో Srikakulam జిల్లాలో Vamsadhara నదిని చూస్తూ Salihundam స్తూప సముదాయం ఉంది.",
    hillsEyebrow: "Eastern Ghats",
    hillsTitle: "Araku Valley, Borra Caves, Lambasingi ఎంత దూరం?",
    hillsDescription:
      "విమానాశ్రయం నుంచి Araku Valley సుమారు 130 కి.మీ, Borra Caves సుమారు 105 కి.మీ. రెండింటికీ ఘాట్ రోడ్లలో మూడు గంటలు లేదా ఎక్కువ పడుతుంది; స్టాప్‌ఓవర్‌గా కాకుండా రాత్రి బస పర్యటనగా చూడండి. Andhra Pradeshలో అత్యంత చల్లని Lambasingi ఇంకా దూరంగా, సుమారు 140 కి.మీ వద్ద ఉంది.",
    hillSafety:
      "Araku, Lambasingiకి వెళ్లే ఘాట్ రోడ్లు సన్నగా ఉంటాయి; చీకటి తర్వాత, రుతుపవనాల్లో మంచు పొగ వల్ల దృశ్యమానత బాగా తగ్గుతుంది. ఉదయాన్నే బయలుదేరి, పగటిలోనే ఎక్కడం పూర్తి చేసి, రాత్రి దిగువ ప్రయాణం చేయవద్దు.",
    cityEyebrow: "Visakhapatnam",
    cityTitle: "Visakhapatnam నగరంలో చూడదగినవి ఏమిటి?",
    cityDescription:
      "నగరంలో అర్ధ రోజు ఉంటే Kailasagiri కొండపై పార్క్, Tenneti Park నుంచి Bhimli వరకు బీచ్ రోడ్ ఉత్తమ ఎంపికలు. పక్షి ప్రేమికులు ఉత్తరంగా Srikakulam జిల్లాలోని Telineelapuram చిత్తడి నేలకు వెళ్లాలి.",
    cityHistory:
      "ఈ ప్రాంత చరిత్రను సులభంగా తెలుసుకునే చోటు కూడా Visakhapatnam. విమానాశ్రయానికి పేరు పెట్టిన స్వాతంత్ర్య సమరయోధుడి గురించి తెలుసుకోవాలంటే",
    alluriLink: "Alluri Sitarama Raju ఎవరు",
    cityHistoryEnd: "అనే వ్యాసం చదివి, ఆయన పోరాడిన Ghatsలోకి వెళ్లండి.",
    distancesEyebrow: "దూరాల పట్టిక",
    distancesTitle: "Bhogapuram విమానాశ్రయం నుంచి ప్రతి ప్రదేశం ఎంత దూరం?",
    distancesDescription:
      "సుమారు 20 కి.మీ వద్ద Bhimli అత్యంత దగ్గరి బీచ్; Vizianagaram సుమారు 25 కి.మీ; Eastern Ghats హిల్ స్టేషన్లు 100–140 కి.మీ దూరంలో ఉన్నాయి. అన్నీ సాధారణ మార్గంలోని సుమారు రోడ్డు దూరాలు.",
    distanceCaption:
      "Alluri Sitarama Raju International Airport (VTZ), Bhogapuram నుంచి సుమారు దూరాలు",
    distanceHeaders: ["గమ్యస్థానం", "సుమారు దూరం", "సుమారు డ్రైవ్", "ప్లాన్"],
    distanceNote:
      "దూరాలను Bhogapuram విమానాశ్రయం నుంచి కొలిచాం; ఇది NH-16లో Visakhapatnam నగరం నుంచి సుమారు 40–45 కి.మీ. ఉదయం, సాయంత్రం రద్దీ సమయంలో నగరం గుండా వెళ్లే మార్గాలకు కిలోమీటర్ల సంఖ్య సూచించేదానికంటే ఎక్కువ సమయం పడుతుంది. టెర్మినల్ దగ్గరే ఉండి అక్కడి నుంచి ప్రయాణించాలనుకుంటే మా",
    hotelsLink: "Bhogapuram విమానాశ్రయం దగ్గర హోటళ్లు, స్టేలు",
    itinerariesEyebrow: "పనిచేసే ప్రణాళికలు",
    itinerariesTitle: "లేఓవర్, వారాంతం లేదా నాలుగు రోజుల్లో ఏం చూడవచ్చు?",
    itinerariesDescription:
      "నాలుగు గంటల విరామంలో Bhimli, బీచ్ రోడ్ చూడవచ్చు. వారాంతంలో తీరంతో పాటు Vizianagaram కవర్ చేయవచ్చు. నాలుగు రోజుల్లో Araku, Srikakulam ఆలయ పట్టణాలతో పూర్తి ఉత్తరాంధ్ర సర్క్యూట్ చూడవచ్చు.",
    suggestedRoute: "సూచించిన మార్గం",
    timingEyebrow: "సరైన సమయం",
    timingTitle: "Bhogapuram, ఉత్తరాంధ్ర సందర్శనకు ఉత్తమ సమయం ఎప్పుడు?",
    timingDescription:
      "అక్టోబర్ నుంచి ఫిబ్రవరి పీక్ సీజన్ — పొడిగా, తీరంలో సుమారు 20–30 °C, బీచ్‌లు, ఆలయాలకు అనుకూలం. వేసవిలో సముద్రమట్టంలో వేడి, తేమ ఉన్నా కొండల్లో ఆహ్లాదకరం; నైరుతి రుతుపవనాలు భారీ వర్షం, అల్లకల్లోల సముద్రం తెస్తాయి.",
    seasonCaption: "ఉత్తరాంధ్రలో సీజన్ వారీగా",
    weatherAdvice:
      "ఇక్కడ తీరం ఏడాది పొడవునా తేమగా ఉంటుంది. డిసెంబర్‌లో కూడా ఓపెన్ బీచ్ లేదా ఆలయ కొండపై మధ్యాహ్నపు ఎండ ఉష్ణోగ్రత సూచించేదానికంటే బలంగా ఉంటుంది — నీరు తీసుకెళ్లి, పగటి మొదటి, చివరి మూడు గంటల్లో సందర్శన ప్లాన్ చేయండి.",
    festivalAdvice:
      "పండుగలను తప్పించుకోవడం కంటే వాటి చుట్టూ ప్లాన్ చేయడం మంచిది. అక్టోబర్‌లో Vizianagaram Sirimanotsavam, Simhachalamలో Chandanotsavam, Arasavalliలో Ratha Saptami సమయంలో పట్టణాలు నిండిపోతాయి; బస ముందే బుక్ చేయండి లేదా ముందు/తర్వాత ప్రశాంతమైన రోజున వెళ్లండి.",
    closingIntro:
      "కొత్త విమానాశ్రయం చుట్టూ Bhogapuram వేగంగా మారుతోంది; కారిడార్ ఇంకా రిసార్ట్ పట్టణం కాకుండా సెమీ-గ్రామీణంగానే ఉంది. సెలవుకంటే ఎక్కువ ఉద్దేశంతో ఈ ప్రాంతాన్ని పరిశీలిస్తుంటే మా",
    realEstateLink: "Bhogapuram రియల్ ఎస్టేట్ గైడ్",
    closingMiddle: "భూమి మార్కెట్ వాస్తవ పరిస్థితిని వివరిస్తుంది; మరింత వివరమైన",
    touristGuideLink: "Bhogapuram విమానాశ్రయం దగ్గర పర్యాటక ప్రదేశాలు",
    closingEnd: "వ్యాసం ఇక్కడి ప్రతి గమ్యస్థానం గురించి లోతుగా చెబుతుంది.",
    faqTitle: "Bhogapuram దగ్గర పర్యాటక ప్రదేశాలు: తరచు అడిగే ప్రశ్నలు",
    faqDescription: "Bhogapuramలో దిగే ప్రయాణికుల కోసం దూరాలు, సమయాలు, ఆచరణాత్మక సమాధానాలు.",
    ctaTitle: "మీ విమాన ప్రయాణంతో పాటు ఉత్తరాంధ్ర పర్యటన ప్లాన్ చేస్తున్నారా?",
    ctaDescription:
      "టెర్మినల్ దగ్గర బస ఎంచుకుని, ఈ పేజీలోని బీచ్‌లు, ఆలయాలు, హిల్ స్టేషన్లతో ప్రయాణ ప్రణాళిక తయారు చేసుకోండి.",
    ctaPrimary: "విమానాశ్రయం దగ్గర హోటళ్లు చూడండి",
    ctaSecondary: "పూర్తి ప్రయాణ గైడ్ చదవండి",
  },
};

/* -------------------------------------------------------------------------- */
/*  Presentational helpers (local to this route)                               */
/* -------------------------------------------------------------------------- */

function PlaceCard({ place }: { place: Place }) {
  return (
    <Card className="h-full">
      <CardHeader className="gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{place.type}</Badge>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
            <MapPinIcon className="size-3.5 text-gold" aria-hidden />
            {place.distance}
          </span>
        </div>
        <CardTitle className="text-lg">
          <h3>{place.name}</h3>
        </CardTitle>
        <CardDescription className="leading-relaxed">{place.why}</CardDescription>
      </CardHeader>
      <CardContent className="mt-auto">
        <p className="flex gap-2 text-sm leading-relaxed text-foreground/80">
          <LightbulbIcon className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
          <span>{place.tip}</span>
        </p>
      </CardContent>
    </Card>
  );
}

function PlaceGrid({ places }: { places: Place[] }) {
  return (
    <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {places.map((place) => (
        <PlaceCard key={place.name} place={place} />
      ))}
    </Stagger>
  );
}

/* -------------------------------------------------------------------------- */
/*  Structured data                                                            */
/* -------------------------------------------------------------------------- */

const touristAttractions = [
  {
    "@type": "TouristAttraction",
    name: "Bheemunipatnam (Bhimli) Beach",
    description:
      "The closest beach town to Alluri Sitarama Raju International Airport at Bhogapuram, roughly 20 km away, with a wide shallow bay, an old Dutch cemetery and colonial-era ruins.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bheemunipatnam",
      addressRegion: "Andhra Pradesh",
      addressCountry: "IN",
    },
  },
  {
    "@type": "TouristAttraction",
    name: "Simhachalam Temple",
    description:
      "Hilltop temple of Varaha Lakshmi Narasimha about 30 km from Visakhapatnam and roughly 40 km from Bhogapuram airport, where the deity remains covered in sandalwood paste for most of the year.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Simhachalam, Visakhapatnam",
      addressRegion: "Andhra Pradesh",
      addressCountry: "IN",
    },
  },
  {
    "@type": "TouristAttraction",
    name: "Ramanarayanam Temple Complex, Vizianagaram",
    description:
      "A bow-shaped temple complex over 15 acres on Korukonda Road, about 6 km from Vizianagaram town, with evening laser shows at 6:30 pm, 7:30 pm and 8:30 pm and entry at ₹10 in the morning and ₹60 in the evening.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Korukonda Road",
      addressLocality: "Vizianagaram",
      addressRegion: "Andhra Pradesh",
      addressCountry: "IN",
    },
  },
  {
    "@type": "TouristAttraction",
    name: "Borra Caves",
    description:
      "Million-year-old limestone caves in the Ananthagiri hills at an elevation of about 705 m, with chambers up to 80 m deep. The largest caves in India, roughly 88 km from Visakhapatnam.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ananthagiri Hills",
      addressRegion: "Andhra Pradesh",
      addressCountry: "IN",
    },
  },
  {
    "@type": "TouristAttraction",
    name: "Araku Valley",
    description:
      "Eastern Ghats hill station and coffee-growing valley about 115–120 km from Visakhapatnam, with tribal museums, waterfalls and plantation walks. Roughly 130 km from Bhogapuram airport.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Araku Valley",
      addressRegion: "Andhra Pradesh",
      addressCountry: "IN",
    },
  },
  {
    "@type": "TouristAttraction",
    name: "Srikurmam Temple",
    description:
      "One of the very few temples in India dedicated to Kurma, the tortoise avatar of Vishnu, near Srikakulam, with inscribed pillared corridors spanning several dynasties.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Srikurmam, Srikakulam district",
      addressRegion: "Andhra Pradesh",
      addressCountry: "IN",
    },
  },
];

/* -------------------------------------------------------------------------- */
/*  Page                                                                       */
/* -------------------------------------------------------------------------- */

export default async function TouristPlacesPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const copy = pickCopy(locale, enCopy, teCopy);
  const {
    beaches,
    temples,
    buddhist,
    hills,
    cityAttractions,
    distanceRows,
    itineraries,
    seasonRows,
    faqs,
    stats,
    page,
  } = copy;
  const allPlaces = [...beaches, ...temples, ...buddhist, ...hills, ...cityAttractions];
  const crumbs = [
    { name: dict.common.home, href: "/" },
    { name: page.crumb, href: "/tourist-places" },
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
        <div className="container-page flex flex-col gap-10">
          <QuickAnswer question={page.quickQuestion} label={dict.common.quickAnswer}>
            <p>{page.quickBody}</p>
          </QuickAnswer>

          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
            {page.intro}{" "}
            <Link href="/blog/how-to-reach-bhogapuram-airport-from-visakhapatnam" className="font-medium text-primary hover:underline">
              {page.reachLink}
            </Link>{" "}
            {page.introMiddle}{" "}
            <Link href="/airport" className="font-medium text-primary hover:underline">
              {page.airportLink}
            </Link>{" "}
            {page.introEnd}
          </p>

          <StatGrid items={stats} />
        </div>
      </Section>

      <Section className="bg-muted/40" aria-labelledby="beaches">
        <div className="container-page">
          <SectionHeading
            eyebrow={page.beachesEyebrow}
            title={<span id="beaches">{page.beachesTitle}</span>}
            description={page.beachesDescription}
          />
          <PlaceGrid places={beaches} />
          <p className="mt-6 flex max-w-3xl gap-2 text-sm leading-relaxed text-muted-foreground">
            <WavesIcon className="mt-0.5 size-4 shrink-0 text-sea" aria-hidden />
            <span>{page.beachSafety}</span>
          </p>
        </div>
      </Section>

      <Section aria-labelledby="temples">
        <div className="container-page">
          <SectionHeading
            eyebrow={page.templesEyebrow}
            title={<span id="temples">{page.templesTitle}</span>}
            description={page.templesDescription}
          />
          <PlaceGrid places={temples} />
          <p className="mt-6 flex max-w-3xl gap-2 text-sm leading-relaxed text-muted-foreground">
            <LandmarkIcon className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
            <span>{page.templeAdvice}</span>
          </p>
        </div>
      </Section>

      <Section className="bg-muted/40" aria-labelledby="buddhist">
        <div className="container-page">
          <SectionHeading
            eyebrow={page.buddhistEyebrow}
            title={<span id="buddhist">{page.buddhistTitle}</span>}
            description={page.buddhistDescription}
          />
          <Stagger className="grid gap-5 sm:grid-cols-2">
            {buddhist.map((place) => (
              <PlaceCard key={place.name} place={place} />
            ))}
          </Stagger>
        </div>
      </Section>

      <Section aria-labelledby="hills">
        <div className="container-page">
          <SectionHeading
            eyebrow={page.hillsEyebrow}
            title={<span id="hills">{page.hillsTitle}</span>}
            description={page.hillsDescription}
          />
          <Stagger className="grid gap-5 sm:grid-cols-2">
            {hills.map((place) => (
              <PlaceCard key={place.name} place={place} />
            ))}
          </Stagger>
          <p className="mt-6 flex max-w-3xl gap-2 text-sm leading-relaxed text-muted-foreground">
            <MountainSnowIcon className="mt-0.5 size-4 shrink-0 text-sea" aria-hidden />
            <span>{page.hillSafety}</span>
          </p>
        </div>
      </Section>

      <Section className="bg-muted/40" aria-labelledby="city">
        <div className="container-page">
          <SectionHeading
            eyebrow={page.cityEyebrow}
            title={<span id="city">{page.cityTitle}</span>}
            description={page.cityDescription}
          />
          <PlaceGrid places={cityAttractions} />
          <p className="mt-6 flex max-w-3xl gap-2 text-sm leading-relaxed text-muted-foreground">
            <BinocularsIcon className="mt-0.5 size-4 shrink-0 text-sea" aria-hidden />
            <span>
              {page.cityHistory}{" "}
              <Link href="/blog/who-was-alluri-sitarama-raju" className="font-medium text-primary hover:underline">
                {page.alluriLink}
              </Link>{" "}
              {page.cityHistoryEnd}
            </span>
          </p>
        </div>
      </Section>

      <Section aria-labelledby="distances">
        <div className="container-page flex flex-col gap-8">
          <SectionHeading
            eyebrow={page.distancesEyebrow}
            title={<span id="distances">{page.distancesTitle}</span>}
            description={page.distancesDescription}
          />

          <div className="overflow-hidden rounded-2xl border bg-card">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="border-b bg-primary px-5 py-3 text-left font-heading text-sm font-bold text-primary-foreground">
                  {page.distanceCaption}
                </caption>
                <thead>
                  <tr className="border-b bg-muted/60">
                    <th scope="col" className="px-5 py-3 font-semibold">
                      {page.distanceHeaders[0]}
                    </th>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      {page.distanceHeaders[1]}
                    </th>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      {page.distanceHeaders[2]}
                    </th>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      {page.distanceHeaders[3]}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {distanceRows.map((row, index) => (
                    <tr
                      key={row.place}
                      className={index % 2 === 1 ? "border-b bg-muted/30 last:border-b-0" : "border-b last:border-b-0"}
                    >
                      <th scope="row" className="px-5 py-3 align-top font-medium text-foreground">
                        {row.place}
                      </th>
                      <td className="px-5 py-3 align-top whitespace-nowrap text-muted-foreground">
                        {row.distance}
                      </td>
                      <td className="px-5 py-3 align-top whitespace-nowrap text-muted-foreground">
                        {row.drive}
                      </td>
                      <td className="px-5 py-3 align-top text-muted-foreground">{row.plan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {page.distanceNote}{" "}
            <Link href="/hotels" className="font-medium text-primary hover:underline">
              {page.hotelsLink}
            </Link>
            .
          </p>
        </div>
      </Section>

      <Separator />

      <Section aria-labelledby="itineraries">
        <div className="container-page">
          <SectionHeading
            eyebrow={page.itinerariesEyebrow}
            title={<span id="itineraries">{page.itinerariesTitle}</span>}
            description={page.itinerariesDescription}
          />
          <Stagger className="grid gap-5 lg:grid-cols-3">
            {itineraries.map((plan) => (
              <Card key={plan.title} className="h-full">
                <CardHeader className="gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge>{plan.length}</Badge>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
                      <RouteIcon className="size-3.5 text-gold" aria-hidden />
                      {page.suggestedRoute}
                    </span>
                  </div>
                  <CardTitle className="text-lg">
                    <h3>{plan.title}</h3>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <ol className="list-decimal pl-5 text-sm leading-relaxed text-muted-foreground marker:font-semibold marker:text-gold">
                    {plan.steps.map((step) => (
                      <li key={step} className="mb-2 pl-1 last:mb-0">
                        {step}
                      </li>
                    ))}
                  </ol>
                  <p className="border-t pt-3 text-sm leading-relaxed text-foreground/80">
                    {plan.note}
                  </p>
                </CardContent>
              </Card>
            ))}
          </Stagger>
        </div>
      </Section>

      <Section className="bg-muted/40" aria-labelledby="best-time">
        <div className="container-page flex flex-col gap-8">
          <SectionHeading
            eyebrow={page.timingEyebrow}
            title={<span id="best-time">{page.timingTitle}</span>}
            description={page.timingDescription}
          />

          <Stagger className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <KeyFacts caption={page.seasonCaption} rows={seasonRows} />

            <div className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground">
              <p className="flex gap-2">
                <SunIcon className="mt-1 size-4 shrink-0 text-gold" aria-hidden />
                <span>{page.weatherAdvice}</span>
              </p>
              <p className="flex gap-2">
                <CompassIcon className="mt-1 size-4 shrink-0 text-gold" aria-hidden />
                <span>{page.festivalAdvice}</span>
              </p>
              <p>
                {page.closingIntro}{" "}
                <Link href="/real-estate" className="font-medium text-primary hover:underline">
                  {page.realEstateLink}
                </Link>{" "}
                {page.closingMiddle}{" "}
                <Link href="/blog/tourist-places-near-bhogapuram-airport" className="font-medium text-primary hover:underline">
                  {page.touristGuideLink}
                </Link>{" "}
                {page.closingEnd}
              </p>
            </div>
          </Stagger>
        </div>
      </Section>

      <Section>
        <div className="container-page flex flex-col gap-16">
          <FaqSection
            items={faqs}
            title={page.faqTitle}
            description={page.faqDescription}
            headingId="tourist-faq"
          />

          <LeadPanel enquiryType="general" source="/tourist-places" />

          <CtaBand
            title={page.ctaTitle}
            description={page.ctaDescription}
            primary={{ label: page.ctaPrimary, href: "/hotels" }}
            secondary={{
              label: page.ctaSecondary,
              href: "/blog/tourist-places-near-bhogapuram-airport",
            }}
          />
        </div>
      </Section>

      <JsonLd
        data={graph(
          breadcrumbSchema(crumbs),
          faqSchema(faqs),
          itemListSchema(
            "Tourist places near Bhogapuram airport",
            allPlaces.map((place) => ({
              name: place.name,
              description: `${place.why} Approximately ${place.distance.replace("~", "").replace(" · ", ", ")} from Alluri Sitarama Raju International Airport at Bhogapuram.`,
            }))
          ),
          ...touristAttractions
        )}
      />
    </>
  );
}
