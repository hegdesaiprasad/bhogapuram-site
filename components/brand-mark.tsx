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

/** Full lockup — header, footer, mobile sheet and structured data. */
export const brandLogo = "/hero/logo.jpeg";

type BrandWordmarkProps = {
  className?: string;
  /** `header` is compact; `footer` is the larger lockup. */
  variant?: "header" | "footer";
  priority?: boolean;
};

/**
 * Primary brand logo for the header, footer, and mobile sheet.
 * The PNG always sits on white so its white-background artwork never blends
 * into the navy footer or a translucent header. Artwork pixels are untouched.
 */
export function BrandWordmark({
  className,
  variant = "header",
  priority = false,
}: BrandWordmarkProps) {
  const image =
    variant === "footer" ? (
      <Image
        src={brandLogo}
        alt="Bhogaapuram.com — Visakhapatnam, Andhra Pradesh. New runways. Bigger dreams."
        width={1536}
        height={1024}
        sizes="(max-width: 640px) 280px, 360px"
        priority={priority}
        className={cn(
          "h-auto w-full max-w-[18rem] sm:max-w-[22.5rem]",
          className,
        )}
      />
    ) : (
      <Image
        src={brandLogo}
        alt="Bhogaapuram.com"
        width={1536}
        height={1024}
        priority={priority}
        className={cn(
          "h-14 w-auto max-w-[min(100%,9.25rem)] object-contain object-left sm:h-16 sm:max-w-[12.5rem] lg:h-[4.25rem] lg:max-w-[15rem]",
          className,
        )}
      />
    );

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center bg-white ring-1 ring-black/5",
        variant === "footer"
          ? "rounded-xl p-2 sm:p-2.5"
          : "rounded-lg px-1.5 py-1",
      )}
    >
      {image}
    </span>
  );
}
