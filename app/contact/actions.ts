"use server";

import { headers } from "next/headers";

import { createServiceClient } from "@/lib/supabase/admin";

export const enquiryTypes = [
  "property",
  "hotel",
  "advertising",
  "news-tip",
  "general",
] as const;

export type EnquiryType = (typeof enquiryTypes)[number];

export type LeadFormState = {
  status: "idle" | "success" | "error";
  message: string;
  name?: string;
  email?: string;
};

export const initialLeadFormState: LeadFormState = {
  status: "idle",
  message: "",
};

function text(formData: FormData, key: string, maxLength: number) {
  return String(formData.get(key) ?? "").trim().slice(0, maxLength);
}

function isEnquiryType(value: string): value is EnquiryType {
  return enquiryTypes.some((type) => type === value);
}

function safeSource(value: string) {
  return value.startsWith("/") ? value.slice(0, 240) : "/contact";
}

export async function submitLead(
  _previousState: LeadFormState,
  formData: FormData,
): Promise<LeadFormState> {
  const name = text(formData, "name", 120);
  const email = text(formData, "email", 320).toLowerCase();
  const phone = text(formData, "phone", 40);
  const city = text(formData, "city", 120);
  const enquiryType = text(formData, "enquiry_type", 32);
  const message = text(formData, "message", 5000);
  const source = safeSource(text(formData, "source", 240));
  const website = text(formData, "website", 200);

  // Quietly accept honeypot submissions so bots do not learn how to bypass it.
  if (website) {
    return { status: "success", message: "Thanks — your enquiry was received.", name, email };
  }

  if (name.length < 2) {
    return { status: "error", message: "Please enter your full name." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: "error", message: "Please enter a valid email address." };
  }
  if (!isEnquiryType(enquiryType)) {
    return { status: "error", message: "Please choose an enquiry type." };
  }
  if (message.length < 10) {
    return { status: "error", message: "Please add a little more detail to your message." };
  }

  try {
    const requestHeaders = await headers();
    const userAgent = (requestHeaders.get("user-agent") ?? "unknown").slice(0, 500);
    const admin = createServiceClient();
    const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();

    const [{ count: emailCount, error: emailRateError }, { count: agentCount, error: agentRateError }] =
      await Promise.all([
        admin
          .from("leads")
          .select("id", { count: "exact", head: true })
          .eq("email", email)
          .gte("created_at", since),
        admin
          .from("leads")
          .select("id", { count: "exact", head: true })
          .eq("user_agent", userAgent)
          .gte("created_at", since),
      ]);

    if (emailRateError || agentRateError) {
      console.error("Lead rate-limit check failed", emailRateError?.message ?? agentRateError?.message);
      return {
        status: "error",
        message: "The enquiry service is being configured. Please email us directly for now.",
      };
    }

    if ((emailCount ?? 0) >= 3 || (agentCount ?? 0) >= 8) {
      return {
        status: "error",
        message: "Too many enquiries were sent recently. Please wait ten minutes and try again.",
      };
    }

    const { error } = await admin.from("leads").insert({
      name,
      email,
      phone,
      city,
      enquiry_type: enquiryType,
      message,
      source,
      user_agent: userAgent,
    });

    if (error) {
      console.error("Lead insert failed", error.message);
      return {
        status: "error",
        message: "We could not save your enquiry. Please try again or email us directly.",
      };
    }

    return {
      status: "success",
      message: "Thanks — your enquiry was received.",
      name,
      email,
    };
  } catch (error) {
    console.error("Lead submission failed", error);
    return {
      status: "error",
      message: "We could not save your enquiry. Please try again or email us directly.",
    };
  }
}
