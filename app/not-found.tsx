import Link from "next/link";
import type { Metadata } from "next";
import { CompassIcon } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getMainNav } from "@/lib/i18n/nav";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default async function NotFound() {
  const dict = await getDictionary();
  const nav = getMainNav(dict);

  return (
    <div className="bg-aurora flex flex-1 items-center bg-ink text-ink-foreground">
      <div className="container-page flex flex-col items-center gap-6 py-24 text-center">
        <div className="grid size-14 place-items-center rounded-2xl bg-gold/15 text-gold">
          <CompassIcon className="size-7" />
        </div>
        <h1 className="text-4xl font-extrabold sm:text-5xl">{dict.notFound.title}</h1>
        <p className="max-w-md text-ink-foreground/70">{dict.notFound.body}</p>
        <div className="flex flex-wrap justify-center gap-2">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full border border-white/15 px-4 py-2 text-sm text-ink-foreground/80 transition-colors hover:border-gold/60 hover:text-gold"
            >
              {item.title}
            </Link>
          ))}
        </div>
        <Link
          href="/"
          className={cn(
            buttonVariants({ size: "lg" }),
            "mt-2 bg-gold text-gold-foreground hover:bg-gold/85",
          )}
        >
          {dict.notFound.backHome}
        </Link>
      </div>
    </div>
  );
}
