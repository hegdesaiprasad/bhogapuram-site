import Link from "next/link";

import { KeyFacts } from "@/components/content-blocks";
import type { PostMeta } from "@/lib/blog-types";

export const meta: PostMeta = {
  slug: "bhogapuram-airport-pin-code-address",
  title: "Bhogapuram Airport PIN Code, Address and Coordinates",
  metaTitle: "Bhogapuram Airport PIN Code 535216, Address & Map",
  description:
    "Bhogapuram airport PIN code is 535216. Address: Alluri Sitarama Raju International Airport, Bhogapuram, Vizianagaram, Andhra Pradesh. Coordinates 17.976°N, 83.504°E.",
  excerpt:
    "Use PIN 535216 and the full airport name when you book a cab. Address, district, coordinates and what not to type into maps.",
  category: "Airport",
  tags: ["Bhogapuram Airport", "PIN Code", "Address", "Map", "535216"],
  keywords: [
    "bhogapuram airport pin code",
    "bhogapuram airport address",
    "bhogapuram airport pincode",
    "asr airport pin code",
    "bhogapuram airport coordinates",
    "535216 airport",
    "bhogapuram airport postal code",
  ],
  datePublished: "2026-09-02",
  dateModified: "2026-09-02",
  readingMinutes: 5,
  featured: true,
  quickAnswer:
    "Bhogapuram airport PIN code is 535216. Write the address as Alluri Sitarama Raju International Airport, Bhogapuram, Vizianagaram district, Andhra Pradesh 535216, India. Coordinates are about 17°58′34″N 83°30′14″E. Do not send drivers to INS Dega in Visakhapatnam city.",
  keyTakeaways: [
    "PIN / pincode: 535216.",
    "District on the address: Vizianagaram, not Visakhapatnam.",
    "Coordinates: 17.97611°N, 83.50389°E.",
    "IATA for bookings: VTZ. ICAO for aviation: VOVI.",
    "Maps: search the official name, not only “Vizag airport”.",
  ],
  toc: [
    { id: "pin", title: "PIN code" },
    { id: "address", title: "Postal address" },
    { id: "coordinates", title: "Coordinates" },
    { id: "maps", title: "What to type in maps" },
  ],
  faqs: [
    {
      question: "What is the PIN code of Bhogapuram airport?",
      answer: "535216.",
    },
    {
      question: "What is the address of Bhogapuram airport?",
      answer:
        "Alluri Sitarama Raju International Airport, Bhogapuram, Vizianagaram district, Andhra Pradesh 535216, India.",
    },
    {
      question: "What is the pincode of ASR International Airport?",
      answer: "535216 — the same PIN as Bhogapuram locality.",
    },
    {
      question: "Where should I drop a pin for Bhogapuram airport?",
      answer:
        "17.97611°N, 83.50389°E, labelled Alluri Sitarama Raju International Airport / Bhogapuram airport.",
    },
    {
      question: "Is 5300xx a Vizag PIN valid for the airport?",
      answer:
        "No. Visakhapatnam city PINs are a different series. The airport uses Bhogapuram’s 535216.",
    },
  ],
  sources: [
    {
      title: "Alluri Sitarama Raju International Airport",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Alluri_Sitarama_Raju_International_Airport",
    },
  ],
  related: [
    "where-is-bhogapuram-airport-situated",
    "bhogapuram-airport-which-district",
    "bhogapuram-airport-code",
  ],
  tone: "sea",
};

export default function Body() {
  return (
    <>
      <p>
        <strong>Bhogapuram airport PIN code is 535216.</strong> Put that number on courier
        labels, cab apps and any form that asks for a postal code. The airport is not in
        a Visakhapatnam city PIN series.
      </p>

      <KeyFacts
        className="not-prose my-8"
        caption="Bhogapuram airport — address block"
        rows={[
          { label: "Name", value: "Alluri Sitarama Raju International Airport" },
          { label: "Locality", value: "Bhogapuram" },
          { label: "District", value: "Vizianagaram" },
          { label: "State", value: "Andhra Pradesh" },
          { label: "PIN", value: "535216" },
          { label: "Country", value: "India" },
          { label: "Coordinates", value: "17°58′34″N 83°30′14″E" },
          { label: "IATA / ICAO", value: "VTZ / VOVI" },
        ]}
      />

      <h2 id="pin">What is the Bhogapuram airport PIN code?</h2>
      <p>
        <strong>535216.</strong> That is the PIN for Bhogapuram in Vizianagaram district.
        Using a Visakhapatnam 5300xx PIN can mis-route deliveries and confuse some
        booking forms.
      </p>

      <h2 id="address">What address should I write?</h2>
      <p>
        Alluri Sitarama Raju International Airport
        <br />
        Bhogapuram
        <br />
        Vizianagaram district
        <br />
        Andhra Pradesh 535216
        <br />
        India
      </p>
      <p>
        You can add “off NH-16” if the form has a landmark line. District explainer:{" "}
        <Link href="/blog/bhogapuram-airport-which-district">
          Bhogapuram airport which district
        </Link>
        . Situation and highway:{" "}
        <Link href="/blog/where-is-bhogapuram-airport-situated">
          Where is Bhogapuram Airport situated?
        </Link>
      </p>

      <h2 id="coordinates">Coordinates</h2>
      <p>
        Latitude <strong>17.97611</strong> north, longitude <strong>83.50389</strong>{" "}
        east (17°58′34″N 83°30′14″E). Elevation about 18 m above mean sea level. These
        match the Wikipedia / aerodrome data used for the airport’s public location.
      </p>

      <h2 id="maps">What to type into Google Maps or Ola / Uber</h2>
      <ul>
        <li>Best: “Alluri Sitarama Raju International Airport”</li>
        <li>Also good: “Bhogapuram airport”</li>
        <li>Risky: “Visakhapatnam airport” or “VTZ” alone — may still resolve to INS Dega</li>
      </ul>
      <p>
        Tickets use <Link href="/blog/bhogapuram-airport-code">VTZ</Link>. Drivers need
        the place name and PIN, not only the three-letter code.
      </p>
    </>
  );
}
