import Link from "next/link";
import { PlaneTakeoffIcon } from "lucide-react";

import { BrandWordmark } from "@/components/brand-mark";
import { MobileNav } from "@/components/mobile-nav";
import { buttonVariants } from "@/components/ui/button";
import { airport, mainNav } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  return (
    <>
      {/* Announcement rail — carries the highest-intent keyword above the fold */}
      <div className="bg-ink text-ink-foreground">
        <div className="container-page flex h-9 items-center justify-center gap-2 text-center text-[0.78rem] sm:text-xs">
          <PlaneTakeoffIcon className="hidden size-3.5 shrink-0 text-gold sm:block" />
          <p className="truncate">
            <span className="font-semibold text-gold">Now open:</span>{" "}
            {airport.shortName} ({airport.iata}) — commercial flights from{" "}
            {airport.commercialOpsLabel}.{" "}
            <Link href="/airport" className="underline underline-offset-2 hover:text-gold">
              Full guide
            </Link>
          </p>
        </div>
      </div>

      <header
        data-site-header
        className="site-header sticky top-0 z-50 border-b border-transparent bg-background/70 backdrop-blur-md data-[scrolled]:border-border data-[scrolled]:bg-background/92 data-[scrolled]:shadow-sm"
      >
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            aria-label={`${airport.shortName} and Bhogapuram guide — home`}
            className="group transition-transform hover:scale-[1.02]"
          >
            <BrandWordmark />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {mainNav.map((item) => (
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
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ size: "lg" }),
                "hidden transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/20 sm:inline-flex",
              )}
            >
              List Your Property
            </Link>
            <MobileNav />
          </div>
        </div>
      </header>
    </>
  );
}
