import type { Metadata } from "next";
import Link from "next/link";
import { MailIcon, MapPinnedIcon, PhoneIcon, ShieldCheckIcon } from "lucide-react";

import { KeyTakeaways, QuickAnswer, Section } from "@/components/content-blocks";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  ORG_ID,
  SITE_ID,
  absoluteUrl,
  breadcrumbSchema,
  buildMetadata,
  graph,
} from "@/lib/seo";
import { htmlLang } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { pickCopy } from "@/lib/i18n/pick";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const POLICY_PUBLISHED_ISO = "2026-07-31";
const POLICY_MODIFIED_ISO = "2026-09-17";
const LAST_UPDATED = "17 September 2026";

const ADS_SETTINGS_URL = "https://adssettings.google.com";
const GOOGLE_ADS_PRIVACY_URL = "https://policies.google.com/technologies/ads";
const ABOUT_ADS_URL = "https://optout.aboutads.info";
const YOUR_ONLINE_CHOICES_URL = "https://www.youronlinechoices.eu";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy: Data, Cookies and Google AdSense",
  description:
    "Privacy policy for Bhogaapuram.com. How we collect and use data, how Google AdSense cookies work, your rights under the DPDP Act, and how to reach us at bhogaapuram@gmail.com or +91 8500993937.",
  path: "/privacy",
  keywords: [
    "Bhogaapuram.com privacy policy",
    "Google AdSense cookies",
    "data protection",
    "DPDP Act",
    "contact Bhogaapuram",
    "opt out of personalised ads",
  ],
  publishedTime: POLICY_PUBLISHED_ISO,
  modifiedTime: POLICY_MODIFIED_ISO,
});

const enCopy = {
  lastUpdated: LAST_UPDATED,
  toc: [
    { id: "who-we-are", title: "Who publishes this site" },
    { id: "scope", title: "What this policy covers" },
    { id: "what-we-collect", title: "What information we collect" },
    { id: "how-we-use-it", title: "How we use your information" },
    { id: "cookies", title: "Cookies" },
    { id: "advertising", title: "Advertising (Google AdSense)" },
    { id: "sharing", title: "Who else can see your data" },
    { id: "outbound-links", title: "Outbound links" },
    { id: "retention", title: "How long we keep data" },
    { id: "your-rights", title: "Your rights" },
    { id: "security", title: "How we protect information" },
    { id: "children", title: "Children's privacy" },
    { id: "changes", title: "Changes to this policy" },
    { id: "contact", title: "Contact" },
  ],
  takeawaysTitle: "Key points",
  takeaways: [
    "We collect only what you send us (contact form and newsletter) plus routine logs and analytics.",
    "We never sell your personal information or pass enquiries to brokers, agents or advertisers.",
    "Google AdSense shows ads on this site and may set advertising cookies; you can opt out of personalised ads.",
    "Privacy requests: email bhogaapuram@gmail.com or call +91 8500993937. We reply within 30 days.",
  ],
  page: {
    crumb: "Privacy Policy",
    eyebrow: "Legal",
    title: "Privacy Policy",
    description:
      "This policy explains who publishes Bhogaapuram.com, what personal data we collect, how Google AdSense uses cookies to show ads, how long we keep information, and how to contact us.",
    badges: ["No accounts", "No data sold", "Google AdSense disclosed"],
    navAria: "Privacy policy sections",
    quickQuestion: "What does Bhogaapuram.com do with my data?",
    quickAnswer:
      "Bhogaapuram.com is an independent information site. We collect contact-form enquiries and newsletter emails you choose to send, plus standard server logs and aggregate analytics. We use Google AdSense to display advertisements; Google and its partners may set cookies to serve and measure ads. We do not sell your details or pass enquiries to brokers. For a privacy request, email",
    quickOr: "or call",
    quickEnd: ". We respond within 30 days.",
  },
  contactCard: {
    title: "Publisher contact",
    description: "Use these details for privacy requests, corrections and general enquiries.",
    publisher: "Publisher",
    publisherValue: "Bhogaapuram.com",
    email: "Email",
    phone: "Phone",
    area: "Service area",
    areaBody:
      "Bhogapuram, Vizianagaram District, Andhra Pradesh, India — covering Visakhapatnam, Vizianagaram and Srikakulam.",
    formCta: "Open the contact form",
    response:
      "Privacy and data requests: within 30 days. Editorial enquiries: within two working days.",
  },
  body: {
    whoTitle: "Who publishes this site",
    whoBody:
      "This privacy policy is issued by Bhogaapuram.com, an independent digital publication covering Alluri Sitarama Raju (ASR) International Airport, real estate, hotels and travel in and around Bhogapuram, Vizianagaram district, Andhra Pradesh, India. We do not sell products, take online payments, or hold public user accounts.",
    whoController:
      "For the Digital Personal Data Protection Act, 2023, Bhogaapuram.com is the data fiduciary for personal data you send us through this website (contact forms and newsletter subscriptions). Google is an independent controller of personal data it processes through Google AdSense.",
    scopeTitle: "What this policy covers",
    scopeStart: "This policy applies to",
    scopeMiddle: "and every page on it, including the",
    airportLink: "Alluri Sitarama Raju International Airport guide",
    realEstateLink: "real-estate section",
    hotelsLink: "hotels and stays directory",
    blogLink: "blog",
    scopeEnd:
      ". It describes how we collect, use, store and share personal data, and how third-party advertising works on this site.",
    externalSites:
      "It does not cover other websites we link to. Booking platforms, airline sites, property portals and news publishers each run their own privacy policies. Read theirs before you submit information there.",
    collectTitle: "What information we collect",
    collectIntro:
      "The list below covers information we collect ourselves and information advertising partners may collect when ads are shown. Contact details and newsletter emails are collected only if you choose to send them.",
    contactLabel: "Contact form submissions.",
    contactStart: "If you write to us through the",
    contactLink: "contact page",
    contactEnd:
      ", we receive the name, email address, phone number, city, enquiry type and message you provide. Name, email and message are required; the rest are optional and help us reply accurately.",
    newsletterLabel: "Newsletter subscriptions.",
    newsletterBody:
      "If you subscribe to updates, we store the email address you enter and the date you subscribed, so that we can send Bhogapuram and airport updates and demonstrate consent if you ask.",
    logsLabel: "Server logs.",
    logsBody:
      "Our hosting provider records standard technical information when a page is served: IP address, browser and device type, the page requested, the referring page, and a timestamp. This is generated automatically and is used for security, availability and troubleshooting.",
    analyticsLabel: "Analytics.",
    analyticsBody:
      "We measure aggregate traffic — which pages are read, how visitors arrive, and roughly which region they are in — so we know which guides are useful. Analytics data is aggregated and is not used by us to build a profile of you as an individual.",
    adsDataLabel: "Advertising data (Google).",
    adsDataBody:
      "When ads are shown, Google AdSense and its partners may collect device identifiers, cookie identifiers, IP address, page URL and similar technical data to serve, measure and limit advertisements. That processing is described in Advertising (Google AdSense) below and is governed by Google's policies, not by this site's contact-form records.",
    noSensitive:
      "We do not ask for identity documents, property papers, bank details or payment information. Please do not send them through the contact form.",
    useTitle: "How we use your information",
    useIntro: "We use personal data you send us only for the purpose you sent it, specifically:",
    uses: [
      "To reply to your enquiry, correction or news tip.",
      "To assess a property, hotel or advertising listing enquiry and respond to you.",
      "To send the newsletter, if you asked for it, until you unsubscribe.",
      "To understand which pages readers find useful, so we can improve the guides.",
      "To display advertising through Google AdSense, which helps fund the operation of this site.",
      "To keep the site secure and available, and to comply with a legal obligation if one arises.",
    ],
    noSale:
      "We do not sell, rent or trade personal information. We do not pass your enquiry to estate agents, developers, hotels or any other third party looking for leads.",
    cookiesTitle: "Cookies",
    cookiesIntro:
      "A cookie is a small file stored on your device. Bhogaapuram.com uses a small number of first-party cookies. There is no public login. Third-party advertising cookies may also be set, as described in the advertising section.",
    localeLabel: "Language preference.",
    localeBodyStart: "If you switch the site to Telugu, we store a cookie named",
    localeBodyEnd:
      "for one year so the choice remains on your next visit. English is the default. You can switch back at any time.",
    essentialLabel: "Essential cookies and local storage",
    essentialBody: "may be used to remember interface preferences, such as a light or dark theme.",
    analyticsCookiesLabel: "Analytics cookies or identifiers",
    analyticsCookiesBody:
      "may be set by our analytics provider to count visits and page views in aggregate.",
    embedsLabel: "Third-party embeds.",
    embedsBody:
      "If a page embeds content hosted elsewhere — for example a map or a video — that provider may set its own cookies when the embed loads.",
    cookiesAdsPointerStart: "Advertising cookies set by Google AdSense are described in",
    cookiesAdsPointerLink: "Advertising (Google AdSense)",
    cookiesAdsPointerEnd: ".",
    blockCookies:
      "You can block or delete cookies in your browser settings at any time. Blocking them will not stop you reading this site. A saved preference such as language or theme may not persist, and ads may be fewer, less relevant, or blank.",
    adsTitle: "Advertising (Google AdSense)",
    adsIntro:
      "Bhogaapuram.com uses Google AdSense to display third-party advertisements. Advertising helps keep these guides free to read. Ads may be inserted automatically (Auto Ads) and may be personalised or non-personalised, depending on your region, your browser settings and Google's systems.",
    adsVendors:
      "Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to this website or other websites.",
    adsGoogleCookies:
      "Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit to this site and/or other sites on the Internet. These cookies may include the DoubleClick cookie and similar technologies used to show, measure and limit ads.",
    adsIndependent:
      "Google is an independent controller of the personal data it processes for AdSense. We do not use contact-form or newsletter data to target advertisements, and we do not receive a copy of Google's advertising identifiers from AdSense for our own marketing.",
    adsControlsIntro: "You can control personalised advertising with these tools:",
    adsControls: [
      {
        label: "Google Ads Settings",
        href: ADS_SETTINGS_URL,
        body: "Opt out of personalised Google ads across the web.",
      },
      {
        label: "How Google uses data in advertising",
        href: GOOGLE_ADS_PRIVACY_URL,
        body: "Google's explanation of cookies, identifiers and partners used to serve ads.",
      },
      {
        label: "Digital Advertising Alliance opt-out",
        href: ABOUT_ADS_URL,
        body: "Opt out of personalised ads from participating companies.",
      },
      {
        label: "Your Online Choices (EEA)",
        href: YOUR_ONLINE_CHOICES_URL,
        body: "European opt-out tool for participating advertising networks.",
      },
    ],
    adsNonPersonalised:
      "Where required by law, Google may serve non-personalised ads. Blocking advertising cookies will not stop you reading this site.",
    sharingTitle: "Who else can see your data",
    providers:
      "A small number of service providers process data so the site can function: our hosting and content delivery provider, our email provider, our analytics provider, Google AdSense (advertising), and, if you subscribe, our newsletter delivery provider. Hosting, email, analytics and newsletter providers may use the data only to provide their service to us. Google AdSense is governed by Google's advertising and privacy policies.",
    disclosureStart:
      "Beyond that, we disclose information only where we are legally required to — for example in response to a valid order from a court or a competent authority — or where it is necessary to investigate abuse of the site. We are an independent publisher and are not affiliated with GMR, the Airports Authority of India, the Ministry of Civil Aviation or the Government of Andhra Pradesh, and we do not share reader data with them. You can read more about how we work on our",
    aboutLink: "about page",
    outboundTitle: "Outbound links",
    outboundIntro:
      "Our guides link to airline websites, hotel and homestay booking platforms, property listings, developer websites and news publishers. Those links are provided because they are useful, not because we vouch for them.",
    noEndorsement: "An outbound link is not an endorsement, a recommendation or a warranty.",
    outboundBodyStart:
      "We do not verify the offers, prices, availability, approvals or claims made on third-party sites, and we receive no information about what you do once you leave Bhogaapuram.com. This matters most for property: land and plot prices published here are market estimates rather than official rates, and you should verify approvals, titles and prices independently before you pay anything. Our",
    legalLink: "legal checklist for buying plots in Bhogapuram",
    outboundBodyEnd: "explains what to check.",
    retentionTitle: "How long we keep data",
    retentionIntro:
      "We keep personal data only as long as it is needed for the purpose it was collected, then delete it.",
    dataHeader: "Data",
    periodHeader: "Retention period",
    retentionRows: [
      ["Contact form enquiries", "Up to 24 months after our final reply, then deleted"],
      ["Newsletter subscriber email", "Until you unsubscribe, then removed at the next list clean-up"],
      ["Server logs", "Typically 30 days, as set by our hosting provider"],
      ["Aggregated analytics", "Up to 26 months, in aggregate form"],
      ["Google AdSense advertising data", "Retained by Google under Google's policies; not stored in our enquiry inbox"],
    ],
    earlyDeletion:
      "If you ask us to delete something sooner, we will, unless we are required to keep it for a legal reason.",
    rightsTitle: "Your rights",
    rightsIntro:
      "Wherever you are reading from, you can ask us to do all of the following, free of charge:",
    rights: [
      { label: "Access", body: "— ask what personal data we hold about you and get a copy." },
      { label: "Correction", body: "— have inaccurate or incomplete data corrected." },
      { label: "Erasure", body: "— ask us to delete your enquiry or subscription." },
      {
        label: "Withdraw consent",
        body: "— unsubscribe from the newsletter at any time, using the link in every email or by writing to us.",
      },
      {
        label: "Object or restrict",
        body: "— object to a particular use of your data, or ask us to pause it while a query is resolved.",
      },
      {
        label: "Advertising opt-out",
        body: "— opt out of personalised Google ads using the tools listed in the advertising section. That request is handled by Google, not by our inbox.",
      },
    ],
    rightsLaw:
      "Readers in India have these rights under the Digital Personal Data Protection Act, 2023. Readers in the United Kingdom and the European Economic Area have equivalent rights under the UK GDPR and the EU GDPR. We answer every request we control within 30 days. We will not charge you, and we will not treat you less favourably because you asked.",
    securityTitle: "How we protect information",
    securityBody:
      "The site is served over HTTPS. Access to enquiry and subscriber data is limited to the people who need it to reply to you. Because Bhogaapuram.com holds no public accounts, no passwords and no payment data, the amount of information at risk is deliberately small. No transmission over the internet is completely secure, so please do not send anything through this site that you would not be comfortable sending by ordinary email.",
    childrenTitle: "Children's privacy",
    childrenStart:
      "Bhogaapuram.com is written for adults planning travel, property and business decisions, and is not directed at children. We do not knowingly collect personal data from anyone under the age of 18. If you believe a child has sent us personal data through the contact form or the newsletter, write to",
    childrenEnd: "or call the number below and we will delete it.",
    changesTitle: "Changes to this policy",
    changesBody:
      "We will update this policy when our practices change — for example if we add a new analytics tool, a new advertising partner, or a new way to get in touch. The date at the top of this page shows when it was last revised, and the current version is the one that applies. If a change materially affects how we handle information you have already sent us, we will say so on this page.",
    policyUpdated: "This policy was last updated on",
    contactTitle: "Contact",
    dataRequestStart:
      "For any privacy question, a data access request, a correction or a deletion request, contact the publisher:",
    dataRequestMiddle: "You can also use the",
    dataRequestEnd:
      ". Please tell us what you are asking for and the email address you originally used, so we can find the right record.",
    contentQuestionStart:
      "If your question is about the content of the site rather than your data — a fact that looks wrong, a price that has moved, a flight detail that has changed — the same contacts work, and the",
    faqLink: "Bhogapuram and ASR Airport FAQ",
    contentQuestionEnd: "may already answer it.",
  },
};

const teCopy: typeof enCopy = {
  lastUpdated: "17 సెప్టెంబర్ 2026",
  toc: [
    { id: "who-we-are", title: "ఈ సైట్‌ను ఎవరు ప్రచురిస్తారు" },
    { id: "scope", title: "ఈ విధానం వర్తించే పరిధి" },
    { id: "what-we-collect", title: "మేము సేకరించే సమాచారం" },
    { id: "how-we-use-it", title: "మీ సమాచారాన్ని ఎలా ఉపయోగిస్తాం" },
    { id: "cookies", title: "కుకీలు" },
    { id: "advertising", title: "ప్రకటనలు (Google AdSense)" },
    { id: "sharing", title: "మీ డేటాను ఇంకెవరు చూడగలరు" },
    { id: "outbound-links", title: "బయటి లింకులు" },
    { id: "retention", title: "డేటాను ఎంతకాలం ఉంచుతాం" },
    { id: "your-rights", title: "మీ హక్కులు" },
    { id: "security", title: "సమాచారాన్ని ఎలా రక్షిస్తాం" },
    { id: "children", title: "పిల్లల గోప్యత" },
    { id: "changes", title: "ఈ విధానంలో మార్పులు" },
    { id: "contact", title: "సంప్రదింపు" },
  ],
  takeawaysTitle: "ముఖ్యాంశాలు",
  takeaways: [
    "మీరు పంపే సమాచారం (సంప్రదింపు ఫారం, న్యూస్‌లెటర్)తో పాటు సాధారణ లాగ్‌లు, అనలిటిక్స్ మాత్రమే సేకరిస్తాం.",
    "వ్యక్తిగత సమాచారాన్ని అమ్మము; విచారణలను బ్రోకర్లు, ఏజెంట్లు లేదా ప్రకటనదారులకు పంపము.",
    "ఈ సైట్‌లో ప్రకటనలు Google AdSense ద్వారా కనిపిస్తాయి; ప్రకటన కుకీలు అమర్చబడవచ్చు. వ్యక్తిగతీకరించిన ప్రకటనలను నిలిపివేయవచ్చు.",
    "గోప్యతా అభ్యర్థనలు: bhogaapuram@gmail.comకు ఇమెయిల్ చేయండి లేదా +91 8500993937కు కాల్ చేయండి. 30 రోజుల్లో సమాధానం ఇస్తాం.",
  ],
  page: {
    crumb: "గోప్యతా విధానం",
    eyebrow: "చట్టపరమైన సమాచారం",
    title: "గోప్యతా విధానం",
    description:
      "Bhogaapuram.comను ఎవరు ప్రచురిస్తారు, ఏ వ్యక్తిగత డేటా సేకరిస్తాం, Google AdSense ప్రకటన కుకీలు ఎలా పనిచేస్తాయి, సమాచారాన్ని ఎంతకాలం ఉంచుతాం, మమ్మల్ని ఎలా సంప్రదించాలో ఈ విధానం వివరిస్తుంది.",
    badges: ["ఖాతాలు లేవు", "డేటాను విక్రయించము", "Google AdSense వివరణ"],
    navAria: "గోప్యతా విధానం విభాగాలు",
    quickQuestion: "నా డేటాతో Bhogaapuram.com ఏం చేస్తుంది?",
    quickAnswer:
      "Bhogaapuram.com స్వతంత్ర సమాచార సైట్. మీరు పంపాలని ఎంచుకున్న సంప్రదింపు ఫారం విచారణలు, న్యూస్‌లెటర్ ఇమెయిల్‌లు, సాధారణ సర్వర్ లాగ్‌లు, సమగ్ర అనలిటిక్స్ సేకరిస్తాం. ప్రకటనలు Google AdSense ద్వారా చూపిస్తాం; Google మరియు దాని భాగస్వాములు ప్రకటనల కోసం కుకీలు అమర్చవచ్చు. మీ వివరాలను అమ్మము; విచారణలను బ్రోకర్లకు పంపము. గోప్యతా అభ్యర్థనకు ఇమెయిల్ చేయండి:",
    quickOr: "లేదా కాల్ చేయండి",
    quickEnd: ". 30 రోజుల్లో సమాధానం ఇస్తాం.",
  },
  contactCard: {
    title: "ప్రచురణకర్త సంప్రదింపు",
    description: "గోప్యతా అభ్యర్థనలు, సవరణలు, సాధారణ విచారణలకు ఈ వివరాలు ఉపయోగించండి.",
    publisher: "ప్రచురణకర్త",
    publisherValue: "Bhogaapuram.com",
    email: "ఇమెయిల్",
    phone: "ఫోన్",
    area: "సేవా ప్రాంతం",
    areaBody:
      "ఆంధ్రప్రదేశ్‌లోని Vizianagaram జిల్లా Bhogapuram — Visakhapatnam, Vizianagaram, Srikakulam జిల్లాలు.",
    formCta: "సంప్రదింపు ఫారం తెరవండి",
    response:
      "గోప్యతా మరియు డేటా అభ్యర్థనలు: 30 రోజుల్లో. సంపాదకీయ విచారణలు: రెండు పని దినాల్లో.",
  },
  body: {
    whoTitle: "ఈ సైట్‌ను ఎవరు ప్రచురిస్తారు",
    whoBody:
      "ఈ గోప్యతా విధానాన్ని Bhogaapuram.com జారీ చేస్తుంది. ఇది Alluri Sitarama Raju (ASR) International Airport, రియల్ ఎస్టేట్, హోటళ్లు, ప్రయాణం గురించి ఆంధ్రప్రదేశ్‌లోని Vizianagaram జిల్లా Bhogapuram పరిసరాలను కవర్ చేసే స్వతంత్ర డిజిటల్ ప్రచురణ. ఉత్పత్తులను విక్రయించము, ఆన్‌లైన్ చెల్లింపులు స్వీకరించము, పబ్లిక్ వినియోగదారు ఖాతాలు ఉంచము.",
    whoController:
      "Digital Personal Data Protection Act, 2023 ప్రకారం, ఈ వెబ్‌సైట్ ద్వారా మీరు పంపే వ్యక్తిగత డేటాకు (సంప్రదింపు ఫారాలు, న్యూస్‌లెటర్ సబ్‌స్క్రిప్షన్‌లు) Bhogaapuram.com డేటా ఫిడ్యూషియరీ. Google AdSense ద్వారా Google ప్రాసెస్ చేసే వ్యక్తిగత డేటాకు Google స్వతంత్ర కంట్రోలర్.",
    scopeTitle: "ఈ విధానం వర్తించే పరిధి",
    scopeStart: "ఈ విధానం",
    scopeMiddle: "మరియు అందులోని ప్రతి పేజీకి వర్తిస్తుంది; వాటిలో",
    airportLink: "Alluri Sitarama Raju International Airport గైడ్",
    realEstateLink: "రియల్ ఎస్టేట్ విభాగం",
    hotelsLink: "హోటళ్లు మరియు బస డైరెక్టరీ",
    blogLink: "బ్లాగ్",
    scopeEnd:
      "ఉన్నాయి. వ్యక్తిగత డేటాను ఎలా సేకరిస్తాం, ఉపయోగిస్తాం, నిల్వ చేస్తాం, పంచుకుంటాం, ఈ సైట్‌లో మూడో పక్షం ప్రకటనలు ఎలా పనిచేస్తాయో ఇది వివరిస్తుంది.",
    externalSites:
      "మేము లింక్ చేసే ఇతర వెబ్‌సైట్లకు ఈ విధానం వర్తించదు. బుకింగ్ ప్లాట్‌ఫారమ్‌లు, ఎయిర్‌లైన్ సైట్లు, ఆస్తి పోర్టళ్లు, వార్తా ప్రచురణకర్తలకు వారి స్వంత గోప్యతా విధానాలు ఉంటాయి. అక్కడ సమాచారం ఇచ్చేముందు వాటిని చదవండి.",
    collectTitle: "మేము సేకరించే సమాచారం",
    collectIntro:
      "కింది జాబితాలో మేము స్వయంగా సేకరించే సమాచారం, ప్రకటనలు చూపినప్పుడు ప్రకటన భాగస్వాములు సేకరించే సమాచారం ఉన్నాయి. సంప్రదింపు వివరాలు, న్యూస్‌లెటర్ ఇమెయిల్‌లు మీరు పంపాలని ఎంచుకుంటేనే సేకరించబడతాయి.",
    contactLabel: "సంప్రదింపు ఫారం సమర్పణలు.",
    contactStart: "మీరు",
    contactLink: "సంప్రదింపు పేజీ",
    contactEnd:
      "ద్వారా మాకు రాస్తే, మీరు ఇచ్చే పేరు, ఇమెయిల్ చిరునామా, ఫోన్ నంబర్, నగరం, విచారణ రకం, సందేశం మాకు అందుతాయి. పేరు, ఇమెయిల్, సందేశం తప్పనిసరి; మిగిలినవి ఐచ్ఛికం, సరిగ్గా సమాధానం ఇవ్వడానికి సహాయపడతాయి.",
    newsletterLabel: "న్యూస్‌లెటర్ సబ్‌స్క్రిప్షన్‌లు.",
    newsletterBody:
      "మీరు అప్‌డేట్‌లకు సబ్‌స్క్రైబ్ అయితే, Bhogapuram మరియు విమానాశ్రయ అప్‌డేట్‌లు పంపడానికి, మీరు అడిగితే సమ్మతిని నిరూపించడానికి మీరు నమోదు చేసిన ఇమెయిల్ చిరునామా, సబ్‌స్క్రైబ్ చేసిన తేదీని నిల్వ చేస్తాం.",
    logsLabel: "సర్వర్ లాగ్‌లు.",
    logsBody:
      "ఒక పేజీ అందించినప్పుడు మా హోస్టింగ్ ప్రొవైడర్ సాధారణ సాంకేతిక సమాచారాన్ని నమోదు చేస్తుంది: IP చిరునామా, బ్రౌజర్ మరియు పరికర రకం, కోరిన పేజీ, అక్కడికి పంపిన పేజీ, సమయ ముద్ర. ఇది స్వయంచాలకంగా ఏర్పడి భద్రత, లభ్యత, సమస్య పరిష్కారానికి ఉపయోగపడుతుంది.",
    analyticsLabel: "అనలిటిక్స్.",
    analyticsBody:
      "ఏ పేజీలు చదివారు, సందర్శకులు ఎలా వచ్చారు, వారు సుమారుగా ఏ ప్రాంతంలో ఉన్నారు వంటి సమగ్ర ట్రాఫిక్‌ను కొలుస్తాం. ఏ గైడ్‌లు ఉపయోగకరంగా ఉన్నాయో తెలుసుకోవడానికి ఇది సహాయపడుతుంది. అనలిటిక్స్ డేటా సమగ్ర రూపంలో ఉంటుంది; వ్యక్తిగా మీ ప్రొఫైల్ నిర్మించడానికి మేము ఉపయోగించము.",
    adsDataLabel: "ప్రకటనల డేటా (Google).",
    adsDataBody:
      "ప్రకటనలు చూపినప్పుడు, Google AdSense మరియు దాని భాగస్వాములు పరికర గుర్తింపులు, కుకీ గుర్తింపులు, IP చిరునామా, పేజీ URL వంటి సాంకేతిక డేటాను ప్రకటనలు అందించడానికి, కొలవడానికి, పరిమితం చేయడానికి సేకరించవచ్చు. ఆ ప్రాసెసింగ్ కింది ప్రకటనల విభాగంలో వివరించబడింది; అది Google విధానాలకు లోబడి ఉంటుంది, మా సంప్రదింపు ఫారం రికార్డులకు కాదు.",
    noSensitive:
      "గుర్తింపు పత్రాలు, ఆస్తి పత్రాలు, బ్యాంకు వివరాలు లేదా చెల్లింపు సమాచారాన్ని మేము అడగము. దయచేసి వాటిని సంప్రదింపు ఫారం ద్వారా పంపవద్దు.",
    useTitle: "మీ సమాచారాన్ని ఎలా ఉపయోగిస్తాం",
    useIntro: "మీరు పంపిన వ్యక్తిగత డేటాను మీరు పంపిన ఉద్దేశానికే ఉపయోగిస్తాం. ప్రత్యేకంగా:",
    uses: [
      "మీ విచారణ, సవరణ లేదా వార్తా సూచనకు సమాధానం ఇవ్వడానికి.",
      "ఆస్తి, హోటల్ లేదా ప్రకటన లిస్టింగ్ విచారణను పరిశీలించి మీకు సమాధానం ఇవ్వడానికి.",
      "మీరు కోరితే, అన్‌సబ్‌స్క్రైబ్ చేసే వరకు న్యూస్‌లెటర్ పంపడానికి.",
      "పాఠకులకు ఏ పేజీలు ఉపయోగకరంగా ఉన్నాయో తెలుసుకుని గైడ్‌లను మెరుగుపరచడానికి.",
      "ఈ సైట్ నిర్వహణకు నిధులు సమకూర్చే Google AdSense ద్వారా ప్రకటనలు చూపడానికి.",
      "సైట్‌ను సురక్షితంగా, అందుబాటులో ఉంచడానికి; అవసరమైతే చట్టపరమైన బాధ్యతను పాటించడానికి.",
    ],
    noSale:
      "వ్యక్తిగత సమాచారాన్ని మేము విక్రయించము, అద్దెకు ఇవ్వము లేదా వ్యాపారం చేయము. లీడ్స్ కోసం చూస్తున్న రియల్ ఎస్టేట్ ఏజెంట్లు, డెవలపర్లు, హోటళ్లు లేదా మరే మూడో పక్షానికీ మీ విచారణను పంపము.",
    cookiesTitle: "కుకీలు",
    cookiesIntro:
      "కుకీ అనేది మీ పరికరంలో నిల్వ అయ్యే చిన్న ఫైల్. Bhogaapuram.com కొద్ది మొదటి-పక్ష కుకీలను ఉపయోగిస్తుంది. పబ్లిక్ లాగిన్ లేదు. ప్రకటనల విభాగంలో వివరించిన విధంగా మూడో పక్షం ప్రకటన కుకీలు కూడా అమర్చబడవచ్చు.",
    localeLabel: "భాషా ప్రాధాన్యత.",
    localeBodyStart: "మీరు సైట్‌ను తెలుగుకు మార్చితే, మీ ఎంపిక తదుపరి సందర్శనలోనూ ఉండేలా",
    localeBodyEnd:
      "అనే కుకీని ఒక సంవత్సరం పాటు నిల్వ చేస్తాం. ఆంగ్లం డిఫాల్ట్ భాష. మీరు ఎప్పుడైనా తిరిగి ఆంగ్లానికి మారవచ్చు.",
    essentialLabel: "అవసరమైన కుకీలు మరియు లోకల్ స్టోరేజ్",
    essentialBody: "లైట్ లేదా డార్క్ థీమ్ వంటి ఇంటర్‌ఫేస్ ప్రాధాన్యతలను గుర్తుంచుకోవడానికి ఉపయోగించవచ్చు.",
    analyticsCookiesLabel: "అనలిటిక్స్ కుకీలు లేదా గుర్తింపులు",
    analyticsCookiesBody:
      "సందర్శనలు, పేజీ వీక్షణలను సమగ్రంగా లెక్కించడానికి మా అనలిటిక్స్ ప్రొవైడర్ అమర్చవచ్చు.",
    embedsLabel: "మూడో పక్షం ఎంబెడ్‌లు.",
    embedsBody:
      "ఒక పేజీ వేరే చోట హోస్ట్ చేసిన మ్యాప్ లేదా వీడియో వంటి కంటెంట్‌ను ఎంబెడ్ చేస్తే, అది లోడ్ అయినప్పుడు ఆ ప్రొవైడర్ తన సొంత కుకీలను అమర్చవచ్చు.",
    cookiesAdsPointerStart: "Google AdSense అమర్చే ప్రకటన కుకీలు",
    cookiesAdsPointerLink: "ప్రకటనలు (Google AdSense)",
    cookiesAdsPointerEnd: " విభాగంలో వివరించబడ్డాయి.",
    blockCookies:
      "మీ బ్రౌజర్ సెట్టింగ్‌లలో ఎప్పుడైనా కుకీలను బ్లాక్ చేయవచ్చు లేదా తొలగించవచ్చు. వాటిని బ్లాక్ చేసినా ఈ సైట్ చదవడానికి ఆటంకం ఉండదు. భాష లేదా థీమ్ వంటి సేవ్ చేసిన ప్రాధాన్యత ఉండకపోవచ్చు; ప్రకటనలు తక్కువగా, తక్కువ సంబంధితంగా లేదా ఖాళీగా కనిపించవచ్చు.",
    adsTitle: "ప్రకటనలు (Google AdSense)",
    adsIntro:
      "మూడో పక్షం ప్రకటనలు చూపడానికి Bhogaapuram.com Google AdSenseను ఉపయోగిస్తుంది. ఈ గైడ్‌లు ఉచితంగా చదవడానికి ప్రకటనలు సహాయపడతాయి. ప్రకటనలు స్వయంచాలకంగా (Auto Ads) చేరవచ్చు; మీ ప్రాంతం, బ్రౌజర్ సెట్టింగ్‌లు, Google వ్యవస్థలపై ఆధారపడి వ్యక్తిగతీకరించినవి లేదా వ్యక్తిగతీకరించనివి కావచ్చు.",
    adsVendors:
      "Googleతో సహా మూడో పక్షం విక్రేతలు, ఈ వెబ్‌సైట్ లేదా ఇతర వెబ్‌సైట్లకు వినియోగదారు గత సందర్శనల ఆధారంగా ప్రకటనలు అందించడానికి కుకీలను ఉపయోగిస్తారు.",
    adsGoogleCookies:
      "ప్రకటన కుకీలను Google ఉపయోగించడం వల్ల, ఈ సైట్ మరియు/లేదా ఇంటర్నెట్‌లోని ఇతర సైట్లకు మీ సందర్శన ఆధారంగా Google మరియు దాని భాగస్వాములు మీకు ప్రకటనలు చూపగలరు. ఈ కుకీలలో DoubleClick కుకీ, ప్రకటనలు చూపడానికి, కొలవడానికి, పరిమితం చేయడానికి ఉపయోగించే సమాన సాంకేతికతలు ఉండవచ్చు.",
    adsIndependent:
      "AdSense కోసం Google ప్రాసెస్ చేసే వ్యక్తిగత డేటాకు Google స్వతంత్ర కంట్రోలర్. సంప్రదింపు ఫారం లేదా న్యూస్‌లెటర్ డేటాను ప్రకటనలు లక్ష్యంగా చేయడానికి ఉపయోగించము; మా స్వంత మార్కెటింగ్ కోసం AdSense నుంచి Google ప్రకటన గుర్తింపుల ప్రతిని స్వీకరించము.",
    adsControlsIntro: "వ్యక్తిగతీకరించిన ప్రకటనలను ఈ సాధనాలతో నియంత్రించవచ్చు:",
    adsControls: [
      {
        label: "Google Ads Settings",
        href: ADS_SETTINGS_URL,
        body: "వెబ్‌లో వ్యక్తిగతీకరించిన Google ప్రకటనలను నిలిపివేయండి.",
      },
      {
        label: "ప్రకటనలలో Google డేటాను ఎలా ఉపయోగిస్తుంది",
        href: GOOGLE_ADS_PRIVACY_URL,
        body: "ప్రకటనల కోసం కుకీలు, గుర్తింపులు, భాగస్వాములపై Google వివరణ.",
      },
      {
        label: "Digital Advertising Alliance opt-out",
        href: ABOUT_ADS_URL,
        body: "పాల్గొనే కంపెనీల వ్యక్తిగతీకరించిన ప్రకటనలను నిలిపివేయండి.",
      },
      {
        label: "Your Online Choices (EEA)",
        href: YOUR_ONLINE_CHOICES_URL,
        body: "పాల్గొనే ప్రకటన నెట్‌వర్క్‌ల కోసం యూరోపియన్ ఆప్ట్-అవుట్ సాధనం.",
      },
    ],
    adsNonPersonalised:
      "చట్టం తప్పనిసరి చేసిన చోట, Google వ్యక్తిగతీకరించని ప్రకటనలు చూపవచ్చు. ప్రకటన కుకీలను బ్లాక్ చేసినా ఈ సైట్ చదవడానికి ఆటంకం ఉండదు.",
    sharingTitle: "మీ డేటాను ఇంకెవరు చూడగలరు",
    providers:
      "సైట్ పనిచేయడానికి కొద్దిమంది సేవా ప్రొవైడర్లు డేటాను ప్రాసెస్ చేస్తారు: మా హోస్టింగ్ మరియు కంటెంట్ డెలివరీ ప్రొవైడర్, ఇమెయిల్ ప్రొవైడర్, అనలిటిక్స్ ప్రొవైడర్, Google AdSense (ప్రకటనలు), మీరు సబ్‌స్క్రైబ్ అయితే న్యూస్‌లెటర్ డెలివరీ ప్రొవైడర్. హోస్టింగ్, ఇమెయిల్, అనలిటిక్స్, న్యూస్‌లెటర్ ప్రొవైడర్లు మాకు వారి సేవ అందించడానికి మాత్రమే ఆ డేటాను ఉపయోగించవచ్చు. Google AdSense Google ప్రకటనలు మరియు గోప్యతా విధానాలకు లోబడి ఉంటుంది.",
    disclosureStart:
      "అదనంగా, చట్టపరంగా తప్పనిసరి అయినప్పుడు మాత్రమే — ఉదాహరణకు న్యాయస్థానం లేదా సమర్థ అధికార సంస్థ చెల్లుబాటు అయ్యే ఆదేశానికి స్పందించడానికి — లేదా సైట్ దుర్వినియోగాన్ని దర్యాప్తు చేయాల్సి వచ్చినప్పుడు సమాచారాన్ని వెల్లడిస్తాం. మేము స్వతంత్ర ప్రచురణకర్తలం; GMR, Airports Authority of India, పౌర విమానయాన మంత్రిత్వ శాఖ లేదా ఆంధ్రప్రదేశ్ ప్రభుత్వంతో అనుబంధం లేదు; పాఠకుల డేటాను వాటితో పంచుకోము. మేము ఎలా పనిచేస్తామో మా",
    aboutLink: "మా గురించి పేజీలో",
    outboundTitle: "బయటి లింకులు",
    outboundIntro:
      "మా గైడ్‌లు ఎయిర్‌లైన్ వెబ్‌సైట్లు, హోటల్ మరియు హోమ్‌స్టే బుకింగ్ ప్లాట్‌ఫారమ్‌లు, ఆస్తి లిస్టింగ్‌లు, డెవలపర్ వెబ్‌సైట్లు, వార్తా ప్రచురణకర్తలకు లింక్ చేస్తాయి. ఆ లింకులు ఉపయోగకరంగా ఉండటం వల్ల ఇస్తాం; వాటికి మేము హామీ ఇస్తున్నందుకు కాదు.",
    noEndorsement: "బయటి లింక్ అనేది ఆమోదం, సిఫార్సు లేదా హామీ కాదు.",
    outboundBodyStart:
      "మూడో పక్ష సైట్లలోని ఆఫర్లు, ధరలు, లభ్యత, అనుమతులు లేదా ప్రకటనలను మేము నిర్ధారించము; మీరు Bhogaapuram.com నుంచి వెళ్లిన తర్వాత చేసే పనిపై మాకు ఎలాంటి సమాచారం అందదు. ఆస్తి విషయంలో ఇది మరింత ముఖ్యం: ఇక్కడ ప్రచురించిన భూమి, ప్లాట్ ధరలు అధికారిక రేట్లు కాకుండా మార్కెట్ అంచనాలు; ఏదైనా చెల్లించే ముందు అనుమతులు, టైటిళ్లు, ధరలను స్వతంత్రంగా నిర్ధారించాలి. మా",
    legalLink: "Bhogapuramలో ప్లాట్లు కొనడానికి చట్టపరమైన చెక్‌లిస్ట్",
    outboundBodyEnd: "ఏం తనిఖీ చేయాలో వివరిస్తుంది.",
    retentionTitle: "డేటాను ఎంతకాలం ఉంచుతాం",
    retentionIntro:
      "వ్యక్తిగత డేటాను సేకరించిన ఉద్దేశానికి అవసరమైనంత కాలం మాత్రమే ఉంచి, తర్వాత తొలగిస్తాం.",
    dataHeader: "డేటా",
    periodHeader: "నిల్వ కాలం",
    retentionRows: [
      ["సంప్రదింపు ఫారం విచారణలు", "మా చివరి సమాధానం తర్వాత గరిష్ఠంగా 24 నెలలు; ఆపై తొలగిస్తాం"],
      ["న్యూస్‌లెటర్ సబ్‌స్క్రైబర్ ఇమెయిల్", "మీరు అన్‌సబ్‌స్క్రైబ్ చేసే వరకు; తర్వాతి జాబితా శుభ్రపరిచే సమయంలో తొలగిస్తాం"],
      ["సర్వర్ లాగ్‌లు", "మా హోస్టింగ్ ప్రొవైడర్ నిర్ణయించిన ప్రకారం సాధారణంగా 30 రోజులు"],
      ["సమగ్ర అనలిటిక్స్", "సమగ్ర రూపంలో గరిష్ఠంగా 26 నెలలు"],
      ["Google AdSense ప్రకటనల డేటా", "Google విధానాల ప్రకారం Google వద్ద నిల్వ; మా విచారణ ఇన్‌బాక్స్‌లో ఉంచము"],
    ],
    earlyDeletion:
      "ఏదైనా ముందుగానే తొలగించమని మీరు కోరితే అలాగే చేస్తాం; చట్టపరమైన కారణంతో ఉంచాల్సి ఉంటే మాత్రం మినహాయింపు.",
    rightsTitle: "మీ హక్కులు",
    rightsIntro: "మీరు ఎక్కడి నుంచి చదువుతున్నా, కిందివన్నీ ఉచితంగా చేయమని మమ్మల్ని కోరవచ్చు:",
    rights: [
      { label: "యాక్సెస్", body: "— మీ గురించి మా వద్ద ఉన్న వ్యక్తిగత డేటా ఏమిటో అడిగి, దాని ప్రతిని పొందవచ్చు." },
      { label: "సవరణ", body: "— తప్పుగా లేదా అసంపూర్ణంగా ఉన్న డేటాను సరిచేయించవచ్చు." },
      { label: "తొలగింపు", body: "— మీ విచారణ లేదా సబ్‌స్క్రిప్షన్‌ను తొలగించమని కోరవచ్చు." },
      {
        label: "సమ్మతి ఉపసంహరణ",
        body: "— ప్రతి ఇమెయిల్‌లోని లింక్ ద్వారా లేదా మాకు రాసి ఎప్పుడైనా న్యూస్‌లెటర్ నుంచి అన్‌సబ్‌స్క్రైబ్ కావచ్చు.",
      },
      {
        label: "అభ్యంతరం లేదా పరిమితి",
        body: "— మీ డేటా నిర్దిష్ట వినియోగంపై అభ్యంతరం చెప్పవచ్చు లేదా ప్రశ్న పరిష్కారమయ్యే వరకు దాన్ని నిలిపివేయమని కోరవచ్చు.",
      },
      {
        label: "ప్రకటనల ఆప్ట్-అవుట్",
        body: "— ప్రకటనల విభాగంలోని సాధనాలతో వ్యక్తిగతీకరించిన Google ప్రకటనలను నిలిపివేయవచ్చు. ఆ అభ్యర్థనను Google నిర్వహిస్తుంది, మా ఇన్‌బాక్స్ కాదు.",
      },
    ],
    rightsLaw:
      "భారతదేశంలోని పాఠకులకు Digital Personal Data Protection Act, 2023 కింద ఈ హక్కులు ఉన్నాయి. United Kingdom, European Economic Area పాఠకులకు UK GDPR, EU GDPR కింద సమాన హక్కులు ఉన్నాయి. మేము నియంత్రించే ప్రతి అభ్యర్థనకు 30 రోజుల్లో సమాధానం ఇస్తాం. మీ నుంచి రుసుము వసూలు చేయము; మీరు అడిగినందుకు మిమ్మల్ని తక్కువగా చూడము.",
    securityTitle: "సమాచారాన్ని ఎలా రక్షిస్తాం",
    securityBody:
      "సైట్ HTTPS ద్వారా అందుతుంది. విచారణ, సబ్‌స్క్రైబర్ డేటాను మీకు సమాధానం ఇవ్వాల్సినవారికి మాత్రమే అందుబాటులో ఉంచుతాం. Bhogaapuram.com వద్ద పబ్లిక్ ఖాతాలు, పాస్‌వర్డ్‌లు, చెల్లింపు డేటా లేనందున రిస్క్‌లో ఉండే సమాచారం ఉద్దేశపూర్వకంగా తక్కువ. అయినప్పటికీ, ఇంటర్నెట్ ద్వారా ఏ ప్రసారం పూర్తిగా సురక్షితం కాదు; సాధారణ ఇమెయిల్‌లో పంపడానికి మీకు సౌకర్యంగా లేని దేనినీ ఈ సైట్ ద్వారా పంపవద్దు.",
    childrenTitle: "పిల్లల గోప్యత",
    childrenStart:
      "Bhogaapuram.com ప్రయాణం, ఆస్తి, వ్యాపార నిర్ణయాలు ప్లాన్ చేసే పెద్దల కోసం రాసింది; పిల్లల కోసం కాదు. 18 ఏళ్లలోపు వారి వ్యక్తిగత డేటాను ఉద్దేశపూర్వకంగా సేకరించము. ఒక పిల్లవాడు సంప్రదింపు ఫారం లేదా న్యూస్‌లెటర్ ద్వారా వ్యక్తిగత డేటా పంపారని మీరు భావిస్తే, ఈ చిరునామాకు రాయండి:",
    childrenEnd: "లేదా కింది నంబర్‌కు కాల్ చేయండి; మేము దాన్ని తొలగిస్తాం.",
    changesTitle: "ఈ విధానంలో మార్పులు",
    changesBody:
      "మా పద్ధతులు మారినప్పుడు — ఉదాహరణకు కొత్త అనలిటిక్స్ సాధనం, కొత్త ప్రకటన భాగస్వామి, సంప్రదించడానికి కొత్త మార్గం చేర్చితే — ఈ విధానాన్ని నవీకరిస్తాం. ఈ పేజీ పైభాగంలోని తేదీ చివరిసారి ఎప్పుడు సవరించామో చూపుతుంది; ప్రస్తుత సంచికే వర్తిస్తుంది. మీరు ఇప్పటికే పంపిన సమాచారాన్ని మేము నిర్వహించే విధానంపై మార్పు గణనీయమైన ప్రభావం చూపితే, ఈ పేజీలో స్పష్టంగా తెలియజేస్తాం.",
    policyUpdated: "ఈ విధానాన్ని చివరిసారిగా నవీకరించిన తేదీ",
    contactTitle: "సంప్రదింపు",
    dataRequestStart:
      "గోప్యతా ప్రశ్న, డేటా యాక్సెస్ అభ్యర్థన, సవరణ లేదా తొలగింపు అభ్యర్థనకు ప్రచురణకర్తను సంప్రదించండి:",
    dataRequestMiddle: "మీరు",
    dataRequestEnd:
      "కూడా ఉపయోగించవచ్చు. సరైన రికార్డును కనుగొనేందుకు మీరు ఏం కోరుతున్నారో, మొదట ఉపయోగించిన ఇమెయిల్ చిరునామా ఏమిటో చెప్పండి.",
    contentQuestionStart:
      "మీ ప్రశ్న డేటా గురించి కాకుండా సైట్ కంటెంట్ గురించి అయితే — తప్పుగా కనిపించే వాస్తవం, మారిన ధర, మారిన విమాన వివరాలు — ఇవే సంప్రదింపులు ఉపయోగించవచ్చు; అలాగే",
    faqLink: "Bhogapuram మరియు ASR విమానాశ్రయ FAQ",
    contentQuestionEnd: "లో ఇప్పటికే సమాధానం ఉండవచ్చు.",
  },
};

function PrivacyContactCard({
  copy,
}: {
  copy: (typeof enCopy)["contactCard"];
}) {
  return (
    <Card className="border-gold/25">
      <CardHeader className="flex flex-col gap-1">
        <CardTitle className="flex items-center gap-2 text-base">
          <ShieldCheckIcon className="size-4 text-gold" aria-hidden />
          {copy.title}
        </CardTitle>
        <CardDescription>{copy.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-0.5">
          <span className="text-sm font-medium text-foreground">{copy.publisher}</span>
          <span className="text-sm text-muted-foreground">{copy.publisherValue}</span>
        </div>

        <Separator />

        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <MailIcon className="size-4" />
          </span>
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-medium text-foreground">{copy.email}</span>
            <a href={`mailto:${siteConfig.email}`} className="text-sm font-medium text-primary hover:underline">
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
            <span className="text-sm font-medium text-foreground">{copy.phone}</span>
            <a
              href={`tel:${siteConfig.phoneE164}`}
              className="text-sm font-medium text-primary hover:underline"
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
            <span className="text-sm font-medium text-foreground">{copy.area}</span>
            <span className="text-sm text-muted-foreground">{copy.areaBody}</span>
          </div>
        </div>

        <Link
          href="/contact?type=general&source=%2Fprivacy"
          className={cn(buttonVariants({ size: "lg" }), "mt-1 w-full sm:w-auto")}
        >
          {copy.formCta}
        </Link>
        <p className="text-xs leading-relaxed text-muted-foreground">{copy.response}</p>
      </CardContent>
    </Card>
  );
}

export default async function PrivacyPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const copy = pickCopy(locale, enCopy, teCopy);
  const { body, page } = copy;
  const crumbs = [
    { name: dict.common.home, href: "/" },
    { name: page.crumb, href: "/privacy" },
  ];

  return (
    <>
      <PageHeader
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        crumbs={crumbs}
        badges={[`${dict.common.lastUpdated}: ${copy.lastUpdated}`, ...page.badges]}
      />

      <Section>
        <div className="container-page grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start">
          <nav
            aria-label={page.navAria}
            className="rounded-2xl border bg-card p-5 lg:sticky lg:top-24"
          >
            <p className="pb-3 text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase">
              {dict.common.onThisPage}
            </p>
            <ol className="flex flex-col gap-2 text-sm">
              {copy.toc.map((item) => (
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
            <QuickAnswer question={page.quickQuestion} label={dict.common.quickAnswer}>
              <p>
                {page.quickAnswer}{" "}
                <a href={`mailto:${siteConfig.email}`}>
                  <strong>{siteConfig.email}</strong>
                </a>{" "}
                {page.quickOr}{" "}
                <a href={`tel:${siteConfig.phoneE164}`}>
                  <strong>{siteConfig.phone}</strong>
                </a>
                {page.quickEnd}
              </p>
            </QuickAnswer>

            <PrivacyContactCard copy={copy.contactCard} />

            <KeyTakeaways items={copy.takeaways} title={copy.takeawaysTitle} />

            <p className="text-sm font-medium text-muted-foreground">
              {dict.common.lastUpdated}:{" "}
              <time dateTime={POLICY_MODIFIED_ISO}>{copy.lastUpdated}</time>
            </p>

            <div className="article">
              <h2 id="who-we-are">{body.whoTitle}</h2>
              <p>{body.whoBody}</p>
              <p>{body.whoController}</p>

              <h2 id="scope">{body.scopeTitle}</h2>
              <p>
                {body.scopeStart} <strong>{siteConfig.url}</strong> {body.scopeMiddle}{" "}
                <Link href="/airport">{body.airportLink}</Link>,{" "}
                <Link href="/real-estate">{body.realEstateLink}</Link>,{" "}
                <Link href="/hotels">{body.hotelsLink}</Link>,{" "}
                <Link href="/blog">{body.blogLink}</Link>
                {body.scopeEnd}
              </p>
              <p>{body.externalSites}</p>

              <h2 id="what-we-collect">{body.collectTitle}</h2>
              <p>{body.collectIntro}</p>
              <ul>
                <li>
                  <strong>{body.contactLabel}</strong> {body.contactStart}{" "}
                  <Link href="/contact">{body.contactLink}</Link>
                  {body.contactEnd}
                </li>
                <li>
                  <strong>{body.newsletterLabel}</strong> {body.newsletterBody}
                </li>
                <li>
                  <strong>{body.logsLabel}</strong> {body.logsBody}
                </li>
                <li>
                  <strong>{body.analyticsLabel}</strong> {body.analyticsBody}
                </li>
                <li>
                  <strong>{body.adsDataLabel}</strong> {body.adsDataBody}
                </li>
              </ul>
              <p>{body.noSensitive}</p>

              <h2 id="how-we-use-it">{body.useTitle}</h2>
              <p>{body.useIntro}</p>
              <ul>
                {body.uses.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p>{body.noSale}</p>

              <h2 id="cookies">{body.cookiesTitle}</h2>
              <p>{body.cookiesIntro}</p>
              <ul>
                <li>
                  <strong>{body.localeLabel}</strong> {body.localeBodyStart}{" "}
                  <code>bhogaapuram-locale</code> {body.localeBodyEnd}
                </li>
                <li>
                  <strong>{body.essentialLabel}</strong> {body.essentialBody}
                </li>
                <li>
                  <strong>{body.analyticsCookiesLabel}</strong> {body.analyticsCookiesBody}
                </li>
                <li>
                  <strong>{body.embedsLabel}</strong> {body.embedsBody}
                </li>
              </ul>
              <p>
                {body.cookiesAdsPointerStart}{" "}
                <a href="#advertising">{body.cookiesAdsPointerLink}</a>
                {body.cookiesAdsPointerEnd}
              </p>
              <p>{body.blockCookies}</p>

              <h2 id="advertising">{body.adsTitle}</h2>
              <p>{body.adsIntro}</p>
              <p>{body.adsVendors}</p>
              <p>{body.adsGoogleCookies}</p>
              <p>{body.adsIndependent}</p>
              <p>{body.adsControlsIntro}</p>
              <ul>
                {body.adsControls.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} rel="noopener noreferrer" target="_blank">
                      {item.label}
                    </a>
                    {" — "}
                    {item.body}
                  </li>
                ))}
              </ul>
              <p>{body.adsNonPersonalised}</p>

              <h2 id="sharing">{body.sharingTitle}</h2>
              <p>{body.providers}</p>
              <p>
                {body.disclosureStart} <Link href="/about">{body.aboutLink}</Link>.
              </p>

              <h2 id="outbound-links">{body.outboundTitle}</h2>
              <p>{body.outboundIntro}</p>
              <p>
                <strong>{body.noEndorsement}</strong> {body.outboundBodyStart}{" "}
                <Link href="/blog/buying-plots-in-bhogapuram-legal-checklist">
                  {body.legalLink}
                </Link>{" "}
                {body.outboundBodyEnd}
              </p>

              <h2 id="retention">{body.retentionTitle}</h2>
              <p>{body.retentionIntro}</p>
              <table>
                <thead>
                  <tr>
                    <th>{body.dataHeader}</th>
                    <th>{body.periodHeader}</th>
                  </tr>
                </thead>
                <tbody>
                  {body.retentionRows.map(([data, period]) => (
                    <tr key={data}>
                      <td>{data}</td>
                      <td>{period}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>{body.earlyDeletion}</p>

              <h2 id="your-rights">{body.rightsTitle}</h2>
              <p>{body.rightsIntro}</p>
              <ul>
                {body.rights.map((right) => (
                  <li key={right.label}>
                    <strong>{right.label}</strong> {right.body}
                  </li>
                ))}
              </ul>
              <p>{body.rightsLaw}</p>

              <h2 id="security">{body.securityTitle}</h2>
              <p>{body.securityBody}</p>

              <h2 id="children">{body.childrenTitle}</h2>
              <p>
                {body.childrenStart}{" "}
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> {body.childrenEnd}
              </p>

              <h2 id="changes">{body.changesTitle}</h2>
              <p>{body.changesBody}</p>
              <p>
                {body.policyUpdated} <strong>{copy.lastUpdated}</strong>.
              </p>

              <h2 id="contact">{body.contactTitle}</h2>
              <p>{body.dataRequestStart}</p>
              <ul>
                <li>
                  <strong>{copy.contactCard.email}:</strong>{" "}
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                </li>
                <li>
                  <strong>{copy.contactCard.phone}:</strong>{" "}
                  <a href={`tel:${siteConfig.phoneE164}`}>{siteConfig.phone}</a>
                </li>
              </ul>
              <p>
                {body.dataRequestMiddle} <Link href="/contact">{body.contactLink}</Link>
                {body.dataRequestEnd}
              </p>
              <p>
                {body.contentQuestionStart} <Link href="/faq">{body.faqLink}</Link>{" "}
                {body.contentQuestionEnd}
              </p>
            </div>

            <PrivacyContactCard copy={copy.contactCard} />
          </div>
        </div>
      </Section>

      <JsonLd
        data={graph(breadcrumbSchema(crumbs), {
          "@type": "WebPage",
          "@id": `${absoluteUrl("/privacy")}#webpage`,
          url: absoluteUrl("/privacy"),
          name: "Privacy Policy",
          headline: "Privacy Policy: Data, Cookies and Google AdSense",
          description:
            "How Bhogaapuram.com handles personal data, cookies, Google AdSense advertising, retention, reader rights and publisher contact details.",
          inLanguage: htmlLang(locale),
          isPartOf: { "@id": SITE_ID },
          publisher: { "@id": ORG_ID },
          about: { "@id": ORG_ID },
          datePublished: POLICY_PUBLISHED_ISO,
          dateModified: POLICY_MODIFIED_ISO,
          isAccessibleForFree: true,
          speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: [".quick-answer", "h1"],
          },
          significantLink: [absoluteUrl("/contact"), absoluteUrl("/about")],
          mainEntity: {
            "@type": "Organization",
            "@id": ORG_ID,
            name: siteConfig.name,
            email: siteConfig.email,
            telephone: siteConfig.phoneE164,
            url: siteConfig.url,
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "privacy and data protection",
              email: siteConfig.email,
              telephone: siteConfig.phoneE164,
              url: absoluteUrl("/contact"),
              areaServed: "IN-AP",
              availableLanguage: ["English", "Telugu"],
            },
          },
        })}
      />
    </>
  );
}
