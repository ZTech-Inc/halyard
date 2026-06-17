"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * The sober tabular countdown to sale open. A flight-controller's clock, calm
 * and exact, never an adrenalized timer. Martian Mono, tabular figures, so the
 * digits never reflow or jiggle.
 *
 * Structural markup contract (Phase 4.5 / motion-plan section 1 + 2):
 *   - wrapper: data-motion="countdown"
 *   - unit:    data-motion="countdown-unit" data-unit="dd|hh|mm|ss"
 *
 * In the sandbox the target is a fixed demo timestamp passed from the server
 * page (deterministic). When the sale is live (the parent advances the stage),
 * the parent hides the countdown and shows the live indicator instead, so this
 * component only ever renders a positive (or zeroed) remaining time.
 */

interface CountdownProps {
  /** ISO 8601 target. The countdown ticks toward this. */
  targetIso: string;
  /** Static remaining seconds computed on the server, for the first paint. */
  initialRemainingMs: number;
  className?: string;
}

interface Parts {
  dd: string;
  hh: string;
  mm: string;
  ss: string;
}

function splitMs(ms: number): Parts {
  const clamped = Math.max(0, ms);
  const totalSec = Math.floor(clamped / 1000);
  const dd = Math.floor(totalSec / 86400);
  const hh = Math.floor((totalSec % 86400) / 3600);
  const mm = Math.floor((totalSec % 3600) / 60);
  const ss = totalSec % 60;
  const pad = (n: number, len = 2) => n.toString().padStart(len, "0");
  return { dd: pad(dd), hh: pad(hh), mm: pad(mm), ss: pad(ss) };
}

export function Countdown({
  targetIso,
  initialRemainingMs,
  className,
}: CountdownProps) {
  // Seed from the server-computed value so the first client paint matches the
  // server markup (no hydration mismatch). Then tick locally.
  const [remaining, setRemaining] = React.useState(initialRemainingMs);

  React.useEffect(() => {
    const target = new Date(targetIso).getTime();
    const tick = () => setRemaining(target - Date.now());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [targetIso]);

  const parts = splitMs(remaining);

  const units: Array<{ key: keyof Parts; label: string }> = [
    { key: "dd", label: "Days" },
    { key: "hh", label: "Hrs" },
    { key: "mm", label: "Min" },
    { key: "ss", label: "Sec" },
  ];

  return (
    <div
      data-motion="countdown"
      className={cn("flex items-stretch gap-[6px]", className)}
      role="timer"
      aria-label="Time until the sandbox sale opens"
    >
      {units.map(({ key, label }, i) => (
        <React.Fragment key={key}>
          <div
            data-motion="countdown-unit"
            data-unit={key}
            className="flex flex-col items-center gap-[2px]"
          >
            <span
              className={cn(
                "font-[var(--font-mono)] tabular-nums",
                "text-[clamp(1.5rem,5vw,2.25rem)] font-[450] leading-none",
                "text-[var(--color-chalk)]"
              )}
            >
              {parts[key]}
            </span>
            <span className="font-[var(--font-body)] text-[0.625rem] font-[600] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)]">
              {label}
            </span>
          </div>
          {i < units.length - 1 && (
            <span
              aria-hidden="true"
              className="self-start pt-[2px] font-[var(--font-mono)] text-[clamp(1.5rem,5vw,2.25rem)] font-[450] leading-none text-[color-mix(in_oklch,var(--color-pale-cyan)_55%,transparent)]"
            >
              :
            </span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
