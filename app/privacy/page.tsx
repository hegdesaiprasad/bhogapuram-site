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
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { pickCopy } from "@/lib/i18n/pick";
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

const enCopy = {
  lastUpdated: LAST_UPDATED,
  toc: [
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
  ],
  page: {
    crumb: "Privacy Policy",
    eyebrow: "Legal",
    title: "Privacy Policy",
    description:
      "Bhogaapuram.com is an information site, not a shop and not a broker. This policy explains the small amount of data we do collect, why we collect it, how long we keep it and how to have it removed.",
    badges: ["No accounts", "No data sold"],
    navAria: "Privacy policy sections",
    quickQuestion: "What does Bhogaapuram.com do with my data?",
    quickAnswer:
      "Bhogaapuram.com collects only what you choose to send us: contact form enquiries, your email address if you subscribe to updates, plus standard server logs and privacy-respecting analytics. There are no user accounts, we never sell or rent your details, and we do not pass enquiries to brokers or advertisers. You can ask us to delete anything we hold by writing to",
  },
  body: {
    scopeTitle: "What this policy covers",
    scopeStart: "This policy applies to",
    scopeMiddle: "and every page on it, including the",
    airportLink: "Alluri Sitarama Raju International Airport guide",
    realEstateLink: "real-estate section",
    hotelsLink: "hotels and stays directory",
    blogLink: "blog",
    scopeEnd:
      ". Bhogaapuram.com is an independent information site about Bhogapuram, Vizianagaram district, Andhra Pradesh and the surrounding North Andhra region. It does not sell products, take payments, or hold customer accounts.",
    externalSites:
      "It does not cover other websites we link to. Booking platforms, airline sites, property portals and news publishers each run their own privacy policies, and you should read theirs before you hand over anything.",
    collectTitle: "What information we collect",
    collectIntro:
      "We collect four kinds of information, and three of them only happen if you choose to act.",
    contactLabel: "Contact form submissions.",
    contactStart: "If you write to us through the",
    contactLink: "contact page",
    contactEnd:
      ", we receive the name, email address, phone number, city, enquiry type and message you provide. Only the name, email and message are required; the rest are optional and simply help us answer properly.",
    newsletterLabel: "Newsletter subscriptions.",
    newsletterBody:
      "If you subscribe to updates, we store the email address you enter and the date you subscribed, so that we can send Bhogapuram and airport updates and prove consent if you ever ask.",
    logsLabel: "Server logs.",
    logsBody:
      "Like every website, our hosting provider records standard technical information when a page is served: IP address, browser and device type, the page requested, the referring page, and a timestamp. This is generated automatically and is used for security and troubleshooting.",
    analyticsLabel: "Analytics.",
    analyticsBody:
      "We measure aggregate traffic — which pages are read, how visitors arrive, and roughly which region they are in — so we know which guides are useful and which need rewriting. Analytics data is aggregated and is not used to build a profile of you as an individual.",
    noSensitive:
      "We do not ask for and do not want identity documents, property papers, bank details or payment information. Please do not send them through the contact form.",
    useTitle: "How we use your information",
    useIntro: "We use what you send us for exactly the reason you sent it, and nothing else. Specifically:",
    uses: [
      "To reply to your enquiry, correction or news tip.",
      "To assess a property, hotel or advertising listing enquiry and get back to you about it.",
      "To send the newsletter, if you asked for it, until you unsubscribe.",
      "To understand which pages readers find useful, so we can improve the guides and correct pages that have gone out of date.",
      "To keep the site secure and available, and to comply with a legal obligation if one arises.",
    ],
    noSale:
      "We do not sell, rent or trade personal information. We do not pass your enquiry to estate agents, developers, hotels or any other third party looking for leads.",
    cookiesTitle: "Cookies and analytics",
    cookiesIntro:
      "Bhogaapuram.com is a static, mostly read-only website, so it uses very few cookies. We do not use cookies to build advertising profiles, and there is no login to keep you signed in.",
    localeLabel: "Language preference.",
    localeBodyStart: "If you switch the site to Telugu, we store a cookie named",
    localeBodyEnd:
      "for one year so the choice sticks on your next visit. English is the default. You can switch back at any time.",
    essentialLabel: "Essential cookies and local storage",
    essentialBody: "may be used to remember interface preferences, such as a light or dark theme.",
    analyticsCookiesLabel: "Analytics cookies or identifiers",
    analyticsCookiesBody:
      "may be set by our analytics provider to count visits and page views in aggregate.",
    embedsLabel: "Third-party embeds.",
    embedsBody:
      "If a page embeds content hosted elsewhere — for example a map or a video — that provider may set its own cookies when the embed loads.",
    blockCookies:
      "You can block or delete cookies in your browser settings at any time. Blocking them will not stop you reading anything on this site; at most, a preference such as your chosen theme will not be remembered.",
    sharingTitle: "Who else can see your data",
    providers:
      "A small number of service providers process data on our behalf so the site can function: our hosting and content delivery provider, our email provider, our analytics provider and, if you subscribe, our newsletter delivery provider. They are permitted to use the data only to provide their service to us.",
    disclosureStart:
      "Beyond that, we disclose information only where we are legally required to — for example in response to a valid order from a court or a competent authority — or where it is necessary to investigate abuse of the site. We are an independent publisher and are not affiliated with GMR, the Airports Authority of India, the Ministry of Civil Aviation or the Government of Andhra Pradesh, and we do not share reader data with them. You can read more about how we work on our",
    aboutLink: "about page",
    outboundTitle: "Outbound links and endorsements",
    outboundIntro:
      "Our guides link to airline websites, hotel and homestay booking platforms, property listings, developer websites and news publishers. Those links are provided because they are useful, not because we vouch for them.",
    noEndorsement: "An outbound link is not an endorsement, a recommendation or a warranty.",
    outboundBodyStart:
      "We do not verify the offers, prices, availability, approvals or claims made on third-party sites, and we receive no information about what you do once you leave Bhogaapuram.com. This matters most for property: land and plot prices published here are market estimates rather than official rates, and you should verify approvals, titles and prices independently before you pay anything. Our",
    legalLink: "legal checklist for buying plots in Bhogapuram",
    outboundBodyEnd: "explains what to check.",
    retentionTitle: "How long we keep data",
    retentionIntro:
      "We keep personal data only as long as it is useful for the purpose it was collected for, then delete it.",
    dataHeader: "Data",
    periodHeader: "Retention period",
    retentionRows: [
      ["Contact form enquiries", "Up to 24 months after our final reply, then deleted"],
      ["Newsletter subscriber email", "Until you unsubscribe, then removed at the next list clean-up"],
      ["Server logs", "Typically 30 days, as set by our hosting provider"],
      ["Aggregated analytics", "Up to 26 months, in aggregate form"],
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
    ],
    rightsLaw:
      "Readers in India have these rights under the Digital Personal Data Protection Act, 2023, and readers in the United Kingdom and the European Economic Area have equivalent rights under the UK GDPR and the EU GDPR. We answer every request within 30 days. We will not charge you, and we will not make the site worse for you because you asked.",
    securityTitle: "How we protect information",
    securityBody:
      "The site is served over HTTPS, and access to enquiry and subscriber data is limited to the people who need it to reply to you. Because Bhogaapuram.com holds no accounts, no passwords and no payment data, the amount of information at risk is deliberately small. No transmission over the internet is ever completely secure, though, so please do not send anything through this site that you would not be comfortable sending by ordinary email.",
    childrenTitle: "Children's privacy",
    childrenStart:
      "Bhogaapuram.com is written for adults planning travel, property and business decisions, and is not directed at children. We do not knowingly collect personal data from anyone under the age of 18. If you believe a child has sent us personal data through the contact form or the newsletter, write to",
    childrenEnd: "and we will delete it.",
    changesTitle: "Changes to this policy",
    changesBody:
      "We will update this policy when the site changes — for example if we add a new analytics tool or a new way to get in touch. The date at the top of this page always shows when it was last revised, and the current version is the one that applies. If a change materially affects how we handle information you have already sent us, we will say so prominently rather than quietly editing the text.",
    policyUpdated: "This policy was last updated on",
    contactTitle: "Contacting us about your data",
    dataRequestStart:
      "For any privacy question, a data access request, a correction or a deletion request, write to",
    dataRequestMiddle: "or use the",
    dataRequestEnd:
      ". Please tell us what you are asking for and the email address you originally used, so we can find the right record.",
    contentQuestionStart:
      "If your question is about the content of the site rather than your data — a fact that looks wrong, a price that has moved, a flight detail that has changed — the same address works, and the",
    faqLink: "Bhogapuram and ASR Airport FAQ",
    contentQuestionEnd: "may already answer it.",
  },
};

const teCopy: typeof enCopy = {
  lastUpdated: "31 జూలై 2026",
  toc: [
    { id: "scope", title: "ఈ విధానం వర్తించే పరిధి" },
    { id: "what-we-collect", title: "మేము సేకరించే సమాచారం" },
    { id: "how-we-use-it", title: "మీ సమాచారాన్ని ఎలా ఉపయోగిస్తాం" },
    { id: "cookies", title: "కుకీలు మరియు అనలిటిక్స్" },
    { id: "sharing", title: "మీ డేటాను ఇంకెవరు చూడగలరు" },
    { id: "outbound-links", title: "బయటి లింకులు మరియు ఆమోదాలు" },
    { id: "retention", title: "డేటాను ఎంతకాలం ఉంచుతాం" },
    { id: "your-rights", title: "మీ హక్కులు" },
    { id: "security", title: "సమాచారాన్ని ఎలా రక్షిస్తాం" },
    { id: "children", title: "పిల్లల గోప్యత" },
    { id: "changes", title: "ఈ విధానంలో మార్పులు" },
    { id: "contact", title: "మీ డేటా గురించి మమ్మల్ని సంప్రదించడం" },
  ],
  page: {
    crumb: "గోప్యతా విధానం",
    eyebrow: "చట్టపరమైన సమాచారం",
    title: "గోప్యతా విధానం",
    description:
      "Bhogaapuram.com ఒక సమాచార సైట్; దుకాణం కాదు, బ్రోకర్ కాదు. మేము సేకరించే కొద్దిపాటి డేటా ఏమిటి, ఎందుకు సేకరిస్తాం, ఎంతకాలం ఉంచుతాం, దాన్ని ఎలా తొలగించమని కోరవచ్చో ఈ విధానం వివరిస్తుంది.",
    badges: ["ఖాతాలు లేవు", "డేటాను విక్రయించము"],
    navAria: "గోప్యతా విధానం విభాగాలు",
    quickQuestion: "నా డేటాతో Bhogaapuram.com ఏం చేస్తుంది?",
    quickAnswer:
      "మీరు మాకు పంపాలని ఎంచుకున్న సమాచారాన్ని మాత్రమే Bhogaapuram.com సేకరిస్తుంది: సంప్రదింపు ఫారం విచారణలు, అప్‌డేట్‌లకు సబ్‌స్క్రైబ్ అయితే మీ ఇమెయిల్ చిరునామా, సాధారణ సర్వర్ లాగ్‌లు, గోప్యతను గౌరవించే అనలిటిక్స్. వినియోగదారు ఖాతాలు లేవు; మీ వివరాలను ఎప్పుడూ అమ్మము లేదా అద్దెకు ఇవ్వము; విచారణలను బ్రోకర్లు లేదా ప్రకటనదారులకు పంపము. మేము ఉంచిన ఏ సమాచారాన్నైనా తొలగించమని కోరడానికి ఈ చిరునామాకు రాయండి:",
  },
  body: {
    scopeTitle: "ఈ విధానం వర్తించే పరిధి",
    scopeStart: "ఈ విధానం",
    scopeMiddle: "మరియు అందులోని ప్రతి పేజీకి వర్తిస్తుంది; వాటిలో",
    airportLink: "Alluri Sitarama Raju International Airport గైడ్",
    realEstateLink: "రియల్ ఎస్టేట్ విభాగం",
    hotelsLink: "హోటళ్లు మరియు బస డైరెక్టరీ",
    blogLink: "బ్లాగ్",
    scopeEnd:
      "ఉన్నాయి. Bhogaapuram.com అనేది ఆంధ్రప్రదేశ్‌లోని Vizianagaram జిల్లా Bhogapuram, పరిసర ఉత్తరాంధ్ర ప్రాంతం గురించిన స్వతంత్ర సమాచార సైట్. ఇది ఉత్పత్తులను విక్రయించదు, చెల్లింపులు స్వీకరించదు, కస్టమర్ ఖాతాలను నిర్వహించదు.",
    externalSites:
      "మేము లింక్ చేసే ఇతర వెబ్‌సైట్లకు ఈ విధానం వర్తించదు. బుకింగ్ ప్లాట్‌ఫారమ్‌లు, ఎయిర్‌లైన్ సైట్లు, ఆస్తి పోర్టళ్లు, వార్తా ప్రచురణకర్తలకు వారి స్వంత గోప్యతా విధానాలు ఉంటాయి; ఏ సమాచారం ఇచ్చేముందు వాటిని చదవాలి.",
    collectTitle: "మేము సేకరించే సమాచారం",
    collectIntro:
      "మేము నాలుగు రకాల సమాచారాన్ని సేకరిస్తాం; వాటిలో మూడు మీరు స్వయంగా చర్య తీసుకుంటేనే సేకరించబడతాయి.",
    contactLabel: "సంప్రదింపు ఫారం సమర్పణలు.",
    contactStart: "మీరు",
    contactLink: "సంప్రదింపు పేజీ",
    contactEnd:
      "ద్వారా మాకు రాస్తే, మీరు ఇచ్చే పేరు, ఇమెయిల్ చిరునామా, ఫోన్ నంబర్, నగరం, విచారణ రకం, సందేశం మాకు అందుతాయి. పేరు, ఇమెయిల్, సందేశం మాత్రమే తప్పనిసరి; మిగిలినవి ఐచ్ఛికం, మీకు సరిగ్గా సమాధానం ఇవ్వడానికి సహాయపడతాయి.",
    newsletterLabel: "న్యూస్‌లెటర్ సబ్‌స్క్రిప్షన్‌లు.",
    newsletterBody:
      "మీరు అప్‌డేట్‌లకు సబ్‌స్క్రైబ్ అయితే, Bhogapuram మరియు విమానాశ్రయ అప్‌డేట్‌లు పంపడానికి, మీరు అడిగితే సమ్మతిని నిరూపించడానికి మీరు నమోదు చేసిన ఇమెయిల్ చిరునామా, సబ్‌స్క్రైబ్ చేసిన తేదీని నిల్వ చేస్తాం.",
    logsLabel: "సర్వర్ లాగ్‌లు.",
    logsBody:
      "ప్రతి వెబ్‌సైట్‌లాగే, ఒక పేజీ అందించినప్పుడు మా హోస్టింగ్ ప్రొవైడర్ సాధారణ సాంకేతిక సమాచారాన్ని నమోదు చేస్తుంది: IP చిరునామా, బ్రౌజర్ మరియు పరికర రకం, కోరిన పేజీ, అక్కడికి పంపిన పేజీ, సమయ ముద్ర. ఇది స్వయంచాలకంగా ఏర్పడి భద్రత, సమస్య పరిష్కారానికి ఉపయోగపడుతుంది.",
    analyticsLabel: "అనలిటిక్స్.",
    analyticsBody:
      "ఏ పేజీలు చదివారు, సందర్శకులు ఎలా వచ్చారు, వారు సుమారుగా ఏ ప్రాంతంలో ఉన్నారు వంటి సమగ్ర ట్రాఫిక్‌ను కొలుస్తాం. ఏ గైడ్‌లు ఉపయోగకరంగా ఉన్నాయి, వేటిని తిరిగి రాయాలో తెలుసుకోవడానికి ఇది సహాయపడుతుంది. అనలిటిక్స్ డేటా సమగ్ర రూపంలో ఉంటుంది; వ్యక్తిగా మీ ప్రొఫైల్ నిర్మించడానికి ఉపయోగించము.",
    noSensitive:
      "గుర్తింపు పత్రాలు, ఆస్తి పత్రాలు, బ్యాంకు వివరాలు లేదా చెల్లింపు సమాచారాన్ని మేము అడగము, అవి మాకు అవసరం లేదు. దయచేసి వాటిని సంప్రదింపు ఫారం ద్వారా పంపవద్దు.",
    useTitle: "మీ సమాచారాన్ని ఎలా ఉపయోగిస్తాం",
    useIntro: "మీరు ఏ కారణంతో సమాచారం పంపారో దానికే ఉపయోగిస్తాం; మరేదానికీ కాదు. ప్రత్యేకంగా:",
    uses: [
      "మీ విచారణ, సవరణ లేదా వార్తా సూచనకు సమాధానం ఇవ్వడానికి.",
      "ఆస్తి, హోటల్ లేదా ప్రకటన లిస్టింగ్ విచారణను పరిశీలించి మీకు సమాధానం ఇవ్వడానికి.",
      "మీరు కోరితే, అన్‌సబ్‌స్క్రైబ్ చేసే వరకు న్యూస్‌లెటర్ పంపడానికి.",
      "పాఠకులకు ఏ పేజీలు ఉపయోగకరంగా ఉన్నాయో తెలుసుకుని గైడ్‌లను మెరుగుపరచడానికి, పాతబడిన పేజీలను సరిచేయడానికి.",
      "సైట్‌ను సురక్షితంగా, అందుబాటులో ఉంచడానికి; అవసరమైతే చట్టపరమైన బాధ్యతను పాటించడానికి.",
    ],
    noSale:
      "వ్యక్తిగత సమాచారాన్ని మేము విక్రయించము, అద్దెకు ఇవ్వము లేదా వ్యాపారం చేయము. లీడ్స్ కోసం చూస్తున్న రియల్ ఎస్టేట్ ఏజెంట్లు, డెవలపర్లు, హోటళ్లు లేదా మరే మూడో పక్షానికీ మీ విచారణను పంపము.",
    cookiesTitle: "కుకీలు మరియు అనలిటిక్స్",
    cookiesIntro:
      "Bhogaapuram.com స్థిరమైన, ఎక్కువగా చదవడానికి మాత్రమే ఉన్న వెబ్‌సైట్; అందువల్ల చాలా తక్కువ కుకీలను ఉపయోగిస్తుంది. ప్రకటన ప్రొఫైల్‌లు నిర్మించడానికి కుకీలను ఉపయోగించము; మిమ్మల్ని సైన్ ఇన్ చేసి ఉంచేందుకు లాగిన్ కూడా లేదు.",
    localeLabel: "భాషా ప్రాధాన్యత.",
    localeBodyStart: "మీరు సైట్‌ను తెలుగుకు మార్చితే, మీ ఎంపిక తదుపరి సందర్శనలోనూ ఉండేలా",
    localeBodyEnd:
      "అనే కుకీని ఒక సంవత్సరం పాటు నిల్వ చేస్తాం. English డిఫాల్ట్ భాష. మీరు ఎప్పుడైనా తిరిగి Englishకు మారవచ్చు.",
    essentialLabel: "అవసరమైన కుకీలు మరియు లోకల్ స్టోరేజ్",
    essentialBody: "లైట్ లేదా డార్క్ థీమ్ వంటి ఇంటర్‌ఫేస్ ప్రాధాన్యతలను గుర్తుంచుకోవడానికి ఉపయోగించవచ్చు.",
    analyticsCookiesLabel: "అనలిటిక్స్ కుకీలు లేదా గుర్తింపులు",
    analyticsCookiesBody:
      "సందర్శనలు, పేజీ వీక్షణలను సమగ్రంగా లెక్కించడానికి మా అనలిటిక్స్ ప్రొవైడర్ అమర్చవచ్చు.",
    embedsLabel: "మూడో పక్షం ఎంబెడ్‌లు.",
    embedsBody:
      "ఒక పేజీ వేరే చోట హోస్ట్ చేసిన మ్యాప్ లేదా వీడియో వంటి కంటెంట్‌ను ఎంబెడ్ చేస్తే, అది లోడ్ అయినప్పుడు ఆ ప్రొవైడర్ తన సొంత కుకీలను అమర్చవచ్చు.",
    blockCookies:
      "మీ బ్రౌజర్ సెట్టింగ్‌లలో ఎప్పుడైనా కుకీలను బ్లాక్ చేయవచ్చు లేదా తొలగించవచ్చు. వాటిని బ్లాక్ చేసినా ఈ సైట్‌లో ఏదైనా చదవడానికి ఆటంకం ఉండదు; గరిష్ఠంగా, మీరు ఎంచుకున్న థీమ్ వంటి ప్రాధాన్యత గుర్తుండదు.",
    sharingTitle: "మీ డేటాను ఇంకెవరు చూడగలరు",
    providers:
      "సైట్ పనిచేయడానికి కొద్దిమంది సేవా ప్రొవైడర్లు మా తరఫున డేటాను ప్రాసెస్ చేస్తారు: మా హోస్టింగ్ మరియు కంటెంట్ డెలివరీ ప్రొవైడర్, ఇమెయిల్ ప్రొవైడర్, అనలిటిక్స్ ప్రొవైడర్, మీరు సబ్‌స్క్రైబ్ అయితే న్యూస్‌లెటర్ డెలివరీ ప్రొవైడర్. మాకు వారి సేవ అందించడానికి మాత్రమే ఆ డేటాను ఉపయోగించడానికి వారికి అనుమతి ఉంది.",
    disclosureStart:
      "అదనంగా, చట్టపరంగా తప్పనిసరి అయినప్పుడు మాత్రమే — ఉదాహరణకు న్యాయస్థానం లేదా సమర్థ అధికార సంస్థ చెల్లుబాటు అయ్యే ఆదేశానికి స్పందించడానికి — లేదా సైట్ దుర్వినియోగాన్ని దర్యాప్తు చేయాల్సి వచ్చినప్పుడు సమాచారాన్ని వెల్లడిస్తాం. మేము స్వతంత్ర ప్రచురణకర్తలం; GMR, Airports Authority of India, పౌర విమానయాన మంత్రిత్వ శాఖ లేదా ఆంధ్రప్రదేశ్ ప్రభుత్వంతో అనుబంధం లేదు; పాఠకుల డేటాను వాటితో పంచుకోము. మేము ఎలా పనిచేస్తామో మా",
    aboutLink: "మా గురించి పేజీలో",
    outboundTitle: "బయటి లింకులు మరియు ఆమోదాలు",
    outboundIntro:
      "మా గైడ్‌లు ఎయిర్‌లైన్ వెబ్‌సైట్లు, హోటల్ మరియు హోమ్‌స్టే బుకింగ్ ప్లాట్‌ఫారమ్‌లు, ఆస్తి లిస్టింగ్‌లు, డెవలపర్ వెబ్‌సైట్లు, వార్తా ప్రచురణకర్తలకు లింక్ చేస్తాయి. ఆ లింకులు ఉపయోగకరంగా ఉండటం వల్ల ఇస్తాం; వాటికి మేము హామీ ఇస్తున్నందుకు కాదు.",
    noEndorsement: "బయటి లింక్ అనేది ఆమోదం, సిఫార్సు లేదా హామీ కాదు.",
    outboundBodyStart:
      "మూడో పక్ష సైట్లలోని ఆఫర్లు, ధరలు, లభ్యత, అనుమతులు లేదా ప్రకటనలను మేము నిర్ధారించము; మీరు Bhogaapuram.com నుంచి వెళ్లిన తర్వాత చేసే పనిపై మాకు ఎలాంటి సమాచారం అందదు. ఆస్తి విషయంలో ఇది మరింత ముఖ్యం: ఇక్కడ ప్రచురించిన భూమి, ప్లాట్ ధరలు అధికారిక రేట్లు కాకుండా మార్కెట్ అంచనాలు; ఏదైనా చెల్లించే ముందు అనుమతులు, టైటిళ్లు, ధరలను స్వతంత్రంగా నిర్ధారించాలి. మా",
    legalLink: "Bhogapuramలో ప్లాట్లు కొనడానికి చట్టపరమైన చెక్‌లిస్ట్",
    outboundBodyEnd: "ఏం తనిఖీ చేయాలో వివరిస్తుంది.",
    retentionTitle: "డేటాను ఎంతకాలం ఉంచుతాం",
    retentionIntro:
      "వ్యక్తిగత డేటాను సేకరించిన ఉద్దేశానికి ఉపయోగపడేంత కాలం మాత్రమే ఉంచి, తర్వాత తొలగిస్తాం.",
    dataHeader: "డేటా",
    periodHeader: "నిల్వ కాలం",
    retentionRows: [
      ["సంప్రదింపు ఫారం విచారణలు", "మా చివరి సమాధానం తర్వాత గరిష్ఠంగా 24 నెలలు; ఆపై తొలగిస్తాం"],
      ["న్యూస్‌లెటర్ సబ్‌స్క్రైబర్ ఇమెయిల్", "మీరు అన్‌సబ్‌స్క్రైబ్ చేసే వరకు; తర్వాతి జాబితా శుభ్రపరిచే సమయంలో తొలగిస్తాం"],
      ["సర్వర్ లాగ్‌లు", "మా హోస్టింగ్ ప్రొవైడర్ నిర్ణయించిన ప్రకారం సాధారణంగా 30 రోజులు"],
      ["సమగ్ర అనలిటిక్స్", "సమగ్ర రూపంలో గరిష్ఠంగా 26 నెలలు"],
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
    ],
    rightsLaw:
      "భారతదేశంలోని పాఠకులకు Digital Personal Data Protection Act, 2023 కింద ఈ హక్కులు ఉన్నాయి; United Kingdom, European Economic Area పాఠకులకు UK GDPR, EU GDPR కింద సమాన హక్కులు ఉన్నాయి. ప్రతి అభ్యర్థనకు 30 రోజుల్లో సమాధానం ఇస్తాం. మీ నుంచి రుసుము వసూలు చేయము; మీరు అడిగినందుకు సైట్ అనుభవాన్ని దిగజార్చము.",
    securityTitle: "సమాచారాన్ని ఎలా రక్షిస్తాం",
    securityBody:
      "సైట్ HTTPS ద్వారా అందుతుంది; విచారణ, సబ్‌స్క్రైబర్ డేటాను మీకు సమాధానం ఇవ్వాల్సినవారికి మాత్రమే అందుబాటులో ఉంచుతాం. Bhogaapuram.com వద్ద ఖాతాలు, పాస్‌వర్డ్‌లు, చెల్లింపు డేటా లేనందున రిస్క్‌లో ఉండే సమాచార పరిమాణాన్ని ఉద్దేశపూర్వకంగా తక్కువగా ఉంచాం. అయినప్పటికీ, ఇంటర్నెట్ ద్వారా ఏ ప్రసారం పూర్తిగా సురక్షితం కాదు; సాధారణ ఇమెయిల్‌లో పంపడానికి మీకు సౌకర్యంగా లేని దేనినీ ఈ సైట్ ద్వారా పంపవద్దు.",
    childrenTitle: "పిల్లల గోప్యత",
    childrenStart:
      "Bhogaapuram.com ప్రయాణం, ఆస్తి, వ్యాపార నిర్ణయాలు ప్లాన్ చేసే పెద్దల కోసం రాసింది; పిల్లల కోసం కాదు. 18 ఏళ్లలోపు వారి వ్యక్తిగత డేటాను ఉద్దేశపూర్వకంగా సేకరించము. ఒక పిల్లవాడు సంప్రదింపు ఫారం లేదా న్యూస్‌లెటర్ ద్వారా వ్యక్తిగత డేటా పంపారని మీరు భావిస్తే, ఈ చిరునామాకు రాయండి:",
    childrenEnd: "మేము దాన్ని తొలగిస్తాం.",
    changesTitle: "ఈ విధానంలో మార్పులు",
    changesBody:
      "సైట్ మారినప్పుడు — ఉదాహరణకు కొత్త అనలిటిక్స్ సాధనం లేదా సంప్రదించడానికి కొత్త మార్గం చేర్చితే — ఈ విధానాన్ని నవీకరిస్తాం. ఈ పేజీ పైభాగంలోని తేదీ చివరిసారి ఎప్పుడు సవరించామో ఎల్లప్పుడూ చూపుతుంది; ప్రస్తుత సంచికే వర్తిస్తుంది. మీరు ఇప్పటికే పంపిన సమాచారాన్ని మేము నిర్వహించే విధానంపై మార్పు గణనీయమైన ప్రభావం చూపితే, వచనాన్ని నిశ్శబ్దంగా మార్చకుండా స్పష్టంగా తెలియజేస్తాం.",
    policyUpdated: "ఈ విధానాన్ని చివరిసారిగా నవీకరించిన తేదీ",
    contactTitle: "మీ డేటా గురించి మమ్మల్ని సంప్రదించడం",
    dataRequestStart:
      "గోప్యతా ప్రశ్న, డేటా యాక్సెస్ అభ్యర్థన, సవరణ లేదా తొలగింపు అభ్యర్థన కోసం ఈ చిరునామాకు రాయండి:",
    dataRequestMiddle: "లేదా",
    dataRequestEnd:
      "ఉపయోగించండి. సరైన రికార్డును కనుగొనేందుకు మీరు ఏం కోరుతున్నారో, మొదట ఉపయోగించిన ఇమెయిల్ చిరునామా ఏమిటో చెప్పండి.",
    contentQuestionStart:
      "మీ ప్రశ్న డేటా గురించి కాకుండా సైట్ కంటెంట్ గురించి అయితే — తప్పుగా కనిపించే వాస్తవం, మారిన ధర, మారిన విమాన వివరాలు — ఇదే చిరునామా ఉపయోగించవచ్చు; అలాగే",
    faqLink: "Bhogapuram మరియు ASR విమానాశ్రయ FAQ",
    contentQuestionEnd: "లో ఇప్పటికే సమాధానం ఉండవచ్చు.",
  },
};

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
        {/* minmax(0,1fr) on the single-column layout too: an `auto` track is
            sized by its widest content and will happily overflow the viewport. */}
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
                {page.quickAnswer} {siteConfig.email}.
              </p>
            </QuickAnswer>

            <p className="text-sm font-medium text-muted-foreground">
              {dict.common.lastUpdated}:{" "}
              <time dateTime="2026-07-31">{copy.lastUpdated}</time>
            </p>

            <div className="article">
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
              <p>{body.blockCookies}</p>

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
                {body.childrenStart} {siteConfig.email} {body.childrenEnd}
              </p>

              <h2 id="changes">{body.changesTitle}</h2>
              <p>{body.changesBody}</p>
              <p>
                {body.policyUpdated} <strong>{copy.lastUpdated}</strong>.
              </p>

              <h2 id="contact">{body.contactTitle}</h2>
              <p>
                {body.dataRequestStart}{" "}
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>{" "}
                {body.dataRequestMiddle} <Link href="/contact">{body.contactLink}</Link>
                {body.dataRequestEnd}
              </p>
              <p>
                {body.contentQuestionStart} <Link href="/faq">{body.faqLink}</Link>{" "}
                {body.contentQuestionEnd}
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
