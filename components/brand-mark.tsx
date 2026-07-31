import { cn } from "@/lib/utils";

/** Abstract runway-and-horizon mark used in the header, footer and favicon. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("size-8", className)}
    >
      <rect width="32" height="32" rx="9" className="fill-primary" />
      <path
        d="M6 24.5c4.6-2.4 9.2-3.6 13.8-3.6 2.3 0 4.5.3 6.7.9"
        className="stroke-gold"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M9.5 20.2 16 6.5l3 8.4 6.4 2.1-15.9 3.2Z"
        className="fill-primary-foreground"
      />
      <circle cx="24.2" cy="9.6" r="2.4" className="fill-gold" />
    </svg>
  );
}

export function BrandWordmark({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <BrandMark />
      <span className="font-heading text-[1.15rem] leading-none font-extrabold tracking-tight">
        Bhogapuram
        <span className="text-gold">.com</span>
      </span>
    </span>
  );
}
