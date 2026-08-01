"use client";

import { useEffect, useRef } from "react";

/**
 * Subtle plane cursor for fine-pointer desktops.
 * Disabled under reduced motion and never shown on touch devices.
 */
export function PlaneCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!document.documentElement.classList.contains("motion")) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let x = 0;
    let y = 0;
    let cx = 0;
    let cy = 0;
    let raf = 0;
    let on = false;

    const tick = () => {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      const angle = Math.atan2(y - cy, x - cx) * (180 / Math.PI);
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0) rotate(${angle}deg)`;
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!on) {
        on = true;
        el.classList.add("is-on");
        raf = requestAnimationFrame(tick);
      }
    };
    const onLeave = () => {
      on = false;
      el.classList.remove("is-on");
      cancelAnimationFrame(raf);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.classList.add("plane-cursor-zone");
    window.addEventListener("blur", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("blur", onLeave);
      document.documentElement.classList.remove("plane-cursor-zone");
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="plane-cursor" aria-hidden>
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M2.5 12.5h7.2L21.5 5l-2.2 7.5 2.2 7.5-11.8-7.5H2.5Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
