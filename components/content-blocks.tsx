import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRightIcon, ScanSearchIcon } from "lucide-react";

import { Reveal, Stagger } from "@/components/motion/reveal";
import { SectionFlight } from "@/components/section-flight";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Layout primitives                                                          */
/* -------------------------------------------------------------------------- */

export function Section({
  children,
  className,
  ...props
}: React.ComponentProps<"section">) {
  return (
    <section className={cn("py-16 sm:py-20", className)} {...props}>
      {children}
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  action?: { label: string; href: string };
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <Reveal
      className={cn(
        "mb-10 flex flex-col gap-3",
        align === "center" && "items-center text-center",
        action && "sm:flex-row sm:items-end sm:justify-between sm:gap-8"
      )}
    >
      <div className={cn("flex flex-col gap-3", align === "center" && "items-center")}>
        {eyebrow ? (
          <span className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-gold uppercase">
            <SectionFlight />
            {eyebrow}
          </span>
        ) : null}
        <Tag className="text-3xl font-bold sm:text-4xl">{title}</Tag>
        {description ? (
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>
        ) : null}
      </div>
      {action ? (
        <Link
          href={action.href}
          className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
        >
          {action.label}
          <ArrowUpRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      ) : null}
    </Reveal>
  );
}

/* -------------------------------------------------------------------------- */
/*  Answer Engine Optimisation blocks                                          */
/* -------------------------------------------------------------------------- */

/**
 * The single most important block on any page for AI search. It states a
 * complete, quotable answer in the first ~50 words, is marked up as
 * `speakable`, and sits above the fold so extraction models find it first.
 */
export function QuickAnswer({
  question,
  children,
  className,
  label,
}: {
  question?: string;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  const heading = label ?? (question ? "Quick answer" : "In short");
  return (
    <aside
      className={cn(
        "quick-answer relative overflow-hidden rounded-2xl border border-gold/35 bg-accent/50 p-5 sm:p-6",
        className
      )}
      aria-label={heading}
    >
      <div className="flex items-center gap-2 pb-2">
        <ScanSearchIcon className="size-4 text-gold" strokeWidth={1.75} />
        <span className="text-xs font-bold tracking-[0.14em] text-accent-foreground uppercase">
          {heading}
        </span>
      </div>
      {question ? (
        <p className="pb-1.5 font-heading text-base font-bold text-foreground">
          {question}
        </p>
      ) : null}
      <div className="text-[1.02rem] leading-relaxed text-foreground/90">{children}</div>
    </aside>
  );
}

export function KeyTakeaways({
  items,
  title = "Key takeaways",
}: {
  items: string[];
  title?: string;
}) {
  return (
    <section aria-labelledby="key-takeaways" className="rounded-2xl border bg-card p-5 sm:p-6">
      <h2 id="key-takeaways" className="mb-3 font-heading text-base font-bold">
        {title}
      </h2>
      <Stagger as="ul" step={55} className="flex flex-col gap-2.5">
        {items.map((item) => (
          <li
            key={item}
            data-reveal="fade-right"
            className="flex gap-3 text-[0.97rem] leading-relaxed"
          >
            <span
              aria-hidden
              className="mt-2 size-1.5 shrink-0 rounded-full bg-gold"
            />
            <span className="text-foreground/85">{item}</span>
          </li>
        ))}
      </Stagger>
    </section>
  );
}

/**
 * A tight label/value table. Answer engines lift these almost verbatim when a
 * user asks "what is the runway length of Bhogapuram airport" and similar.
 */
export function KeyFacts({
  caption,
  rows,
  className,
}: {
  caption: string;
  rows: { label: string; value: ReactNode }[];
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-2xl border bg-card", className)}>
      <table className="w-full border-collapse text-left text-sm">
        <caption className="border-b bg-primary px-5 py-3 text-left font-heading text-sm font-bold text-primary-foreground">
          {caption}
        </caption>
        <tbody data-stagger="" style={{ "--stagger-step": "45ms" } as React.CSSProperties}>
          {rows.map((row, index) => (
            <tr
              key={row.label}
              data-reveal="fade-right"
              className={cn("border-b last:border-b-0", index % 2 === 1 && "bg-muted/40")}
            >
              <th
                scope="row"
                className="w-2/5 px-5 py-3 align-top font-medium text-muted-foreground"
              >
                {row.label}
              </th>
              <td className="px-5 py-3 align-top font-medium text-foreground">
                {row.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function StatGrid({
  items,
}: {
  items: { value: string; label: string; hint?: string }[];
}) {
  return (
    <Stagger as="dl" step={80} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <Card
          key={item.label}
          data-reveal="fade-up"
          className="border-border/70 transition-all duration-300 hover:-translate-y-1 hover:border-gold/45 hover:shadow-lg"
        >
          <CardContent className="flex flex-col gap-1 p-5">
            <dt className="order-2 text-sm font-medium text-muted-foreground">
              {item.label}
            </dt>
            <dd className="order-1 font-heading text-2xl font-extrabold text-primary sm:text-[1.75rem]">
              {item.value}
            </dd>
            {item.hint ? (
              <p className="order-3 pt-1 text-xs text-muted-foreground/80">{item.hint}</p>
            ) : null}
          </CardContent>
        </Card>
      ))}
    </Stagger>
  );
}

/* -------------------------------------------------------------------------- */
/*  Conversion                                                                 */
/* -------------------------------------------------------------------------- */

export function CtaBand({
  title,
  description,
  primary,
  secondary,
}: {
  title: string;
  description: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <Reveal
      variant="scale-in"
      className="bg-aurora relative overflow-hidden rounded-3xl bg-ink px-6 py-12 text-ink-foreground sm:px-12 sm:py-14"
    >
      <div className="bg-grid absolute inset-0 opacity-40" aria-hidden />
      <div className="relative flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex max-w-2xl flex-col gap-2.5">
          <h2 className="font-heading text-2xl font-bold sm:text-3xl">{title}</h2>
          <p className="text-ink-foreground/75">{description}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Link
            href={primary.href}
            className={cn(
              buttonVariants({ size: "lg" }),
              "group bg-gold text-gold-foreground shadow-lg shadow-gold/20 transition-all hover:-translate-y-0.5 hover:bg-gold/90 hover:shadow-xl hover:shadow-gold/25"
            )}
          >
            {primary.label}
            <ArrowUpRightIcon data-icon="inline-end" />
          </Link>
          {secondary ? (
            <Link
              href={secondary.href}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "border-white/25 bg-transparent text-ink-foreground transition-all hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10 hover:text-ink-foreground"
              )}
            >
              {secondary.label}
            </Link>
          ) : null}
        </div>
      </div>
    </Reveal>
  );
}
