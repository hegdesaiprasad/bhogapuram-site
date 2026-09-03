import { requireAdmin } from "@/lib/supabase/require-admin";

export const leadTypes = [
  "property",
  "hotel",
  "advertising",
  "news-tip",
  "general",
] as const;

export type LeadType = (typeof leadTypes)[number];

export type Lead = {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  enquiry_type: LeadType;
  message: string;
  source: string;
  user_agent: string | null;
  is_read: boolean;
  created_at: string;
};

export function isLeadType(value: string | undefined): value is LeadType {
  return leadTypes.some((type) => type === value);
}

export async function listLeadsForAdmin(type?: LeadType): Promise<Lead[]> {
  const { admin } = await requireAdmin();
  let query = admin.from("leads").select("*").order("created_at", { ascending: false });
  if (type) query = query.eq("enquiry_type", type);
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return (data ?? []) as Lead[];
}

export async function countUnreadLeadsForAdmin(): Promise<number> {
  const { admin } = await requireAdmin();
  const { count, error } = await admin
    .from("leads")
    .select("id", { count: "exact", head: true })
    .eq("is_read", false);
  if (error) throw new Error(error.message);
  return count ?? 0;
}
