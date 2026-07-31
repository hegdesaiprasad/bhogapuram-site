import Link from "next/link";
import { ArrowRightIcon, ChevronDownIcon, PlaneTakeoffIcon } from "lucide-react";

import { Countdown } from "@/components/countdown";
import { WordReveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import heroAssets from "@/lib/hero-assets.json";
import { airport } from "@/lib/site";
import { cn } from "@/lib/utils";

const wide = heroAssets["hero-wide"];
const portrait = heroAssets["hero-portrait"];

const srcSet = (variant: typeof wide, ext: "avif" | "webp") =>
  variant.sources
    .filter((s) => s.ext === ext)
    .map((s) => `/hero/${s.file} ${s.width}w`)
    .join(", ");

/**
 * Full-bleed cinematic hero.
 *
 * The plate is a still rather than a video, deliberately: a phone pulls a 47 KB
 * AVIF instead of several megabytes, which keeps the Largest Contentful Paint
 * on an image that decodes almost instantly. The sense of movement comes from
 * a very slow drift on the plate, a scroll-linked parallax where the browser
 * supports it, and a periodic light pass across the terminal glass.
 */
export function Hero() {
  return (
    <section className="hero flex min-h-[clamp(34rem,88svh,54rem)] items-center">
      {/* React hoists these into <head>, so the LCP image starts downloading
          alongside the document instead of after the picture element parses.
          No `href`: when a preload carries imageSrcSet the browser selects from
          the set and ignores href, and including it makes React emit the tag
          twice — once keyed by href and once by the srcset. */}
      <link
        rel="preload"
        as="image"
        type="image/avif"
        imageSrcSet={srcSet(wide, "avif")}
        imageSizes="100vw"
        media="(min-width: 768px)"
      />
      <link
        rel="preload"
        as="image"
        type="image/avif"
        imageSrcSet={srcSet(portrait, "avif")}
        imageSizes="100vw"
        media="(max-width: 767px)"
      />

      <div className="hero__media">
        <picture>
          <source
            media="(max-width: 767px)"
            type="image/avif"
            srcSet={srcSet(portrait, "avif")}
            sizes="100vw"
          />
          <source
            media="(max-width: 767px)"
            type="image/webp"
            srcSet={srcSet(portrait, "webp")}
            sizes="100vw"
          />
          <source type="image/avif" srcSet={srcSet(wide, "avif")} sizes="100vw" />
          <source type="image/webp" srcSet={srcSet(wide, "webp")} sizes="100vw" />
          <img
            src="/hero/hero-wide-1600.webp"
            alt={`A passenger aircraft lifting off the runway at ${airport.officialName} in Bhogapuram at dusk, with the curved terminal roof and control tower behind it`}
            width={2048}
            height={1152}
            fetchPriority="high"
            decoding="async"
            className="hero__img"
            style={{ backgroundImage: `url(${wide.lqip})`, backgroundSize: "cover" }}
          />
        </picture>
      </div>

      <div className="hero__scrim" aria-hidden />
      <div className="hero__sheen" aria-hidden />

      <div className="container-page relative w-full py-20 sm:py-24 lg:py-28">
        <div className="flex max-w-2xl flex-col items-start gap-6">
          <p
            className="hero__enter inline-flex items-center gap-2 rounded-full border border-gold/40 bg-ink/50 px-3.5 py-1.5 text-[0.7rem] font-semibold tracking-[0.18em] text-gold uppercase backdrop-blur-sm"
            style={{ "--reveal-delay": "0ms" } as React.CSSProperties}
          >
            <PlaneTakeoffIcon className="size-3.5" aria-hidden />
            Now open · Inaugurated {airport.inaugurationDateLabel}
          </p>

          <h1 className="text-[2.6rem] leading-[1.02] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            <WordReveal text="Bhogapuram just became" />{" "}
            <WordReveal
              text="Andhra's gateway"
              offset={3}
              highlight="Andhra's gateway"
            />{" "}
            <WordReveal text="to the world." offset={5} />
          </h1>

          <p
            className="hero__enter max-w-xl text-base leading-relaxed text-ink-foreground/80 sm:text-lg"
            style={{ "--reveal-delay": "760ms" } as React.CSSProperties}
          >
            The {airport.officialName} is open. We track what it means on the ground —
            flights and travel, land and property prices, places to stay, and everything
            worth seeing across North Andhra.
          </p>

          <div
            className="hero__enter flex flex-wrap gap-3"
            style={{ "--reveal-delay": "880ms" } as React.CSSProperties}
          >
            <Link
              href="/airport"
              className={cn(
                buttonVariants({ size: "lg" }),
                "group h-12 bg-gold px-6 text-[0.95rem] font-semibold text-gold-foreground shadow-lg shadow-gold/20 transition-all hover:-translate-y-0.5 hover:bg-gold/90 hover:shadow-xl hover:shadow-gold/25",
              )}
            >
              Explore the airport guide
              <ArrowRightIcon data-icon="inline-end" />
            </Link>
            <Link
              href="/real-estate"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "group h-12 border-white/25 bg-white/5 px-6 text-[0.95rem] font-semibold text-ink-foreground backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/12 hover:text-ink-foreground",
              )}
            >
              Land &amp; property prices
            </Link>
          </div>

          <div
            className="hero__enter w-full"
            style={{ "--reveal-delay": "1000ms" } as React.CSSProperties}
          >
            <Countdown />
          </div>
        </div>
      </div>

      <a
        href="#overview"
        aria-label="Skip to the page content"
        className="hero__cue absolute inset-x-0 bottom-5 mx-auto grid size-9 place-items-center rounded-full border border-white/20 text-ink-foreground/70 transition-colors hover:border-white/40 hover:text-ink-foreground"
      >
        <ChevronDownIcon className="size-4" aria-hidden />
      </a>
    </section>
  );
}
