import { Share2Icon } from "lucide-react";

import { WhatsappIcon } from "@/components/social-icons";
import { buttonVariants } from "@/components/ui/button";
import { absoluteUrl } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

type WhatsAppShareProps = {
  title: string;
  description?: string;
  path: string;
  shareLabel: string;
  buttonLabel: string;
  ariaLabel: string;
  tone?: "onLight" | "onDark";
  className?: string;
};

/** Prefill a WhatsApp share (contact picker) using the same wa.me host as NAP chat. */
export function whatsAppShareHref(text: string): string {
  const chat = new URL(siteConfig.whatsAppUrl);
  return `${chat.origin}/?text=${encodeURIComponent(text)}`;
}

export function articleWhatsAppShareText(
  title: string,
  url: string,
  description?: string,
): string {
  const excerpt = description?.trim();
  return excerpt ? `${title}\n\n${excerpt}\n\n${url}` : `${title}\n\n${url}`;
}

export function WhatsAppShare({
  title,
  description,
  path,
  shareLabel,
  buttonLabel,
  ariaLabel,
  tone = "onLight",
  className,
}: WhatsAppShareProps) {
  const url = absoluteUrl(path);
  const href = whatsAppShareHref(articleWhatsAppShareText(title, url, description));
  const onDark = tone === "onDark";

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-x-3 gap-y-2",
        className,
      )}
    >
      <p
        className={cn(
          "inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] uppercase",
          onDark ? "text-gold" : "text-muted-foreground",
        )}
      >
        <Share2Icon className="size-3.5" aria-hidden />
        {shareLabel}
      </p>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={cn(
          buttonVariants({ size: "lg" }),
          "h-11 min-h-11 bg-[#25D366] px-3 text-white hover:bg-[#1ebe57] hover:text-white",
        )}
      >
        <WhatsappIcon className="size-4" data-icon="inline-start" />
        {buttonLabel}
      </a>
    </div>
  );
}
