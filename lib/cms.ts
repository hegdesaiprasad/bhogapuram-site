import { getSupabaseEnv } from "@/lib/supabase/env";
import { createClient as createServerClient } from "@/lib/supabase/server";
import type { CmsAd, CmsPost, HomeAdSlotKey } from "@/lib/cms-types";

export function isCmsConfigured() {
  return getSupabaseEnv().isConfigured;
}

export async function listPublishedCmsPosts(): Promise<CmsPost[]> {
  if (!isCmsConfigured()) return [];
  try {
    const supabase = await createServerClient();
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .eq("status", "published")
      .order("date_published", { ascending: false });
    if (error) {
      console.error("listPublishedCmsPosts", error.message);
      return [];
    }
    return (data ?? []) as CmsPost[];
  } catch (error) {
    console.error("listPublishedCmsPosts", error);
    return [];
  }
}

export async function getPublishedCmsPost(slug: string): Promise<CmsPost | null> {
  if (!isCmsConfigured()) return null;
  try {
    const supabase = await createServerClient();
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle();
    if (error) {
      console.error("getPublishedCmsPost", error.message);
      return null;
    }
    return (data as CmsPost | null) ?? null;
  } catch (error) {
    console.error("getPublishedCmsPost", error);
    return null;
  }
}

export async function listAllCmsPostsForAdmin(): Promise<CmsPost[]> {
  const supabase = await createServerClient();
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .order("updated_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as CmsPost[];
}

export async function getCmsPostById(id: string): Promise<CmsPost | null> {
  const supabase = await createServerClient();
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return (data as CmsPost | null) ?? null;
}

export async function getActiveAdForSlot(slotKey: HomeAdSlotKey): Promise<CmsAd | null> {
  if (!isCmsConfigured()) return null;
  try {
    const supabase = await createServerClient();
    const { data, error } = await supabase
      .from("ads")
      .select("*")
      .eq("slot_key", slotKey)
      .eq("active", true)
      .order("priority", { ascending: false })
      .limit(10);
    if (error) {
      console.error("getActiveAdForSlot", error.message);
      return null;
    }
    const now = Date.now();
    const active = ((data ?? []) as CmsAd[]).find((ad) => {
      const startsOk = !ad.starts_at || +new Date(ad.starts_at) <= now;
      const endsOk = !ad.ends_at || +new Date(ad.ends_at) >= now;
      return startsOk && endsOk;
    });
    return active ?? null;
  } catch (error) {
    console.error("getActiveAdForSlot", error);
    return null;
  }
}

export async function listAdsForAdmin(): Promise<CmsAd[]> {
  const supabase = await createServerClient();
  const { data, error } = await supabase
    .from("ads")
    .select("*")
    .order("updated_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as CmsAd[];
}

export async function getAdById(id: string): Promise<CmsAd | null> {
  const supabase = await createServerClient();
  const { data, error } = await supabase
    .from("ads")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return (data as CmsAd | null) ?? null;
}
