import Link from "next/link";
import { ArrowRightIcon, ChevronDownIcon, PlaneTakeoffIcon } from "lucide-react";

import { Countdown } from "@/components/countdown";
import { HeroVideo } from "@/components/hero-video";
import { WordReveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { airport } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Full-bleed cinematic hero with an optimised background takeoff video.
 *
 * LCP is the poster image (AVIF/WebP/JPG), not the video. The video is muted,
 * looped, playsInline and only attached after idle — reduced-motion and
 * Save-Data visitors keep the still poster.
 */
export function Hero() {
  return (
    <section className="hero flex min-h-[clamp(34rem,88svh,54rem)] items-center">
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
