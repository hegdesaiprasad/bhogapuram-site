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

/** Default enquiry type for the sticky bar and similar path-based CTAs. */
export function enquiryTypeForPath(pathname: string): EnquiryType {
  if (pathname.startsWith("/real-estate")) return "property";
  if (pathname.startsWith("/hotels")) return "hotel";
  if (pathname.startsWith("/news")) return "news-tip";
  if (pathname.startsWith("/airport")) return "general";
  if (pathname.startsWith("/tourist-places")) return "general";
  if (pathname.startsWith("/about")) return "general";
  if (pathname.startsWith("/faq")) return "general";
  if (pathname.startsWith("/blog")) return "general";
  if (pathname.startsWith("/contact")) return "general";
  return "property";
}

/** Map a blog post category onto the contact-form enquiry types. */
export function enquiryTypeForPostCategory(category: string): EnquiryType {
  if (category === "Real Estate") return "property";
  if (category === "Hotels & Stays") return "hotel";
  if (category === "Business") return "advertising";
  return "general";
}
