"use client";

import { useState } from "react";
import { CheckCircle2Icon, SendIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/lib/i18n/context";

export function NewsletterForm() {
  const [done, setDone] = useState(false);
  const { dictionary } = useI18n();

  if (done) {
    return (
      <p className="flex items-center gap-2 text-sm text-gold">
        <CheckCircle2Icon className="size-4" />
        {dictionary.newsletter.success}
      </p>
    );
  }

  return (
    <form
      className="flex flex-col gap-2 sm:flex-row"
      onSubmit={(event) => {
        event.preventDefault();
        setDone(true);
      }}
    >
      <label htmlFor="newsletter-email" className="sr-only">
        {dictionary.newsletter.emailLabel}
      </label>
      <Input
        id="newsletter-email"
        type="email"
        required
        placeholder="your@email.com"
        className="h-10 border-white/20 bg-white/10 text-ink-foreground placeholder:text-ink-foreground/50"
      />
      <Button type="submit" size="lg" className="h-10 bg-gold text-gold-foreground hover:bg-gold/85">
        <SendIcon data-icon="inline-start" />
        {dictionary.newsletter.subscribe}
      </Button>
    </form>
  );
}
