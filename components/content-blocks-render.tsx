import { youtubeEmbedUrl, type ContentBlock } from "@/lib/cms-types";

export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  if (!blocks?.length) return null;

  return (
    <div className="article">
      {blocks.map((block) => {
        if (block.type === "paragraph" && block.text) {
          return <p key={block.id}>{block.text}</p>;
        }

        if (block.type === "heading" && block.text) {
          if (block.level === 3) {
            return (
              <h3 key={block.id} className="scroll-mt-28">
                {block.text}
              </h3>
            );
          }
          return (
            <h2 key={block.id} className="scroll-mt-28">
              {block.text}
            </h2>
          );
        }

        if (block.type === "image" && block.url) {
          return (
            <figure key={block.id} className="my-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={block.url}
                alt={block.alt || ""}
                className="w-full rounded-xl border"
              />
              {block.caption ? (
                <figcaption className="mt-2 text-center text-sm text-muted-foreground">
                  {block.caption}
                </figcaption>
              ) : null}
            </figure>
          );
        }

        if (block.type === "video" && block.url) {
          return (
            <figure key={block.id} className="my-8">
              <video
                src={block.url}
                controls
                className="w-full rounded-xl border bg-black"
                preload="metadata"
              />
              {block.caption ? (
                <figcaption className="mt-2 text-center text-sm text-muted-foreground">
                  {block.caption}
                </figcaption>
              ) : null}
            </figure>
          );
        }

        if (block.type === "youtube" && block.url) {
          const embed = youtubeEmbedUrl(block.url);
          if (!embed) return null;
          return (
            <figure key={block.id} className="my-8">
              <div className="aspect-video overflow-hidden rounded-xl border bg-black">
                <iframe
                  src={embed}
                  title={block.caption || "YouTube video"}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              {block.caption ? (
                <figcaption className="mt-2 text-center text-sm text-muted-foreground">
                  {block.caption}
                </figcaption>
              ) : null}
            </figure>
          );
        }

        return null;
      })}
    </div>
  );
}
