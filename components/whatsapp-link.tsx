import type { ReactNode } from "react";

import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

type WhatsAppLinkProps = {
  className?: string;
  children: ReactNode;
  "aria-label": string;
};

export function WhatsAppLink({
  className,
  children,
  "aria-label": ariaLabel,
}: WhatsAppLinkProps) {
  return (
    <a
      href={siteConfig.whatsAppUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={cn(className)}
    >
      {children}
    </a>
  );
}
