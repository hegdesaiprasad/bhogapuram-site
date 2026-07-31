import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRightIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type Crumb = { name: string; href: string };

export function Breadcrumbs({
  crumbs,
  className,
}: {
  crumbs: Crumb[];
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={cn("text-sm", className)}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1;
          return (
            <li key={crumb.href} className="flex items-center gap-1.5">
              {isLast ? (
                <span aria-current="page" className="text-current/70">
                  {crumb.name}
                </span>
              ) : (
                <>
                  <Link href={crumb.href} className="text-current/60 hover:text-current">
                    {crumb.name}
                  </Link>
                  <ChevronRightIcon className="size-3.5 text-current/40" aria-hidden />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Dark, aurora-lit page header used by every inner route. */
export function PageHeader({
  eyebrow,
  title,
  description,
  crumbs,
  badges,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  crumbs: Crumb[];
  badges?: string[];
  children?: ReactNode;
}) {
  return (
    <header className="bg-aurora relative overflow-hidden bg-ink text-ink-foreground">
      <div className="bg-grid absolute inset-0 opacity-[0.35]" aria-hidden />
      <div className="relative container-page py-12 sm:py-16">
        <Breadcrumbs crumbs={crumbs} className="mb-6 text-ink-foreground" />
        {eyebrow ? (
          <p className="mb-3 text-xs font-bold tracking-[0.16em] text-gold uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="max-w-4xl text-3xl font-extrabold sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-foreground/75 sm:text-lg">
            {description}
          </p>
        ) : null}
        {badges?.length ? (
          <div className="mt-6 flex flex-wrap gap-2">
            {badges.map((badge) => (
              <Badge
                key={badge}
                variant="outline"
                className="border-white/20 bg-white/8 text-ink-foreground/85"
              >
                {badge}
              </Badge>
            ))}
          </div>
        ) : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </header>
  );
}
