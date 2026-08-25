import Link from "next/link";

import { getActiveAdForSlot } from "@/lib/cms";
import { getDictionary } from "@/lib/i18n/dictionary";
import { youtubeEmbedUrl, type HomeAdSlotKey } from "@/lib/cms-types";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = {
  slotKey: HomeAdSlotKey;
  className?: string;
};

/**
 * Homepage commercial band. Controlled from /admin/ads.
 * Renders nothing when no active ad is scheduled for the slot.
 */
export async function AdSlot({ slotKey, className }: Props) {
  const ad = await getActiveAdForSlot(slotKey);
  if (!ad) return null;

  const dict = await getDictionary();
  const embed = ad.youtube_url ? youtubeEmbedUrl(ad.youtube_url) : null;
  const sponsored = ad.sponsor_name
    ? `${dict.common.sponsored} · ${ad.sponsor_name}`
    : dict.common.sponsored;

  return (
    <aside
      className={cn("border-y bg-ink text-ink-foreground", className)}
      aria-label={dict.common.sponsored}
    >
      <div className="container-page grid gap-6 py-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div className="flex flex-col items-start gap-4">
          <p className="text-[0.7rem] font-semibold tracking-[0.18em] text-gold uppercase">
            {sponsored}
          </p>
          <h2 className="font-heading text-2xl font-bold text-balance sm:text-3xl">
            {ad.title}
          </h2>
          {ad.body ? (
            <p className="max-w-xl text-sm leading-relaxed text-ink-foreground/75 sm:text-base">
              {ad.body}
            </p>
          ) : null}
          {ad.cta_href ? (
            <Link
              href={ad.cta_href}
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-gold text-gold-foreground hover:bg-gold/90",
              )}
              rel={ad.cta_href.startsWith("http") ? "noopener noreferrer sponsored" : undefined}
              target={ad.cta_href.startsWith("http") ? "_blank" : undefined}
            >
              {ad.cta_label || dict.common.learnMore}
            </Link>
          ) : null}
        </div>

        <div className="min-w-0">
          {embed ? (
            <div className="aspect-video overflow-hidden rounded-xl border border-white/10 bg-black">
              <iframe
                src={embed}
                title={ad.title}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : ad.video_url ? (
            <video
              src={ad.video_url}
              controls
              className="aspect-video w-full rounded-xl border border-white/10 bg-black object-cover"
              preload="metadata"
            />
          ) : ad.image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={ad.image_url}
              alt={ad.title}
              className="aspect-[16/10] w-full rounded-xl border border-white/10 object-cover"
            />
          ) : null}
        </div>
      </div>
    </aside>
  );
}
