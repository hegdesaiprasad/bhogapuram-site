"use client";

import { useEffect, useState } from "react";

const MILESTONES = [
  { at: Date.UTC(2026, 7, 1, 5, 15), label: "until PM Modi inaugurates the airport" },
  { at: Date.UTC(2026, 7, 17, 0, 0), label: "until the first commercial flight" },
] as const;

type Remaining = { days: number; hours: number; minutes: number; seconds: number };

function remainingFrom(target: number, now: number): Remaining {
  const diff = Math.max(0, target - now);
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

/**
 * Live countdown to the next airport milestone. Renders nothing on the server
 * so the static shell stays cacheable and hydration never mismatches.
 */
export function Countdown() {
  const [state, setState] = useState<{ label: string; time: Remaining } | null>(null);

  useEffect(() => {
    const tick = () => {
      const now = Date.now();
      const next = MILESTONES.find((milestone) => milestone.at > now);
      if (!next) {
        setState(null);
        return;
      }
      setState({ label: next.label, time: remainingFrom(next.at, now) });
    };

    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!state) return null;

  const units: { value: number; label: string }[] = [
    { value: state.time.days, label: "days" },
    { value: state.time.hours, label: "hrs" },
    { value: state.time.minutes, label: "min" },
    { value: state.time.seconds, label: "sec" },
  ];

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="flex min-w-15 flex-col items-center rounded-xl border border-white/15 bg-white/8 px-3 py-2 backdrop-blur-sm"
          >
            <span className="font-mono text-xl font-bold text-gold tabular-nums sm:text-2xl">
              {String(unit.value).padStart(2, "0")}
            </span>
            <span className="text-[0.65rem] tracking-widest text-ink-foreground/60 uppercase">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
      <p className="text-xs text-ink-foreground/65">{state.label}</p>
    </div>
  );
}
