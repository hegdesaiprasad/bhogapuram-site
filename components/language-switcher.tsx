"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { setLocale } from "@/lib/i18n/actions";
import { localeLabels, type Locale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({
  locale,
  className,
  tone = "light",
}: {
  locale: Locale;
  className?: string;
  tone?: "light" | "dark";
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function choose(next: Locale) {
    if (next === locale) return;
    startTransition(async () => {
      await setLocale(next);
      router.refresh();
    });
  }

  const dark = tone === "dark";

  return (
    <div
      role="group"
      aria-label={locale === "te" ? "భాష" : "Language"}
      className={cn(
        "inline-flex items-center rounded-full border p-0.5 text-xs font-semibold",
        dark ? "border-white/20 bg-white/8" : "border-border bg-background",
        pending && "opacity-70",
        className,
      )}
    >
      {(["en", "te"] as const).map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            disabled={pending}
            onClick={() => choose(code)}
            className={cn(
              "rounded-full px-2.5 py-1 transition-colors",
              dark
                ? active
                  ? "bg-gold text-gold-foreground"
                  : "text-ink-foreground/70 hover:text-ink-foreground"
                : active
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
            )}
          >
            {localeLabels[code].short}
          </button>
        );
      })}
    </div>
  );
}
