import type { ElementType, HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

export type RevealVariant =
  | "fade-up"
  | "fade-down"
  | "fade-left"
  | "fade-right"
  | "scale-in"
  | "blur-in";

type RevealProps = {
  children: ReactNode;
  /** Direction and character of the entrance. */
  variant?: RevealVariant;
  /** Extra delay in milliseconds, on top of any stagger from a parent. */
  delay?: number;
  as?: ElementType;
  className?: string;
} & Omit<HTMLAttributes<HTMLElement>, "children">;

/**
 * Marks an element to animate in when it first scrolls into view.
 *
 * This is a server component on purpose: it only writes data attributes, and
 * MotionProvider does the observing for the whole document. The element is
 * fully visible until the `.motion` class is present, so content is never
 * hidden from crawlers or from visitors whose JavaScript failed.
 */
export function Reveal({
  children,
  variant = "fade-up",
  delay,
  as: Tag = "div",
  className,
  style,
  ...rest
}: RevealProps) {
  return (
    <Tag
      data-reveal={variant}
      className={className}
      style={
        delay
          ? ({ ...style, "--reveal-delay": `${delay}ms` } as React.CSSProperties)
          : style
      }
      {...rest}
    >
      {children}
    </Tag>
  );
}

type StaggerProps = {
  children: ReactNode;
  /** Milliseconds between each child's entrance. */
  step?: number;
  as?: ElementType;
  className?: string;
} & Omit<HTMLAttributes<HTMLElement>, "children">;

/**
 * Cascades the entrance of direct children. Pair with `<Reveal>` children, or
 * put `data-reveal` on the children directly.
 */
export function Stagger({
  children,
  step,
  as: Tag = "div",
  className,
  style,
  ...rest
}: StaggerProps) {
  return (
    <Tag
      data-stagger=""
      className={className}
      style={
        step
          ? ({ ...style, "--stagger-step": `${step}ms` } as React.CSSProperties)
          : style
      }
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * Splits a headline so each word rises in sequence. The full string stays in
 * the accessibility tree and in the crawled text; only presentation changes.
 */
export function WordReveal({
  text,
  className,
  offset = 0,
  highlight,
  highlightClassName = "text-gradient-gold",
}: {
  text: string;
  className?: string;
  /** Starting index, so a second line can continue the first line's rhythm. */
  offset?: number;
  /** Words matching this string are wrapped in the highlight class. */
  highlight?: string;
  highlightClassName?: string;
}) {
  const words = text.split(" ");
  const highlightWords = highlight ? new Set(highlight.split(" ")) : null;

  return (
    <span className={className}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className={cn(
            "hero__word",
            highlightWords?.has(word) && highlightClassName,
          )}
          style={{ "--word-index": i + offset } as React.CSSProperties}
        >
          {word}
          {i < words.length - 1 ? "\u00A0" : null}
        </span>
      ))}
    </span>
  );
}
