/**
 * Renders a JSON-LD block. Structured data is the single highest-leverage
 * signal for AI Overviews and answer engines, so every route ships one.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
