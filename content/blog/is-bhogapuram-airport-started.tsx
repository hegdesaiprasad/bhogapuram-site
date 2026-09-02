import Link from "next/link";

import { KeyFacts } from "@/components/content-blocks";
import type { PostMeta } from "@/lib/blog-types";

export const meta: PostMeta = {
  slug: "is-bhogapuram-airport-started",
  title: "Is Bhogapuram Airport Started?",
  metaTitle: "Is Bhogapuram Airport Started? Yes — Flights from 17 Aug",
  description:
    "Yes, Bhogapuram airport has started. Inaugurated 1 August 2026; scheduled flights from 17 August 2026 under code VTZ. Status, airlines and how to book.",
  excerpt:
    "Yes — Bhogapuram Airport has started. Commercial flights have been operating from Alluri Sitarama Raju International Airport since 17 August 2026.",
  category: "Airport",
  tags: ["Bhogapuram Airport", "Status", "Flights", "2026", "VTZ"],
  keywords: [
    "Is Bhogapuram airport started?",
    "is bhogapuram airport open",
    "has bhogapuram airport started",
    "bhogapuram airport started or not",
    "is asr airport operational",
    "bhogapuram airport functioning",
    "can I fly from bhogapuram airport",
    "bhogapuram airport current status",
  ],
  datePublished: "2026-09-02",
  dateModified: "2026-09-02",
  readingMinutes: 6,
  featured: true,
  quickAnswer:
    "Yes. Bhogapuram airport has started. Alluri Sitarama Raju International Airport was inaugurated on 1 August 2026 and scheduled commercial flights began on 17 August 2026. Book using IATA code VTZ. The old Visakhapatnam civil enclave at INS Dega no longer operates scheduled passenger flights.",
  keyTakeaways: [
    "Answer: Yes — the airport is operational.",
    "Flights: from 17 August 2026, code VTZ.",
    "Inauguration was earlier, on 1 August 2026, and was not the first passenger day.",
    "Go to Bhogapuram, Vizianagaram district — not INS Dega — for scheduled flights.",
    "IndiGo, Air India, Air India Express, Scoot and India One Air were among opening carriers.",
  ],
  toc: [
    { id: "answer", title: "Yes — it has started" },
    { id: "what-started", title: "What exactly started?" },
    { id: "what-did-not", title: "What did not start on 1 August" },
    { id: "how-to-fly", title: "How to fly now" },
  ],
  faqs: [
    {
      question: "Is Bhogapuram airport started?",
      answer:
        "Yes. Scheduled commercial flights started on 17 August 2026 at Alluri Sitarama Raju International Airport, Bhogapuram. The inauguration was on 1 August 2026.",
    },
    {
      question: "Is Bhogapuram airport open for the public?",
      answer:
        "Yes. Passengers with tickets can use the terminal. Book and check in as you would at any Indian international airport, using code VTZ.",
    },
    {
      question: "Has Bhogapuram airport started operations in 2026?",
      answer:
        "Yes, in August 2026. Inauguration 1 August; commercial operations 17 August.",
    },
    {
      question: "Is the old Vizag airport still started for flights?",
      answer:
        "Scheduled commercial flights there have stopped. INS Dega remains open for the Navy, charters and non-scheduled movements.",
    },
    {
      question: "Can I book a flight from Bhogapuram today?",
      answer:
        "Yes, subject to airline schedules. Search VTZ on the airline website or a booking app. See Flights from Bhogapuram Airport for how to search.",
    },
  ],
  sources: [
    {
      title: "Visakhapatnam shuts, Bhogapuram opens: Andhra's newest commercial airport",
      publisher: "The Indian Express",
      url: "https://indianexpress.com/article/india/bhogapuram-airport-opens-air-india-indigo-air-india-express-flights-10836838/",
    },
    {
      title: "Vizag Airport Ends Scheduled Flights As Bhogapuram Takes Over",
      publisher: "NDTV",
      url: "https://www.ndtv.com/india-news/vizag-airport-ends-scheduled-flights-as-bhogapurams-alluri-sitarama-raju-international-airport-takes-over-11922024",
    },
  ],
  related: [
    "bhogapuram-airport-opening-date",
    "flights-from-bhogapuram-airport",
    "which-airlines-offer-flights-from-bhogapuram-airport",
  ],
  tone: "azure",
};

export default function Body() {
  return (
    <>
      <p>
        <strong>Yes, Bhogapuram airport has started.</strong> Alluri Sitarama Raju
        International Airport at Bhogapuram, Vizianagaram district, is open. Prime
        Minister Narendra Modi inaugurated it on 1 August 2026. Scheduled commercial
        flights began on <strong>17 August 2026</strong>. If you are holding a ticket
        that says Visakhapatnam (VTZ) after that date, you fly from Bhogapuram.
      </p>

      <KeyFacts
        className="not-prose my-8"
        caption="Is Bhogapuram airport started? Status card"
        rows={[
          { label: "Started?", value: "Yes" },
          { label: "Inaugurated", value: "1 August 2026" },
          { label: "Flights started", value: "17 August 2026" },
          { label: "Code", value: "VTZ (IATA) / VOVI (ICAO)" },
          { label: "Scheduled flights at INS Dega", value: "Stopped (from 17 August 2026)" },
          { label: "Where to go", value: "Bhogapuram, Vizianagaram district, PIN 535216" },
        ]}
      />

      <h2 id="answer">Is Bhogapuram airport started? Yes</h2>
      <p>
        This is the question people type after months of “will open in August”
        headlines. The operational answer is yes. Union Civil Aviation Minister
        Kinjarapu Ram Mohan Naidu flagged off commercial operations. IndiGo, Air India,
        Air India Express, Scoot and India One Air were among the airlines on the
        ground on day one.
      </p>
      <p>
        Dates in one place:{" "}
        <Link href="/blog/bhogapuram-airport-opening-date">
          Bhogapuram airport opening date
        </Link>
        . Year:{" "}
        <Link href="/blog/bhogapuram-airport-started-in-which-year">2026</Link>.
      </p>

      <h2 id="what-started">What started on 17 August 2026?</h2>
      <ul>
        <li>Scheduled domestic and international passenger flights under VTZ.</li>
        <li>
          Transfer of the IATA code from the Visakhapatnam civil enclave at INS Dega.
        </li>
        <li>Check-in, security, baggage and immigration at the new terminal.</li>
      </ul>
      <p>
        The first arrival was IndiGo from Hyderabad. Details:{" "}
        <Link href="/blog/bhogapuram-airport-first-flight">
          Bhogapuram airport first flight
        </Link>
        .
      </p>

      <h2 id="what-did-not">What did not start on 1 August 2026?</h2>
      <p>
        Passenger flying. The 1 August event was a ceremonial inauguration. Between 1
        and 16 August, scheduled flights for the region still used INS Dega. Anyone who
        treated inauguration day as a flight day would have gone to the wrong plan.
      </p>

      <h2 id="how-to-fly">If it has started, how do I use it?</h2>
      <ol>
        <li>
          Book <Link href="/blog/flights-from-bhogapuram-airport">flights from Bhogapuram</Link>{" "}
          as <Link href="/blog/bhogapuram-airport-code">VTZ</Link>.
        </li>
        <li>
          Drive{" "}
          <Link href="/blog/bhogapuram-airport-to-vizag-distance">
            40–45 km from Vizag
          </Link>
          , not to the old city airport.
        </li>
        <li>
          Confirm the airline on{" "}
          <Link href="/blog/which-airlines-offer-flights-from-bhogapuram-airport">
            which airlines offer flights from Bhogapuram Airport
          </Link>
          .
        </li>
      </ol>
    </>
  );
}
