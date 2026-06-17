"use client";

import * as React from "react";

/**
 * Countdown: a sober, tabular launch-sequence clock in Martian Mono.
 *
 * Brief contract (briefs/home.md Interaction Model, motion-plan.md Section 1):
 *   - Tabular figures so digits never reflow or jiggle (Tabular Numerals Rule).
 *   - The `data-motion="countdown"` wrapper + per-unit `data-motion="countdown-unit"`
 *     hooks let Phase 4.5 seat the digits in on the home load and keep the tick
 *     independent of the orchestration timeline.
 *   - Sober, never adrenalized: no flashing red, no "HURRY". It is a flight
 *     controller's clock, calm under deadline.
 *
 * The countdown initializes from `remainingMs` (a pure prop the server
 * computes once via rehearsalCountdownSnapshot), so the SSR markup and the
 * first client render agree with no hydration mismatch and no clock read during
 * render. After mount it ticks against the live clock derived from `targetIso`.
 * This is the shared contract the framework console teaser also uses, so both
 * countdowns share one T-zero.
 */

interface CountdownProps {
  /** ISO 8601 target instant; the live tick reads against this after mount. */
  targetIso: string;
  /** Milliseconds remaining at server render time. Pure prop, drives SSR. */
  remainingMs: number;
  className?: string;
}

interface Remaining {
  hh: string;
  mm: string;
  ss: string;
  done: boolean;
}

function fromDiff(diffMs: number): Remaining {
  const diff = Math.max(0, diffMs);
  const totalSeconds = Math.floor(diff / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return {
    hh: String(hours).padStart(2, "0"),
    mm: String(minutes).padStart(2, "0"),
    ss: String(seconds).padStart(2, "0"),
    done: diff <= 0,
  };
}

export function Countdown({ targetIso, remainingMs, className }: CountdownProps) {
  const targetMs = React.useMemo(() => new Date(targetIso).getTime(), [targetIso]);

  // Seed from the pure server-computed remaining so SSR and first client render
  // match exactly; correct against the live clock once mounted.
  const [remaining, setRemaining] = React.useState<Remaining>(() =>
    fromDiff(remainingMs)
  );

  React.useEffect(() => {
    const tick = () => setRemaining(fromDiff(targetMs - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [targetMs]);

  const units: Array<{ key: "hh" | "mm" | "ss"; value: string; label: string }> = [
    { key: "hh", value: remaining.hh, label: "hrs" },
    { key: "mm", value: remaining.mm, label: "min" },
    { key: "ss", value: remaining.ss, label: "sec" },
  ];

  return (
    <div
      data-motion="countdown"
      className={className}
      role="timer"
      aria-label={`Sandbox rehearsal sale opens in ${remaining.hh} hours, ${remaining.mm} minutes, ${remaining.ss} seconds`}
    >
      <div className="flex items-end gap-[var(--space-data)]">
        {units.map((unit, i) => (
          <React.Fragment key={unit.key}>
            <div className="flex flex-col items-center">
              <span
                data-motion="countdown-unit"
                data-unit={unit.key}
                className="font-[var(--font-mono)] font-[450] tabular-nums text-[clamp(2.5rem,7vw,4.25rem)] leading-[0.95] tracking-[-0.02em] text-[var(--color-amber)]"
                style={{ fontFeatureSettings: '"tnum" 1, "liga" 0, "calt" 0' }}
              >
                {unit.value}
              </span>
              <span className="mt-[var(--space-xs)] font-[var(--font-body)] font-[600] text-[0.6875rem] uppercase tracking-[0.18em] text-[var(--color-pale-cyan)]">
                {unit.label}
              </span>
            </div>
            {i < units.length - 1 && (
              <span
                aria-hidden="true"
                className="mb-[1.75rem] font-[var(--font-mono)] text-[clamp(2rem,5vw,3.25rem)] leading-[0.95] text-[color-mix(in_oklch,var(--color-pale-cyan)_55%,transparent)]"
              >
                :
              </span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
