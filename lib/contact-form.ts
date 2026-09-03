/**
 * Shared shape of the public contact form.
 *
 * These live outside `app/contact/actions.ts` because a `"use server"` module
 * may only export async functions — exporting a constant from it throws
 * "A \"use server\" file can only export async functions, found object" at
 * runtime and takes the whole form down. The client component and the Server
 * Action both import from here instead.
 */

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

export function isEnquiryType(value: string): value is EnquiryType {
  return enquiryTypes.some((type) => type === value);
}
