import type { Dictionary } from "./dictionary";
import { airport } from "@/lib/site";

export type LocalizedNavItem = {
  title: string;
  href: string;
  description?: string;
};

export function getMainNav(dict: Dictionary): LocalizedNavItem[] {
  return [
    { title: dict.nav.airport, href: "/airport", description: dict.nav.airportDesc },
    { title: dict.nav.realEstate, href: "/real-estate", description: dict.nav.realEstateDesc },
    { title: dict.nav.hotels, href: "/hotels", description: dict.nav.hotelsDesc },
    {
      title: dict.nav.touristPlaces,
      href: "/tourist-places",
      description: dict.nav.touristPlacesDesc,
    },
    { title: dict.nav.blog, href: "/blog", description: dict.nav.blogDesc },
    { title: dict.nav.news, href: "/news", description: dict.nav.newsDesc },
    { title: dict.nav.faq, href: "/faq", description: dict.nav.faqDesc },
  ];
}

export function getFooterNav(dict: Dictionary) {
  const L = dict.footer.links;
  return [
    {
      title: dict.footer.columns.airport,
      items: [
        { title: L.asrAirport, href: "/airport" },
        { title: L.flightsVtz, href: "/blog/bhogapuram-airport-flights-vtz-code-shift" },
        {
          title: L.howToReach,
          href: "/blog/how-to-reach-bhogapuram-airport-from-visakhapatnam",
        },
        { title: L.inauguration, href: "/blog/bhogapuram-airport-inauguration-pm-modi" },
        { title: L.latestNews, href: "/news" },
      ],
    },
    {
      title: dict.footer.columns.property,
      items: [
        { title: L.bhogapuramRe, href: "/real-estate" },
        {
          title: L.landPrices,
          href: "/blog/bhogapuram-land-plot-prices-investment-guide",
        },
        {
          title: L.legalChecklist,
          href: "/blog/buying-plots-in-bhogapuram-legal-checklist",
        },
        {
          title: L.aerotropolis,
          href: "/blog/bhogapuram-aerotropolis-jobs-economic-impact",
        },
      ],
    },
    {
      title: dict.footer.columns.travel,
      items: [
        { title: L.hotels, href: "/hotels" },
        { title: L.touristPlaces, href: "/tourist-places" },
        {
          title: L.placesNear,
          href: "/blog/tourist-places-near-bhogapuram-airport",
        },
        { title: L.whoWasAlluri, href: "/blog/who-was-alluri-sitarama-raju" },
      ],
    },
    {
      title: dict.footer.columns.company,
      items: [
        { title: L.aboutUs, href: "/about" },
        { title: L.contact, href: "/contact" },
        { title: L.faq, href: "/faq" },
        { title: L.blog, href: "/blog" },
      ],
    },
  ];
}

export function getAirportFactRows(dict: Dictionary): { label: string; value: string }[] {
  const f = dict.airportFacts;
  return [
    { label: f.officialName, value: airport.officialName },
    { label: f.alsoKnownAs, value: f.alsoKnownAsValue },
    { label: f.iataCode, value: f.iataValue },
    { label: f.location, value: airport.location },
    {
      label: f.inauguratedBy,
      value: `${airport.inauguratedBy} · ${airport.inaugurationDateLabel}`,
    },
    { label: f.commercialFlights, value: airport.commercialOpsLabel },
    { label: f.developer, value: airport.developer },
    { label: f.model, value: airport.model },
    { label: f.cost, value: airport.cost },
    { label: f.area, value: airport.area },
    { label: f.runway, value: airport.runway },
    { label: f.aircraft, value: airport.runwayCapability },
    { label: f.passengerTerminal, value: airport.terminal },
    { label: f.cargoTerminal, value: airport.cargoTerminal },
    { label: f.phase1, value: airport.capacityPhase1 },
    { label: f.ultimate, value: airport.capacityUltimate },
    { label: f.distance, value: airport.distanceFromVizag },
    { label: f.namedAfter, value: airport.namedAfter },
  ];
}

export function translateCategory(dict: Dictionary, category: string): string {
  const map = dict.categories as Record<string, string>;
  return map[category] ?? category;
}
