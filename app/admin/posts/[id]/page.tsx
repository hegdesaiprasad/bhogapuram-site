import { notFound } from "next/navigation";

import { PostEditor } from "@/components/admin/post-editor";
import { getCmsPostById } from "@/lib/cms";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function EditPostPage({ params }: Props) {
  const { id } = await params;
  const post = await getCmsPostById(id);
  if (!post) notFound();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-3xl font-bold">Edit post</h1>
        <p className="mt-1 text-sm text-muted-foreground">/{post.slug}</p>
      </div>
      <PostEditor post={post} />
    </div>
  );
}
