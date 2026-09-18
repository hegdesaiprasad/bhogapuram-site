import type { Metadata } from "next";

import { CtaBand, Section } from "@/components/content-blocks";
import { Stagger } from "@/components/motion/reveal";
import { JsonLd } from "@/components/json-ld";
import { LeadPanel } from "@/components/lead-panel";
import { PageHeader } from "@/components/page-header";
import { PostCard } from "@/components/post-card";
import { Separator } from "@/components/ui/separator";
import type { Post } from "@/lib/blog-types";
import { allCategories } from "@/lib/blog";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { localizePosts } from "@/lib/i18n/localize-post";
import { translateCategory } from "@/lib/i18n/nav";
import { getMergedPosts } from "@/lib/posts";
import { breadcrumbSchema, buildMetadata, graph, itemListSchema } from "@/lib/seo";
import { keywordsFor } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Bhogapuram Blog: Airport, Property & Travel",
  description:
    "In-depth guides on Bhogapuram: ASR International Airport flights and facilities, land and plot prices, hotels and stays near the airport, and the best tourist places in North Andhra.",
  path: "/blog",
  keywords: keywordsFor("airport", "realEstate", "stay", "travel"),
});

export const dynamic = "force-dynamic";

export default async function BlogIndexPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  let posts: Post[] = [];
  try {
    posts = localizePosts(await getMergedPosts(), locale);
  } catch (error) {
    console.error("[blog-index] getMergedPosts failed", error);
  }
  const [lead, ...rest] = posts;
  const crumbs = [
    { name: dict.common.home, href: "/" },
    { name: dict.common.blog, href: "/blog" },
  ];

  return (
    <>
      <PageHeader
        eyebrow={dict.blogIndex.eyebrow}
        title={dict.blogIndex.title}
        description={dict.blogIndex.description}
        crumbs={crumbs}
        badges={allCategories.map((c) => translateCategory(dict, c))}
      />

      <Section>
        <div className="container-page">
          {lead ? (
            <>
              <PostCard post={lead} featured className="mb-12" />
              <Separator className="mb-12" />
            </>
          ) : null}

          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </Stagger>

          <div className="mt-16 flex flex-col gap-10">
            <LeadPanel enquiryType="general" source="/blog" />
            <CtaBand
              title={dict.blogIndex.ctaTitle}
              description={dict.blogIndex.ctaDesc}
              primary={{
                label: dict.blogIndex.contactUs,
                href: "/contact?type=general&source=%2Fblog",
              }}
              secondary={{ label: dict.blogIndex.readAirport, href: "/airport" }}
            />
          </div>
        </div>
      </Section>

      <JsonLd
        data={graph(
          breadcrumbSchema(crumbs),
          {
            "@type": "Blog",
            "@id": "https://www.bhogaapuram.com/blog#blog",
            name: dict.blogIndex.title,
            description: dict.blogIndex.description,
          },
          itemListSchema(
            dict.blogIndex.title,
            posts.map((post) => ({
              name: post.title,
              url: `/blog/${post.slug}`,
              description: post.description,
            })),
          ),
        )}
      />
    </>
  );
}
