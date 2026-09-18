import { PhoneIcon } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { SectionFlight } from "@/components/section-flight";
import { WhatsappIcon } from "@/components/social-icons";
import { buttonVariants } from "@/components/ui/button";
import { WhatsAppLink } from "@/components/whatsapp-link";
import type { EnquiryType } from "@/lib/contact-form";
import { getDictionary } from "@/lib/i18n/dictionary";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

type LeadPanelProps = {
  enquiryType?: EnquiryType;
  source: string;
  className?: string;
};

export async function LeadPanel({
  enquiryType = "general",
  source,
  className,
}: LeadPanelProps) {
  const dict = await getDictionary();
  const copy = dict.leadPanel;
  const panelId = `lead-panel-${source.replace(/\W+/g, "-").replace(/^-+|-+$/g, "") || "home"}`;

  return (
    <section
      aria-labelledby={panelId}
      className={cn(
        "overflow-hidden rounded-3xl border border-ink/10 bg-ink text-ink-foreground shadow-[0_24px_80px_-32px_oklch(0.25_0.06_255/0.55)]",
        className,
      )}
    >
      <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col gap-5 px-6 py-8 sm:px-10 sm:py-10">
          <span className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-gold uppercase">
            <SectionFlight />
            {copy.eyebrow}
          </span>
          <h2
            id={panelId}
            className="font-heading text-2xl font-bold text-balance sm:text-3xl"
          >
            {copy.title}
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-ink-foreground/75 sm:text-base">
            {copy.description}
          </p>
          <ul className="flex flex-col gap-2.5 text-sm text-ink-foreground/80">
            {copy.points.map((point) => (
              <li key={point} className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-gold"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="mt-1 flex flex-wrap gap-3">
            <a
              href={`tel:${siteConfig.phoneE164}`}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "border-white/20 bg-transparent text-ink-foreground hover:border-gold/50 hover:bg-white/8 hover:text-ink-foreground",
              )}
            >
              <PhoneIcon data-icon="inline-start" />
              {copy.callLabel} · {siteConfig.phone}
            </a>
            <WhatsAppLink
              aria-label={`${dict.header.whatsappAria} ${siteConfig.phone}`}
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-[#25D366] text-white hover:bg-[#1ebe57]",
              )}
            >
              <WhatsappIcon className="size-4" data-icon="inline-start" />
              {copy.whatsappLabel}
            </WhatsAppLink>
          </div>
        </div>

        <div className="border-t border-white/10 bg-background px-6 py-8 text-foreground sm:px-10 sm:py-10 lg:border-t-0 lg:border-l">
          <p className="mb-5 font-heading text-lg font-bold">{copy.formTitle}</p>
          <ContactForm
            variant="compact"
            defaultEnquiryType={enquiryType}
            source={source}
          />
        </div>
      </div>
    </section>
  );
}
