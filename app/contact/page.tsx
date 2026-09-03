import type { Metadata } from "next";
import Link from "next/link";
import {
  BedDoubleIcon,
  ClockIcon,
  MailIcon,
  MapPinnedIcon,
  MegaphoneIcon,
  PhoneIcon,
  ShieldCheckIcon,
  TrendingUpIcon,
} from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { CtaBand, QuickAnswer, Section, SectionHeading } from "@/components/content-blocks";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import {
  FacebookIcon,
  InstagramIcon,
  XIcon,
  YoutubeIcon,
} from "@/components/social-icons";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  ORG_ID,
  SITE_ID,
  absoluteUrl,
  breadcrumbSchema,
  buildMetadata,
  graph,
  organizationSchema,
} from "@/lib/seo";
import { keywordsFor, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us & List Your Property",
  description:
    "Contact Bhogaapuram.com to list a property or hotel near ASR International Airport, advertise to travellers and buyers, send a news tip, or suggest a correction.",
  path: "/contact",
  keywords: keywordsFor("local", "stay", "realEstate"),
});

const responseTimes = [
  { label: "Corrections and news tips", value: "Same or next working day" },
  { label: "General enquiries", value: "Within 2 working days" },
  { label: "Property and hotel listings", value: "3–5 working days" },
  { label: "Advertising and partnerships", value: "Within 3 working days" },
];

const listingOptions = [
  {
    icon: TrendingUpIcon,
    title: "Property owners, developers and agents",
    description:
      "Plots, layouts, flats and villas across the Bhogapuram, Denkada, Natavalasa, Nellimarla, Tagarapuvalasa and Anandapuram corridors. Send the locality, the VMRDA layout approval, the RERA registration number where one applies, current per-square-yard or per-square-foot rates, and photographs. Projects that check out are considered for our real-estate coverage.",
    href: "/real-estate",
    hrefLabel: "See the real-estate section",
  },
  {
    icon: BedDoubleIcon,
    title: "Hotels, homestays and resorts",
    description:
      "Travellers arriving at Alluri Sitarama Raju International Airport from 17 August 2026 need somewhere to sleep, and Bhogapuram itself has very little stock. If you run a property in Bhimli, Rushikonda, Vizianagaram town, Tagarapuvalasa or along NH-16, send the drive time from the terminal, the room types, whether you offer airport transfers, and your booking links.",
    href: "/hotels",
    hrefLabel: "See the hotels section",
  },
  {
    icon: MegaphoneIcon,
    title: "Local businesses and advertisers",
    description:
      "Taxi and transfer operators, travel agents, restaurants, banks, packers and movers, and construction suppliers reach a highly specific audience here: people planning a trip through Bhogapuram or buying land near it. Tell us what you sell and which pages your customers would be reading, and we will tell you honestly whether the fit works.",
    href: "/blog",
    hrefLabel: "See the guides",
  },
];

const proseLink =
  "font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary";

const socials = [
  { label: "Facebook", href: siteConfig.socials.facebook, Icon: FacebookIcon },
  { label: "X (Twitter)", href: siteConfig.socials.twitter, Icon: XIcon },
  { label: "Instagram", href: siteConfig.socials.instagram, Icon: InstagramIcon },
  { label: "YouTube", href: siteConfig.socials.youtube, Icon: YoutubeIcon },
];

export default function ContactPage() {
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Get in touch"
        title="Contact Bhogaapuram.com"
        description="Ask a question, send a correction or a news tip, or enquire about listing your property, hotel or business alongside our Bhogapuram and ASR International Airport coverage."
        crumbs={crumbs}
        badges={["Listings", "Advertising", "News tips", "Corrections"]}
      />

      <Section>
        <div className="container-page flex flex-col gap-10">
          <QuickAnswer question="How do I contact Bhogaapuram.com?">
            <p>
              Write to <strong>{siteConfig.email}</strong>, call{" "}
              <strong>{siteConfig.phone}</strong>, or use the form on this page. We cover
              Bhogapuram, Alluri Sitarama Raju International Airport and the wider North Andhra
              region — Visakhapatnam, Vizianagaram and Srikakulam districts. General enquiries are
              answered within two working days; property and hotel listing enquiries take three to
              five working days because we check the details first.
            </p>
          </QuickAnswer>

          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <h2 className="text-2xl font-bold sm:text-3xl">Send us a message</h2>
                <p className="text-muted-foreground">
                  One form for everything: questions, corrections, news tips, listings and
                  advertising. Choose the enquiry type so it reaches the right desk.
                </p>
              </div>
              <ContactForm />
              <p className="text-sm text-muted-foreground">
                We use what you send only to answer you. Nothing is sold or passed to agents — see
                the{" "}
                <Link href="/privacy" className={proseLink}>
                  privacy policy
                </Link>{" "}
                for how enquiries are stored and how long we keep them.
              </p>
            </div>

            <aside className="flex flex-col gap-5">
              <Card>
                <CardHeader className="flex flex-col gap-1">
                  <CardTitle className="text-base">Contact details</CardTitle>
                  <CardDescription>The fastest route is email.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <MailIcon className="size-4" />
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium text-foreground">Email</span>
                      <a href={`mailto:${siteConfig.email}`} className={cn("text-sm", proseLink)}>
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <PhoneIcon className="size-4" />
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium text-foreground">Phone</span>
                      <a
                        href={`tel:${siteConfig.phoneE164}`}
                        className={cn("text-sm", proseLink)}
                      >
                        {siteConfig.phone}
                      </a>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <MapPinnedIcon className="size-4" />
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium text-foreground">Service area</span>
                      <span className="text-sm text-muted-foreground">
                        Bhogapuram and Vizianagaram district, Visakhapatnam and Srikakulam — the
                        three districts of North Andhra, plus the airport corridor along NH-16.
                      </span>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <ClockIcon className="size-4" />
                    </span>
                    <div className="flex w-full flex-col gap-2">
                      <span className="text-sm font-medium text-foreground">
                        When will you hear back?
                      </span>
                      <dl className="flex flex-col gap-1.5">
                        {responseTimes.map((item) => (
                          <div
                            key={item.label}
                            className="flex flex-wrap items-baseline justify-between gap-x-4 text-sm"
                          >
                            <dt className="text-muted-foreground">{item.label}</dt>
                            <dd className="font-medium text-foreground">{item.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-col gap-1">
                  <CardTitle className="text-base">Follow Bhogaapuram.com</CardTitle>
                  <CardDescription>
                    Airport milestones, flight changes and land-price movements as they happen.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {socials.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 rounded-lg border bg-background px-3 py-2 text-sm font-medium transition-colors hover:bg-muted"
                    >
                      <Icon className="size-4 text-muted-foreground" />
                      {label}
                    </a>
                  ))}
                </CardContent>
              </Card>

              <Alert>
                <ShieldCheckIcon />
                <AlertTitle>Before you write about a property</AlertTitle>
                <AlertDescription>
                  <p>
                    Bhogaapuram.com is not a broker and does not sell, value or hold property. We do
                    not pass your details to agents. Prices published on the{" "}
                    <Link href="/real-estate">real-estate pages</Link> are market estimates, so
                    verify them independently and read our{" "}
                    <Link href="/blog/buying-plots-in-bhogapuram-legal-checklist">
                      legal checklist
                    </Link>{" "}
                    before you pay any advance.
                  </p>
                </AlertDescription>
              </Alert>
            </aside>
          </div>
        </div>
      </Section>

      <Section className="bg-muted/40">
        <div className="container-page">
          <SectionHeading
            eyebrow="Listings & advertising"
            title="Can I list my property, hotel or business here?"
            description="Yes. Bhogaapuram.com reaches people at the exact moment they are planning a trip through Alluri Sitarama Raju International Airport or weighing a plot along the airport corridor. Here is what we take, and what we need from you."
          />

          <div className="grid gap-5 lg:grid-cols-3">
            {listingOptions.map((option) => {
              const Icon = option.icon;
              return (
                <Card key={option.title} className="h-full">
                  <CardHeader className="flex flex-col gap-3">
                    <span className="flex size-9 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                      <Icon className="size-4.5" />
                    </span>
                    <CardTitle className="text-base">{option.title}</CardTitle>
                    <CardDescription className="text-[0.95rem] leading-relaxed">
                      {option.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link
                      href={option.href}
                      className="text-sm font-semibold text-primary hover:underline"
                    >
                      {option.hrefLabel}
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col gap-4 rounded-2xl border bg-card p-6">
            <h3 className="font-heading text-lg font-bold">What we will not do</h3>
            <p className="leading-relaxed text-foreground/85">
              We do not sell editorial coverage. A listing or an advertisement never buys a
              favourable write-up, a place in a ranking, or the removal of a caveat about approvals,
              prices or risk. Anything paid for is marked as such. We also decline listings for
              layouts that cannot show a VMRDA approval, and projects sold as developments that
              cannot show a RERA registration — not because we are certifying anyone, but because
              readers rely on these pages to make expensive decisions. Our full position is set out
              on the{" "}
              <Link href="/about" className={proseLink}>
                about page
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="container-page">
          <CtaBand
            title="Looking for an answer rather than a reply?"
            description="Forty of the most common questions about Bhogapuram, the airport, flights, hotels and land prices are already answered on the FAQ page."
            primary={{ label: "Read the FAQ", href: "/faq" }}
            secondary={{ label: "Airport guide", href: "/airport" }}
          />
        </div>
      </Section>

      <JsonLd
        data={graph(
          breadcrumbSchema(crumbs),
          organizationSchema(),
          {
            "@type": "ContactPoint",
            "@id": `${siteConfig.url}/contact#contactpoint`,
            contactType: "Editorial, listings and advertising",
            email: siteConfig.email,
            telephone: siteConfig.phoneE164,
            url: absoluteUrl("/contact"),
            areaServed: [
              { "@type": "Place", name: "Bhogapuram, Vizianagaram District, Andhra Pradesh" },
              { "@type": "Place", name: "Visakhapatnam" },
              { "@type": "Place", name: "Srikakulam" },
            ],
          },
          {
            "@type": "ContactPage",
            "@id": `${absoluteUrl("/contact")}#webpage`,
            url: absoluteUrl("/contact"),
            name: "Contact Bhogaapuram.com — List Your Property, Hotel or Advertise",
            description:
              "Contact Bhogaapuram.com to list a property or hotel near ASR International Airport, advertise to travellers and buyers, send a news tip, or suggest a correction.",
            inLanguage: "en-IN",
            isPartOf: { "@id": SITE_ID },
            about: { "@id": ORG_ID },
            mainEntity: { "@id": ORG_ID },
            publisher: { "@id": ORG_ID },
            dateModified: "2026-07-31",
            isAccessibleForFree: true,
            speakable: {
              "@type": "SpeakableSpecification",
              cssSelector: [".quick-answer", "h1"],
            },
            significantLink: [
              absoluteUrl("/about"),
              absoluteUrl("/faq"),
              absoluteUrl("/real-estate"),
              absoluteUrl("/hotels"),
              absoluteUrl("/privacy"),
            ],
          }
        )}
      />
    </>
  );
}
