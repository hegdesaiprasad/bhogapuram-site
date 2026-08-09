import Image from "next/image";

import { cn } from "@/lib/utils";

/**
 * Brand spelling for the wordmark only: BhogAApuram / Bhogaapuram.com.
 *
 * The place, airport and SEO copy stay "Bhogapuram" (one a) — that is what
 * people search. The double-A treatment is a logo flourish for the domain
 * brand, not a site-wide rename.
 */
export const BRAND_DISPLAY = "BhogAApuram";

/** Single attached brand logo — used only in the site header and footer. */
export const brandLogo = "/brand/logo.png";

type BrandWordmarkProps = {
  className?: string;
  /** `header` is compact; `footer` is the larger lockup. */
  variant?: "header" | "footer";
  priority?: boolean;
};

/** Primary brand logo for the header, footer, and mobile sheet. */
export function BrandWordmark({
  className,
  variant = "header",
  priority = false,
}: BrandWordmarkProps) {
  if (variant === "footer") {
    return (
      <Image
        src={brandLogo}
        alt="Bhogaapuram.com — Visakhapatnam, Andhra Pradesh. New runways. Bigger dreams."
        width={480}
        height={281}
        sizes="(max-width: 640px) 248px, 320px"
        priority={priority}
        className={cn(
          "h-auto w-full max-w-[17.5rem] rounded-xl ring-1 ring-white/10 sm:max-w-[20rem]",
          className,
        )}
      />
    );
  }

  return (
    <Image
      src={brandLogo}
      alt="Bhogaapuram.com"
      width={220}
      height={128}
      priority={priority}
      className={cn(
        "h-11 w-auto max-w-[min(100%,9.5rem)] rounded-lg object-contain object-left sm:h-12 sm:max-w-[11rem]",
        className,
      )}
    />
  );
}
