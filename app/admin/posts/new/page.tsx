import { PostEditor } from "@/components/admin/post-editor";

export const dynamic = "force-dynamic";

export default function NewPostPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-3xl font-bold">New blog post</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Add paragraphs, images, uploaded videos, or YouTube embeds.
        </p>
      </div>
      <PostEditor />
    </div>
  );
}
