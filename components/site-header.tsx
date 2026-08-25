import Link from "next/link";
import { ArrowUpRightIcon, PlaneIcon } from "lucide-react";

import { BrandWordmark } from "@/components/brand-mark";
import { LanguageSwitcher } from "@/components/language-switcher";
import { MobileNav } from "@/components/mobile-nav";
import { buttonVariants } from "@/components/ui/button";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { getMainNav } from "@/lib/i18n/nav";
import { airport } from "@/lib/site";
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
        className="site-header sticky top-0 z-50 border-b border-transparent bg-background/70 backdrop-blur-md data-[scrolled]:border-border data-[scrolled]:bg-background/92 data-[scrolled]:shadow-sm"
      >
        <div className="container-page flex h-[4.5rem] items-center justify-between gap-4 sm:h-[4.75rem]">
          <Link
            href="/"
            aria-label={dict.header.homeAria}
            className="group shrink-0 transition-transform hover:scale-[1.02]"
          >
            <BrandWordmark variant="header" priority />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label={dict.common.primaryNav}>
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative rounded-lg px-3 py-2 text-sm font-medium text-foreground/75 transition-colors after:absolute after:inset-x-3 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:text-foreground hover:after:scale-x-100"
              >
                {item.title}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher locale={locale} />
            <Link
              href="/contact?type=property&source=%2Fheader"
              className={cn(
                buttonVariants({ size: "lg" }),
                "hidden transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/20 sm:inline-flex",
              )}
            >
              {dict.header.listProperty}
            </Link>
            <MobileNav />
          </div>
        </div>
      </header>
    </>
  );
}
