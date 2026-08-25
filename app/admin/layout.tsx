import type { Metadata } from "next";
import Link from "next/link";

import { signOutAdmin } from "@/app/admin/actions";
import { buttonVariants } from "@/components/ui/button";
import { isCmsConfigured } from "@/lib/cms";
import { isAdminEmail } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Bhogaapuram Admin",
  robots: { index: false, follow: false },
};

const nav = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/leads", label: "Leads" },
  { href: "/admin/posts", label: "Blog posts" },
  { href: "/admin/ads", label: "Commercial ads" },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!isCmsConfigured()) {
    return (
      <div className="min-h-screen bg-muted/40 px-4 py-16">
        <div className="mx-auto max-w-xl rounded-2xl border bg-background p-8 shadow-sm">
          <h1 className="font-heading text-2xl font-bold">Admin needs Supabase</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Add your Supabase credentials to <code>.env.local</code> (see{" "}
            <code>.env.example</code>), run the SQL migration in{" "}
            <code>supabase/migrations/</code>, then create an Auth user and set{" "}
            <code>app_metadata.role = &quot;admin&quot;</code>.
          </p>
        </div>
      </div>
    );
  }

  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  const email = data.user?.email ?? null;
  const role = (data.user?.app_metadata as { role?: string } | undefined)?.role;
  const isAdmin = role === "admin" || isAdminEmail(email);

  // Login page renders without the chrome shell when signed out.
  // Child login route still works; for other routes proxy already redirects.

  // Cover the public site chrome so /admin feels like a dedicated app shell.
  return (
    <div className="fixed inset-0 z-[100] overflow-auto bg-[oklch(0.97_0.01_250)]">
      {isAdmin ? (
        <header className="border-b bg-ink text-ink-foreground">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/admin" className="font-heading text-sm font-bold tracking-wide">
                Bhogaapuram Admin
              </Link>
              <nav className="flex flex-wrap gap-1">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-lg px-3 py-1.5 text-sm text-ink-foreground/75 transition-colors hover:bg-white/10 hover:text-ink-foreground"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="hidden text-ink-foreground/60 sm:inline">{email}</span>
              <Link href="/" className="text-ink-foreground/70 hover:text-gold">
                View site
              </Link>
              <form action={signOutAdmin}>
                <button
                  type="submit"
                  className={cn(buttonVariants({ size: "sm", variant: "secondary" }))}
                >
                  Sign out
                </button>
              </form>
            </div>
          </div>
        </header>
      ) : null}
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</div>
    </div>
  );
}
