import Link from "next/link";
import { ArrowUpRightIcon, PhoneIcon, PlaneIcon } from "lucide-react";

import { BrandWordmark } from "@/components/brand-mark";
import { LanguageSwitcher } from "@/components/language-switcher";
import { MobileNav } from "@/components/mobile-nav";
import { WhatsappIcon } from "@/components/social-icons";
import { buttonVariants } from "@/components/ui/button";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { getMainNav } from "@/lib/i18n/nav";
import { airport, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export async function SiteHeader() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const nav = getMainNav(dict);

  return (
    <>
      <div className="bg-ink text-ink-foreground">
        <div className="container-page flex h-9 items-center justify-center gap-2 text-center text-[0.78rem] sm:text-xs">
          <PlaneIcon className="hidden size-3.5 shrink-0 text-gold sm:block" strokeWidth={1.75} />
          <p className="truncate">
            <span className="font-semibold text-gold">{dict.header.nowOpen}</span>{" "}
            {airport.shortName} ({airport.iata}) — {dict.header.flightsFrom}{" "}
            {airport.commercialOpsLabel}.{" "}
            <Link
              href="/airport"
              className="inline-flex items-center gap-0.5 font-medium underline underline-offset-2 hover:text-gold"
            >
              {dict.header.fullGuide}
              <ArrowUpRightIcon className="size-3" aria-hidden />
            </Link>
          </p>
        </div>
      </div>

      <header
        data-site-header
        className="site-header sticky top-0 z-50 border-b border-transparent bg-background/78 backdrop-blur-xl data-[scrolled]:border-border data-[scrolled]:bg-background/95 data-[scrolled]:shadow-[0_10px_40px_-24px_oklch(0.22_0.05_255/0.45)]"
      >
        <div className="container-page flex h-[4.75rem] items-center justify-between gap-3 sm:h-[5.5rem] lg:h-[6rem]">
          <Link
            href="/"
            aria-label={dict.header.homeAria}
            className="group min-w-0 shrink transition-transform hover:scale-[1.015]"
          >
            <BrandWordmark variant="header" priority />
          </Link>

          <nav className="hidden items-center gap-0.5 xl:flex" aria-label={dict.common.primaryNav}>
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative rounded-lg px-2.5 py-2 text-[0.9rem] font-medium text-foreground/75 transition-colors after:absolute after:inset-x-2.5 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:text-foreground hover:after:scale-x-100"
              >
                {item.title}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <LanguageSwitcher locale={locale} className="hidden xs:inline-flex sm:inline-flex" />
            <a
              href={`tel:${siteConfig.phoneE164}`}
              aria-label={`${dict.header.call} ${siteConfig.phone}`}
              className={cn(
                buttonVariants({ variant: "outline", size: "icon-lg" }),
                "border-border/80 lg:hidden",
              )}
            >
              <PhoneIcon />
            </a>
            <WhatsAppLink
              aria-label={`${dict.header.whatsappAria} ${siteConfig.phone}`}
              className={cn(
                buttonVariants({ variant: "outline", size: "icon-lg" }),
                "border-border/80 xl:h-11 xl:w-auto xl:gap-2 xl:px-3",
              )}
            >
              <WhatsappIcon className="size-4" />
              <span className="hidden xl:inline">{dict.header.whatsapp}</span>
            </WhatsAppLink>
            <Link
              href="/contact?type=property&source=%2Fheader"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-10 px-3 text-[0.8rem] shadow-sm shadow-primary/10 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/20 sm:h-11 sm:px-4 sm:text-sm",
              )}
            >
              {dict.header.enquire}
            </Link>
            <MobileNav />
          </div>
        </div>
      </header>
    </>
  );
}
