import Link from "next/link";
import { CircleIcon, MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";

import { deleteLead, setLeadRead } from "@/app/admin/actions";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { isLeadType, leadTypes, listLeadsForAdmin } from "@/lib/leads";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

const labels = {
  property: "Property",
  hotel: "Hotel / stay",
  advertising: "Advertising",
  "news-tip": "News tip",
  general: "General",
} as const;

export default async function AdminLeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type: rawType } = await searchParams;
  const type = isLeadType(rawType) ? rawType : undefined;
  const leads = await listLeadsForAdmin(type);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-xs font-semibold tracking-widest text-primary uppercase">
          Enquiry inbox
        </p>
        <h1 className="mt-1 font-heading text-3xl font-bold">Leads</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Property, hotel, advertising, news-tip and general enquiries, newest first.
        </p>
      </div>

      <nav className="flex flex-wrap gap-2" aria-label="Filter leads by enquiry type">
        <Link
          href="/admin/leads"
          className={cn(
            buttonVariants({ size: "sm", variant: type ? "outline" : "default" }),
          )}
        >
          All
        </Link>
        {leadTypes.map((leadType) => (
          <Link
            key={leadType}
            href={`/admin/leads?type=${leadType}`}
            className={cn(
              buttonVariants({
                size: "sm",
                variant: type === leadType ? "default" : "outline",
              }),
            )}
          >
            {labels[leadType]}
          </Link>
        ))}
      </nav>

      {leads.length === 0 ? (
        <div className="rounded-2xl border border-dashed bg-background px-6 py-14 text-center">
          <h2 className="font-heading text-lg font-bold">No leads found</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            New website enquiries will appear here after the leads migration is applied.
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {leads.map((lead) => (
            <article
              key={lead.id}
              className={cn(
                "rounded-2xl border bg-background p-5 shadow-sm",
                !lead.is_read && "border-primary/30 ring-1 ring-primary/10",
              )}
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {!lead.is_read ? (
                      <CircleIcon className="size-2 fill-primary text-primary" aria-label="Unread" />
                    ) : null}
                    <h2 className="font-heading text-lg font-bold">{lead.name}</h2>
                    <Badge variant={lead.is_read ? "outline" : "default"}>
                      {labels[lead.enquiry_type]}
                    </Badge>
                    <time className="text-xs text-muted-foreground" dateTime={lead.created_at}>
                      {new Date(lead.created_at).toLocaleString("en-IN", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </time>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                    <a
                      href={`mailto:${lead.email}`}
                      className="inline-flex items-center gap-1.5 text-primary hover:underline"
                    >
                      <MailIcon className="size-4" />
                      {lead.email}
                    </a>
                    {lead.phone ? (
                      <a
                        href={`tel:${lead.phone.replace(/\s/g, "")}`}
                        className="inline-flex items-center gap-1.5 hover:text-primary"
                      >
                        <PhoneIcon className="size-4 text-muted-foreground" />
                        {lead.phone}
                      </a>
                    ) : null}
                    {lead.city ? (
                      <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                        <MapPinIcon className="size-4" />
                        {lead.city}
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-foreground/85">
                    {lead.message}
                  </p>
                  <p className="mt-4 text-xs text-muted-foreground">
                    Source: <span className="font-mono">{lead.source}</span>
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap gap-2">
                  <form action={setLeadRead}>
                    <input type="hidden" name="id" value={lead.id} />
                    <input type="hidden" name="is_read" value={lead.is_read ? "false" : "true"} />
                    <button
                      type="submit"
                      className={cn(buttonVariants({ size: "sm", variant: "outline" }))}
                    >
                      Mark {lead.is_read ? "unread" : "read"}
                    </button>
                  </form>
                  <form action={deleteLead}>
                    <input type="hidden" name="id" value={lead.id} />
                    <button
                      type="submit"
                      className={cn(buttonVariants({ size: "sm", variant: "destructive" }))}
                    >
                      Delete
                    </button>
                  </form>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
