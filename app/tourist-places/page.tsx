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

const allPlaces = [...beaches, ...temples, ...buddhist, ...hills, ...cityAttractions];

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

export default function TouristPlacesPage() {
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Tourist Places", href: "/tourist-places" },
  ];

  return (
    <>
      <PageHeader
        eyebrow="North Andhra travel"
        title="Tourist Places Near Bhogapuram"
        description="The Bhogapuram surroundings are the best travel country in North Andhra — quiet beaches north and south, ancient temples across Vizianagaram and Srikakulam, Buddhist hilltops above the sea, and the Eastern Ghats at Araku, Borra and Lambasingi. Here is what to see, how far it is and how to fit it into the time you actually have."
        crumbs={crumbs}
        badges={[
          "Beaches",
          "Temples & heritage",
          "Buddhist circuit",
          "Araku & Borra",
          "Ready-made itineraries",
        ]}
      />

      <Section>
        <div className="container-page flex flex-col gap-10">
          <QuickAnswer question="What is there to see near Bhogapuram?">
            <p>
              Within an hour of Alluri Sitarama Raju International Airport (VTZ) at Bhogapuram
              you can reach Bhimli beach (~20 km), Vizianagaram fort and the Ramanarayanam
              temple complex (~30 km) and Simhachalam temple (~40 km). Longer drives open up
              Borra Caves (~105 km), Araku Valley (~130 km), Lambasingi and the Srikakulam
              temple towns of Srikurmam and Arasavalli.
            </p>
          </QuickAnswer>

          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
            Every distance on this page is an approximate road distance from the airport by the
            usual route, rounded to the nearest five kilometres. Drive times across the Bhogapuram
            surroundings assume normal traffic and add up quickly once you enter Visakhapatnam
            city, so build in a margin.
            If you are working out how to get from the terminal to the coast, our guide on{" "}
            <Link href="/blog/how-to-reach-bhogapuram-airport-from-visakhapatnam" className="font-medium text-primary hover:underline">
              how to reach Bhogapuram airport from Visakhapatnam
            </Link>{" "}
            covers taxis, buses and the NH-16 route in both directions, and the{" "}
            <Link href="/airport" className="font-medium text-primary hover:underline">
              ASR International Airport guide
            </Link>{" "}
            has terminal and transport details.
          </p>

          <StatGrid
            items={[
              { value: "~20 km", label: "to Bhimli beach", hint: "Closest beach town to the airport" },
              { value: "~30 km", label: "to Vizianagaram", hint: "Fort, Gantastambham, Ramanarayanam" },
              { value: "~105 km", label: "to Borra Caves", hint: "Largest caves in India" },
              { value: "~130 km", label: "to Araku Valley", hint: "Overnight, not a day trip" },
            ]}
          />
        </div>
      </Section>

      <Section className="bg-muted/40" aria-labelledby="beaches">
        <div className="container-page">
          <SectionHeading
            eyebrow="Coast"
            title={<span id="beaches">Which beaches are closest to Bhogapuram airport?</span>}
            description="Bheemunipatnam (Bhimli) is the closest beach town to the airport at roughly 20 km, and the whole Bhimli–Rushikonda stretch is under an hour away. North of the airport, Srikakulam district's Kalingapatnam and Baruva are quieter, wilder and worth the longer drive."
          />
          <PlaceGrid places={beaches} />
          <p className="mt-6 flex max-w-3xl gap-2 text-sm leading-relaxed text-muted-foreground">
            <WavesIcon className="mt-0.5 size-4 shrink-0 text-sea" aria-hidden />
            <span>
              The Bay of Bengal has a strong undertow along this coast. Swim only at beaches with
              lifeguards, stay out of the water in the monsoon months, and never swim at
              river mouths such as Kalingapatnam or Baruva.
            </span>
          </p>
        </div>
      </Section>

      <Section aria-labelledby="temples">
        <div className="container-page">
          <SectionHeading
            eyebrow="Temples & heritage"
            title={<span id="temples">Which temples near Bhogapuram are worth the drive?</span>}
            description="Simhachalam, about 40 km from the airport, is the best known temple in the region, and Vizianagaram's Ramanarayanam is the most spectacular after dark. Srikakulam district then holds three temples of genuine national importance: Srikurmam, Arasavalli and Sri Mukhalingam."
          />
          <PlaceGrid places={temples} />
          <p className="mt-6 flex max-w-3xl gap-2 text-sm leading-relaxed text-muted-foreground">
            <LandmarkIcon className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
            <span>
              Dress modestly at all of these temples, remove footwear before entering, and expect
              photography to be restricted inside the sanctum. Many keep a long afternoon break,
              so plan for mornings before 12 noon or evenings after 4 pm.
            </span>
          </p>
        </div>
      </Section>

      <Section className="bg-muted/40" aria-labelledby="buddhist">
        <div className="container-page">
          <SectionHeading
            eyebrow="Buddhist circuit"
            title={<span id="buddhist">Where can you see Buddhist heritage near Bhogapuram?</span>}
            description="Two sites stand out. Thotlakonda is a hilltop monastery above the Bhimli beach road, roughly 30 km from the airport, and Salihundam is a stupa complex overlooking the Vamsadhara river in Srikakulam district, about 90 km away."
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
            eyebrow="Eastern Ghats"
            title={<span id="hills">How far are Araku Valley, Borra Caves and Lambasingi?</span>}
            description="Araku Valley is roughly 130 km from the airport and Borra Caves about 105 km. Both are three hours or more on ghat roads, so treat them as an overnight trip rather than a stopover. Lambasingi, the coldest place in Andhra Pradesh, is further still at around 140 km."
          />
          <Stagger className="grid gap-5 sm:grid-cols-2">
            {hills.map((place) => (
              <PlaceCard key={place.name} place={place} />
            ))}
          </Stagger>
          <p className="mt-6 flex max-w-3xl gap-2 text-sm leading-relaxed text-muted-foreground">
            <MountainSnowIcon className="mt-0.5 size-4 shrink-0 text-sea" aria-hidden />
            <span>
              Ghat roads to Araku and Lambasingi are narrow, and mist reduces visibility sharply
              after dark and through the monsoon. Start early, finish the climb in daylight and
              avoid driving the descent at night.
            </span>
          </p>
        </div>
      </Section>

      <Section className="bg-muted/40" aria-labelledby="city">
        <div className="container-page">
          <SectionHeading
            eyebrow="Visakhapatnam"
            title={<span id="city">What is worth seeing in Visakhapatnam itself?</span>}
            description="With a spare half-day in the city, Kailasagiri's hilltop park and the beach road from Tenneti Park to Bhimli are the two best uses of it. Bird watchers should look north instead, to the Telineelapuram wetland in Srikakulam district."
          />
          <PlaceGrid places={cityAttractions} />
          <p className="mt-6 flex max-w-3xl gap-2 text-sm leading-relaxed text-muted-foreground">
            <BinocularsIcon className="mt-0.5 size-4 shrink-0 text-sea" aria-hidden />
            <span>
              Visakhapatnam is also where the region&rsquo;s history is easiest to trace. If you are
              curious about the freedom fighter the airport is named after, read{" "}
              <Link href="/blog/who-was-alluri-sitarama-raju" className="font-medium text-primary hover:underline">
                who was Alluri Sitarama Raju
              </Link>{" "}
              before you head into the Ghats he fought in.
            </span>
          </p>
        </div>
      </Section>

      <Section aria-labelledby="distances">
        <div className="container-page flex flex-col gap-8">
          <SectionHeading
            eyebrow="Distance table"
            title={<span id="distances">How far is each attraction from Bhogapuram airport?</span>}
            description="Bhimli is the nearest beach at roughly 20 km, Vizianagaram is about 25 km, and the Eastern Ghats hill stations sit between 100 km and 140 km out. All figures are approximate road distances by the usual route."
          />

          <div className="overflow-hidden rounded-2xl border bg-card">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="border-b bg-primary px-5 py-3 text-left font-heading text-sm font-bold text-primary-foreground">
                  Approximate distances from Alluri Sitarama Raju International Airport (VTZ),
                  Bhogapuram
                </caption>
                <thead>
                  <tr className="border-b bg-muted/60">
                    <th scope="col" className="px-5 py-3 font-semibold">
                      Destination
                    </th>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      Approx. distance
                    </th>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      Approx. drive
                    </th>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      Plan it as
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
            Distances are measured from the airport at Bhogapuram, which is itself roughly 40–45
            km from Visakhapatnam city along NH-16. Anything routed through the city will take
            longer than the kilometre figure suggests during morning and evening peaks. If you
            would rather stay close to the terminal and drive out from there, compare the options
            in our guide to{" "}
            <Link href="/hotels" className="font-medium text-primary hover:underline">
              hotels and stays near Bhogapuram airport
            </Link>
            .
          </p>
        </div>
      </Section>

      <Separator />

      <Section aria-labelledby="itineraries">
        <div className="container-page">
          <SectionHeading
            eyebrow="Plans that work"
            title={<span id="itineraries">What can you fit into a layover, a weekend or four days?</span>}
            description="A four-hour gap is enough for Bhimli and the beach road. A weekend covers the coast plus Vizianagaram. Four days gets you the full North Andhra circuit, including Araku and the Srikakulam temple towns."
          />
          <Stagger className="grid gap-5 lg:grid-cols-3">
            {itineraries.map((plan) => (
              <Card key={plan.title} className="h-full">
                <CardHeader className="gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge>{plan.length}</Badge>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
                      <RouteIcon className="size-3.5 text-gold" aria-hidden />
                      Suggested route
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
            eyebrow="Timing"
            title={<span id="best-time">When is the best time to visit Bhogapuram and North Andhra?</span>}
            description="October to February is peak season — dry, roughly 20–30 °C on the coast, and comfortable for beaches and temples alike. Summer is hot and humid at sea level but pleasant in the hills, and the southwest monsoon brings heavy rain and rough seas."
          />

          <Stagger className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <KeyFacts caption="Season by season in North Andhra" rows={seasonRows} />

            <div className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground">
              <p className="flex gap-2">
                <SunIcon className="mt-1 size-4 shrink-0 text-gold" aria-hidden />
                <span>
                  The coast here is humid all year. Even in December, midday sun on an open beach
                  or a temple hill is stronger than the temperature suggests — carry water, and
                  plan sightseeing for the first and last three hours of daylight.
                </span>
              </p>
              <p className="flex gap-2">
                <CompassIcon className="mt-1 size-4 shrink-0 text-gold" aria-hidden />
                <span>
                  Festivals are worth planning around rather than avoiding. Sirimanotsavam at
                  Vizianagaram in October, Chandanotsavam at Simhachalam and Ratha Saptami at
                  Arasavalli each fill their towns, so book accommodation early or visit on a
                  quieter day either side.
                </span>
              </p>
              <p>
                Bhogapuram itself is changing fast around the new airport, and the corridor is
                still semi-rural rather than a resort town. If you are looking at the area with
                more than a holiday in mind, our{" "}
                <Link href="/real-estate" className="font-medium text-primary hover:underline">
                  Bhogapuram real estate guide
                </Link>{" "}
                sets out what the land market actually looks like, and the longer{" "}
                <Link href="/blog/tourist-places-near-bhogapuram-airport" className="font-medium text-primary hover:underline">
                  tourist places near Bhogapuram airport
                </Link>{" "}
                article goes deeper on each destination listed here.
              </p>
            </div>
          </Stagger>
        </div>
      </Section>

      <Section>
        <div className="container-page flex flex-col gap-16">
          <FaqSection
            items={faqs}
            title="Tourist places near Bhogapuram: frequently asked questions"
            description="Distances, timings and practical answers for travellers landing at Bhogapuram."
            headingId="tourist-faq"
          />

          <CtaBand
            title="Planning a North Andhra trip around your flight?"
            description="Find a base near the terminal, then build the itinerary from the beaches, temples and hill stations covered on this page."
            primary={{ label: "Find hotels near the airport", href: "/hotels" }}
            secondary={{
              label: "Read the full travel guide",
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
