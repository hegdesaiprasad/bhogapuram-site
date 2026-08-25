"use client";

import { useState, useTransition } from "react";
import { PlusIcon, Trash2Icon, UploadIcon } from "lucide-react";

import { deletePost, savePost, uploadMedia } from "@/app/admin/actions";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  emptyParagraph,
  newBlockId,
  POST_CATEGORIES,
  type CmsPost,
  type ContentBlock,
  type ContentBlockType,
} from "@/lib/cms-types";
import { cn } from "@/lib/utils";

type Props = {
  post?: CmsPost | null;
};

const blockLabels: Record<ContentBlockType, string> = {
  paragraph: "Paragraph",
  heading: "Heading",
  image: "Image",
  video: "Video file",
  youtube: "YouTube URL",
};

export function PostEditor({ post }: Props) {
  const [blocks, setBlocks] = useState<ContentBlock[]>(
    post?.body_blocks?.length ? post.body_blocks : [emptyParagraph()],
  );
  const [pending, startTransition] = useTransition();
  const [uploadMsg, setUploadMsg] = useState<string | null>(null);

  function updateBlock(id: string, patch: Partial<ContentBlock>) {
    setBlocks((prev) => prev.map((b) => (b.id === id ? { ...b, ...patch } : b)));
  }

  function addBlock(type: ContentBlockType) {
    const base: ContentBlock = { id: newBlockId(), type };
    if (type === "paragraph") base.text = "";
    if (type === "heading") {
      base.text = "";
      base.level = 2;
    }
    if (type === "image" || type === "video" || type === "youtube") {
      base.url = "";
      base.alt = "";
      base.caption = "";
    }
    setBlocks((prev) => [...prev, base]);
  }

  function removeBlock(id: string) {
    setBlocks((prev) => (prev.length <= 1 ? prev : prev.filter((b) => b.id !== id)));
  }

  async function onUpload(file: File, blockId: string, kind: "image" | "video") {
    setUploadMsg("Uploading…");
    const fd = new FormData();
    fd.set("file", file);
    fd.set("bucket", "post-media");
    try {
      const result = await uploadMedia(fd);
      updateBlock(blockId, {
        url: result.url,
        type: kind,
        alt: kind === "image" ? file.name : undefined,
      });
      setUploadMsg("Uploaded");
    } catch (error) {
      setUploadMsg(error instanceof Error ? error.message : "Upload failed");
    }
  }

  return (
    <form
      action={(formData) => {
        formData.set("body_blocks", JSON.stringify(blocks));
        startTransition(() => {
          void savePost(formData);
        });
      }}
      className="flex flex-col gap-8"
    >
      {post?.id ? <input type="hidden" name="id" value={post.id} /> : null}

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Title" name="title" defaultValue={post?.title} required />
        <Field label="Slug" name="slug" defaultValue={post?.slug} placeholder="auto-from-title" />
        <Field label="Meta title" name="meta_title" defaultValue={post?.meta_title ?? ""} />
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="category">Category</Label>
          <select
            id="category"
            name="category"
            defaultValue={post?.category ?? "Business"}
            className="h-9 rounded-lg border bg-background px-3 text-sm"
          >
            {POST_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <Field
          label="Reading minutes"
          name="reading_minutes"
          type="number"
          defaultValue={String(post?.reading_minutes ?? 5)}
        />
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="status">Status</Label>
          <select
            id="status"
            name="status"
            defaultValue={post?.status ?? "draft"}
            className="h-9 rounded-lg border bg-background px-3 text-sm"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>
        <Field
          label="Cover image URL"
          name="cover_image_url"
          defaultValue={post?.cover_image_url ?? ""}
        />
        <Field
          label="Tone"
          name="tone"
          defaultValue={post?.tone ?? "azure"}
          placeholder="azure | gold | sea | ink"
        />
      </div>

      <div className="grid gap-4">
        <Area label="Description" name="description" defaultValue={post?.description} rows={2} />
        <Area label="Excerpt" name="excerpt" defaultValue={post?.excerpt} rows={2} />
        <Area
          label="Quick answer"
          name="quick_answer"
          defaultValue={post?.quick_answer}
          rows={3}
        />
        <Field
          label="Tags (comma-separated)"
          name="tags"
          defaultValue={(post?.tags ?? []).join(", ")}
        />
        <Field
          label="Keywords (comma-separated)"
          name="keywords"
          defaultValue={(post?.keywords ?? []).join(", ")}
        />
        <Field
          label="Key takeaways (comma-separated)"
          name="key_takeaways"
          defaultValue={(post?.key_takeaways ?? []).join(", ")}
        />
        <Field
          label="Published at (ISO)"
          name="date_published"
          defaultValue={post?.date_published ?? new Date().toISOString()}
        />
        <label className="inline-flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="featured"
            defaultChecked={post?.featured}
            className="size-4 rounded border"
          />
          Featured on homepage
        </label>
      </div>

      <section className="rounded-2xl border bg-background p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-lg font-bold">Body blocks</h2>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(blockLabels) as ContentBlockType[]).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => addBlock(type)}
                className={cn(buttonVariants({ size: "sm", variant: "outline" }))}
              >
                <PlusIcon />
                {blockLabels[type]}
              </button>
            ))}
          </div>
        </div>
        {uploadMsg ? <p className="mb-3 text-xs text-muted-foreground">{uploadMsg}</p> : null}

        <div className="flex flex-col gap-4">
          {blocks.map((block, index) => (
            <div key={block.id} className="rounded-xl border bg-muted/20 p-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                  {index + 1}. {blockLabels[block.type]}
                </p>
                <button
                  type="button"
                  onClick={() => removeBlock(block.id)}
                  className={cn(buttonVariants({ size: "icon-sm", variant: "ghost" }))}
                  aria-label="Remove block"
                >
                  <Trash2Icon />
                </button>
              </div>

              {block.type === "paragraph" || block.type === "heading" ? (
                <Textarea
                  value={block.text ?? ""}
                  onChange={(e) => updateBlock(block.id, { text: e.target.value })}
                  rows={block.type === "heading" ? 2 : 4}
                />
              ) : null}

              {block.type === "heading" ? (
                <select
                  className="mt-2 h-9 rounded-lg border bg-background px-3 text-sm"
                  value={block.level ?? 2}
                  onChange={(e) =>
                    updateBlock(block.id, { level: Number(e.target.value) as 2 | 3 })
                  }
                >
                  <option value={2}>H2</option>
                  <option value={3}>H3</option>
                </select>
              ) : null}

              {block.type === "youtube" ? (
                <div className="flex flex-col gap-2">
                  <Input
                    placeholder="https://www.youtube.com/watch?v=…"
                    value={block.url ?? ""}
                    onChange={(e) => updateBlock(block.id, { url: e.target.value })}
                  />
                  <Input
                    placeholder="Caption (optional)"
                    value={block.caption ?? ""}
                    onChange={(e) => updateBlock(block.id, { caption: e.target.value })}
                  />
                </div>
              ) : null}

              {block.type === "image" || block.type === "video" ? (
                <div className="flex flex-col gap-2">
                  <Input
                    placeholder="Media URL"
                    value={block.url ?? ""}
                    onChange={(e) => updateBlock(block.id, { url: e.target.value })}
                  />
                  <label
                    className={cn(
                      buttonVariants({ size: "sm", variant: "outline" }),
                      "w-fit cursor-pointer",
                    )}
                  >
                    <UploadIcon />
                    Upload {block.type}
                    <input
                      type="file"
                      accept={block.type === "image" ? "image/*" : "video/*"}
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) void onUpload(file, block.id, block.type as "image" | "video");
                      }}
                    />
                  </label>
                  {block.type === "image" ? (
                    <Input
                      placeholder="Alt text"
                      value={block.alt ?? ""}
                      onChange={(e) => updateBlock(block.id, { alt: e.target.value })}
                    />
                  ) : null}
                  <Input
                    placeholder="Caption (optional)"
                    value={block.caption ?? ""}
                    onChange={(e) => updateBlock(block.id, { caption: e.target.value })}
                  />
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={pending}
          className={cn(buttonVariants({ size: "lg" }), "min-w-36")}
        >
          {pending ? "Saving…" : "Save post"}
        </button>
        {post?.id ? (
          <button
            type="submit"
            formAction={(formData) => {
              formData.set("id", post.id);
              formData.set("slug", post.slug);
              startTransition(() => {
                void deletePost(formData);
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

function Field({
  label,
  name,
  defaultValue,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        name={name}
        type={type}
        defaultValue={defaultValue}
        required={required}
        placeholder={placeholder}
      />
    </div>
  );
}

function Area({
  label,
  name,
  defaultValue,
  rows = 3,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  rows?: number;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={name}>{label}</Label>
      <Textarea id={name} name={name} defaultValue={defaultValue} rows={rows} />
    </div>
  );
}
