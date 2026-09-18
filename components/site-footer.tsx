import Link from "next/link";
import { MailIcon, PhoneIcon } from "lucide-react";

import { BrandWordmark } from "@/components/brand-mark";
import { LanguageSwitcher } from "@/components/language-switcher";
import {
  FacebookIcon,
  InstagramIcon,
  WhatsappIcon,
  XIcon,
  YoutubeIcon,
} from "@/components/social-icons";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { NewsletterForm } from "@/components/newsletter-form";
import { Separator } from "@/components/ui/separator";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getFooterNav } from "@/lib/i18n/nav";
import { getLocale } from "@/lib/i18n/get-locale";
import { siteConfig } from "@/lib/site";

const socials = [
  { href: siteConfig.socials.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: siteConfig.socials.twitter, label: "X (Twitter)", Icon: XIcon },
  { href: siteConfig.socials.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: siteConfig.socials.youtube, label: "YouTube", Icon: YoutubeIcon },
];

export async function SiteFooter() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const footerNav = getFooterNav(dict);

  return (
    <footer className="mt-auto bg-ink text-ink-foreground">
      <div className="container-page py-14">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_repeat(4,1fr)]">
          <div className="flex flex-col gap-5">
            <Link href="/" aria-label={dict.header.homeAria} className="w-fit">
              <BrandWordmark variant="footer" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-ink-foreground/70">
              {dict.footer.blurb}
            </p>
            <div className="flex flex-col gap-2 text-sm">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex w-fit items-center gap-2 text-ink-foreground/75 transition-colors hover:text-gold"
              >
                <MailIcon className="size-4 text-gold" />
                {siteConfig.email}
              </a>
              <a
                href={`tel:${siteConfig.phoneE164}`}
                className="inline-flex w-fit items-center gap-2 text-ink-foreground/75 transition-colors hover:text-gold"
              >
                <PhoneIcon className="size-4 text-gold" />
                {siteConfig.phone}
              </a>
              <WhatsAppLink
                aria-label={`${dict.header.whatsappAria} ${siteConfig.phone}`}
                className="inline-flex w-fit items-center gap-2 text-ink-foreground/75 transition-colors hover:text-gold"
              >
                <WhatsappIcon className="size-4 text-gold" />
                {dict.header.whatsapp} · {siteConfig.phone}
              </WhatsAppLink>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-xs font-semibold tracking-widest text-gold uppercase">
                {dict.footer.getUpdates}
              </p>
              <NewsletterForm />
            </div>
            <div className="flex flex-wrap items-center gap-3">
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
              <LanguageSwitcher locale={locale} tone="dark" />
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
            {dict.footer.popularSearches}
          </h2>
          <ul className="flex flex-wrap gap-2">
            {dict.footer.searches.map((item) => (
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
            © {new Date().getFullYear()} {siteConfig.name}. {dict.footer.copyright}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/about" className="hover:text-gold">
              {dict.common.about}
            </Link>
            <Link href="/contact?type=general&source=%2Ffooter" className="hover:text-gold">
              {dict.common.contact}
            </Link>
            <Link
              href="/contact?type=advertising&source=%2Ffooter"
              className="hover:text-gold"
            >
              {dict.footer.advertise}
            </Link>
            <Link href="/privacy" className="hover:text-gold">
              {dict.common.privacy}
            </Link>
            <Link href="/sitemap.xml" className="hover:text-gold">
              {dict.common.sitemap}
            </Link>
            <Link href="/feed.xml" className="hover:text-gold">
              {dict.common.rss}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
