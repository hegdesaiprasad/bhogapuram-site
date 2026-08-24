import Link from "next/link";
import { ArrowUpRightIcon, ChevronDownIcon, RadioTowerIcon } from "lucide-react";

import { Countdown } from "@/components/countdown";
import { HeroVideo } from "@/components/hero-video";
import { WordReveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { airport } from "@/lib/site";
import { cn } from "@/lib/utils";

export async function Hero() {
  const dict = await getDictionary();
  const h = dict.hero;

  return (
    <section className="hero flex items-center">
      <link
        rel="preload"
        as="image"
        type="image/avif"
        href="/hero/bhogapuram-airport-hero-poster.avif"
        media="(min-width: 768px)"
      />
      <link
        rel="preload"
        as="image"
        type="image/avif"
        href="/hero/bhogapuram-airport-hero-poster-mobile.avif"
        media="(max-width: 767px)"
      />

      <div className="hero__media">
        <picture className="hero__poster">
          <source
            media="(max-width: 767px)"
            type="image/avif"
            srcSet="/hero/bhogapuram-airport-hero-poster-mobile.avif"
          />
          <source
            media="(max-width: 767px)"
            type="image/webp"
            srcSet="/hero/bhogapuram-airport-hero-poster-mobile.webp"
          />
          <source type="image/avif" srcSet="/hero/bhogapuram-airport-hero-poster.avif" />
          <source type="image/webp" srcSet="/hero/bhogapuram-airport-hero-poster.webp" />
          <img
            src="/hero/bhogapuram-airport-hero-poster.jpg"
            alt={h.posterAlt}
            width={1600}
            height={900}
            fetchPriority="high"
            decoding="async"
            className="hero__poster-img"
          />
        </picture>
        <HeroVideo />
      </div>

      <div className="hero__scrim" aria-hidden />

      <div className="container-page relative w-full pt-8 pb-20 sm:pt-10 sm:pb-24 lg:pt-12 lg:pb-28">
        <div className="flex max-w-2xl flex-col items-start gap-5 sm:gap-6">
          <p
            className="hero__enter inline-flex items-center gap-2 rounded-full border border-gold/40 bg-ink/50 px-3.5 py-1.5 text-[0.7rem] font-semibold tracking-[0.18em] text-gold uppercase backdrop-blur-sm"
            style={{ "--reveal-delay": "0ms" } as React.CSSProperties}
          >
            <RadioTowerIcon className="size-3.5" aria-hidden />
            {h.nowOpen} {airport.inaugurationDateLabel}
          </p>

          <h1 className="text-[2.55rem] leading-[1.02] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            <WordReveal text={h.line1} />{" "}
            <WordReveal text={h.line2} offset={2} highlight={h.line2Highlight} />{" "}
            <WordReveal text={h.line3} offset={5} />
          </h1>

          <p
            className="hero__enter max-w-xl text-base leading-relaxed text-ink-foreground/80 sm:text-lg"
            style={{ "--reveal-delay": "760ms" } as React.CSSProperties}
          >
            {h.blurb}
          </p>

          <div
            className="hero__enter flex flex-wrap gap-3"
            style={{ "--reveal-delay": "880ms" } as React.CSSProperties}
          >
            <Link
              href="/real-estate"
              className={cn(
                buttonVariants({ size: "lg" }),
                "group h-12 bg-gold px-6 text-[0.95rem] font-semibold text-gold-foreground shadow-lg shadow-gold/20 transition-all hover:-translate-y-0.5 hover:bg-gold/90 hover:shadow-xl hover:shadow-gold/25",
              )}
            >
              {h.landPrices}
              <ArrowUpRightIcon data-icon="inline-end" />
            </Link>
            <Link
              href="/airport"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "group h-12 border-white/25 bg-white/5 px-6 text-[0.95rem] font-semibold text-ink-foreground backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/12 hover:text-ink-foreground",
              )}
            >
              {h.airportGuide}
            </Link>
          </div>

          <div
            className="hero__enter w-full max-w-lg"
            style={{ "--reveal-delay": "1000ms" } as React.CSSProperties}
          >
            <Countdown />
          </div>
        </div>
      </div>

      <a
        href="#overview"
        aria-label={h.skipToContent}
        className="hero__cue absolute inset-x-0 bottom-4 mx-auto grid size-9 place-items-center rounded-full border border-white/20 text-ink-foreground/70 transition-colors hover:border-white/40 hover:text-ink-foreground"
      >
        <ChevronDownIcon className="size-4" aria-hidden />
      </a>
    </section>
  );
}
