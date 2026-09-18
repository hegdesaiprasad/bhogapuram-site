"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageSquareIcon, PhoneIcon } from "lucide-react";

import { WhatsappIcon } from "@/components/social-icons";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { enquiryTypeForPath } from "@/lib/contact-form";
import { useI18n } from "@/lib/i18n/context";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function MobileCtaBar() {
  const pathname = usePathname();
  const { dictionary } = useI18n();

  if (pathname.startsWith("/admin") || pathname.startsWith("/contact")) {
    return null;
  }

  const enquiryType = enquiryTypeForPath(pathname);
  const enquireHref = `/contact?type=${enquiryType}&source=${encodeURIComponent(`${pathname}#mobile-cta`)}`;

  return (
    <>
      <div
        className="h-[calc(4.75rem+env(safe-area-inset-bottom))] lg:hidden"
        aria-hidden
      />
      <div
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border/80 bg-background/95 px-2.5 pt-2 shadow-[0_-8px_32px_-12px_oklch(0.2_0.04_255/0.35)] backdrop-blur-md lg:hidden"
        style={{ paddingBottom: "max(0.65rem, env(safe-area-inset-bottom))" }}
      >
        <div className="mx-auto grid max-w-lg grid-cols-3 gap-1.5">
          <a
            href={`tel:${siteConfig.phoneE164}`}
            className={cn(
              "inline-flex h-11 min-h-11 items-center justify-center gap-1.5 rounded-xl border border-border bg-background px-1.5 text-xs font-semibold text-foreground sm:text-sm",
              "transition-colors hover:border-gold/50 hover:bg-accent",
            )}
          >
            <PhoneIcon className="size-4 shrink-0 text-gold" />
            <span className="truncate">{dictionary.mobileCta.call}</span>
          </a>
          <WhatsAppLink
            aria-label={`${dictionary.header.whatsappAria} ${siteConfig.phone}`}
            className="inline-flex h-11 min-h-11 items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1ebe57] sm:text-sm"
          >
            <WhatsappIcon className="size-4 shrink-0" />
            <span className="truncate">{dictionary.mobileCta.whatsapp}</span>
          </WhatsAppLink>
          <Link
            href={enquireHref}
            className="inline-flex h-11 min-h-11 items-center justify-center gap-1.5 rounded-xl bg-primary px-1.5 text-xs font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 sm:text-sm"
          >
            <MessageSquareIcon className="size-4 shrink-0" />
            <span className="truncate">{dictionary.mobileCta.enquire}</span>
          </Link>
        </div>
      </div>
    </>
  );
}
