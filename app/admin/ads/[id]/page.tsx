import { notFound } from "next/navigation";

import { AdEditor } from "@/components/admin/ad-editor";
import { getAdById } from "@/lib/cms";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function EditAdPage({ params }: Props) {
  const { id } = await params;
  const ad = await getAdById(id);
  if (!ad) notFound();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-3xl font-bold">Edit ad</h1>
        <p className="mt-1 font-mono text-sm text-muted-foreground">{ad.slot_key}</p>
      </div>
      <AdEditor ad={ad} />
    </div>
  );
}
