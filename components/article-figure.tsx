import Image from "next/image";

import type { ArticleCreative } from "@/lib/blog-types";

type ArticleFigureProps = {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  /** Bottom brand lockup used on lead photographs without a creative overlay. */
  branded?: boolean;
  creative?: ArticleCreative;
};

/**
 * In-article photograph. Matches the CMS figure / PageVideo chrome:
 * rounded frame, light border, optional caption, optional pointing-presenter overlay.
 */
export function ArticleFigure({
  src,
  alt,
  caption,
  width = 1280,
  height = 720,
  priority = false,
  branded = false,
  creative,
}: ArticleFigureProps) {
  return (
    <figure className="overflow-hidden rounded-2xl border bg-card shadow-sm">
      <div className="relative">
        {src.startsWith("http://") || src.startsWith("https://") ? (
          // CMS covers may be remote URLs; next/image needs a configured host.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={alt} className="h-auto w-full object-cover object-left" />
        ) : (
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            priority={priority}
            sizes="(max-width: 768px) 100vw, 760px"
            className="h-auto w-full object-cover object-left"
          />
        )}
        {creative ? (
          <CreativeOverlay creative={creative} />
        ) : branded ? (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/70 to-transparent px-4 py-4 sm:px-5 sm:py-5">
            <p className="text-[0.65rem] font-bold tracking-[0.18em] text-gold uppercase">
              Bhogaapuram.com
            </p>
            <p className="mt-1 text-[0.7rem] leading-relaxed text-ink-foreground/85 sm:text-xs">
              Real Estate · Airport · Tourism · Business · Local News
            </p>
          </div>
        ) : null}
      </div>
      {creative ? <CreativeBand creative={creative} /> : null}
      {caption ? (
        <figcaption className="px-4 py-3 text-xs leading-relaxed text-muted-foreground">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

function CreativeOverlay({ creative }: { creative: ArticleCreative }) {
  const variant = creative.variant ?? "card";

  if (variant === "bars") {
    const tones = [
      "text-ink-foreground",
      "text-gold-foreground",
      "text-sea-foreground",
    ] as const;
    return (
      <div className="pointer-events-none absolute top-[11%] right-[5.5%] hidden h-[78%] w-[38%] flex-col justify-between md:flex">
        {(creative.lines ?? []).slice(0, 3).map((line, i) => (
          <p
            key={line}
            className={`flex flex-1 items-center justify-center px-3 text-center font-heading text-[0.7rem] font-bold tracking-wide sm:text-xs ${tones[i] ?? "text-ink-foreground"}`}
          >
            {line}
          </p>
        ))}
      </div>
    );
  }

  if (variant === "strip") {
    return (
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[26%] flex-col justify-center px-3 lg:px-4 md:flex">
        <p className="text-[0.55rem] font-bold tracking-[0.16em] text-gold uppercase">
          Bhogaapuram.com
        </p>
        {creative.kicker ? (
          <p className="mt-2 text-[0.6rem] font-semibold tracking-wide text-ink-foreground/70 uppercase">
            {creative.kicker}
          </p>
        ) : null}
        <p className="mt-1 font-heading text-sm font-bold leading-snug text-ink-foreground">
          {creative.headline}
        </p>
        {creative.lines?.length ? (
          <ul className="mt-3 space-y-1.5 text-[0.65rem] leading-snug text-ink-foreground/80">
            {creative.lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        ) : null}
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute top-[10%] right-[4%] bottom-[10%] hidden w-[40%] md:block">
      <div className="flex h-full flex-col justify-center rounded-xl border border-gold/35 bg-ink/92 px-4 py-4 lg:px-5">
        <p className="text-[0.6rem] font-bold tracking-[0.18em] text-gold uppercase">
          Bhogaapuram.com
        </p>
        {creative.kicker ? (
          <p className="mt-2 text-[0.65rem] font-semibold tracking-wide text-ink-foreground/65 uppercase">
            {creative.kicker}
          </p>
        ) : null}
        <p className="mt-1 font-heading text-lg font-bold leading-snug text-ink-foreground text-balance">
          {creative.headline}
        </p>
        {creative.lines?.length ? (
          <ul className="mt-3 space-y-1.5 text-[0.75rem] leading-snug text-ink-foreground/80">
            {creative.lines.map((line) => (
              <li key={line} className="border-l border-gold/50 pl-2">
                {line}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}

function CreativeBand({ creative }: { creative: ArticleCreative }) {
  return (
    <div className="bg-ink px-4 py-3 md:hidden">
      <p className="text-[0.6rem] font-bold tracking-[0.18em] text-gold uppercase">
        Bhogaapuram.com
      </p>
      {creative.kicker ? (
        <p className="mt-1 text-[0.65rem] font-semibold tracking-wide text-ink-foreground/65 uppercase">
          {creative.kicker}
        </p>
      ) : null}
      <p className="mt-0.5 font-heading text-sm font-bold text-ink-foreground">
        {creative.headline}
      </p>
      {creative.lines?.length ? (
        <p className="mt-1 text-[0.7rem] leading-snug text-ink-foreground/75">
          {creative.lines.join(" · ")}
        </p>
      ) : null}
    </div>
  );
}
