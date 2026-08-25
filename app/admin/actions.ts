"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import type { ContentBlock } from "@/lib/cms-types";
import { isAdminEmail } from "@/lib/supabase/env";
import { requireAdmin } from "@/lib/supabase/require-admin";
import { createClient } from "@/lib/supabase/server";

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function parseList(value: FormDataEntryValue | null): string[] {
  if (typeof value !== "string" || !value.trim()) return [];
  return value
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
}

function parseBlocks(raw: FormDataEntryValue | null): ContentBlock[] {
  if (typeof raw !== "string" || !raw.trim()) return [];
  try {
    const parsed = JSON.parse(raw) as ContentBlock[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function signInAdmin(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const next = String(formData.get("next") ?? "/admin");

  if (!isAdminEmail(email)) {
    redirect(`/admin/login?error=${encodeURIComponent("This email is not an admin.")}`);
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    redirect(`/admin/login?error=${encodeURIComponent(error.message)}`);
  }

  redirect(next.startsWith("/admin") ? next : "/admin");
}

export async function signOutAdmin() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function savePost(formData: FormData) {
  const { admin } = await requireAdmin();
  const id = String(formData.get("id") ?? "").trim() || null;
  const title = String(formData.get("title") ?? "").trim();
  let slug = String(formData.get("slug") ?? "").trim();
  if (!slug) slug = slugify(title);

  const payload = {
    slug,
    title,
    meta_title: String(formData.get("meta_title") ?? "").trim() || null,
    description: String(formData.get("description") ?? "").trim(),
    excerpt: String(formData.get("excerpt") ?? "").trim(),
    category: String(formData.get("category") ?? "Business"),
    tags: parseList(formData.get("tags")),
    keywords: parseList(formData.get("keywords")),
    date_published:
      String(formData.get("date_published") ?? "").trim() || new Date().toISOString(),
    reading_minutes: Number(formData.get("reading_minutes") ?? 5) || 5,
    featured: formData.get("featured") === "on",
    quick_answer: String(formData.get("quick_answer") ?? "").trim(),
    key_takeaways: parseList(formData.get("key_takeaways")),
    tone: String(formData.get("tone") ?? "azure"),
    cover_image_url: String(formData.get("cover_image_url") ?? "").trim() || null,
    body_blocks: parseBlocks(formData.get("body_blocks")),
    status: (String(formData.get("status") ?? "draft") as "draft" | "published"),
    date_modified: new Date().toISOString(),
  };

  let savedId = id;
  if (id) {
    const { error } = await admin.from("posts").update(payload).eq("id", id);
    if (error) throw new Error(error.message);
  } else {
    const { data, error } = await admin.from("posts").insert(payload).select("id").single();
    if (error) throw new Error(error.message);
    savedId = data.id as string;
  }

  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  revalidatePath("/admin");
  revalidatePath("/admin/posts");
  redirect(`/admin/posts/${savedId}`);
}

export async function deletePost(formData: FormData) {
  const { admin } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const slug = String(formData.get("slug") ?? "");
  const { error } = await admin.from("posts").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/blog");
  if (slug) revalidatePath(`/blog/${slug}`);
  revalidatePath("/admin/posts");
  redirect("/admin/posts");
}

export async function saveAd(formData: FormData) {
  const { admin } = await requireAdmin();
  const id = String(formData.get("id") ?? "").trim() || null;

  const payload = {
    slot_key: String(formData.get("slot_key") ?? "home_after_overview"),
    title: String(formData.get("title") ?? "").trim(),
    body: String(formData.get("body") ?? "").trim(),
    image_url: String(formData.get("image_url") ?? "").trim() || null,
    video_url: String(formData.get("video_url") ?? "").trim() || null,
    youtube_url: String(formData.get("youtube_url") ?? "").trim() || null,
    cta_label: String(formData.get("cta_label") ?? "Learn more").trim() || "Learn more",
    cta_href: String(formData.get("cta_href") ?? "#").trim() || "#",
    sponsor_name: String(formData.get("sponsor_name") ?? "").trim(),
    starts_at: String(formData.get("starts_at") ?? "").trim() || null,
    ends_at: String(formData.get("ends_at") ?? "").trim() || null,
    active: formData.get("active") === "on",
    priority: Number(formData.get("priority") ?? 0) || 0,
  };

  let savedId = id;
  if (id) {
    const { error } = await admin.from("ads").update(payload).eq("id", id);
    if (error) throw new Error(error.message);
  } else {
    const { data, error } = await admin.from("ads").insert(payload).select("id").single();
    if (error) throw new Error(error.message);
    savedId = data.id as string;
  }

  revalidatePath("/");
  revalidatePath("/admin/ads");
  redirect(`/admin/ads/${savedId}`);
}

export async function deleteAd(formData: FormData) {
  const { admin } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const { error } = await admin.from("ads").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/");
  revalidatePath("/admin/ads");
  redirect("/admin/ads");
}

export async function setLeadRead(formData: FormData) {
  const { admin } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const isRead = String(formData.get("is_read") ?? "") === "true";
  const { error } = await admin.from("leads").update({ is_read: isRead }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin");
  revalidatePath("/admin/leads");
}

export async function deleteLead(formData: FormData) {
  const { admin } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const { error } = await admin.from("leads").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin");
  revalidatePath("/admin/leads");
}

export async function uploadMedia(formData: FormData) {
  const { admin } = await requireAdmin();
  const file = formData.get("file");
  const bucket = String(formData.get("bucket") ?? "post-media");
  if (!(file instanceof File) || file.size === 0) {
    throw new Error("No file uploaded");
  }
  if (bucket !== "post-media" && bucket !== "ad-media") {
    throw new Error("Invalid bucket");
  }

  const ext = file.name.split(".").pop()?.toLowerCase() || "bin";
  const path = `${Date.now()}-${crypto.randomUUID()}.${ext}`;
  const { error } = await admin.storage.from(bucket).upload(path, file, {
    cacheControl: "3600",
    upsert: false,
    contentType: file.type || undefined,
  });
  if (error) throw new Error(error.message);

  const { data } = admin.storage.from(bucket).getPublicUrl(path);
  return { url: data.publicUrl };
}
