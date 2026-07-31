import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export type Faq = { question: string; answer: string };

/**
 * FAQ block. Rendered visually as an accordion and simultaneously emitted as
 * FAQPage structured data by the calling page, which is what earns "People
 * also ask" placements and AI Overview citations.
 */
export function FaqSection({
  items,
  title = "Frequently asked questions",
  description,
  className,
  headingId = "faq",
}: {
  items: Faq[];
  title?: string;
  description?: string;
  className?: string;
  headingId?: string;
}) {
  if (!items.length) return null;

  return (
    <section aria-labelledby={headingId} className={cn("flex flex-col gap-6", className)}>
      <div className="flex flex-col gap-2">
        <h2 id={headingId} className="scroll-mt-28 text-2xl font-bold sm:text-3xl">
          {title}
        </h2>
        {description ? (
          <p className="text-muted-foreground">{description}</p>
        ) : null}
      </div>

      {/*
        `hiddenUntilFound` keeps every answer in the DOM behind
        `hidden="until-found"` instead of unmounting it. Crawlers and AI
        extractors read the full text, and browser find-in-page can reveal it.
      */}
      <Accordion hiddenUntilFound className="rounded-2xl border bg-card px-5 sm:px-6">
        {items.map((item, index) => (
          <AccordionItem key={item.question} value={index}>
            <AccordionTrigger className="py-4 text-base font-semibold sm:text-[1.05rem]">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="pr-6 text-[0.97rem] leading-relaxed text-muted-foreground">
              <p>{item.answer}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
