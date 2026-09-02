import Link from "next/link";

import { KeyFacts } from "@/components/content-blocks";
import type { PostMeta } from "@/lib/blog-types";

export const meta: PostMeta = {
  slug: "bhogapuram-airport-code",
  title: "Bhogapuram Airport Code",
  metaTitle: "Bhogapuram Airport Code: VTZ (IATA) and VOVI (ICAO)",
  description:
    "Bhogapuram airport code is VTZ (IATA) and VOVI (ICAO). VTZ moved from Vizag's INS Dega on 17 August 2026 — same code, new airport in Vizianagaram district.",
  excerpt:
    "The Bhogapuram airport code is VTZ for bookings and VOVI for aviation. VTZ is not a new code: it transferred from the old Visakhapatnam airport at 12:01 am on 17 August 2026.",
  category: "Airport",
  tags: ["Bhogapuram Airport", "VTZ", "VOVI", "Airport Code", "IATA"],
  keywords: [
    "bhogapuram airport code",
    "VTZ airport code",
    "VOVI airport code",
    "bhogapuram iata code",
    "bhogapuram icao code",
    "what is the airport code for bhogapuram",
    "ASR airport code",
    "vizag airport code now",
    "which airport is VTZ",
    "bhogapuram airport iata icao",
  ],
  datePublished: "2026-09-02",
  dateModified: "2026-09-02",
  readingMinutes: 7,
  featured: true,
  quickAnswer:
    "The Bhogapuram airport code is VTZ (IATA) and VOVI (ICAO). VTZ transferred from the Visakhapatnam civil enclave at INS Dega at 12:01 am on 17 August 2026, so tickets still say Visakhapatnam (VTZ) but mean Alluri Sitarama Raju International Airport at Bhogapuram, Vizianagaram district. Use VTZ when you book; VOVI appears on aeronautical charts and flight plans.",
  keyTakeaways: [
    "IATA code (what you type on MakeMyTrip, Google Flights, airline apps): VTZ.",
    "ICAO code (what pilots and ATC use): VOVI.",
    "VTZ is the same code the old Vizag airport used; only the physical airport changed on 17 August 2026.",
    "A ticket reading Visakhapatnam (VTZ) after that date is for Bhogapuram, not INS Dega.",
    "Some outdated pages still list a planned IATA of VOX — that is incorrect. The live passenger code is VTZ.",
  ],
  toc: [
    { id: "the-code", title: "What is the code?" },
    { id: "iata-vs-icao", title: "IATA vs ICAO" },
    { id: "why-vtz", title: "Why did they keep VTZ?" },
    { id: "how-to-book", title: "How to use it when booking" },
    { id: "not-vox", title: "Is it VOX?" },
  ],
  faqs: [
    {
      question: "What is the Bhogapuram airport code?",
      answer:
        "VTZ is the IATA code and VOVI is the ICAO code for Alluri Sitarama Raju International Airport at Bhogapuram. VTZ is the code passengers use on tickets, baggage tags and booking sites.",
    },
    {
      question: "Is VTZ still Visakhapatnam airport?",
      answer:
        "VTZ used to mean the civil enclave at INS Dega in Visakhapatnam. From 12:01 am on 17 August 2026 it means Bhogapuram. The letters did not change; the airport underneath them did.",
    },
    {
      question: "What is the ICAO code of Bhogapuram airport?",
      answer:
        "VOVI. ICAO codes are four letters and appear on flight plans, METAR weather reports and aeronautical charts. Passengers almost never need VOVI to buy a ticket.",
    },
    {
      question: "How do I enter Bhogapuram airport on Google Flights?",
      answer:
        "Type VTZ. The result may still be labelled Visakhapatnam. That is the transferred code pointing at Alluri Sitarama Raju International Airport, Bhogapuram.",
    },
    {
      question: "Did Bhogapuram get a new airport code?",
      answer:
        "No new passenger code was issued. Authorities transferred the existing IATA code VTZ so that thousands of already-issued tickets and schedules did not have to be reissued under a new three-letter designator.",
    },
  ],
  sources: [
    {
      title: "VTZ code shifts to Bhogapuram airport from August 17",
      publisher: "The New Indian Express",
      url: "https://www.newindianexpress.com/states/andhra-pradesh/2026/Jul/30/vtz-code-shifts-to-bhogapuram-airport-from-august-17",
    },
    {
      title: "Alluri Sitarama Raju International Airport",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Alluri_Sitarama_Raju_International_Airport",
    },
  ],
  related: [
    "flights-from-bhogapuram-airport",
    "bhogapuram-airport-flights-vtz-code-shift",
    "is-bhogapuram-airport-started",
  ],
  tone: "azure",
};

export default function Body() {
  return (
    <>
      <p>
        <strong>Bhogapuram airport code: VTZ (IATA) and VOVI (ICAO).</strong> If you are
        booking a flight, hotel transfer or baggage tag, the three letters that matter
        are <strong>VTZ</strong>. That is the same code Visakhapatnam used for decades.
        At 12:01 am on 17 August 2026 it was reassigned to Alluri Sitarama Raju
        International Airport at Bhogapuram.
      </p>

      <KeyFacts
        className="not-prose my-8"
        caption="Bhogapuram airport codes"
        rows={[
          { label: "IATA (passenger / tickets)", value: "VTZ" },
          { label: "ICAO (aviation / ATC)", value: "VOVI" },
          { label: "City label on tickets", value: "Often still “Visakhapatnam (VTZ)”" },
          { label: "Code transferred", value: "12:01 am, 17 August 2026" },
          { label: "Previous VTZ airport", value: "Visakhapatnam civil enclave, INS Dega" },
          { label: "Current VTZ airport", value: "ASR International Airport, Bhogapuram" },
        ]}
      />

      <h2 id="the-code">What is the airport code for Bhogapuram?</h2>
      <p>
        Two codes identify the same place. <strong>VTZ</strong> is the International Air
        Transport Association code printed on boarding passes. <strong>VOVI</strong> is
        the International Civil Aviation Organization code used in flight plans. When
        someone asks “bhogapuram airport code” they almost always mean VTZ.
      </p>
      <p>
        Official name: Alluri Sitarama Raju International Airport. Search engines and
        locals still call it Bhogapuram Airport. Both names share these codes.
      </p>

      <h2 id="iata-vs-icao">What is the difference between VTZ and VOVI?</h2>
      <table>
        <thead>
          <tr>
            <th>Code</th>
            <th>System</th>
            <th>Who uses it</th>
            <th>Where you see it</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>VTZ</td>
            <td>IATA</td>
            <td>Passengers, airlines, travel sites</td>
            <td>Tickets, baggage tags, Google Flights</td>
          </tr>
          <tr>
            <td>VOVI</td>
            <td>ICAO</td>
            <td>Pilots, ATC, METAR, charts</td>
            <td>Flight plans, aviation weather, AIP</td>
          </tr>
        </tbody>
      </table>
      <p>
        Indian ICAO codes typically start with <strong>VO</strong> (the ICAO region for
        India). VOVI is the four-letter identity of the Bhogapuram aerodrome in those
        documents.
      </p>

      <h2 id="why-vtz">Why did Bhogapuram keep the VTZ code?</h2>
      <p>
        A brand-new IATA code would have forced every airline, GDS and already-issued
        ticket to change. Transferring VTZ meant existing Visakhapatnam bookings for 17
        August 2026 onwards automatically resolved to the new terminal. The trade-off is
        confusion: the letters look unchanged while the airport moved into another
        district, about an hour up NH-16.
      </p>
      <p>
        For the traveller checklist around that switch, use{" "}
        <Link href="/blog/bhogapuram-airport-flights-vtz-code-shift">
          Bhogapuram airport flights and the VTZ code shift
        </Link>
        .
      </p>

      <h2 id="how-to-book">How should I use the code when I book?</h2>
      <ul>
        <li>
          Type <strong>VTZ</strong> in airline apps, MakeMyTrip, Cleartrip, Ixigo and
          Google Flights.
        </li>
        <li>
          Ignore the city name if it still says Visakhapatnam — after 17 August 2026 that
          pairing means Bhogapuram.
        </li>
        <li>
          Tell your taxi driver “Bhogapuram airport / ASR International Airport”, not
          only “VTZ” or “Vizag airport”.
        </li>
        <li>
          ICAO <strong>VOVI</strong> is not what booking engines expect.
        </li>
      </ul>

      <h2 id="not-vox">Is the Bhogapuram airport code VOX?</h2>
      <p>
        No. Some older blogs listed a placeholder or rumoured IATA of VOX while the
        airport was still under construction. The code that actually transferred, and
        the code airlines use today, is <strong>VTZ</strong>. If a page still says VOX,
        treat it as outdated.
      </p>
      <p>
        Wikipedia’s entry for the airport lists IATA VTZ and ICAO VOVI. Our encyclopedia
        style summary is at{" "}
        <Link href="/blog/bhogapuram-airport-wikipedia">Bhogapuram airport Wikipedia</Link>
        .
      </p>
    </>
  );
}
