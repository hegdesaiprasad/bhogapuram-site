"use client";

import { useActionState, useEffect, useId, useState } from "react";
import { CircleAlertIcon, CircleCheckIcon, LoaderCircleIcon, SendIcon } from "lucide-react";
import { toast } from "sonner";

import { submitLead } from "@/app/contact/actions";
import { initialLeadFormState, type EnquiryType } from "@/lib/contact-form";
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
import { cn } from "@/lib/utils";

type ContactFormProps = {
  defaultEnquiryType?: EnquiryType;
  source?: string;
  variant?: "full" | "compact";
};

export function ContactForm(props: ContactFormProps) {
  const [formKey, setFormKey] = useState(0);

  return (
    <ContactFormFields
      key={formKey}
      {...props}
      onReset={() => setFormKey((key) => key + 1)}
    />
  );
}

function ContactFormFields({
  defaultEnquiryType = "general",
  source = "/contact",
  variant = "full",
  onReset,
}: ContactFormProps & { onReset: () => void }) {
  const compact = variant === "compact";
  const uid = useId();
  const { dictionary } = useI18n();
  const t = dictionary.contactForm;
  const enquiryTypeOptions = t.enquiryTypes;
  const [enquiryType, setEnquiryType] = useState<EnquiryType>(defaultEnquiryType);
  const [state, formAction, pending] = useActionState(submitLead, initialLeadFormState);

  const nameId = `${uid}-name`;
  const emailId = `${uid}-email`;
  const phoneId = `${uid}-phone`;
  const typeId = `${uid}-type`;
  const typeLabelId = `${uid}-type-label`;
  const cityId = `${uid}-city`;
  const messageId = `${uid}-message`;

  useEffect(() => {
    if (state.status === "success") {
      toast.success(t.sentTitle, { description: t.sentToast });
    } else if (state.status === "error") {
      toast.error(t.submitFailed, { description: state.message });
    }
  }, [state, t.sentTitle, t.sentToast, t.submitFailed]);

  if (state.status === "success") {
    const first = state.name ? `, ${state.name.split(" ")[0]}` : "";
    const emailBit = state.email ? `, ${state.email}` : "";
    return (
      <div
        role="status"
        aria-live="polite"
        className={cn(
          "flex flex-col items-start gap-4 rounded-2xl border border-gold/40 bg-accent/50 p-6",
          compact && "p-5",
        )}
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
        <Button type="button" variant="outline" onClick={onReset}>
          {t.sendAnother}
        </Button>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-6">
      <input type="hidden" name="enquiry_type" value={enquiryType} />
      <input type="hidden" name="source" value={source} />
      <div className="absolute -left-[10000px] top-auto size-px overflow-hidden" aria-hidden>
        <label htmlFor={`${uid}-website`}>Website</label>
        <input
          id={`${uid}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <FieldGroup>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor={nameId}>{t.yourName}</FieldLabel>
            <Input
              id={nameId}
              name="name"
              autoComplete="name"
              required
              minLength={2}
              maxLength={120}
              placeholder="Ramesh Kumar"
            />
          </Field>

          <Field>
            <FieldLabel htmlFor={emailId}>{t.email}</FieldLabel>
            <Input
              id={emailId}
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={320}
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
              required={compact}
              maxLength={40}
              placeholder="8500993937"
            />
            {compact ? null : <FieldDescription>{t.phoneHint}</FieldDescription>}
          </Field>

          {compact ? null : (
            <Field>
              <FieldLabel htmlFor={cityId}>{t.city}</FieldLabel>
              <Input
                id={cityId}
                name="city"
                autoComplete="address-level2"
                maxLength={120}
                placeholder="Visakhapatnam"
              />
              <FieldDescription>{t.cityHint}</FieldDescription>
            </Field>
          )}
        </div>

        {compact ? null : (
        <Field>
          <FieldLabel htmlFor={typeId} id={typeLabelId}>
            {t.enquiryType}
          </FieldLabel>
          <Select
            items={[...enquiryTypeOptions]}
            value={enquiryType}
            onValueChange={(value) => {
              if (
                value === "property" ||
                value === "hotel" ||
                value === "advertising" ||
                value === "news-tip" ||
                value === "general"
              ) {
                setEnquiryType(value);
              }
            }}
          >
            <SelectTrigger
              id={typeId}
              aria-labelledby={`${typeLabelId} ${typeId}`}
              className="w-full"
            >
              <SelectValue placeholder={t.chooseMatch} />
            </SelectTrigger>
            <SelectContent>
              {enquiryTypeOptions.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldDescription>{t.typeHint}</FieldDescription>
        </Field>
        )}

        <Field>
          <FieldLabel htmlFor={messageId}>{t.message}</FieldLabel>
          <Textarea
            id={messageId}
            name="message"
            required
            minLength={10}
            maxLength={5000}
            rows={compact ? 4 : 6}
            className={compact ? "min-h-24" : "min-h-32"}
            placeholder={compact ? t.compactPlaceholder : t.messagePlaceholder}
          />
          {compact ? null : <FieldDescription>{t.messageHint}</FieldDescription>}
        </Field>
      </FieldGroup>

      {state.status === "error" ? (
        <div
          role="alert"
          aria-live="polite"
          className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/8 p-4 text-sm text-foreground"
        >
          <CircleAlertIcon className="mt-0.5 size-4 shrink-0 text-destructive" />
          <p>{state.message}</p>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? (
            <LoaderCircleIcon className="animate-spin" data-icon="inline-start" />
          ) : (
            <SendIcon data-icon="inline-start" />
          )}
          {pending ? t.sending : compact ? t.sendCompact : t.send}
        </Button>
        <p className="text-sm text-muted-foreground">{t.replyNote}</p>
      </div>
    </form>
  );
}
