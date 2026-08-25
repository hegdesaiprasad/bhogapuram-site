"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MenuIcon } from "lucide-react";

import { BrandWordmark } from "@/components/brand-mark";
import { LanguageSwitcher } from "@/components/language-switcher";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useI18n } from "@/lib/i18n/context";
import { getMainNav } from "@/lib/i18n/nav";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);
  const { locale, dictionary } = useI18n();
  const nav = getMainNav(dictionary);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon-lg"
            aria-label={dictionary.header.openMenu}
            className="lg:hidden"
          >
            <MenuIcon />
          </Button>
        }
      />
      <SheetContent side="right" className="w-[86vw] max-w-sm">
        <SheetHeader className="border-b">
          <SheetTitle className="text-left">
            <BrandWordmark className="h-10 max-w-[9rem] sm:h-11" />
          </SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col gap-1 p-4" aria-label={dictionary.common.mobileNav}>
          <div className="mb-3 px-1">
            <LanguageSwitcher locale={locale} />
          </div>
          <Link
            href="/"
            onClick={close}
            className={cn(
              "rounded-lg px-3 py-2.5 text-base font-medium transition-colors hover:bg-muted",
              pathname === "/" && "bg-muted text-primary",
            )}
          >
            {dictionary.common.home}
          </Link>
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={close}
              className={cn(
                "rounded-lg px-3 py-2.5 transition-colors hover:bg-muted",
                pathname.startsWith(item.href) && "bg-muted text-primary",
              )}
            >
              <span className="block text-base font-medium">{item.title}</span>
              {item.description ? (
                <span className="block text-xs text-muted-foreground">{item.description}</span>
              ) : null}
            </Link>
          ))}
          <Link
            href="/contact?type=property&source=%2Fmobile-nav"
            onClick={close}
            className="mt-3 rounded-lg bg-primary px-3 py-2.5 text-center text-base font-semibold text-primary-foreground"
          >
            {dictionary.header.listPropertyLong}
          </Link>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
