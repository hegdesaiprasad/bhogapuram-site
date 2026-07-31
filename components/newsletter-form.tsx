"use client";

import { useState } from "react";
import { CheckCircle2Icon, SendIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterForm() {
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <p className="flex items-center gap-2 text-sm text-gold">
        <CheckCircle2Icon className="size-4" />
        You&apos;re subscribed. Watch your inbox for Bhogapuram updates.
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
        Email address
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
        Subscribe
      </Button>
    </form>
  );
}
