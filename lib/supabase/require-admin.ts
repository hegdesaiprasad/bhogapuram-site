import { createServiceClient } from "@/lib/supabase/admin";
import { isAdminEmail } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

/** Verify the current Supabase session before returning a privileged client. */
export async function requireAdmin() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user?.email) {
    throw new Error("Not authenticated");
  }

  const role = (data.user.app_metadata as { role?: string } | undefined)?.role;
  if (role !== "admin" && !isAdminEmail(data.user.email)) {
    throw new Error("Not authorized");
  }

  return {
    supabase,
    admin: createServiceClient(),
    user: data.user,
  };
}
