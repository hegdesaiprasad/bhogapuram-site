import { createClient } from "@supabase/supabase-js";

import { getSupabaseEnv } from "@/lib/supabase/env";

/** True when the contact form can write to the leads table. */
export function isLeadsConfigured() {
  const { url } = getSupabaseEnv();
  return Boolean(url && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

/** Service-role client for privileged admin writes. Server-only. */
export function createServiceClient() {
  const { url } = getSupabaseEnv();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";

  if (!url || !serviceKey) {
    throw new Error("SUPABASE_SERVICE_ROLE_KEY is required for admin operations.");
  }

  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
