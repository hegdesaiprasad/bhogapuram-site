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

import type { EnquiryType } from "@/lib/contact-form";
import { ContactForm } from "@/components/contact-form";
import { CtaBand, QuickAnswer, Section, SectionHeading } from "@/components/content-blocks";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import {
  FacebookIcon,
  InstagramIcon,
  WhatsappIcon,
  XIcon,
  YoutubeIcon,
} from "@/components/social-icons";
import { WhatsAppLink } from "@/components/whatsapp-link";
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
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { pickCopy } from "@/lib/i18n/pick";
import { keywordsFor, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Contact Bhogaapuram: Listings, Hotels & Advertising",
  description:
    "Contact Bhogaapuram.com to list a property or hotel near ASR International Airport, advertise to travellers and buyers, send news tips, or suggest corrections.",
  path: "/contact",
  keywords: keywordsFor("local", "stay", "realEstate"),
  absoluteTitle: true,
});

const proseLink =
  "font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary";

const enCopy = {
  responseTimes: [
    { label: "Corrections and news tips", value: "Same or next working day" },
    { label: "General enquiries", value: "Within 2 working days" },
    { label: "Property and hotel listings", value: "3–5 working days" },
    { label: "Advertising and partnerships", value: "Within 3 working days" },
  ],
  listingOptions: [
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
  ],
  socials: [
    { label: "Facebook", href: siteConfig.socials.facebook, Icon: FacebookIcon },
    { label: "X (Twitter)", href: siteConfig.socials.twitter, Icon: XIcon },
    { label: "Instagram", href: siteConfig.socials.instagram, Icon: InstagramIcon },
    { label: "YouTube", href: siteConfig.socials.youtube, Icon: YoutubeIcon },
  ],
  page: {
    crumb: "Contact",
    eyebrow: "Get in touch",
    title: "Contact Bhogaapuram.com",
    description:
      "Ask a question, send a correction or a news tip, or enquire about listing your property, hotel or business alongside our Bhogapuram and ASR International Airport coverage.",
    badges: ["Listings", "Advertising", "News tips", "Corrections"],
    quickQuestion: "How do I contact Bhogaapuram.com?",
    quickStart: "Write to",
    quickEnd:
      "or use the form on this page. We cover Bhogapuram, Alluri Sitarama Raju International Airport and the wider North Andhra region — Visakhapatnam, Vizianagaram and Srikakulam districts. General enquiries are answered within two working days; property and hotel listing enquiries take three to five working days because we check the details first.",
    formTitle: "Send us a message",
    formDescription:
      "One form for everything: questions, corrections, news tips, listings and advertising. Choose the enquiry type so it reaches the right desk.",
    privacyStart:
      "We use what you send only to answer you. Nothing is sold or passed to agents — see the",
    privacyLink: "privacy policy",
    privacyEnd: "for how enquiries are stored and how long we keep them.",
    detailsTitle: "Contact details",
    detailsDescription: "Email us, call, or message on WhatsApp for listing and advertising enquiries.",
    email: "Email",
    phone: "Phone",
    whatsapp: "WhatsApp",
    serviceArea: "Service area",
    serviceAreaBody:
      "Bhogapuram and Vizianagaram district, Visakhapatnam and Srikakulam — the three districts of North Andhra, plus the airport corridor along NH-16.",
    responseTitle: "When will you hear back?",
    followTitle: "Follow Bhogaapuram.com",
    followDescription:
      "Airport milestones, flight changes and land-price movements as they happen.",
    propertyAlertTitle: "Before you write about a property",
    propertyAlertStart:
      "Bhogaapuram.com is not a broker and does not sell, value or hold property. We do not pass your details to agents. Prices published on the",
    realEstateLink: "real-estate pages",
    propertyAlertMiddle: "are market estimates, so verify them independently and read our",
    legalLink: "legal checklist",
    propertyAlertEnd: "before you pay any advance.",
    listingsEyebrow: "Listings & advertising",
    listingsTitle: "Can I list my property, hotel or business here?",
    listingsDescription:
      "Yes. Bhogaapuram.com reaches people at the exact moment they are planning a trip through Alluri Sitarama Raju International Airport or weighing a plot along the airport corridor. Here is what we take, and what we need from you.",
    willNotTitle: "What we will not do",
    willNotStart:
      "We do not sell editorial coverage. A listing or an advertisement never buys a favourable write-up, a place in a ranking, or the removal of a caveat about approvals, prices or risk. Anything paid for is marked as such. We also decline listings for layouts that cannot show a VMRDA approval, and projects sold as developments that cannot show a RERA registration — not because we are certifying anyone, but because readers rely on these pages to make expensive decisions. Our full position is set out on the",
    aboutLink: "about page",
    ctaTitle: "Looking for an answer rather than a reply?",
    ctaDescription:
      "Forty of the most common questions about Bhogapuram, the airport, flights, hotels and land prices are already answered on the FAQ page.",
    ctaPrimary: "Read the FAQ",
    ctaSecondary: "Airport guide",
  },
};

const teCopy: typeof enCopy = {
  responseTimes: [
    { label: "సవరణలు మరియు వార్తా సూచనలు", value: "అదే లేదా తదుపరి పని దినం" },
    { label: "సాధారణ విచారణలు", value: "2 పని దినాల్లో" },
    { label: "ఆస్తి మరియు హోటల్ లిస్టింగ్‌లు", value: "3–5 పని దినాలు" },
    { label: "ప్రకటనలు మరియు భాగస్వామ్యాలు", value: "3 పని దినాల్లో" },
  ],
  listingOptions: [
    {
      icon: TrendingUpIcon,
      title: "ఆస్తి యజమానులు, డెవలపర్లు మరియు ఏజెంట్లు",
      description:
        "Bhogapuram, Denkada, Natavalasa, Nellimarla, Tagarapuvalasa, Anandapuram కారిడార్లలోని ప్లాట్లు, లేఅవుట్లు, ఫ్లాట్లు, విల్లాలు. ప్రాంతం, VMRDA లేఅవుట్ అనుమతి, వర్తించే చోట RERA రిజిస్ట్రేషన్ నంబర్, ప్రస్తుత చదరపు గజం లేదా చదరపు అడుగు రేట్లు, ఫోటోలు పంపండి. వివరాలు సరిగా ఉన్న ప్రాజెక్టులను మా రియల్ ఎస్టేట్ కవరేజ్ కోసం పరిశీలిస్తాం.",
      href: "/real-estate",
      hrefLabel: "రియల్ ఎస్టేట్ విభాగం చూడండి",
    },
    {
      icon: BedDoubleIcon,
      title: "హోటళ్లు, హోమ్‌స్టేలు మరియు రిసార్ట్‌లు",
      description:
        "17 ఆగస్టు 2026 నుంచి Alluri Sitarama Raju International Airportకు వచ్చే ప్రయాణికులకు బస అవసరం; Bhogapuramలోనే గదుల లభ్యత చాలా తక్కువ. మీరు Bhimli, Rushikonda, Vizianagaram పట్టణం, Tagarapuvalasa లేదా NH-16 వెంబడి వసతి నడుపుతున్నట్లయితే, టెర్మినల్ నుంచి డ్రైవ్ సమయం, గది రకాలు, విమానాశ్రయ బదిలీ సదుపాయం ఉందో లేదో, బుకింగ్ లింకులు పంపండి.",
      href: "/hotels",
      hrefLabel: "హోటళ్ల విభాగం చూడండి",
    },
    {
      icon: MegaphoneIcon,
      title: "స్థానిక వ్యాపారాలు మరియు ప్రకటనదారులు",
      description:
        "టాక్సీ మరియు బదిలీ ఆపరేటర్లు, ట్రావెల్ ఏజెంట్లు, రెస్టారెంట్లు, బ్యాంకులు, ప్యాకర్స్ అండ్ మూవర్స్, నిర్మాణ సరఫరాదారులు ఇక్కడ అత్యంత నిర్దిష్టమైన పాఠకులను చేరుకుంటారు: Bhogapuram ద్వారా ప్రయాణం ప్లాన్ చేసేవారు లేదా దాని దగ్గర భూమి కొనేవారు. మీరు ఏం విక్రయిస్తారో, మీ కస్టమర్లు ఏ పేజీలు చదువుతారో చెప్పండి; సరిపోతుందో లేదో నిజాయితీగా చెబుతాం.",
      href: "/blog",
      hrefLabel: "గైడ్‌లు చూడండి",
    },
  ],
  socials: [
    { label: "Facebook", href: siteConfig.socials.facebook, Icon: FacebookIcon },
    { label: "X (Twitter)", href: siteConfig.socials.twitter, Icon: XIcon },
    { label: "Instagram", href: siteConfig.socials.instagram, Icon: InstagramIcon },
    { label: "YouTube", href: siteConfig.socials.youtube, Icon: YoutubeIcon },
  ],
  page: {
    crumb: "సంప్రదించండి",
    eyebrow: "మాతో మాట్లాడండి",
    title: "Bhogaapuram.comను సంప్రదించండి",
    description:
      "ప్రశ్న అడగండి, సవరణ లేదా వార్తా సూచన పంపండి, లేదా Bhogapuram మరియు ASR అంతర్జాతీయ విమానాశ్రయ కవరేజ్ పక్కన మీ ఆస్తి, హోటల్ లేదా వ్యాపారాన్ని జాబితా చేయడం గురించి తెలుసుకోండి.",
    badges: ["లిస్టింగ్‌లు", "ప్రకటనలు", "వార్తా సూచనలు", "సవరణలు"],
    quickQuestion: "Bhogaapuram.comను ఎలా సంప్రదించాలి?",
    quickStart: "ఈ చిరునామాకు రాయండి:",
    quickEnd:
      "లేదా ఈ పేజీలోని ఫారాన్ని ఉపయోగించండి. మేము Bhogapuram, Alluri Sitarama Raju International Airport, విస్తృత ఉత్తరాంధ్ర ప్రాంతం — Visakhapatnam, Vizianagaram, Srikakulam జిల్లాలు — గురించి కవర్ చేస్తాం. సాధారణ విచారణలకు రెండు పని దినాల్లో సమాధానం ఇస్తాం; వివరాలను ముందుగా తనిఖీ చేయడం వల్ల ఆస్తి, హోటల్ లిస్టింగ్ విచారణలకు మూడు నుంచి ఐదు పని దినాలు పడతాయి.",
    formTitle: "మాకు సందేశం పంపండి",
    formDescription:
      "ప్రశ్నలు, సవరణలు, వార్తా సూచనలు, లిస్టింగ్‌లు, ప్రకటనలు — అన్నింటికీ ఒకే ఫారం. సందేశం సరైన విభాగానికి చేరేందుకు విచారణ రకాన్ని ఎంచుకోండి.",
    privacyStart:
      "మీరు పంపిన సమాచారాన్ని మీకు సమాధానం ఇవ్వడానికి మాత్రమే ఉపయోగిస్తాం. దేనినీ విక్రయించము లేదా ఏజెంట్లకు పంపము — విచారణలు ఎలా నిల్వ చేస్తాం, ఎంతకాలం ఉంచుతామో మా",
    privacyLink: "గోప్యతా విధానంలో",
    privacyEnd: "చూడండి.",
    detailsTitle: "సంప్రదింపు వివరాలు",
    detailsDescription: "లిస్టింగ్, ప్రకటన విచారణల కోసం ఇమెయిల్, కాల్ లేదా వాట్సాప్.",
    email: "ఇమెయిల్",
    phone: "ఫోన్",
    whatsapp: "వాట్సాప్",
    serviceArea: "సేవా ప్రాంతం",
    serviceAreaBody:
      "Bhogapuram మరియు Vizianagaram జిల్లా, Visakhapatnam, Srikakulam — ఉత్తరాంధ్రలోని మూడు జిల్లాలు, అలాగే NH-16 వెంబడి విమానాశ్రయ కారిడార్.",
    responseTitle: "మా సమాధానం ఎప్పుడు వస్తుంది?",
    followTitle: "Bhogaapuram.comను అనుసరించండి",
    followDescription:
      "విమానాశ్రయ మైలురాళ్లు, విమాన మార్పులు, భూమి ధరల కదలికలు జరిగినప్పుడే తెలుసుకోండి.",
    propertyAlertTitle: "ఆస్తి గురించి రాసే ముందు",
    propertyAlertStart:
      "Bhogaapuram.com బ్రోకర్ కాదు; ఆస్తిని విక్రయించదు, విలువ కట్టదు, కలిగి ఉండదు. మీ వివరాలను ఏజెంట్లకు పంపము.",
    realEstateLink: "రియల్ ఎస్టేట్ పేజీల్లోని",
    propertyAlertMiddle: "ధరలు మార్కెట్ అంచనాలు మాత్రమే; వాటిని స్వతంత్రంగా నిర్ధారించి, ఏ అడ్వాన్స్ చెల్లించే ముందూ మా",
    legalLink: "చట్టపరమైన చెక్‌లిస్ట్",
    propertyAlertEnd: "చదవండి.",
    listingsEyebrow: "లిస్టింగ్‌లు & ప్రకటనలు",
    listingsTitle: "నా ఆస్తి, హోటల్ లేదా వ్యాపారాన్ని ఇక్కడ జాబితా చేయవచ్చా?",
    listingsDescription:
      "అవును. Alluri Sitarama Raju International Airport ద్వారా ప్రయాణాన్ని ప్లాన్ చేస్తున్నప్పుడు లేదా విమానాశ్రయ కారిడార్‌లో ప్లాట్ కొనాలా అని ఆలోచిస్తున్నప్పుడే Bhogaapuram.com ప్రజలను చేరుకుంటుంది. మేము ఏవి స్వీకరిస్తామో, మీ నుంచి ఏం కావాలో ఇక్కడ ఉంది.",
    willNotTitle: "మేము చేయనివి",
    willNotStart:
      "సంపాదకీయ కవరేజ్‌ను మేము విక్రయించము. లిస్టింగ్ లేదా ప్రకటన వల్ల అనుకూల కథనం, ర్యాంకింగ్‌లో స్థానం, అనుమతులు, ధరలు లేదా రిస్క్‌లపై హెచ్చరిక తొలగింపు లభించవు. చెల్లింపు ఉన్న ప్రతిదాన్నీ అలాగే గుర్తిస్తాం. VMRDA అనుమతి చూపలేని లేఅవుట్ల లిస్టింగ్‌లను, అభివృద్ధి ప్రాజెక్టులుగా విక్రయిస్తూ RERA రిజిస్ట్రేషన్ చూపలేని వాటిని కూడా తిరస్కరిస్తాం — మేము ఎవరినైనా ధృవీకరిస్తున్నందుకు కాదు; ఖరీదైన నిర్ణయాలకు పాఠకులు ఈ పేజీలపై ఆధారపడతారు కాబట్టి. మా పూర్తి వైఖరి",
    aboutLink: "మా గురించి పేజీలో",
    ctaTitle: "సమాధానం కోసం చూస్తున్నారా?",
    ctaDescription:
      "Bhogapuram, విమానాశ్రయం, విమానాలు, హోటళ్లు, భూమి ధరలపై అత్యంత సాధారణమైన నలభై ప్రశ్నలకు FAQ పేజీలో ఇప్పటికే సమాధానాలున్నాయి.",
    ctaPrimary: "FAQ చదవండి",
    ctaSecondary: "విమానాశ్రయ గైడ్",
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; source?: string }>;
}) {
  const params = await searchParams;
  const allowedTypes: EnquiryType[] = [
    "property",
    "hotel",
    "advertising",
    "news-tip",
    "general",
  ];
  const defaultEnquiryType = allowedTypes.includes(params.type as EnquiryType)
    ? (params.type as EnquiryType)
    : "general";
  const source = params.source?.startsWith("/") ? params.source : "/contact";
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const copy = pickCopy(locale, enCopy, teCopy);
  const { page } = copy;
  const crumbs = [
    { name: dict.common.home, href: "/" },
    { name: page.crumb, href: "/contact" },
  ];

  return (
    <>
      <PageHeader
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        crumbs={crumbs}
        badges={page.badges}
      />

      <Section>
        <div className="container-page flex flex-col gap-10">
          <QuickAnswer question={page.quickQuestion} label={dict.common.quickAnswer}>
            <p>
              {page.quickStart} <strong>{siteConfig.email}</strong>,{" "}
              <a href={`tel:${siteConfig.phoneE164}`} className={proseLink}>
                <strong>{siteConfig.phone}</strong>
              </a>{" "}
              (
              <WhatsAppLink
                aria-label={`${dict.header.whatsappAria} ${siteConfig.phone}`}
                className={proseLink}
              >
                {page.whatsapp}
              </WhatsAppLink>
              ) {page.quickEnd}
            </p>
          </QuickAnswer>

          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <h2 className="text-2xl font-bold sm:text-3xl">{page.formTitle}</h2>
                <p className="text-muted-foreground">{page.formDescription}</p>
              </div>
              <ContactForm defaultEnquiryType={defaultEnquiryType} source={source} />
              <p className="text-sm text-muted-foreground">
                {page.privacyStart}{" "}
                <Link href="/privacy" className={proseLink}>
                  {page.privacyLink}
                </Link>{" "}
                {page.privacyEnd}
              </p>
            </div>

            <aside className="flex flex-col gap-5">
              <Card>
                <CardHeader className="flex flex-col gap-1">
                  <CardTitle className="text-base">{page.detailsTitle}</CardTitle>
                  <CardDescription>{page.detailsDescription}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <MailIcon className="size-4" />
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium text-foreground">{page.email}</span>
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
                      <span className="text-sm font-medium text-foreground">{page.phone}</span>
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
                      <WhatsappIcon className="size-4" />
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium text-foreground">{page.whatsapp}</span>
                      <WhatsAppLink
                        aria-label={`${dict.header.whatsappAria} ${siteConfig.phone}`}
                        className={cn("text-sm", proseLink)}
                      >
                        {siteConfig.phone}
                      </WhatsAppLink>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <MapPinnedIcon className="size-4" />
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium text-foreground">{page.serviceArea}</span>
                      <span className="text-sm text-muted-foreground">{page.serviceAreaBody}</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <ClockIcon className="size-4" />
                    </span>
                    <div className="flex w-full flex-col gap-2">
                      <span className="text-sm font-medium text-foreground">
                        {page.responseTitle}
                      </span>
                      <dl className="flex flex-col gap-1.5">
                        {copy.responseTimes.map((item) => (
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
                  <CardTitle className="text-base">{page.followTitle}</CardTitle>
                  <CardDescription>{page.followDescription}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {copy.socials.map(({ label, href, Icon }) => (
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
                <AlertTitle>{page.propertyAlertTitle}</AlertTitle>
                <AlertDescription>
                  <p>
                    {page.propertyAlertStart}{" "}
                    <Link href="/real-estate">{page.realEstateLink}</Link>{" "}
                    {page.propertyAlertMiddle}{" "}
                    <Link href="/blog/buying-plots-in-bhogapuram-legal-checklist">
                      {page.legalLink}
                    </Link>{" "}
                    {page.propertyAlertEnd}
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
            eyebrow={page.listingsEyebrow}
            title={page.listingsTitle}
            description={page.listingsDescription}
          />

          <div className="grid gap-5 lg:grid-cols-3">
            {copy.listingOptions.map((option) => {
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
            <h3 className="font-heading text-lg font-bold">{page.willNotTitle}</h3>
            <p className="leading-relaxed text-foreground/85">
              {page.willNotStart}{" "}
              <Link href="/about" className={proseLink}>
                {page.aboutLink}
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="container-page">
          <CtaBand
            title={page.ctaTitle}
            description={page.ctaDescription}
            primary={{ label: page.ctaPrimary, href: "/faq" }}
            secondary={{ label: page.ctaSecondary, href: "/airport" }}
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
              "Contact Bhogaapuram.com to list a property or hotel near ASR International Airport, advertise to travellers and buyers, send news tips, or suggest corrections.",
            inLanguage: locale === "te" ? "te-IN" : "en-IN",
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
