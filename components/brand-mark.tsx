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

export const brandAssets = {
  nav: "/brand/logo-nav.png",
  full: "/brand/logo-full.png",
  mark: "/brand/mark.png",
} as const;

type BrandMarkProps = {
  className?: string;
  size?: number;
  priority?: boolean;
  /** When true, hide from assistive tech (use beside a visible wordmark). */
  decorative?: boolean;
};

/** Square “B” mark — favicon-style icon for tight spaces. */
export function BrandMark({
  className,
  size = 36,
  priority = false,
  decorative = true,
}: BrandMarkProps) {
  return (
    <Image
      src={brandAssets.mark}
      alt={decorative ? "" : "Bhogaapuram.com"}
      width={size}
      height={size}
      priority={priority}
      className={cn("size-9 rounded-lg shadow-sm", className)}
      aria-hidden={decorative || undefined}
    />
  );
}

type BrandWordmarkProps = {
  className?: string;
  /**
   * `nav` — compact horizontal logo for the header.
   * `full` — complete lockup with location + tagline (footer / about).
   * `mark` — square mark only.
   */
  variant?: "nav" | "full" | "mark";
  priority?: boolean;
};

/** Primary brand logo used in the header, footer and mobile sheet. */
export function BrandWordmark({
  className,
  variant = "nav",
  priority = false,
}: BrandWordmarkProps) {
  if (variant === "mark") {
    return (
      <BrandMark
        className={className}
        priority={priority}
        decorative={false}
        size={64}
      />
    );
  }

  if (variant === "full") {
    return (
      <Image
        src={brandAssets.full}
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
      src={brandAssets.nav}
      alt="Bhogaapuram.com"
      width={256}
      height={67}
      priority={priority}
      className={cn(
        "h-10 w-auto max-w-[min(100%,14rem)] object-contain object-left sm:h-[2.85rem] sm:max-w-[16rem]",
        className,
      )}
    />
  );
}
