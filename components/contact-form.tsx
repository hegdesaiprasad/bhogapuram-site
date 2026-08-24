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
import { useI18n } from "@/lib/i18n/context";

export function ContactForm() {
  const uid = useId();
  const { dictionary } = useI18n();
  const t = dictionary.contactForm;
  const enquiryTypes = t.enquiryTypes;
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
      toast.error(t.chooseType, {
        description: t.chooseTypeDesc,
      });
      return;
    }

    setSentTo({ name, email });
    setEnquiryType("");

    toast.success(t.sentTitle, {
      description: t.sentToast,
    });
  }

  if (sentTo) {
    const first = sentTo.name ? `, ${sentTo.name.split(" ")[0]}` : "";
    const emailBit = sentTo.email ? `, ${sentTo.email}` : "";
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
            {t.thankYou.replace("{name}", first)}
          </h3>
          <p className="leading-relaxed text-foreground/85">
            {t.thankYouBody.replace("{email}", emailBit)}
          </p>
        </div>
        <Button type="button" variant="outline" onClick={() => setSentTo(null)}>
          {t.sendAnother}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <FieldGroup>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor={nameId}>{t.yourName}</FieldLabel>
            <Input id={nameId} name="name" autoComplete="name" required placeholder="Ramesh Kumar" />
          </Field>

          <Field>
            <FieldLabel htmlFor={emailId}>{t.email}</FieldLabel>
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
            <FieldLabel htmlFor={phoneId}>{t.phone}</FieldLabel>
            <Input
              id={phoneId}
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              placeholder="+91 98480 00000"
            />
            <FieldDescription>{t.phoneHint}</FieldDescription>
          </Field>

          <Field>
            <FieldLabel htmlFor={cityId}>{t.city}</FieldLabel>
            <Input
              id={cityId}
              name="city"
              autoComplete="address-level2"
              placeholder="Visakhapatnam"
            />
            <FieldDescription>{t.cityHint}</FieldDescription>
          </Field>
        </div>

        <Field>
          <FieldLabel htmlFor={typeId} id={typeLabelId}>
            {t.enquiryType}
          </FieldLabel>
          <Select
            items={[...enquiryTypes]}
            name="enquiryType"
            value={enquiryType}
            onValueChange={(value) => setEnquiryType(typeof value === "string" ? value : "")}
          >
            <SelectTrigger
              id={typeId}
              aria-labelledby={`${typeLabelId} ${typeId}`}
              className="w-full"
            >
              <SelectValue placeholder={t.chooseMatch} />
            </SelectTrigger>
            <SelectContent>
              {enquiryTypes.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldDescription>{t.typeHint}</FieldDescription>
        </Field>

        <Field>
          <FieldLabel htmlFor={messageId}>{t.message}</FieldLabel>
          <Textarea
            id={messageId}
            name="message"
            required
            rows={6}
            className="min-h-32"
            placeholder={t.messagePlaceholder}
          />
          <FieldDescription>{t.messageHint}</FieldDescription>
        </Field>
      </FieldGroup>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg">
          <SendIcon data-icon="inline-start" />
          {t.send}
        </Button>
        <p className="text-sm text-muted-foreground">{t.replyNote}</p>
      </div>
    </form>
  );
}
