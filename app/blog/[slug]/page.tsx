import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CalendarDaysIcon, ClockIcon, ExternalLinkIcon, TagIcon } from "lucide-react";

import { ArticleFigure } from "@/components/article-figure";
import { CtaBand, KeyTakeaways, QuickAnswer } from "@/components/content-blocks";
import { ContentBlocks } from "@/components/content-blocks-render";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { LeadPanel } from "@/components/lead-panel";
import { PageHeader } from "@/components/page-header";
import { PostCard } from "@/components/post-card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { WhatsAppShare } from "@/components/whatsapp-share";
import { allPosts, formatPostDate, getRelatedPosts } from "@/lib/blog";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { localizePost, localizePosts } from "@/lib/i18n/localize-post";
import { translateCategory } from "@/lib/i18n/nav";
import { cmsToPost, getMergedPosts, resolvePost } from "@/lib/posts";
import { enquiryTypeForPostCategory } from "@/lib/contact-form";
import {
  absoluteUrl,
  articleSchema,
  breadcrumbSchema,
  buildMetadata,
  faqSchema,
  graph,
} from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = true;

export function generateStaticParams() {
  return allPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const resolved = await resolvePost(slug);
  if (!resolved) return { title: "Article not found" };

  const post = resolved.kind === "cms" ? cmsToPost(resolved.post) : resolved.post;

  return buildMetadata({
    title: post.metaTitle ?? post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    keywords: post.keywords,
    absoluteTitle: true,
    image: post.coverImage
      ? absoluteUrl(post.coverImage.src)
      : absoluteUrl(`/blog/${post.slug}/opengraph-image`),
    type: "article",
    publishedTime: post.datePublished,
    modifiedTime: post.dateModified ?? post.datePublished,
  });
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const resolved = await resolvePost(slug);
  if (!resolved) notFound();

  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const raw = resolved.kind === "cms" ? cmsToPost(resolved.post) : resolved.post;
  const post = localizePost(raw, locale);
  const relatedRaw =
    resolved.kind === "static"
      ? getRelatedPosts(resolved.post)
      : (await getMergedPosts())
          .filter((p) => p.slug !== post.slug && p.category === post.category)
          .slice(0, 3);
  const related = localizePosts(relatedRaw, locale);
  const enquiryType = enquiryTypeForPostCategory(post.category);
  const source = `/blog/${post.slug}`;

  const crumbs = [
    { name: dict.common.home, href: "/" },
    { name: dict.common.blog, href: "/blog" },
    { name: post.title, href: `/blog/${post.slug}` },
  ];

  return (
    <>
      <PageHeader
        eyebrow={translateCategory(dict, post.category)}
        title={post.title}
        crumbs={crumbs}
        description={post.description}
      >
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-foreground/70">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDaysIcon className="size-4" />
              <time dateTime={post.datePublished}>{formatPostDate(post.datePublished, locale)}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ClockIcon className="size-4" />
              {post.readingMinutes} {dict.common.minRead}
            </span>
            <span className="inline-flex flex-wrap items-center gap-1.5">
              <TagIcon className="size-4" />
              {post.tags.slice(0, 4).join(" · ")}
            </span>
          </div>
          <WhatsAppShare
            title={post.title}
            description={post.excerpt}
            path={`/blog/${post.slug}`}
            shareLabel={dict.blogPost.share}
            buttonLabel={dict.blogPost.shareOnWhatsApp}
            ariaLabel={dict.blogPost.shareOnWhatsAppAria}
            tone="onDark"
          />
        </div>
      </PageHeader>

      <article className="container-page py-12 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_260px]">
          <div className="min-w-0">
            {post.coverImage ? (
              <ArticleFigure
                src={post.coverImage.src}
                alt={post.coverImage.alt}
                caption={post.coverImage.caption}
                width={post.coverImage.width ?? 1280}
                height={post.coverImage.height ?? 720}
                priority
                branded
                creative={post.coverImage.creative}
              />
            ) : null}

            <QuickAnswer className={post.coverImage ? "mb-8 mt-8" : "mb-8"} label={dict.common.inShort}>
              <p>{post.quickAnswer}</p>
            </QuickAnswer>

            {post.keyTakeaways?.length ? (
              <KeyTakeaways items={post.keyTakeaways} title={dict.common.keyTakeaways} />
            ) : null}

            <div className="mt-10">
              {resolved.kind === "cms" ? (
                <ContentBlocks blocks={resolved.post.body_blocks ?? []} />
              ) : (
                <div className="article">
                  <post.Body />
                </div>
              )}
            </div>

            <WhatsAppShare
              title={post.title}
              description={post.excerpt}
              path={`/blog/${post.slug}`}
              shareLabel={dict.blogPost.share}
              buttonLabel={dict.blogPost.shareOnWhatsApp}
              ariaLabel={dict.blogPost.shareOnWhatsAppAria}
              className="mt-10"
            />

            {post.sources?.length ? (
              <section aria-labelledby="sources" className="mt-12 rounded-2xl border bg-muted/40 p-5 sm:p-6">
                <h2 id="sources" className="mb-3 font-heading text-base font-bold">
                  {dict.common.sources}
                </h2>
                <ul className="flex flex-col gap-2">
                  {post.sources.map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="inline-flex items-start gap-1.5 text-sm text-primary hover:underline"
                      >
                        <ExternalLinkIcon className="mt-0.5 size-3.5 shrink-0" />
                        <span>
                          {source.title}
                          <span className="text-muted-foreground"> — {source.publisher}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {post.faqs.length ? (
              <FaqSection
                items={post.faqs}
                className="mt-14"
                description={dict.blogPost.faqDesc.replace(
                  "{topic}",
                  post.tags[0] ?? "Bhogapuram",
                )}
              />
            ) : null}
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-24 flex flex-col gap-8">
              {post.toc?.length ? (
                <nav aria-labelledby="toc" className="flex flex-col gap-3">
                  <h2
                    id="toc"
                    className="text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase"
                  >
                    {dict.common.onThisPage}
                  </h2>
                  <ul className="flex flex-col gap-2 border-l">
                    {post.toc.map((entry) => (
                      <li key={entry.id}>
                        <a
                          href={`#${entry.id}`}
                          className="-ml-px block border-l-2 border-transparent pl-3 text-sm text-muted-foreground transition-colors hover:border-gold hover:text-foreground"
                        >
                          {entry.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ) : null}

              <div className="flex flex-col gap-3">
                <h2 className="text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase">
                  {dict.common.topics}
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="font-normal">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>

        <Separator className="my-14" />

        {related.length ? (
          <section aria-labelledby="related">
            <h2 id="related" className="mb-8 text-2xl font-bold sm:text-3xl">
              {dict.common.keepReading}
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <PostCard key={item.slug} post={item} />
              ))}
            </div>
          </section>
        ) : null}

        <div className="mt-16 flex flex-col gap-10">
          <LeadPanel enquiryType={enquiryType} source={source} />
          <CtaBand
            title={dict.blogPost.ctaTitle}
            description={dict.blogPost.ctaDesc}
            primary={{
              label: dict.blogPost.getInTouch,
              href: `/contact?type=${enquiryType}&source=${encodeURIComponent(source)}`,
            }}
            secondary={{ label: dict.blogPost.browseGuides, href: "/blog" }}
          />
        </div>
      </article>

      <JsonLd
        data={graph(
          articleSchema({
            title: post.title,
            description: post.description,
            path: `/blog/${post.slug}`,
            datePublished: post.datePublished,
            dateModified: post.dateModified,
            keywords: post.keywords,
            section: post.category,
            image: post.coverImage?.src,
          }),
          breadcrumbSchema(crumbs),
          ...(post.faqs.length ? [faqSchema(post.faqs)] : []),
        )}
      />
    </>
  );
}
