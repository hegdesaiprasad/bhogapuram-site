import Link from "next/link";

import { KeyFacts } from "@/components/content-blocks";
import type { PostMeta } from "@/lib/blog-types";

export const meta: PostMeta = {
  slug: "bhogapuram-airport-first-flight",
  title: "Bhogapuram Airport First Flight",
  metaTitle: "Bhogapuram Airport First Flight: IndiGo 6E 6408 Hyderabad",
  description:
    "Bhogapuram airport first flight: IndiGo 6E 6408 from Hyderabad on 17 August 2026. First departure 6E 9051 to Hyderabad. Last INS Dega flight was 6E 2018 to Delhi.",
  excerpt:
    "The first commercial flight into Bhogapuram was IndiGo 6E 6408 from Hyderabad on 17 August 2026. Here is the sequence of firsts that day.",
  category: "Airport",
  tags: ["Bhogapuram Airport", "First Flight", "IndiGo", "17 August 2026"],
  keywords: [
    "bhogapuram airport first flight",
    "first flight from bhogapuram airport",
    "first flight to bhogapuram",
    "indigo 6E 6408",
    "bhogapuram airport inaugural flight",
    "first commercial flight asr airport",
    "when was the first flight from bhogapuram",
  ],
  datePublished: "2026-09-02",
  dateModified: "2026-09-02",
  readingMinutes: 6,
  featured: true,
  quickAnswer:
    "The first commercial flight at Bhogapuram Airport was IndiGo 6E 6408 from Hyderabad on 17 August 2026. The first departure was IndiGo 6E 9051 to Hyderabad. The last scheduled flight from the old Visakhapatnam airport was IndiGo 6E 2018 to Delhi at 10:45 pm on 16 August 2026. Union minister K. Ram Mohan Naidu flagged off operations.",
  keyTakeaways: [
    "First arrival: IndiGo 6E 6408, Hyderabad → VTZ, 17 August 2026.",
    "First departure: IndiGo 6E 9051, VTZ → Hyderabad.",
    "Last old-airport departure: IndiGo 6E 2018 to Delhi, 16 August 2026, 10:45 pm.",
    "First Indian international: IndiGo Abu Dhabi 6E 1443 / 6E 1444.",
    "First foreign carrier: Scoot Singapore TR 784 / TR 785.",
  ],
  toc: [
    { id: "first-arrival", title: "First arrival" },
    { id: "first-departure", title: "First departure" },
    { id: "last-old", title: "Last flight from INS Dega" },
    { id: "other-firsts", title: "Other firsts that day" },
  ],
  faqs: [
    {
      question: "What was the first flight at Bhogapuram airport?",
      answer:
        "IndiGo 6E 6408 from Hyderabad was the first commercial arrival on 17 August 2026.",
    },
    {
      question: "What was the first flight from Bhogapuram airport?",
      answer:
        "IndiGo 6E 9051 to Hyderabad is reported as the first departure in opening coverage.",
    },
    {
      question: "When was the first commercial flight at ASR International Airport?",
      answer: "17 August 2026, the day scheduled operations and the VTZ code transferred.",
    },
    {
      question: "Which was the last flight from Vizag airport?",
      answer:
        "IndiGo 6E 2018 to Delhi, departing 10:45 pm on 16 August 2026 from the INS Dega civil enclave.",
    },
    {
      question: "Who flagged off the first flights?",
      answer:
        "Union Civil Aviation Minister Kinjarapu Ram Mohan Naidu flagged off commercial operations and handed boarding passes to passengers.",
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
  ],
  related: [
    "is-bhogapuram-airport-started",
    "flights-from-bhogapuram-airport",
    "which-airlines-offer-flights-from-bhogapuram-airport",
  ],
  tone: "azure",
};

export default function Body() {
  return (
    <>
      <p>
        <strong>Bhogapuram airport’s first commercial flight was IndiGo 6E 6408
        from Hyderabad</strong> on Sunday, 17 August 2026. That arrival is the one
        GVIAL and national newspapers treat as the start of passenger operations at
        Alluri Sitarama Raju International Airport.
      </p>

      <KeyFacts
        className="not-prose my-8"
        caption="Bhogapuram airport first flights"
        rows={[
          { label: "First arrival", value: "IndiGo 6E 6408 · Hyderabad (HYD) → VTZ" },
          { label: "First departure", value: "IndiGo 6E 9051 · VTZ → Hyderabad (HYD)" },
          { label: "Date", value: "17 August 2026" },
          {
            label: "Last INS Dega scheduled flight",
            value: "IndiGo 6E 2018 · Delhi, 16 August 2026, 10:45 pm",
          },
          { label: "Flag-off", value: "Union minister K. Ram Mohan Naidu" },
        ]}
      />

      <h2 id="first-arrival">What was the first flight to Bhogapuram airport?</h2>
      <p>
        IndiGo 6E 6408 from Hyderabad. Passengers on that service, including Malathi
        Nagabhairava who spoke to reporters after landing, were among the first members
        of the public through the new terminal. The flight was domestic; international
        firsts came later the same operational day.
      </p>
      <p>
        A January 2026 validation flight does not count as the first passenger service.
        That landing was for licensing.
      </p>

      <h2 id="first-departure">What was the first flight from Bhogapuram airport?</h2>
      <p>
        Opening coverage lists <strong>IndiGo 6E 9051 to Hyderabad</strong> as the first
        departure. If you are asking “first flight from” rather than “first flight to”,
        that is the flight number to quote.
      </p>

      <h2 id="last-old">What was the last flight from the old Vizag airport?</h2>
      <p>
        IndiGo 6E 2018 to Delhi left INS Dega at 10:45 pm on 16 August 2026. At 12:01 am
        on 17 August the <Link href="/blog/bhogapuram-airport-code">VTZ code</Link>{" "}
        belonged to Bhogapuram. The two airports then served different jobs: Bhogapuram
        for scheduled passengers, INS Dega for the Navy and non-scheduled flying.
      </p>

      <h2 id="other-firsts">Other firsts on opening day</h2>
      <ul>
        <li>First Indian carrier international: IndiGo Abu Dhabi 6E 1443 / 6E 1444.</li>
        <li>First foreign carrier: Scoot Singapore TR 784 / TR 785.</li>
        <li>Early Air India Express arrival from Bengaluru.</li>
        <li>Water-cannon salute for Air India Express, Air India, IndiGo, Scoot and India One.</li>
      </ul>
      <p>
        Status since that day:{" "}
        <Link href="/blog/is-bhogapuram-airport-started">
          Is Bhogapuram airport started? Yes.
        </Link>{" "}
        Airlines now:{" "}
        <Link href="/blog/which-airlines-offer-flights-from-bhogapuram-airport">
          which airlines offer flights from Bhogapuram Airport
        </Link>
        .
      </p>
    </>
  );
}
