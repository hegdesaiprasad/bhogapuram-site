import type { Metadata } from "next";

import { CtaBand, Section } from "@/components/content-blocks";
import { Stagger } from "@/components/motion/reveal";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { PostCard } from "@/components/post-card";
import { Separator } from "@/components/ui/separator";
import { allCategories } from "@/lib/blog";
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
  const posts = await getMergedPosts();
  const [lead, ...rest] = posts;
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Guides & analysis"
        title="The Bhogapuram Blog"
        description="Everything worth knowing about Bhogapuram and the Alluri Sitarama Raju International Airport — researched, fact-checked and written for travellers, home buyers and investors."
        crumbs={crumbs}
        badges={allCategories}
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

          <div className="mt-16">
            <CtaBand
              title="Never miss a Bhogapuram update"
              description="Airport milestones, new flight routes, land price movements and hotel openings — delivered as they happen."
              primary={{ label: "Contact us", href: "/contact" }}
              secondary={{ label: "Read the airport guide", href: "/airport" }}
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
            name: "Bhogapuram Blog",
            description:
              "Guides and analysis on Bhogapuram, ASR International Airport, real estate, hotels and travel in North Andhra.",
          },
          itemListSchema(
            "Bhogapuram guides",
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
