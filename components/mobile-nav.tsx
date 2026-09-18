"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MenuIcon, PhoneIcon } from "lucide-react";

import { BrandWordmark } from "@/components/brand-mark";
import { LanguageSwitcher } from "@/components/language-switcher";
import { WhatsappIcon } from "@/components/social-icons";
import { Button, buttonVariants } from "@/components/ui/button";
import { WhatsAppLink } from "@/components/whatsapp-link";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useI18n } from "@/lib/i18n/context";
import { getMainNav } from "@/lib/i18n/nav";
import { siteConfig } from "@/lib/site";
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
            className="xl:hidden"
          >
            <MenuIcon />
          </Button>
        }
      />
      <SheetContent
        side="right"
        className="flex h-dvh w-[min(100vw,22rem)] max-w-none flex-col gap-0 overflow-hidden p-0"
      >
        <SheetHeader className="border-b pr-12">
          <SheetTitle className="text-left">
            <Link href="/" onClick={close} aria-label={dictionary.header.homeAria}>
              <BrandWordmark className="h-12 max-w-[10.5rem] sm:h-14" />
            </Link>
          </SheetTitle>
        </SheetHeader>
        <nav
          className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-4 py-4"
          aria-label={dictionary.common.mobileNav}
          style={{ paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
        >
          <div className="mb-3 px-1">
            <LanguageSwitcher locale={locale} />
          </div>
          <Link
            href="/"
            onClick={close}
            className={cn(
              "rounded-xl px-3 py-3 text-base font-medium transition-colors hover:bg-muted",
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
                "rounded-xl px-3 py-3 transition-colors hover:bg-muted",
                pathname.startsWith(item.href) && "bg-muted text-primary",
              )}
            >
              <span className="block text-base font-medium">{item.title}</span>
              {item.description ? (
                <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </span>
              ) : null}
            </Link>
          ))}
          <div className="mt-4 flex flex-col gap-2">
            <a
              href={`tel:${siteConfig.phoneE164}`}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 w-full justify-center",
              )}
            >
              <PhoneIcon data-icon="inline-start" />
              {dictionary.header.call} · {siteConfig.phone}
            </a>
            <WhatsAppLink
              aria-label={`${dictionary.header.whatsappAria} ${siteConfig.phone}`}
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 w-full justify-center bg-[#25D366] text-white hover:bg-[#1ebe57]",
              )}
            >
              <WhatsappIcon className="size-4" data-icon="inline-start" />
              {dictionary.header.whatsapp} · {siteConfig.phone}
            </WhatsAppLink>
            <Link
              href="/contact?type=property&source=%2Fmobile-nav"
              onClick={close}
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 w-full justify-center",
              )}
            >
              {dictionary.header.listPropertyLong}
            </Link>
            <Link
              href="/contact?type=advertising&source=%2Fmobile-nav"
              onClick={close}
              className="py-2 text-center text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              {dictionary.header.advertise}
            </Link>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
