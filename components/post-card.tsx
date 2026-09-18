import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon, ClockIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { Post, PostMeta } from "@/lib/blog-types";
import { formatPostDate } from "@/lib/blog";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { translateCategory } from "@/lib/i18n/nav";
import { cn } from "@/lib/utils";

const toneClass: Record<NonNullable<Post["tone"]>, string> = {
  azure: "from-primary/85 to-primary",
  gold: "from-gold/80 to-gold",
  sea: "from-sea/80 to-sea",
  ink: "from-ink/85 to-ink",
};

export async function PostCard({
  post,
  featured = false,
  className,
}: {
  post: PostMeta;
  featured?: boolean;
  className?: string;
}) {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const category = translateCategory(dict, post.category);

  return (
    <Card
      data-reveal="fade-up"
      className={cn(
        "group relative overflow-hidden pt-0 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/45 hover:shadow-xl",
        className,
      )}
    >
      {post.coverImage ? (
        <div className={cn("relative overflow-hidden", featured ? "h-44 sm:h-56" : "h-36 sm:h-40")}>
          {post.coverImage.src.startsWith("http://") ||
          post.coverImage.src.startsWith("https://") ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.coverImage.src}
              alt=""
              className="size-full object-cover object-left transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <Image
              src={post.coverImage.src}
              alt=""
              fill
              priority={featured}
              sizes={featured ? "(max-width: 768px) 100vw, 960px" : "(max-width: 640px) 100vw, 400px"}
              className="object-cover object-left transition-transform duration-500 group-hover:scale-[1.03]"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
          <span className="absolute bottom-3 left-5 font-heading text-xs font-bold tracking-[0.2em] text-white/90 uppercase">
            {category}
          </span>
        </div>
      ) : (
        <div
          aria-hidden
          className={cn(
            "bg-grid relative h-2 bg-gradient-to-r text-white transition-all duration-300 group-hover:h-3",
            toneClass[post.tone ?? "azure"],
            featured && "h-28 group-hover:h-28",
          )}
        >
          {featured ? (
            <span className="absolute bottom-3 left-5 font-heading text-xs font-bold tracking-[0.2em] text-white/80 uppercase">
              {category}
            </span>
          ) : null}
        </div>
      )}

      <CardHeader className="gap-2">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          {!featured && !post.coverImage ? <Badge variant="secondary">{category}</Badge> : null}
          <time dateTime={post.datePublished}>{formatPostDate(post.datePublished, locale)}</time>
          <span aria-hidden>·</span>
          <span className="inline-flex items-center gap-1">
            <ClockIcon className="size-3" />
            {post.readingMinutes} {dict.common.minRead}
          </span>
        </div>
        <CardTitle
          className={cn("leading-snug text-balance", featured ? "text-xl sm:text-2xl" : "text-lg")}
        >
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </CardTitle>
      </CardHeader>

      <CardContent>
        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
      </CardContent>

      <CardFooter className="mt-auto">
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
          {dict.common.readTheGuide}
          <ArrowUpRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </CardFooter>
    </Card>
  );
}
