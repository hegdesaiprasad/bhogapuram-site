"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";

import {
  isLocale,
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  localeLabels,
  type Locale,
} from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

function persistLocaleCookie(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax`;
}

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
  const [selected, setSelected] = useState(locale);

  useEffect(() => {
    setSelected(locale);
  }, [locale]);

  function choose(next: Locale) {
    if (next === selected || !isLocale(next)) return;
    setSelected(next);
    persistLocaleCookie(next);
    startTransition(() => {
      router.refresh();
    });
  }

  const dark = tone === "dark";

  return (
    <div
      role="group"
      aria-label={selected === "te" ? "భాష" : "Language"}
      className={cn(
        "inline-flex items-center rounded-full border p-0.5 text-xs font-semibold",
        dark ? "border-white/20 bg-white/8" : "border-border bg-background",
        pending && "opacity-70",
        className,
      )}
    >
      {(["en", "te"] as const).map((code) => {
        const active = selected === code;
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
