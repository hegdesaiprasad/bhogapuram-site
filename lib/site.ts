/**
 * Central source of truth for Bhogaapuram.com.
 * Every page, sitemap entry and structured-data block reads from here so that
 * facts, URLs and keyword targeting never drift between routes.
 */

/**
 * Canonical origin. Set NEXT_PUBLIC_SITE_URL at deploy time to switch between the
 * apex and www domain without a code change; every canonical tag, sitemap entry,
 * OG URL and JSON-LD @id derives from it. Must include the scheme and no trailing slash.
 */
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.bhogaapuram.com").replace(
  /\/+$/,
  "",
);

export const siteConfig = {
  name: "Bhogaapuram.com",
  shortName: "Bhogapuram",
  url: SITE_URL,
  locale: "en_IN",
  tagline: "New Runways. Bigger Dreams. — Airport, Real Estate, Hotels & Travel",
  description:
    "Bhogaapuram.com is the complete guide to Bhogapuram, Andhra Pradesh — Alluri Sitarama Raju (ASR) International Airport news, flight updates, real estate and land prices, hotels and stays near the airport, tourist places and investment opportunities.",
  publisher: "Bhogaapuram.com",
  /** Public inbox. Do not publish hello@bhogaapuram.com — that mailbox is not in use. */
  email: "bhogaapuram@gmail.com",
  /** Display form, used in visible copy. */
  phone: "+91 8500993937",
  /** E.164, used for `tel:` links and `telephone` in structured data. */
  phoneE164: "+918500993937",
  /** WhatsApp chat link for the same public number. */
  whatsAppUrl: "https://wa.me/918500993937",
  twitter: "@bhogapuram",
  socials: {
    facebook: "https://www.facebook.com/bhogapuram",
    twitter: "https://twitter.com/bhogapuram",
    instagram: "https://www.instagram.com/bhogapuram",
    youtube: "https://www.youtube.com/@bhogapuram",
  },
  /**
   * Search engine verification tokens, supplied at deploy time. Take the `content`
   * value from Search Console's "HTML tag" method (not the whole meta tag). When a
   * token is absent the corresponding meta tag is omitted rather than rendered empty.
   */
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "",
  bingSiteVerification: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ?? "",
  /**
   * AdSense publisher ID, e.g. `pub-1234567890123456`, from AdSense → Account →
   * Settings → Account information. Drives the Auto Ads loader script and the
   * `google-adsense-account` verification tag. `/ads.txt` is always served
   * from `public/ads.txt` so AdSense can crawl it even when this is unset.
   * Left empty, the script and meta tag are omitted.
   */
  adsensePublisherId: normalisePublisherId(
    process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID
  ),
} as const;

/** Accepts `pub-123…`, `ca-pub-123…` or a bare ID; returns the `pub-123…` form. */
function normalisePublisherId(raw: string | undefined): string {
  const id = (raw ?? "").trim().replace(/^ca-/, "");
  if (!id) return "";
  const digits = id.replace(/^pub-/, "");
  return /^\d{16}$/.test(digits) ? `pub-${digits}` : "";
}

/**
 * Sellers.json / ads.txt records for this domain. Google's certification
 * authority ID is a fixed public constant, identical for every AdSense
 * publisher — only the publisher ID differs.
 */
export const GOOGLE_ADS_CERTIFICATION_AUTHORITY_ID = "f08c47fec0942fa0";

export const geo = {
  region: "IN-AP",
  placename: "Bhogapuram, Vizianagaram District, Andhra Pradesh",
  latitude: 17.97611,
  longitude: 83.50389,
  pincode: "535216",
} as const;

/* -------------------------------------------------------------------------- */
/*  Verified airport facts (sourced from Ministry of Civil Aviation gazette     */
/*  notifications and national press coverage, July 2026).                      */
/* -------------------------------------------------------------------------- */

export const airport = {
  officialName: "Alluri Sitarama Raju International Airport",
  shortName: "ASR International Airport",
  aliases: [
    "Bhogapuram International Airport",
    "Bhogapuram Airport",
    "ASR Airport",
    "Visakhapatnam's new international airport",
  ],
  iata: "VTZ",
  icao: "VOVI",
  iataEffectiveFrom: "2026-08-17",
  location: "Bhogapuram, Vizianagaram District, Andhra Pradesh, India",
  district: "Vizianagaram",
  state: "Andhra Pradesh",
  nearestCity: "Visakhapatnam",
  owner: "Andhra Pradesh Airports Development Corporation Limited",
  wikipedia:
    "https://en.wikipedia.org/wiki/Alluri_Sitarama_Raju_International_Airport",
  elevation: "18 m (59 ft) AMSL",
  runwayDesignation: "10/28",
  runwayWidth: "45 m",
  firstArrival: "IndiGo 6E 6408 from Hyderabad, 17 August 2026",
  firstDeparture: "IndiGo 6E 9051 to Hyderabad, 17 August 2026",
  airlines: [
    "IndiGo",
    "Air India",
    "Air India Express",
    "Scoot",
    "India One Air",
  ],
  internationalRoutesOpening: ["Abu Dhabi (AUH)", "Singapore (SIN)", "Bahrain"],
  inaugurationDate: "2026-08-01",
  inaugurationDateLabel: "Saturday, 1 August 2026",
  inauguratedBy: "Prime Minister Narendra Modi",
  commercialOpsDate: "2026-08-17",
  commercialOpsLabel: "Sunday, 17 August 2026",
  developer: "GMR Visakhapatnam International Airport Limited (GVIAL)",
  developerParent: "GMR Airports (GMR Group)",
  model: "Public-Private Partnership (PPP), DBFOT basis",
  cost: "₹5,640 crore",
  area: "2,203 acres (with ~500 acres reserved for future expansion)",
  runway: "3,800 m Code 4E runway — among the longest in India",
  runwayCapability:
    "Wide-body ready: Boeing 777, Boeing 787 Dreamliner, Airbus A350 and Airbus A330",
  terminal: "78,000 sq m integrated passenger terminal (Phase 1)",
  cargoTerminal: "5,000 sq m cargo terminal",
  capacityPhase1: "6 million passengers per annum",
  capacityUltimate: "40+ million passengers per annum",
  distanceFromVizag: "approximately 40–45 km from Visakhapatnam city",
  replaces: "Visakhapatnam Airport civil enclave at INS Dega",
  namedAfter: "Alluri Sitarama Raju, the tribal freedom fighter of Andhra Pradesh",
} as const;

/** Key-fact rows reused on the airport page and in AI-extractable tables. */
export const airportFactRows: { label: string; value: string }[] = [
  { label: "Official name", value: airport.officialName },
  { label: "Also known as", value: "Bhogapuram International Airport, ASR Airport" },
  { label: "IATA code", value: `${airport.iata} (transferred from Visakhapatnam on 17 August 2026)` },
  { label: "ICAO code", value: airport.icao },
  { label: "Location", value: airport.location },
  { label: "District", value: `${airport.district} district, ${airport.state}` },
  { label: "Nearest city", value: `${airport.nearestCity} (${airport.distanceFromVizag})` },
  { label: "PIN code", value: geo.pincode },
  { label: "Coordinates", value: `${geo.latitude}°N, ${geo.longitude}°E` },
  { label: "Inaugurated by", value: `${airport.inauguratedBy} on ${airport.inaugurationDateLabel}` },
  { label: "Commercial flights began", value: airport.commercialOpsLabel },
  { label: "Airlines on opening", value: airport.airlines.join(", ") },
  { label: "Owner", value: airport.owner },
  { label: "Developer / operator", value: airport.developer },
  { label: "Development model", value: airport.model },
  { label: "Project cost", value: airport.cost },
  { label: "Total area", value: airport.area },
  { label: "Runway", value: airport.runway },
  { label: "Aircraft handled", value: airport.runwayCapability },
  { label: "Passenger terminal", value: airport.terminal },
  { label: "Cargo terminal", value: airport.cargoTerminal },
  { label: "Phase 1 capacity", value: airport.capacityPhase1 },
  { label: "Ultimate capacity", value: airport.capacityUltimate },
  { label: "Distance from Visakhapatnam", value: airport.distanceFromVizag },
  { label: "Named after", value: airport.namedAfter },
];

/* -------------------------------------------------------------------------- */
/*  Navigation                                                                 */
/* -------------------------------------------------------------------------- */

export type NavItem = {
  title: string;
  href: string;
  description?: string;
};

export const mainNav: NavItem[] = [
  { title: "Airport", href: "/airport", description: "ASR International Airport guide, flights & facilities" },
  { title: "Real Estate", href: "/real-estate", description: "Land prices, plots, apartments & investment" },
  { title: "Hotels & Stays", href: "/hotels", description: "Hotels, resorts, OYO & Airbnb near the airport" },
  { title: "Tourist Places", href: "/tourist-places", description: "Beaches, temples, hills & caves nearby" },
  { title: "Blog", href: "/blog", description: "In-depth guides and analysis" },
  { title: "News", href: "/news", description: "Latest Bhogapuram airport news" },
  { title: "FAQ", href: "/faq", description: "Every question about Bhogapuram, answered" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Airport",
    items: [
      { title: "ASR International Airport", href: "/airport" },
      { title: "Flights from Bhogapuram", href: "/blog/flights-from-bhogapuram-airport" },
      { title: "Airport Code (VTZ / VOVI)", href: "/blog/bhogapuram-airport-code" },
      { title: "Airlines at Bhogapuram", href: "/blog/which-airlines-offer-flights-from-bhogapuram-airport" },
      { title: "Opening Date", href: "/blog/bhogapuram-airport-opening-date" },
      { title: "How to Reach the Airport", href: "/blog/how-to-reach-bhogapuram-airport-from-visakhapatnam" },
    ],
  },
  {
    title: "Property",
    items: [
      { title: "Bhogapuram Real Estate", href: "/real-estate" },
      { title: "Land & Plot Prices", href: "/blog/bhogapuram-land-plot-prices-investment-guide" },
      { title: "Why Bhogapuram", href: "/blog/why-bhogapuram-real-estate-growth-corridor" },
      { title: "Legal Checklist", href: "/blog/buying-plots-in-bhogapuram-legal-checklist" },
      { title: "Aerotropolis & Jobs", href: "/blog/bhogapuram-aerotropolis-jobs-economic-impact" },
    ],
  },
  {
    title: "Travel",
    items: [
      { title: "Hotels & Stays", href: "/hotels" },
      { title: "Tourist Places", href: "/tourist-places" },
      { title: "Places Near the Airport", href: "/blog/tourist-places-near-bhogapuram-airport" },
      { title: "Who Was Alluri Sitarama Raju?", href: "/blog/who-was-alluri-sitarama-raju" },
    ],
  },
  {
    title: "Company",
    items: [
      { title: "About Us", href: "/about" },
      { title: "Contact", href: "/contact" },
      { title: "FAQ", href: "/faq" },
      { title: "Blog", href: "/blog" },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  Keyword clusters — used for meta keywords and internal-linking anchors.    */
/* -------------------------------------------------------------------------- */

export const keywordClusters = {
  airport: [
    "Bhogapuram airport",
    "Bhogapuram International Airport",
    "Alluri Sitarama Raju International Airport",
    "ASR International Airport",
    "ASR airport Bhogapuram",
    "Bhogapuram airport inauguration",
    "Bhogapuram airport opening date",
    "Bhogapuram airport flights",
    "flights from bhogapuram airport",
    "bhogapuram airport code",
    "VTZ airport code",
    "VOVI ICAO code",
    "bhogapuram airport to vizag distance",
    "bhogapuram airport opening date",
    "bhogapuram airport started in which year",
    "bhogapuram airport wikipedia",
    "bhogapuram airport which district",
    "bhogapuram airport distance",
    "Is Bhogapuram airport started?",
    "Where is Bhogapuram Airport situated?",
    "Which city is near to Bhogapuram airport?",
    "Which airlines offer flights from Bhogapuram Airport?",
    "international flights from bhogapuram airport",
    "bhogapuram airport first flight",
    "bhogapuram airport pin code",
    "Bhogapuram airport news",
    "Visakhapatnam new airport",
    "Vizag new international airport",
    "VTZ airport code",
    "GMR Bhogapuram airport",
    "Bhogapuram airport terminal",
    "Bhogapuram airport runway",
    "Narendra Modi Bhogapuram airport",
    "Bhogapuram airport flight schedule",
    "Bhogapuram airport contact",
  ],
  realEstate: [
    "Bhogapuram real estate",
    "real estate in Bhogapuram",
    "Bhogapuram land prices",
    "Bhogapuram land prices 2026",
    "Bhogapuram plots for sale",
    "plots near Bhogapuram airport",
    "Bhogapuram land rate per square yard",
    "Bhogapuram property investment",
    "Bhogapuram real estate before airport",
    "Bhogapuram real estate after airport",
    "land near Bhogapuram airport",
    "flats in Bhogapuram",
    "apartments near Bhogapuram airport",
    "Bhogapuram villas",
    "VMRDA approved layouts Bhogapuram",
    "RERA approved plots Bhogapuram",
    "Denkada land price",
    "Natavalasa real estate",
    "Tagarapuvalasa real estate",
    "Anandapuram plots",
    "Vizianagaram real estate boom",
    "Bhogapuram investment opportunities",
    "NRI investment Bhogapuram",
    "airport corridor land Visakhapatnam",
  ],
  stay: [
    "hotels near Bhogapuram airport",
    "Bhogapuram hotels",
    "hotel near Bhogapuram",
    "stay near Bhogapuram airport",
    "OYO near Bhogapuram airport",
    "OYO rooms Bhogapuram",
    "Airbnb near Bhogapuram",
    "Airbnb Bhogapuram airport",
    "resorts near Bhogapuram",
    "beach resorts near Bhogapuram airport",
    "budget hotels near Bhogapuram airport",
    "luxury hotels Vizag airport",
    "homestays near Bhogapuram",
    "service apartments Bhogapuram",
    "where to stay near Bhogapuram airport",
    "Bhimili resorts",
    "Rushikonda resorts",
  ],
  travel: [
    "Bhogapuram surroundings",
    "places near Bhogapuram",
    "tourist places near Bhogapuram airport",
    "things to do in Bhogapuram",
    "Bhogapuram beach",
    "distance from Visakhapatnam to Bhogapuram airport",
    "how to reach Bhogapuram airport",
    "Bhogapuram to Vizag taxi",
    "Araku Valley from Bhogapuram",
    "Borra Caves",
    "Simhachalam temple",
    "Srikurmam temple",
    "Arasavalli Sun Temple",
    "Vizianagaram tourist places",
    "Srikakulam beaches",
    "Lambasingi",
  ],
  local: [
    "Bhogapuram",
    "Bhogapuram Andhra Pradesh",
    "Bhogapuram Vizianagaram",
    "Bhogapuram pin code 535216",
    "Bhogapuram mandal",
    "North Andhra",
    "Uttarandhra",
    "Vizianagaram district",
    "Visakhapatnam",
    "Vizag",
  ],
} as const;

export const allKeywords: string[] = Object.values(keywordClusters).flatMap(
  (cluster) => [...cluster]
);

/** Trimmed keyword list for a page's `keywords` meta field. */
export function keywordsFor(...clusters: (keyof typeof keywordClusters)[]): string[] {
  const picked = clusters.flatMap((c) => [...keywordClusters[c]]);
  return Array.from(new Set(picked));
}
