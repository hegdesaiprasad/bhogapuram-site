import Link from "next/link";

import { KeyFacts } from "@/components/content-blocks";
import type { PostMeta } from "@/lib/blog-types";

export const meta: PostMeta = {
  slug: "which-airlines-offer-flights-from-bhogapuram-airport",
  title: "Which Airlines Offer Flights from Bhogapuram Airport?",
  metaTitle: "Airlines at Bhogapuram Airport: IndiGo, Air India, Scoot",
  description:
    "Airlines at Bhogapuram Airport: IndiGo, Air India, Air India Express, Scoot and India One Air. Routes include Hyderabad, Delhi, Bengaluru, Abu Dhabi and Singapore.",
  excerpt:
    "IndiGo, Air India, Air India Express, Scoot and India One Air offer flights from Bhogapuram Airport (VTZ). Who flies where, and how to confirm your date.",
  category: "Airport",
  tags: ["Bhogapuram Airport", "Airlines", "IndiGo", "Air India", "Scoot"],
  keywords: [
    "Which airlines offer flights from Bhogapuram Airport?",
    "bhogapuram airport airlines",
    "indigo bhogapuram airport",
    "air india bhogapuram",
    "scoot visakhapatnam bhogapuram",
    "air india express bhogapuram",
    "india one air bhogapuram",
    "airlines flying from vtz",
    "carriers at asr airport",
  ],
  datePublished: "2026-09-02",
  dateModified: "2026-09-02",
  readingMinutes: 8,
  featured: true,
  quickAnswer:
    "IndiGo, Air India, Air India Express, Scoot and India One Air offer flights from Bhogapuram Airport (VTZ). IndiGo operated the first arrival from Hyderabad and flies Abu Dhabi. Air India shifted its Visakhapatnam network, including 14 weekly Delhi flights. Air India Express was among the first arrivals from Bengaluru. Scoot operates Singapore. Confirm live times on the airline website — schedules change.",
  keyTakeaways: [
    "Confirmed opening carriers: IndiGo, Air India, Air India Express, Scoot, India One Air.",
    "Book all of them as VTZ, still often labelled Visakhapatnam.",
    "IndiGo: first flight (Hyderabad) and first Indian international (Abu Dhabi).",
    "Scoot: first foreign carrier (Singapore TR 784 / TR 785).",
    "Air India: 14 weekly Delhi flights from Bhogapuram after the 17 August 2026 shift.",
  ],
  toc: [
    { id: "list", title: "Airline list" },
    { id: "indigo", title: "IndiGo" },
    { id: "air-india", title: "Air India and Air India Express" },
    { id: "scoot", title: "Scoot" },
    { id: "india-one", title: "India One Air" },
    { id: "check", title: "How to verify for your date" },
  ],
  faqs: [
    {
      question: "Which airlines offer flights from Bhogapuram Airport?",
      answer:
        "IndiGo, Air India, Air India Express, Scoot and India One Air have offered flights from Alluri Sitarama Raju International Airport since commercial operations began on 17 August 2026. Check each airline for your travel date.",
    },
    {
      question: "Does IndiGo fly from Bhogapuram airport?",
      answer:
        "Yes. IndiGo moved its Visakhapatnam operations to Bhogapuram on 17 August 2026, operated the first arrival from Hyderabad, and operated Abu Dhabi as an opening international route.",
    },
    {
      question: "Does Air India fly from Bhogapuram?",
      answer:
        "Yes. Air India shifted all Visakhapatnam flights to Bhogapuram from 17 August 2026 and continues Delhi connectivity, publicly described as 14 weekly flights, still using code VTZ.",
    },
    {
      question: "Which international airlines fly to Bhogapuram?",
      answer:
        "Scoot (Singapore) was the first foreign carrier. IndiGo operates international sectors such as Abu Dhabi. Other international cities depend on the current airline schedule.",
    },
    {
      question: "Will more airlines start at Bhogapuram?",
      answer:
        "The 3,800 m Code 4E runway can take wide-body aircraft, so additional carriers are possible. Do not assume a route exists until the airline publishes it.",
    },
  ],
  sources: [
    {
      title: "Visakhapatnam shuts, Bhogapuram opens: Andhra's newest commercial airport",
      publisher: "The Indian Express",
      url: "https://indianexpress.com/article/india/bhogapuram-airport-opens-air-india-indigo-air-india-express-flights-10836838/",
    },
    {
      title: "Air India shifts all Vizag flights to Bhogapuram airport",
      publisher: "Business Standard",
      url: "https://www.business-standard.com/industry/aviation/air-india-shifts-all-vizag-flights-to-bhogapuram-airport-check-details-126081700402_1.html",
    },
    {
      title: "IndiGo directs all Vishakhapatnam flights to Alluri Sitarama Raju International Airport",
      publisher: "The Economic Times",
      url: "https://economictimes.indiatimes.com/industry/transportation/airlines-/-aviation/indigo-directs-all-vishakhapatnam-flights-to-alluri-sitarama-raju-international-airport/articleshow/133239974.cms",
    },
  ],
  related: [
    "flights-from-bhogapuram-airport",
    "international-flights-from-bhogapuram-airport",
    "bhogapuram-airport-first-flight",
  ],
  tone: "azure",
};

export default function Body() {
  return (
    <>
      <p>
        <strong>IndiGo, Air India, Air India Express, Scoot and India One Air</strong>{" "}
        offer flights from Bhogapuram Airport. They moved with the VTZ operation when
        Alluri Sitarama Raju International Airport opened for scheduled flying on 17
        August 2026. This list is the opening network as reported by national press and
        airline notices. Always re-check the carrier for your date.
      </p>

      <KeyFacts
        className="not-prose my-8"
        caption="Airlines at Bhogapuram Airport (VTZ)"
        rows={[
          { label: "IndiGo", value: "First arrival (HYD); Abu Dhabi; inherited VTZ domestic network" },
          { label: "Air India", value: "Full Vizag shift; 14 weekly Delhi flights cited" },
          { label: "Air India Express", value: "Early arrival from Bengaluru; domestic network" },
          { label: "Scoot", value: "Singapore TR 784 / TR 785 — first foreign carrier" },
          { label: "India One Air", value: "Present on opening day (water-cannon arrivals)" },
        ]}
      />

      <h2 id="list">Which airlines offer flights from Bhogapuram Airport?</h2>
      <p>
        GVIAL said opening day included first arrivals of Air India Express, Air India,
        IndiGo, Scoot and India One, each marked with a water-cannon salute. About 52
        air traffic movements were planned for day one; IndiGo alone was reported to
        operate a large round-trip programme as it relocated from INS Dega.
      </p>
      <p>
        How to book any of them:{" "}
        <Link href="/blog/flights-from-bhogapuram-airport">
          flights from Bhogapuram Airport
        </Link>{" "}
        using <Link href="/blog/bhogapuram-airport-code">code VTZ</Link>.
      </p>

      <h2 id="indigo">IndiGo</h2>
      <p>
        IndiGo was the first airline to operate a flight into the new airport:{" "}
        <strong>6E 6408 from Hyderabad</strong>, with <strong>6E 9051 back to
        Hyderabad</strong> as an early departure. It also operated the first Indian
        carrier international pair, <strong>6E 1443 / 6E 1444 Abu Dhabi</strong>. Before
        opening, IndiGo told passengers all Visakhapatnam flights would use Bhogapuram
        from 17 August and to allow 70–100 minutes from the city centre.
      </p>

      <h2 id="air-india">Air India and Air India Express</h2>
      <p>
        Air India said every Visakhapatnam service would operate from Bhogapuram from 17
        August, still as VTZ, and that Delhi would remain a core link (14 weekly flights
        in its notice). Air India Express followed IndiGo’s Hyderabad arrival with an
        early service from Bengaluru. Both brands are part of the Air India group; they
        publish separate inventories, so search both if you are comparing fares.
      </p>

      <h2 id="scoot">Scoot</h2>
      <p>
        Scoot, Singapore Airlines’ low-cost subsidiary, was the first international
        foreign carrier: <strong>TR 784 Singapore–VTZ</strong> and{" "}
        <strong>TR 785 VTZ–Singapore</strong> on opening coverage. Scoot had issued an
        airport-change advisory before the move. Treat Singapore as an operating
        international route, not a rumour.
      </p>

      <h2 id="india-one">India One Air</h2>
      <p>
        India One Air (IndiaOne Air) was listed among opening-day arrivals that received
        a water-cannon salute. It is a regional operator. Frequencies are thinner than
        IndiGo’s; check the airline directly rather than assuming daily flights.
      </p>

      <h2 id="check">How do I know if my airline still flies VTZ that day?</h2>
      <ol>
        <li>Open the airline app or website and search origin/destination VTZ.</li>
        <li>Ignore stale emails that still mention INS Dega or “Vizag airport” only.</li>
        <li>
          International travellers should also read{" "}
          <Link href="/blog/international-flights-from-bhogapuram-airport">
            international flights from Bhogapuram Airport
          </Link>
          .
        </li>
      </ol>
      <p>
        We will not invent a full timetable. A wrong time on this page is worse than no
        time.
      </p>
    </>
  );
}
