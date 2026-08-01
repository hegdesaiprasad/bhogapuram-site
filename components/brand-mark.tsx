import { cn } from "@/lib/utils";

/**
 * Brand spelling for the wordmark only: BhogAApuram.
 *
 * The place, airport and SEO copy stay "Bhogapuram" (one a) — that is what
 * people search. The double-A treatment is a logo flourish for the domain
 * brand, not a site-wide rename.
 */
export const BRAND_DISPLAY = "BhogAApuram";

/** Clean geometric mark — runway horizon + ascending plane silhouette. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("size-8", className)}
    >
      <rect width="32" height="32" rx="8" className="fill-primary" />
      {/* Horizon */}
      <path
        d="M5 21.5h22"
        className="stroke-gold/80"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Ascending plane */}
      <path
        d="M8.5 20.5 18 9.5l2.2 5.4 5.3 1.4-17 4.2Z"
        className="fill-primary-foreground"
      />
      {/* Accent beacon */}
      <circle cx="23.5" cy="10" r="2.1" className="fill-gold" />
    </svg>
  );
}

export function BrandWordmark({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <BrandMark />
      <span
        className="font-heading text-[1.15rem] leading-none font-extrabold tracking-tight"
        aria-label="Bhogaapuram.com"
      >
        Bhog
        <span className="text-gold">AA</span>
        puram
        <span className="text-gold">.com</span>
      </span>
    </span>
  );
}
