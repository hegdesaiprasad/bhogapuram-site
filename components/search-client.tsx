"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { SearchIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export type SearchDoc = {
  title: string;
  description: string;
  href: string;
  category: string;
  keywords: string[];
};

export function SearchClient({
  docs,
  initialQuery = "",
  placeholder,
  ariaLabel,
  resultLabel,
  resultsLabel,
  forQueryLabel,
}: {
  docs: SearchDoc[];
  initialQuery?: string;
  placeholder: string;
  ariaLabel: string;
  resultLabel: string;
  resultsLabel: string;
  forQueryLabel: string;
}) {
  const [query, setQuery] = useState(initialQuery);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return docs;

    const terms = q.split(/\s+/);
    return docs
      .map((doc) => {
        const haystack = [
          doc.title,
          doc.description,
          doc.category,
          doc.keywords.join(" "),
        ]
          .join(" ")
          .toLowerCase();

        const score = terms.reduce(
          (total, term) => (haystack.includes(term) ? total + 1 : total),
          0
        );
        return { doc, score };
      })
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.doc);
  }, [docs, query]);

  return (
    <div className="flex flex-col gap-8">
      <div className="relative">
        <SearchIcon className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={placeholder}
          aria-label={ariaLabel}
          className="h-12 pl-11 text-base"
        />
      </div>

      <p className="text-sm text-muted-foreground" role="status">
        {results.length} {results.length === 1 ? resultLabel : resultsLabel}
        {query.trim() ? ` ${forQueryLabel} “${query.trim()}”` : ""}
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        {results.map((doc) => (
          <Card key={doc.href} className="group relative h-full">
            <CardHeader className="gap-2">
              <Badge variant="secondary" className="w-fit">
                {doc.category}
              </Badge>
              <CardTitle className="text-base leading-snug">
                <Link href={doc.href} className="after:absolute after:inset-0">
                  {doc.title}
                </Link>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="line-clamp-3 text-sm text-muted-foreground">
                {doc.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
