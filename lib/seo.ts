import type { Metadata } from "next";

import { airport, geo, siteConfig } from "@/lib/site";

export const ORG_ID = `${siteConfig.url}/#organization`;
export const SITE_ID = `${siteConfig.url}/#website`;
export const AIRPORT_ID = `${siteConfig.url}/airport#airport`;

export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http")) return path;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

type BuildMetadataOptions = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  /**
   * Skip the `%s | Bhogaapuram.com` template. Used for article titles, which are
   * keyword-led and already sit at the ~55-character display limit on their own.
   */
  absoluteTitle?: boolean;
  /** Overrides the auto-generated OG image. */
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  noIndex?: boolean;
};

/**
 * Produces a complete, consistent metadata object: canonical URL, Open Graph,
 * Twitter card, robots directives and locale hints.
 */
export function buildMetadata({
  title,
  description,
  path,
  keywords = [],
  absoluteTitle = false,
  image,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  noIndex = false,
}: BuildMetadataOptions): Metadata {
  const url = absoluteUrl(path);
  const ogImage = image ?? absoluteUrl("/opengraph-image");

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: keywords.length ? keywords : undefined,
    alternates: {
      canonical: url,
      types: { "application/rss+xml": absoluteUrl("/feed.xml") },
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      ...(authors ? { authors } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
      site: siteConfig.twitter,
      creator: siteConfig.twitter,
    },
    other: {
      "geo.region": geo.region,
      "geo.placename": geo.placename,
      "geo.position": `${geo.latitude};${geo.longitude}`,
      ICBM: `${geo.latitude}, ${geo.longitude}`,
    },
  };
}

/* -------------------------------------------------------------------------- */
/*  JSON-LD builders                                                           */
/* -------------------------------------------------------------------------- */

/* eslint-disable @typescript-eslint/no-explicit-any */
type Json = Record<string, any>;

export function organizationSchema(): Json {
  return {
    "@type": "NewsMediaOrganization",
    "@id": ORG_ID,
    name: siteConfig.name,
    alternateName: "Bhogapuram",
    url: siteConfig.url,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/hero/logo.jpeg"),
      width: 1536,
      height: 1024,
    },
    image: absoluteUrl("/hero/logo.jpeg"),
    description: siteConfig.description,
    email: siteConfig.email,
    telephone: siteConfig.phoneE164,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Editorial, listings and advertising",
      email: siteConfig.email,
      telephone: siteConfig.phoneE164,
      url: absoluteUrl("/contact"),
      areaServed: "IN-AP",
      availableLanguage: ["English", "Telugu"],
    },
    sameAs: Object.values(siteConfig.socials),
    areaServed: [
      { "@type": "Place", name: "Bhogapuram, Andhra Pradesh" },
      { "@type": "Place", name: "Visakhapatnam" },
      { "@type": "Place", name: "Vizianagaram" },
      { "@type": "Place", name: "Srikakulam" },
    ],
    knowsAbout: [
      "Alluri Sitarama Raju International Airport",
      "Bhogapuram real estate",
      "North Andhra tourism",
      "Andhra Pradesh aviation",
    ],
  };
}

export function websiteSchema(): Json {
  return {
    "@type": "WebSite",
    "@id": SITE_ID,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: "en-IN",
    publisher: { "@id": ORG_ID },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteConfig.url}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function airportSchema(): Json {
  return {
    "@type": "Airport",
    "@id": AIRPORT_ID,
    name: airport.officialName,
    alternateName: [...airport.aliases],
    iataCode: airport.iata,
    icaoCode: airport.icao,
    url: absoluteUrl("/airport"),
    sameAs: [airport.wikipedia],
    description: `${airport.officialName} (${airport.iata} / ${airport.icao}) at Bhogapuram, Vizianagaram district, is Andhra Pradesh's first greenfield international airport after state bifurcation. Inaugurated by ${airport.inauguratedBy} on ${airport.inaugurationDateLabel}, with commercial flights from ${airport.commercialOpsLabel}.`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Bhogapuram",
      addressLocality: "Bhogapuram",
      addressRegion: "Andhra Pradesh",
      postalCode: geo.pincode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: geo.latitude,
      longitude: geo.longitude,
    },
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: "Vizianagaram district, Andhra Pradesh, India",
    },
    openingDate: airport.commercialOpsDate,
  };
}

export function inaugurationEventSchema(): Json {
  return {
    "@type": "Event",
    "@id": `${siteConfig.url}/airport#inauguration`,
    name: `Inauguration of ${airport.officialName}, Bhogapuram`,
    description: `${airport.inauguratedBy} inaugurates the ${airport.officialName} at Bhogapuram, Vizianagaram district, Andhra Pradesh, along with development projects worth over ₹17,900 crore.`,
    startDate: "2026-08-01T10:45:00+05:30",
    endDate: "2026-08-01T13:10:00+05:30",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: airport.officialName,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bhogapuram",
        addressRegion: "Andhra Pradesh",
        addressCountry: "IN",
      },
    },
    performer: { "@type": "Person", name: "Narendra Modi" },
    organizer: { "@type": "Organization", name: "Government of Andhra Pradesh" },
    image: [absoluteUrl("/opengraph-image")],
    url: absoluteUrl("/airport"),
  };
}

export function breadcrumbSchema(
  crumbs: { name: string; href: string }[]
): Json {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.href),
    })),
  };
}

export function faqSchema(items: { question: string; answer: string }[]): Json {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function articleSchema(opts: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  author?: string;
  keywords?: string[];
  section?: string;
  wordCount?: number;
  image?: string;
}): Json {
  const images = [
    ...(opts.image ? [absoluteUrl(opts.image)] : []),
    absoluteUrl(`${opts.path}/opengraph-image`),
  ];
  return {
    "@type": "BlogPosting",
    "@id": `${absoluteUrl(opts.path)}#article`,
    headline: opts.title,
    description: opts.description,
    url: absoluteUrl(opts.path),
    mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(opts.path) },
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    author: {
      "@type": "Organization",
      name: opts.author ?? siteConfig.name,
      url: siteConfig.url,
    },
    publisher: { "@id": ORG_ID },
    image: images,
    inLanguage: "en-IN",
    isAccessibleForFree: true,
    ...(opts.keywords?.length ? { keywords: opts.keywords.join(", ") } : {}),
    ...(opts.section ? { articleSection: opts.section } : {}),
    ...(opts.wordCount ? { wordCount: opts.wordCount } : {}),
    /* Voice-assistant extraction hint */
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".quick-answer", "h1"],
    },
  };
}

export function itemListSchema(
  name: string,
  items: { name: string; url?: string; description?: string }[]
): Json {
  return {
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.description ? { description: item.description } : {}),
      ...(item.url ? { url: absoluteUrl(item.url) } : {}),
    })),
  };
}

/** Wraps any set of schema nodes into a single @graph document. */
export function graph(...nodes: Json[]): Json {
  return { "@context": "https://schema.org", "@graph": nodes };
}
