import { AdEditor } from "@/components/admin/ad-editor";

export const dynamic = "force-dynamic";

export default function NewAdPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-3xl font-bold">New commercial ad</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Place a sponsored band on the homepage and control it from admin.
        </p>
      </div>
      <AdEditor />
    </div>
  );
}
