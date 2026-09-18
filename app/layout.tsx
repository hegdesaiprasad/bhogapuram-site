import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Noto_Sans_Telugu, Plus_Jakarta_Sans } from "next/font/google";

import { AdSenseScript } from "@/components/ads/adsense-script";
import { JsonLd } from "@/components/json-ld";
import {
  MotionProvider,
  motionBootstrapScript,
} from "@/components/motion/motion-provider";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Toaster } from "@/components/ui/sonner";
import { LocaleProvider } from "@/lib/i18n/context";
import { htmlLang } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import {
  airportSchema,
  graph,
  organizationSchema,
  websiteSchema,
} from "@/lib/seo";
import { allKeywords, siteConfig } from "@/lib/site";

import "./globals.css";

const sans = Inter({
  variable: "--font-sans-latin",
  subsets: ["latin"],
  display: "swap",
});

const heading = Plus_Jakarta_Sans({
  variable: "--font-heading-latin",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const telugu = Noto_Sans_Telugu({
  variable: "--font-telugu",
  subsets: ["telugu"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: allKeywords,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.publisher,
  category: "travel",
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": "/feed.xml",
      "text/plain": "/llms.txt",
    },
  },
  robots: {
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
  verification: {
    ...(siteConfig.googleSiteVerification
      ? { google: siteConfig.googleSiteVerification }
      : {}),
    other: {
      ...(siteConfig.bingSiteVerification
        ? { "msvalidate.01": siteConfig.bingSiteVerification }
        : {}),
      // AdSense matches this against the ads.txt publisher ID during site review.
      ...(siteConfig.adsensePublisherId
        ? { "google-adsense-account": `ca-${siteConfig.adsensePublisherId}` }
        : {}),
    },
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    url: siteConfig.url,
  },
  twitter: {
    card: "summary_large_image",
    site: siteConfig.twitter,
  },
  formatDetection: { telephone: true, address: true },
  referrer: "origin-when-cross-origin",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1526" },
  ],
  colorScheme: "light",
  viewportFit: "cover",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();
  const dictionary = await getDictionary(locale);
  const lang = htmlLang(locale);

  return (
    <html
      lang={lang}
      className={`${sans.variable} ${heading.variable} ${telugu.variable} ${mono.variable} h-full antialiased`}
      // The motion bootstrap script may add `.motion` before hydration based on
      // prefers-reduced-motion. That intentional class delta must not warn.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBootstrapScript }} />
        <AdSenseScript />
      </head>
      <body className="flex min-h-full flex-col">
        <LocaleProvider locale={locale} dictionary={dictionary}>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-100 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
          >
            {dictionary.skipToContent}
          </a>
          <SiteHeader />
          <main id="main" className="flex flex-1 flex-col">
            {children}
          </main>
          <SiteFooter />
          <MobileCtaBar />
          <MotionProvider />
          <Toaster />
          <JsonLd
            data={graph(
              organizationSchema(),
              { ...websiteSchema(), inLanguage: lang },
              airportSchema(),
            )}
          />
        </LocaleProvider>
      </body>
    </html>
  );
}
