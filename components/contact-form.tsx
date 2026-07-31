"use client";

import { useId, useState, type FormEvent } from "react";
import { CircleCheckIcon, SendIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

/**
 * The site is statically generated and has no server-side mail handler, so this
 * form validates in the browser and confirms locally. To make it deliver, post
 * `formData` in `handleSubmit` to a route handler or a form service and only
 * move to the "sent" state once that request resolves.
 */

const enquiryTypes = [
  { value: "property", label: "Property listing" },
  { value: "hotel", label: "Hotel / homestay listing" },
  { value: "advertising", label: "Advertising" },
  { value: "news-tip", label: "News tip" },
  { value: "general", label: "General enquiry" },
] as const;

export function ContactForm() {
  const uid = useId();
  const [enquiryType, setEnquiryType] = useState("");
  const [sentTo, setSentTo] = useState<{ name: string; email: string } | null>(null);

  const nameId = `${uid}-name`;
  const emailId = `${uid}-email`;
  const phoneId = `${uid}-phone`;
  const typeId = `${uid}-type`;
  const typeLabelId = `${uid}-type-label`;
  const cityId = `${uid}-city`;
  const messageId = `${uid}-message`;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();

    if (!enquiryType) {
      toast.error("Choose an enquiry type", {
        description: "It tells us who should pick up your message.",
      });
      return;
    }

    setSentTo({ name, email });
    setEnquiryType("");

    toast.success("Message sent", {
      description: "We reply to most enquiries within two working days.",
    });
  }

  if (sentTo) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-start gap-4 rounded-2xl border border-gold/40 bg-accent/50 p-6"
      >
        <span className="flex size-10 items-center justify-center rounded-xl bg-gold text-gold-foreground">
          <CircleCheckIcon className="size-5" />
        </span>
        <div className="flex flex-col gap-2">
          <h3 className="font-heading text-lg font-bold">
            Thank you{sentTo.name ? `, ${sentTo.name.split(" ")[0]}` : ""} — your message is with us.
          </h3>
          <p className="leading-relaxed text-foreground/85">
            We read every enquiry and reply to most within two working days
            {sentTo.email ? `, to ${sentTo.email}` : ""}. Listing and advertising enquiries take a
            little longer because we check the property or business first. If your message is time
            sensitive — a flight change or a news tip about the airport — say so in the first line
            and we will move it up the queue.
          </p>
        </div>
        <Button type="button" variant="outline" onClick={() => setSentTo(null)}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <FieldGroup>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor={nameId}>Your name</FieldLabel>
            <Input id={nameId} name="name" autoComplete="name" required placeholder="Ramesh Kumar" />
          </Field>

          <Field>
            <FieldLabel htmlFor={emailId}>Email address</FieldLabel>
            <Input
              id={emailId}
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
            />
          </Field>

          <Field>
            <FieldLabel htmlFor={phoneId}>Phone number</FieldLabel>
            <Input
              id={phoneId}
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              placeholder="+91 98480 00000"
            />
            <FieldDescription>Optional. Useful for listing and site-visit enquiries.</FieldDescription>
          </Field>

          <Field>
            <FieldLabel htmlFor={cityId}>City</FieldLabel>
            <Input
              id={cityId}
              name="city"
              autoComplete="address-level2"
              placeholder="Visakhapatnam"
            />
            <FieldDescription>Where you are writing from, so we can answer locally.</FieldDescription>
          </Field>
        </div>

        <Field>
          <FieldLabel htmlFor={typeId} id={typeLabelId}>
            Enquiry type
          </FieldLabel>
          <Select
            items={enquiryTypes}
            name="enquiryType"
            value={enquiryType}
            onValueChange={(value) => setEnquiryType(typeof value === "string" ? value : "")}
          >
            <SelectTrigger
              id={typeId}
              aria-labelledby={`${typeLabelId} ${typeId}`}
              className="w-full"
            >
              <SelectValue placeholder="Choose the closest match" />
            </SelectTrigger>
            <SelectContent>
              {enquiryTypes.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldDescription>
            Property and hotel listings go to the editorial desk; advertising goes to partnerships.
          </FieldDescription>
        </Field>

        <Field>
          <FieldLabel htmlFor={messageId}>Message</FieldLabel>
          <Textarea
            id={messageId}
            name="message"
            required
            rows={6}
            className="min-h-32"
            placeholder="Tell us what you need. For a property or hotel listing, include the locality, the approval status and a link to photos if you have one."
          />
          <FieldDescription>
            Please do not send documents, payment details or identity proofs through this form.
          </FieldDescription>
        </Field>
      </FieldGroup>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg">
          <SendIcon data-icon="inline-start" />
          Send message
        </Button>
        <p className="text-sm text-muted-foreground">
          We reply to most enquiries within two working days.
        </p>
      </div>
    </form>
  );
}
