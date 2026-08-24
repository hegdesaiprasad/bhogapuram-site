import { signInAdmin } from "@/app/admin/actions";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

type Props = {
  searchParams: Promise<{ error?: string; next?: string }>;
};

export default async function AdminLoginPage({ searchParams }: Props) {
  const params = await searchParams;

  return (
    <div className="mx-auto max-w-md rounded-2xl border bg-background p-8 shadow-sm">
      <h1 className="font-heading text-2xl font-bold">Admin sign in</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Manage blog posts and homepage commercial placements.
      </p>

      {params.error ? (
        <p className="mt-4 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {params.error}
        </p>
      ) : null}

      <form action={signInAdmin} className="mt-6 flex flex-col gap-4">
        <input type="hidden" name="next" value={params.next ?? "/admin"} />
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required autoComplete="username" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
          />
        </div>
        <button type="submit" className={cn(buttonVariants({ size: "lg" }), "w-full")}>
          Sign in
        </button>
      </form>
    </div>
  );
}
