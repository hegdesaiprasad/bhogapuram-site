"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Drives every scroll reveal on the site from a single IntersectionObserver.
 *
 * The `.motion` class is added by an inline script in the document head rather
 * than here, so the start state is applied before first paint and reveals do
 * not flash. This component only handles observation, and re-scans on
 * navigation because the App Router swaps the tree without remounting.
 */
export function MotionProvider() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("motion")) return;

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        "[data-reveal]:not([data-revealed]), [data-stagger]:not([data-revealed])",
      ),
    );
    if (targets.length === 0) return;

    // Anything already on screen at mount is revealed immediately, without
    // waiting for a scroll event that may never come on a short page.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-revealed", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.01 },
    );

    for (const target of targets) observer.observe(target);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const header = document.querySelector<HTMLElement>("[data-site-header]");
    if (!header) return;

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        header.toggleAttribute("data-scrolled", window.scrollY > 12);
        frame = 0;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}

/**
 * Inline script that opts the document into motion before first paint.
 *
 * Kept deliberately tiny and synchronous: it must run ahead of rendering so
 * that reveal start states apply cleanly, and it must fail open so that any
 * error leaves the site in its fully visible, unanimated state.
 */
export const motionBootstrapScript = `try{var m=window.matchMedia("(prefers-reduced-motion: reduce)");if(!m.matches){document.documentElement.classList.add("motion")}}catch(e){}`;
