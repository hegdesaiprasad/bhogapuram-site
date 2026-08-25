"use client";

import { useTransition } from "react";
import { UploadIcon } from "lucide-react";

import { deleteAd, saveAd, uploadMedia } from "@/app/admin/actions";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { HOME_AD_SLOTS, type CmsAd } from "@/lib/cms-types";
import { cn } from "@/lib/utils";
import { useState } from "react";

type Props = {
  ad?: CmsAd | null;
};

export function AdEditor({ ad }: Props) {
  const [pending, startTransition] = useTransition();
  const [imageUrl, setImageUrl] = useState(ad?.image_url ?? "");
  const [videoUrl, setVideoUrl] = useState(ad?.video_url ?? "");
  const [msg, setMsg] = useState<string | null>(null);

  async function onUpload(file: File, kind: "image" | "video") {
    setMsg("Uploading…");
    const fd = new FormData();
    fd.set("file", file);
    fd.set("bucket", "ad-media");
    try {
      const result = await uploadMedia(fd);
      if (kind === "image") setImageUrl(result.url);
      else setVideoUrl(result.url);
      setMsg("Uploaded");
    } catch (error) {
      setMsg(error instanceof Error ? error.message : "Upload failed");
    }
  }

  return (
    <form
      action={(formData) => {
        formData.set("image_url", imageUrl);
        formData.set("video_url", videoUrl);
        startTransition(() => {
          void saveAd(formData);
        });
      }}
      className="flex flex-col gap-6"
    >
      {ad?.id ? <input type="hidden" name="id" value={ad.id} /> : null}

      <div className="grid gap-4 md:grid-cols-2">
        <div className="flex flex-col gap-1.5 md:col-span-2">
          <Label htmlFor="title">Title</Label>
          <Input id="title" name="title" defaultValue={ad?.title} required />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="slot_key">Homepage slot</Label>
          <select
            id="slot_key"
            name="slot_key"
            defaultValue={ad?.slot_key ?? "home_after_overview"}
            className="h-9 rounded-lg border bg-background px-3 text-sm"
          >
            {HOME_AD_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="sponsor_name">Sponsor name</Label>
          <Input id="sponsor_name" name="sponsor_name" defaultValue={ad?.sponsor_name} />
        </div>

        <div className="flex flex-col gap-1.5 md:col-span-2">
          <Label htmlFor="body">Body</Label>
          <Textarea id="body" name="body" defaultValue={ad?.body} rows={3} />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="cta_label">CTA label</Label>
          <Input id="cta_label" name="cta_label" defaultValue={ad?.cta_label ?? "Learn more"} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="cta_href">CTA link</Label>
          <Input id="cta_href" name="cta_href" defaultValue={ad?.cta_href ?? "#"} />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="image_url">Image URL</Label>
          <Input
            id="image_url"
            name="image_url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />
          <label className={cn(buttonVariants({ size: "sm", variant: "outline" }), "w-fit cursor-pointer")}>
            <UploadIcon />
            Upload image
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void onUpload(file, "image");
              }}
            />
          </label>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="video_url">Video file URL</Label>
          <Input
            id="video_url"
            name="video_url"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
          />
          <label className={cn(buttonVariants({ size: "sm", variant: "outline" }), "w-fit cursor-pointer")}>
            <UploadIcon />
            Upload video
            <input
              type="file"
              accept="video/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void onUpload(file, "video");
              }}
            />
          </label>
        </div>

        <div className="flex flex-col gap-1.5 md:col-span-2">
          <Label htmlFor="youtube_url">YouTube URL</Label>
          <Input id="youtube_url" name="youtube_url" defaultValue={ad?.youtube_url ?? ""} />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="starts_at">Starts at (ISO, optional)</Label>
          <Input id="starts_at" name="starts_at" defaultValue={ad?.starts_at ?? ""} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="ends_at">Ends at (ISO, optional)</Label>
          <Input id="ends_at" name="ends_at" defaultValue={ad?.ends_at ?? ""} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="priority">Priority</Label>
          <Input
            id="priority"
            name="priority"
            type="number"
            defaultValue={String(ad?.priority ?? 0)}
          />
        </div>
        <label className="inline-flex items-center gap-2 self-end text-sm">
          <input
            type="checkbox"
            name="active"
            defaultChecked={ad?.active ?? true}
            className="size-4 rounded border"
          />
          Active
        </label>
      </div>

      {msg ? <p className="text-xs text-muted-foreground">{msg}</p> : null}

      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={pending} className={cn(buttonVariants({ size: "lg" }))}>
          {pending ? "Saving…" : "Save ad"}
        </button>
        {ad?.id ? (
          <button
            type="submit"
            formAction={(formData) => {
              formData.set("id", ad.id);
              startTransition(() => {
                void deleteAd(formData);
              });
            }}
            className={cn(buttonVariants({ size: "lg", variant: "destructive" }))}
          >
            Delete
          </button>
        ) : null}
      </div>
    </form>
  );
}
