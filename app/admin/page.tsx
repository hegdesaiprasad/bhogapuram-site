import Link from "next/link";

import { listAdsForAdmin, listAllCmsPostsForAdmin } from "@/lib/cms";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [posts, ads] = await Promise.all([listAllCmsPostsForAdmin(), listAdsForAdmin()]);
  const published = posts.filter((p) => p.status === "published").length;
  const activeAds = ads.filter((a) => a.active).length;

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-heading text-3xl font-bold">Dashboard</h1>
        <p className="mt-1 text-muted-foreground">
          Create blog posts with images, videos and YouTube embeds, and manage homepage ads.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Posts", value: posts.length },
          { label: "Published", value: published },
          { label: "Active ads", value: activeAds },
        ].map((card) => (
          <div key={card.label} className="rounded-2xl border bg-background p-5 shadow-sm">
            <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
              {card.label}
            </p>
            <p className="mt-2 font-heading text-3xl font-bold">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/admin/posts/new" className={cn(buttonVariants({ size: "lg" }))}>
          New blog post
        </Link>
        <Link
          href="/admin/ads/new"
          className={cn(buttonVariants({ size: "lg", variant: "outline" }))}
        >
          New commercial ad
        </Link>
      </div>
    </div>
  );
}
