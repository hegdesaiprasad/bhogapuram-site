import Link from "next/link";

import { BrandMark } from "@/components/brand-mark";
import {
  FacebookIcon,
  InstagramIcon,
  XIcon,
  YoutubeIcon,
} from "@/components/social-icons";
import { NewsletterForm } from "@/components/newsletter-form";
import { Separator } from "@/components/ui/separator";
import { footerNav, siteConfig } from "@/lib/site";

/**
 * High-intent long-tail queries, surfaced as crawlable internal links.
 * This is deliberate: it gives Google an anchor-text map of the whole site.
 */
const popularSearches: { label: string; href: string }[] = [
  { label: "Bhogapuram airport opening date", href: "/airport" },
  { label: "Bhogapuram airport flights", href: "/blog/bhogapuram-airport-flights-vtz-code-shift" },
  { label: "Hotels near Bhogapuram airport", href: "/hotels" },
  { label: "OYO near Bhogapuram airport", href: "/hotels" },
  { label: "Airbnb near Bhogapuram", href: "/hotels" },
  { label: "Bhogapuram land price per square yard", href: "/blog/bhogapuram-land-plot-prices-investment-guide" },
  { label: "Plots for sale in Bhogapuram", href: "/real-estate" },
  { label: "Real estate in Bhogapuram", href: "/real-estate" },
  { label: "Visakhapatnam to Bhogapuram airport distance", href: "/blog/how-to-reach-bhogapuram-airport-from-visakhapatnam" },
  { label: "Tourist places near Bhogapuram", href: "/tourist-places" },
  { label: "Bhogapuram surroundings", href: "/tourist-places" },
  { label: "VTZ airport code", href: "/blog/bhogapuram-airport-flights-vtz-code-shift" },
  { label: "GMR Bhogapuram airport", href: "/airport" },
  { label: "Alluri Sitarama Raju airport", href: "/blog/who-was-alluri-sitarama-raju" },
  { label: "Bhogapuram jobs", href: "/blog/bhogapuram-aerotropolis-jobs-economic-impact" },
];

const socials = [
  { href: siteConfig.socials.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: siteConfig.socials.twitter, label: "X (Twitter)", Icon: XIcon },
  { href: siteConfig.socials.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: siteConfig.socials.youtube, label: "YouTube", Icon: YoutubeIcon },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-ink text-ink-foreground">
      <div className="container-page py-14">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_repeat(4,1fr)]">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2.5">
              <BrandMark />
              <span className="font-heading text-lg font-extrabold tracking-tight">
                Bhogapuram<span className="text-gold">.com</span>
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-ink-foreground/70">
              The independent guide to Bhogapuram, Andhra Pradesh — airport news,
              real estate and land prices, hotels and stays, and the best places
              to visit across North Andhra.
            </p>
            <div className="flex flex-col gap-2">
              <p className="text-xs font-semibold tracking-widest text-gold uppercase">
                Get Bhogapuram updates
              </p>
              <NewsletterForm />
            </div>
            <div className="flex gap-2">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="grid size-9 place-items-center rounded-lg bg-white/8 text-ink-foreground/80 transition-colors hover:bg-gold hover:text-gold-foreground"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {footerNav.map((column) => (
            <nav key={column.title} aria-label={column.title} className="flex flex-col gap-3">
              <h2 className="font-heading text-sm font-bold tracking-wide">{column.title}</h2>
              <ul className="flex flex-col gap-2">
                {column.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-ink-foreground/65 transition-colors hover:text-gold"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <Separator className="my-10 bg-white/10" />

        <section aria-labelledby="popular-searches" className="flex flex-col gap-3">
          <h2
            id="popular-searches"
            className="text-xs font-semibold tracking-widest text-gold uppercase"
          >
            Popular searches
          </h2>
          <ul className="flex flex-wrap gap-2">
            {popularSearches.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="inline-block rounded-full border border-white/12 px-3 py-1.5 text-xs text-ink-foreground/70 transition-colors hover:border-gold/60 hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <Separator className="my-10 bg-white/10" />

        <div className="flex flex-col gap-4 text-xs text-ink-foreground/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Independent information
            portal — not affiliated with GMR, AAI or any government body.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/about" className="hover:text-gold">About</Link>
            <Link href="/contact" className="hover:text-gold">Contact</Link>
            <Link href="/privacy" className="hover:text-gold">Privacy</Link>
            <Link href="/sitemap.xml" className="hover:text-gold">Sitemap</Link>
            <Link href="/feed.xml" className="hover:text-gold">RSS</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
