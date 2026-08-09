import Link from "next/link";
import { ArrowUpRightIcon, ChevronDownIcon, RadioTowerIcon } from "lucide-react";

import { BrandWordmark } from "@/components/brand-mark";
import { Countdown } from "@/components/countdown";
import { HeroVideo } from "@/components/hero-video";
import { WordReveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { airport } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Full-bleed cinematic hero with optimised background video.
 * LCP is the poster; stats sit bottom-right on desktop like a SaaS product shell.
 */
export function Hero() {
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
            alt={`Passenger aircraft taking off from the runway at ${airport.officialName}, Bhogapuram`}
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
          <div
            className="hero__enter"
            style={{ "--reveal-delay": "0ms" } as React.CSSProperties}
          >
            <BrandWordmark
              variant="full"
              priority
              className="max-w-[15.5rem] rounded-2xl shadow-[0_18px_50px_rgba(0,0,0,0.45)] sm:max-w-[18.5rem]"
            />
          </div>

          <p
            className="hero__enter inline-flex items-center gap-2 text-[0.72rem] font-semibold tracking-[0.18em] text-gold uppercase"
            style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
          >
            <RadioTowerIcon className="size-3.5" aria-hidden />
            Now open · Inaugurated {airport.inaugurationDateLabel}
          </p>

          <h1 className="text-[2.35rem] leading-[1.02] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            <WordReveal text="Bhogapuram land," />{" "}
            <WordReveal
              text="airport & travel"
              offset={2}
              highlight="airport & travel"
            />{" "}
            <WordReveal text="— one clear guide." offset={5} />
          </h1>

          <p
            className="hero__enter max-w-xl text-base leading-relaxed text-ink-foreground/80 sm:text-lg"
            style={{ "--reveal-delay": "760ms" } as React.CSSProperties}
          >
            Track real estate in Bhogapuram before and after the ASR International Airport
            opened — plot rates, VMRDA checks, stays nearby, and flights under the VTZ code.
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
              Bhogapuram land prices
              <ArrowUpRightIcon data-icon="inline-end" />
            </Link>
            <Link
              href="/airport"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "group h-12 border-white/25 bg-white/5 px-6 text-[0.95rem] font-semibold text-ink-foreground backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/12 hover:text-ink-foreground",
              )}
            >
              Airport guide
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
        aria-label="Skip to the page content"
        className="hero__cue absolute inset-x-0 bottom-4 mx-auto grid size-9 place-items-center rounded-full border border-white/20 text-ink-foreground/70 transition-colors hover:border-white/40 hover:text-ink-foreground"
      >
        <ChevronDownIcon className="size-4" aria-hidden />
      </a>
    </section>
  );
}
