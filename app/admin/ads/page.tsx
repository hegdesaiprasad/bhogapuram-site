import Link from "next/link";

import { listAdsForAdmin } from "@/lib/cms";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminAdsPage() {
  const ads = await listAdsForAdmin();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-heading text-3xl font-bold">Commercial ads</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Control sponsored placements on the homepage.
          </p>
        </div>
        <Link href="/admin/ads/new" className={cn(buttonVariants({ size: "lg" }))}>
          New ad
        </Link>
      </div>

      <div className="overflow-hidden rounded-2xl border bg-background">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-muted/50 text-xs tracking-wide text-muted-foreground uppercase">
            <tr>
              <th className="px-4 py-3 font-semibold">Title</th>
              <th className="px-4 py-3 font-semibold">Slot</th>
              <th className="px-4 py-3 font-semibold">Active</th>
              <th className="px-4 py-3 font-semibold">Priority</th>
            </tr>
          </thead>
          <tbody>
            {ads.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-muted-foreground">
                  No ads yet. Create a homepage commercial placement.
                </td>
              </tr>
            ) : (
              ads.map((ad) => (
                <tr key={ad.id} className="border-b last:border-0">
                  <td className="px-4 py-3">
                    <Link
                      href={`/admin/ads/${ad.id}`}
                      className="font-medium text-primary hover:underline"
                    >
                      {ad.title}
                    </Link>
                    {ad.sponsor_name ? (
                      <p className="text-xs text-muted-foreground">{ad.sponsor_name}</p>
                    ) : null}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">{ad.slot_key}</td>
                  <td className="px-4 py-3">{ad.active ? "Yes" : "No"}</td>
                  <td className="px-4 py-3">{ad.priority}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
