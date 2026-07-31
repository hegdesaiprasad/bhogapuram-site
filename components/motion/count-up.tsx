"use client";

import { useEffect, useRef, useState } from "react";

type CountUpProps = {
  value: number;
  /** Rendered before and after the number, e.g. "₹" and " cr". */
  prefix?: string;
  suffix?: string;
  decimals?: number;
  durationMs?: number;
  className?: string;
};

const format = (n: number, decimals: number) =>
  n.toLocaleString("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

/**
 * Rolls a number up when it scrolls into view.
 *
 * Renders the final value on the server and as the initial client state, so
 * the real figure is what gets crawled and what a reduced-motion or no-JS
 * visitor sees. The animation only ever replays a value that is already there.
 */
export function CountUp({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  durationMs = 1400,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!document.documentElement.classList.contains("motion")) return;

    let raf = 0;
    let cancelled = false;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();

        const start = performance.now();
        const tick = (now: number) => {
          if (cancelled) return;
          const t = Math.min((now - start) / durationMs, 1);
          // Ease-out cubic: fast enough to feel responsive, settles gently.
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(value * eased);
          if (t < 1) raf = requestAnimationFrame(tick);
          else setDisplay(value);
        };
        setDisplay(0);
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => {
      cancelled = true;
      observer.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [value, durationMs]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      <span className="count-up">{format(display, decimals)}</span>
      {suffix}
    </span>
  );
}
