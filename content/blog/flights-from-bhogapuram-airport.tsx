import Link from "next/link";

import { KeyFacts } from "@/components/content-blocks";
import type { PostMeta } from "@/lib/blog-types";

export const meta: PostMeta = {
  slug: "flights-from-bhogapuram-airport",
  title: "Flights from Bhogapuram Airport",
  metaTitle: "Flights from Bhogapuram Airport (VTZ) — Times & Routes",
  description:
    "Flights from Bhogapuram Airport (VTZ) started 17 August 2026. Book IndiGo, Air India, Air India Express and Scoot using code VTZ, not the old Vizag terminal.",
  excerpt:
    "Yes, you can fly from Bhogapuram. Scheduled flights operate from Alluri Sitarama Raju International Airport under the VTZ code from 17 August 2026. Here is how to search, which airlines fly, and what to check on your ticket.",
  category: "Airport",
  tags: ["Bhogapuram Airport", "Flights", "VTZ", "IndiGo", "Air India"],
  keywords: [
    "flights from bhogapuram airport",
    "bhogapuram airport flights",
    "bhogapuram airport flight schedule",
    "book flights from bhogapuram",
    "VTZ flights",
    "vizag new airport flights",
    "ASR airport flights",
    "bhogapuram airport departures",
    "bhogapuram airport arrivals",
    "flights from VTZ",
  ],
  datePublished: "2026-09-02",
  dateModified: "2026-09-02",
  readingMinutes: 8,
  featured: true,
  quickAnswer:
    "Flights from Bhogapuram Airport are operating. Alluri Sitarama Raju International Airport (IATA: VTZ) in Vizianagaram district began scheduled commercial flights on 17 August 2026. Search and book using the code VTZ. IndiGo, Air India, Air India Express, Scoot and India One Air fly from the new terminal; the old INS Dega civil enclave no longer handles scheduled passenger flights.",
  keyTakeaways: [
    "Book flights from Bhogapuram as origin or destination VTZ — that code now means the new airport, not INS Dega.",
    "Commercial operations started on Sunday, 17 August 2026, after the 1 August inauguration.",
    "IndiGo operated the first arrival (Hyderabad) and first departure (Hyderabad); Scoot flies Singapore; IndiGo also flies Abu Dhabi.",
    "Allow 60–95 minutes from Visakhapatnam city on NH-16, plus airline check-in time.",
    "Schedules change — confirm the live timetable on the airline website or app for your date.",
  ],
  toc: [
    { id: "are-there-flights", title: "Are there flights from Bhogapuram?" },
    { id: "how-to-book", title: "How to book" },
    { id: "airlines", title: "Airlines and routes" },
    { id: "international", title: "International flights" },
    { id: "ticket-says-vizag", title: "If the ticket says Visakhapatnam" },
    { id: "getting-there", title: "Getting to the airport" },
  ],
  faqs: [
    {
      question: "Are there flights from Bhogapuram airport?",
      answer:
        "Yes. Scheduled commercial flights operate from Alluri Sitarama Raju International Airport at Bhogapuram from 17 August 2026 under the IATA code VTZ. The old Visakhapatnam civil enclave at INS Dega no longer handles scheduled passenger flights.",
    },
    {
      question: "How do I book a flight from Bhogapuram airport?",
      answer:
        "Search any airline or aggregator with origin or destination VTZ. The city name may still show as Visakhapatnam. For travel on or after 17 August 2026, VTZ is Bhogapuram in Vizianagaram district. Prefer the airline’s own website or app for the live schedule.",
    },
    {
      question: "When did flights from Bhogapuram airport start?",
      answer:
        "Sunday, 17 August 2026. The first arrival was IndiGo 6E 6408 from Hyderabad. The first departure was IndiGo 6E 9051 to Hyderabad. The ceremonial inauguration on 1 August 2026 was not the start of passenger flying.",
    },
    {
      question: "Which destinations have flights from Bhogapuram?",
      answer:
        "Domestic services that previously used Visakhapatnam (VTZ) moved to Bhogapuram, including metro links such as Hyderabad, Delhi and Bengaluru. Opening-week international services included IndiGo to Abu Dhabi and Scoot to Singapore, with Bahrain also reported among early connections. Always check the airline for your travel date.",
    },
    {
      question: "Can I still catch a scheduled flight from the old Vizag airport?",
      answer:
        "No. Scheduled commercial operations at INS Dega ceased from 17 August 2026 for 30 years. Charter, non-scheduled and Indian Navy flying continues there. If your ticket shows VTZ after that date, go to Bhogapuram.",
    },
  ],
  sources: [
    {
      title: "Visakhapatnam shuts, Bhogapuram opens: Andhra's newest commercial airport",
      publisher: "The Indian Express",
      url: "https://indianexpress.com/article/india/bhogapuram-airport-opens-air-india-indigo-air-india-express-flights-10836838/",
    },
    {
      title: "All Visakhapatnam flights move to Bhogapuram from August 17, under code VTZ",
      publisher: "The Hindu",
      url: "https://www.thehindu.com/news/cities/Visakhapatnam/all-visakhapatnam-flights-move-to-bhogapuram-from-august-17-under-code-vtz/article71344379.ece",
    },
  ],
  related: [
    "which-airlines-offer-flights-from-bhogapuram-airport",
    "bhogapuram-airport-code",
    "international-flights-from-bhogapuram-airport",
    "bhogapuram-airport-first-flight",
  ],
  tone: "azure",
};

export default function Body() {
  return (
    <>
      <p>
        <strong>Flights from Bhogapuram Airport are running.</strong> Alluri Sitarama Raju
        International Airport (ASR International Airport) at Bhogapuram, Vizianagaram
        district, took over scheduled passenger flying for the Visakhapatnam region on{" "}
        <strong>17 August 2026</strong>. The airport code on tickets is still{" "}
        <strong>VTZ</strong>. The terminal you actually walk into is the new one at
        Bhogapuram, about 40–45 km from Visakhapatnam city.
      </p>

      <KeyFacts
        className="not-prose my-8"
        caption="Flights from Bhogapuram Airport — snapshot"
        rows={[
          { label: "Status", value: "Open for scheduled commercial flights" },
          { label: "Airport", value: "Alluri Sitarama Raju International Airport, Bhogapuram" },
          { label: "IATA / ICAO", value: "VTZ / VOVI" },
          { label: "Flights started", value: "Sunday, 17 August 2026" },
          { label: "Book as", value: "VTZ (often labelled Visakhapatnam)" },
          {
            label: "Airlines",
            value: "IndiGo, Air India, Air India Express, Scoot, India One Air",
          },
        ]}
      />

      <h2 id="are-there-flights">Are there flights from Bhogapuram airport?</h2>
      <p>
        Yes. On opening day GVIAL planned dozens of air traffic movements, and IndiGo,
        Air India, Air India Express, Scoot and India One Air were among the carriers
        marked with a water-cannon salute. Union Civil Aviation Minister Kinjarapu Ram
        Mohan Naidu flagged off the first commercial operations.
      </p>
      <p>
        That is the practical answer most people want: you no longer fly scheduled
        services from the civil enclave at INS Dega. For the ticket-level detail of why
        the three-letter code did not change, read{" "}
        <Link href="/blog/bhogapuram-airport-flights-vtz-code-shift">
          the VTZ code shift explained
        </Link>
        .
      </p>

      <h2 id="how-to-book">How do I book flights from Bhogapuram airport?</h2>
      <ol>
        <li>
          Enter <strong>VTZ</strong> as origin or destination. Many forms still autocomplete
          “Visakhapatnam (VTZ)” — that is correct after 17 August 2026.
        </li>
        <li>
          Prefer the airline website or app over an old email confirmation. Aggregators
          can lag when an airport moves.
        </li>
        <li>
          Read the airport name in full on the boarding pass. Look for Bhogapuram, ASR
          or Alluri Sitarama Raju, not just “Vizag”.
        </li>
        <li>
          Set ground transport to{" "}
          <em>Alluri Sitarama Raju International Airport, Bhogapuram, 535216</em>. A maps
          search for “Visakhapatnam airport” can still pin INS Dega.
        </li>
      </ol>

      <h2 id="airlines">Which airlines fly from Bhogapuram?</h2>
      <p>
        Opening-week operations included <strong>IndiGo</strong> (first arrival and
        departure, both Hyderabad), <strong>Air India Express</strong> (Bengaluru among
        early arrivals), <strong>Air India</strong> (including 14 weekly Delhi flights),{" "}
        <strong>Scoot</strong> (Singapore) and <strong>India One Air</strong>. The domestic
        network that previously used Visakhapatnam moved with the VTZ code.
      </p>
      <p>
        For a carrier-by-carrier list, see{" "}
        <Link href="/blog/which-airlines-offer-flights-from-bhogapuram-airport">
          which airlines offer flights from Bhogapuram Airport
        </Link>
        . We do not publish a full timetable here because timings change; the airline
        is the source of truth for your date.
      </p>

      <h2 id="international">Are there international flights from Bhogapuram?</h2>
      <p>
        Yes. On day one IndiGo operated Abu Dhabi (6E 1443 / 6E 1444) as the first Indian
        carrier international service, and Scoot operated Singapore (TR 784 / TR 785) as
        the first foreign carrier service. Bahrain was among the early connections
        reported by passengers. The 3,800 m Code 4E runway is built for wide-body
        aircraft, so more long-haul routes are technically possible as airlines add them.
      </p>
      <p>
        Full detail:{" "}
        <Link href="/blog/international-flights-from-bhogapuram-airport">
          international flights from Bhogapuram Airport
        </Link>
        .
      </p>

      <h2 id="ticket-says-vizag">My ticket still says Visakhapatnam. Where do I go?</h2>
      <p>
        If you travel <strong>on or after 17 August 2026</strong>, go to Bhogapuram. The
        city name and the code VTZ were kept on purpose so existing bookings did not
        break. The two airports are an hour apart by road. Arriving at INS Dega for a
        scheduled VTZ flight after the shift almost certainly means a missed departure.
      </p>

      <h2 id="getting-there">How do I get to a flight from Bhogapuram?</h2>
      <p>
        Plan about <strong>40–45 km and 60–95 minutes</strong> from Visakhapatnam city via
        NH-16. Leave the city roughly 3 hours 30 minutes before a domestic departure and
        4 hours 30 minutes before an international one. Distance tables live on{" "}
        <Link href="/blog/bhogapuram-airport-to-vizag-distance">
          Bhogapuram airport to Vizag distance
        </Link>{" "}
        and{" "}
        <Link href="/blog/how-to-reach-bhogapuram-airport-from-visakhapatnam">
          how to reach Bhogapuram airport from Visakhapatnam
        </Link>
        .
      </p>
    </>
  );
}
