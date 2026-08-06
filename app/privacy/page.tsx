import type { Metadata } from "next";
import Link from "next/link";

import { QuickAnswer, Section } from "@/components/content-blocks";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import {
  ORG_ID,
  SITE_ID,
  absoluteUrl,
  breadcrumbSchema,
  buildMetadata,
  graph,
} from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const LAST_UPDATED = "31 July 2026";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How Bhogaapuram.com handles your data: what the contact form and newsletter collect, how cookies and analytics are used, retention periods, your rights and how to make a data request.",
  path: "/privacy",
  keywords: ["Bhogaapuram.com privacy policy", "data protection", "cookies", "analytics"],
  noIndex: false,
});

const toc = [
  { id: "scope", title: "What this policy covers" },
  { id: "what-we-collect", title: "What information we collect" },
  { id: "how-we-use-it", title: "How we use your information" },
  { id: "cookies", title: "Cookies and analytics" },
  { id: "sharing", title: "Who else can see your data" },
  { id: "outbound-links", title: "Outbound links and endorsements" },
  { id: "retention", title: "How long we keep data" },
  { id: "your-rights", title: "Your rights" },
  { id: "security", title: "How we protect information" },
  { id: "children", title: "Children's privacy" },
  { id: "changes", title: "Changes to this policy" },
  { id: "contact", title: "Contacting us about your data" },
];

export default function PrivacyPage() {
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Privacy Policy", href: "/privacy" },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description="Bhogaapuram.com is an information site, not a shop and not a broker. This policy explains the small amount of data we do collect, why we collect it, how long we keep it and how to have it removed."
        crumbs={crumbs}
        badges={[`Last updated: ${LAST_UPDATED}`, "No accounts", "No data sold"]}
      />

      <Section>
        {/* minmax(0,1fr) on the single-column layout too: an `auto` track is
            sized by its widest content and will happily overflow the viewport. */}
        <div className="container-page grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start">
          <nav
            aria-label="Privacy policy sections"
            className="rounded-2xl border bg-card p-5 lg:sticky lg:top-24"
          >
            <p className="pb-3 text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase">
              On this page
            </p>
            <ol className="flex flex-col gap-2 text-sm">
              {toc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="flex max-w-3xl flex-col gap-8">
            <QuickAnswer question="What does Bhogaapuram.com do with my data?">
              <p>
                Bhogaapuram.com collects only what you choose to send us: contact form enquiries,
                your email address if you subscribe to updates, plus standard server logs and
                privacy-respecting analytics. There are no user accounts, we never sell or rent your
                details, and we do not pass enquiries to brokers or advertisers. You can ask us to
                delete anything we hold by writing to {siteConfig.email}.
              </p>
            </QuickAnswer>

            <p className="text-sm font-medium text-muted-foreground">
              Last updated: <time dateTime="2026-07-31">{LAST_UPDATED}</time>
            </p>

            <div className="article">
              <h2 id="scope">What this policy covers</h2>
              <p>
                This policy applies to <strong>{siteConfig.url}</strong> and every page on it,
                including the{" "}
                <Link href="/airport">Alluri Sitarama Raju International Airport guide</Link>, the{" "}
                <Link href="/real-estate">real-estate section</Link>, the{" "}
                <Link href="/hotels">hotels and stays directory</Link> and the{" "}
                <Link href="/blog">blog</Link>. Bhogaapuram.com is an independent information site
                about Bhogapuram, Vizianagaram district, Andhra Pradesh and the surrounding North
                Andhra region. It does not sell products, take payments, or hold customer accounts.
              </p>
              <p>
                It does not cover other websites we link to. Booking platforms, airline sites,
                property portals and news publishers each run their own privacy policies, and you
                should read theirs before you hand over anything.
              </p>

              <h2 id="what-we-collect">What information we collect</h2>
              <p>
                We collect four kinds of information, and three of them only happen if you choose to
                act.
              </p>
              <ul>
                <li>
                  <strong>Contact form submissions.</strong> If you write to us through the{" "}
                  <Link href="/contact">contact page</Link>, we receive the name, email address,
                  phone number, city, enquiry type and message you provide. Only the name, email and
                  message are required; the rest are optional and simply help us answer properly.
                </li>
                <li>
                  <strong>Newsletter subscriptions.</strong> If you subscribe to updates, we store
                  the email address you enter and the date you subscribed, so that we can send
                  Bhogapuram and airport updates and prove consent if you ever ask.
                </li>
                <li>
                  <strong>Server logs.</strong> Like every website, our hosting provider records
                  standard technical information when a page is served: IP address, browser and
                  device type, the page requested, the referring page, and a timestamp. This is
                  generated automatically and is used for security and troubleshooting.
                </li>
                <li>
                  <strong>Analytics.</strong> We measure aggregate traffic — which pages are read,
                  how visitors arrive, and roughly which region they are in — so we know which
                  guides are useful and which need rewriting. Analytics data is aggregated and is
                  not used to build a profile of you as an individual.
                </li>
              </ul>
              <p>
                We do not ask for and do not want identity documents, property papers, bank details
                or payment information. Please do not send them through the contact form.
              </p>

              <h2 id="how-we-use-it">How we use your information</h2>
              <p>
                We use what you send us for exactly the reason you sent it, and nothing else.
                Specifically:
              </p>
              <ul>
                <li>To reply to your enquiry, correction or news tip.</li>
                <li>
                  To assess a property, hotel or advertising listing enquiry and get back to you
                  about it.
                </li>
                <li>To send the newsletter, if you asked for it, until you unsubscribe.</li>
                <li>
                  To understand which pages readers find useful, so we can improve the guides and
                  correct pages that have gone out of date.
                </li>
                <li>
                  To keep the site secure and available, and to comply with a legal obligation if
                  one arises.
                </li>
              </ul>
              <p>
                We do not sell, rent or trade personal information. We do not pass your enquiry to
                estate agents, developers, hotels or any other third party looking for leads.
              </p>

              <h2 id="cookies">Cookies and analytics</h2>
              <p>
                Bhogaapuram.com is a static, mostly read-only website, so it uses very few cookies.
                We do not use cookies to build advertising profiles, and there is no login to keep
                you signed in.
              </p>
              <ul>
                <li>
                  <strong>Essential cookies and local storage</strong> may be used to remember
                  interface preferences, such as a light or dark theme.
                </li>
                <li>
                  <strong>Analytics cookies or identifiers</strong> may be set by our analytics
                  provider to count visits and page views in aggregate.
                </li>
                <li>
                  <strong>Third-party embeds.</strong> If a page embeds content hosted elsewhere —
                  for example a map or a video — that provider may set its own cookies when the
                  embed loads.
                </li>
              </ul>
              <p>
                You can block or delete cookies in your browser settings at any time. Blocking them
                will not stop you reading anything on this site; at most, a preference such as your
                chosen theme will not be remembered.
              </p>

              <h2 id="sharing">Who else can see your data</h2>
              <p>
                A small number of service providers process data on our behalf so the site can
                function: our hosting and content delivery provider, our email provider, our
                analytics provider and, if you subscribe, our newsletter delivery provider. They are
                permitted to use the data only to provide their service to us.
              </p>
              <p>
                Beyond that, we disclose information only where we are legally required to — for
                example in response to a valid order from a court or a competent authority — or
                where it is necessary to investigate abuse of the site. We are an independent
                publisher and are not affiliated with GMR, the Airports Authority of India, the
                Ministry of Civil Aviation or the Government of Andhra Pradesh, and we do not share
                reader data with them. You can read more about how we work on our{" "}
                <Link href="/about">about page</Link>.
              </p>

              <h2 id="outbound-links">Outbound links and endorsements</h2>
              <p>
                Our guides link to airline websites, hotel and homestay booking platforms, property
                listings, developer websites and news publishers. Those links are provided because
                they are useful, not because we vouch for them.
              </p>
              <p>
                <strong>
                  An outbound link is not an endorsement, a recommendation or a warranty.
                </strong>{" "}
                We do not verify the offers, prices, availability, approvals or claims made on
                third-party sites, and we receive no information about what you do once you leave
                Bhogaapuram.com. This matters most for property: land and plot prices published here
                are market estimates rather than official rates, and you should verify approvals,
                titles and prices independently before you pay anything. Our{" "}
                <Link href="/blog/buying-plots-in-bhogapuram-legal-checklist">
                  legal checklist for buying plots in Bhogapuram
                </Link>{" "}
                explains what to check.
              </p>

              <h2 id="retention">How long we keep data</h2>
              <p>
                We keep personal data only as long as it is useful for the purpose it was collected
                for, then delete it.
              </p>
              <table>
                <thead>
                  <tr>
                    <th>Data</th>
                    <th>Retention period</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Contact form enquiries</td>
                    <td>Up to 24 months after our final reply, then deleted</td>
                  </tr>
                  <tr>
                    <td>Newsletter subscriber email</td>
                    <td>Until you unsubscribe, then removed at the next list clean-up</td>
                  </tr>
                  <tr>
                    <td>Server logs</td>
                    <td>Typically 30 days, as set by our hosting provider</td>
                  </tr>
                  <tr>
                    <td>Aggregated analytics</td>
                    <td>Up to 26 months, in aggregate form</td>
                  </tr>
                </tbody>
              </table>
              <p>
                If you ask us to delete something sooner, we will, unless we are required to keep it
                for a legal reason.
              </p>

              <h2 id="your-rights">Your rights</h2>
              <p>
                Wherever you are reading from, you can ask us to do all of the following, free of
                charge:
              </p>
              <ul>
                <li>
                  <strong>Access</strong> — ask what personal data we hold about you and get a copy.
                </li>
                <li>
                  <strong>Correction</strong> — have inaccurate or incomplete data corrected.
                </li>
                <li>
                  <strong>Erasure</strong> — ask us to delete your enquiry or subscription.
                </li>
                <li>
                  <strong>Withdraw consent</strong> — unsubscribe from the newsletter at any time,
                  using the link in every email or by writing to us.
                </li>
                <li>
                  <strong>Object or restrict</strong> — object to a particular use of your data, or
                  ask us to pause it while a query is resolved.
                </li>
              </ul>
              <p>
                Readers in India have these rights under the Digital Personal Data Protection Act,
                2023, and readers in the United Kingdom and the European Economic Area have
                equivalent rights under the UK GDPR and the EU GDPR. We answer every request within
                30 days. We will not charge you, and we will not make the site worse for you because
                you asked.
              </p>

              <h2 id="security">How we protect information</h2>
              <p>
                The site is served over HTTPS, and access to enquiry and subscriber data is limited
                to the people who need it to reply to you. Because Bhogaapuram.com holds no accounts,
                no passwords and no payment data, the amount of information at risk is deliberately
                small. No transmission over the internet is ever completely secure, though, so
                please do not send anything through this site that you would not be comfortable
                sending by ordinary email.
              </p>

              <h2 id="children">Children&apos;s privacy</h2>
              <p>
                Bhogaapuram.com is written for adults planning travel, property and business
                decisions, and is not directed at children. We do not knowingly collect personal
                data from anyone under the age of 18. If you believe a child has sent us personal
                data through the contact form or the newsletter, write to {siteConfig.email} and we
                will delete it.
              </p>

              <h2 id="changes">Changes to this policy</h2>
              <p>
                We will update this policy when the site changes — for example if we add a new
                analytics tool or a new way to get in touch. The date at the top of this page always
                shows when it was last revised, and the current version is the one that applies. If
                a change materially affects how we handle information you have already sent us, we
                will say so prominently rather than quietly editing the text.
              </p>
              <p>
                This policy was last updated on <strong>{LAST_UPDATED}</strong>.
              </p>

              <h2 id="contact">Contacting us about your data</h2>
              <p>
                For any privacy question, a data access request, a correction or a deletion request,
                write to <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or use the{" "}
                <Link href="/contact">contact page</Link>. Please tell us what you are asking for
                and the email address you originally used, so we can find the right record.
              </p>
              <p>
                If your question is about the content of the site rather than your data — a fact that
                looks wrong, a price that has moved, a flight detail that has changed — the same
                address works, and the{" "}
                <Link href="/faq">Bhogapuram and ASR Airport FAQ</Link> may already answer it.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <JsonLd
        data={graph(breadcrumbSchema(crumbs), {
          "@type": "WebPage",
          "@id": `${absoluteUrl("/privacy")}#webpage`,
          url: absoluteUrl("/privacy"),
          name: "Privacy Policy",
          description:
            "How Bhogaapuram.com handles your data: what the contact form and newsletter collect, how cookies and analytics are used, retention periods, your rights and how to make a data request.",
          inLanguage: "en-IN",
          isPartOf: { "@id": SITE_ID },
          publisher: { "@id": ORG_ID },
          about: { "@id": ORG_ID },
          datePublished: "2026-07-31",
          dateModified: "2026-07-31",
          isAccessibleForFree: true,
          speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: [".quick-answer", "h1"],
          },
          significantLink: [absoluteUrl("/contact"), absoluteUrl("/about")],
        })}
      />
    </>
  );
}
