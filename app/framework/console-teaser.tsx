"use client";

import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { DEMO_LAUNCH } from "@/lib/demo-launch";
import { DEMO_PRESALE } from "@/lib/console/demo-sim";

/**
 * The launch-console teaser: the one amber "go" moment on /framework, and the
 * primary CTA into /framework/console.
 *
 * A ruled preview block showing a glimpse of the console: the countdown as a
 * tabular Martian Mono centerpiece, the cap-meter track (recessed well, chalk
 * fill, amber soft/hard cap marks), and the "live" amber light awaiting T-zero
 * (OFF in the teaser; it only comes on at T-zero in the full console). It reads
 * as "operate the real thing", an invitation, not a hype countdown.
 *
 * The countdown ticks toward `targetIso`, which the server page computes from
 * the canonical demo launch's rolling rehearsal T-zero (nextRehearsalTzero),
 * the same record and the same function the Home hero uses, so the numbers
 * never disagree. The server passes a fixed ISO string so SSR and the first
 * client render agree; the interval starts on mount.
 *
 * Motion: the teaser's countdown ticks here; the full lifecycle is on the
 * console route. The live-light halo and the lifecycle animation are Phase 4.5.
 *
 * Imagery hooks: console.cap-meter is drawn inline here as a static teaser; the
 * data-motion hooks (countdown, cap-meter) match the motion-plan contract so
 * Phase 4.5 can attach without restructuring.
 */
export function ConsoleTeaser({
  modules,
  targetIso,
  initialRemainingMs,
}: {
  modules: string[];
  targetIso: string;
  initialRemainingMs: number;
}) {
  return (
    <section
      className="w-full border-t border-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)] bg-[var(--color-well)] px-[var(--space-margin)] py-[var(--space-section)]"
      data-motion="scroll-reveal"
      aria-labelledby="console-teaser-heading"
    >
      <Container flush>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-[var(--space-xl)] items-center">
          {/* Left: the invitation copy + CTA */}
          <div className="flex flex-col gap-[var(--space-md)] min-w-0">
            <div className="flex items-baseline justify-between gap-[var(--space-md)]">
              <p className="font-[var(--font-body)] font-[600] text-[0.75rem] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)] m-0">
                Launch console
              </p>
              <span className="font-[var(--font-mono)] text-[0.6875rem] tracking-[0.04em] text-[var(--color-pale-cyan)]">
                SHT-06
              </span>
            </div>
            <h2
              id="console-teaser-heading"
              className="font-[var(--font-display)] font-[600] text-[var(--text-headline)] leading-[var(--leading-headline)] tracking-[var(--tracking-headline)] text-[var(--color-chalk)] m-0"
            >
              Drive a launch end to end
            </h2>
            <p className="max-w-[60ch] font-[var(--font-body)] text-[var(--text-body)] leading-[var(--leading-body)] text-[var(--color-chalk)] m-0">
              Reading the drawing is one thing. The console is a sandboxed,
              deterministic run of one full lifecycle: contribute into the
              presale, watch the cap meter seat, pass the cliff, claim on
              schedule, stake. The same {modules.length} modules you just read,
              live and operable.
            </p>
            <p className="max-w-[60ch] font-[var(--font-body)] text-[0.875rem] leading-[1.55] text-[var(--color-pale-cyan)] m-0">
              The countdown beside this runs to the next rehearsal window. When
              it hits zero the buy button goes live, the second it does, not a
              minute after. No wallet, no real chain, nothing at risk.
            </p>
            <div className="mt-[var(--space-sm)]">
              <Link
                href="/framework/console"
                className="btn-amber inline-flex items-center justify-center gap-[var(--space-sm)] no-underline"
                data-motion="hero-signal"
              >
                Open the launch console
                <span aria-hidden className="text-[1em] leading-none">
                  &rarr;
                </span>
              </Link>
            </div>
          </div>

          {/* Right: the console glimpse (countdown + cap-meter track + live light) */}
          <ConsoleGlimpse
            targetIso={targetIso}
            initialRemainingMs={initialRemainingMs}
          />
        </div>
      </Container>
    </section>
  );
}

function ConsoleGlimpse({
  targetIso,
  initialRemainingMs,
}: {
  targetIso: string;
  initialRemainingMs: number;
}) {
  return (
    <div className="border border-[color-mix(in_oklch,var(--color-chalk)_24%,transparent)] bg-[var(--color-ground)] p-[var(--space-lg)] flex flex-col gap-[var(--space-lg)]">
      {/* Glimpse title block: subject + live light (off) */}
      <div className="flex items-center justify-between gap-[var(--space-md)] border-b border-[color-mix(in_oklch,var(--color-chalk)_16%,transparent)] pb-[var(--space-sm)]">
        <div className="flex flex-col gap-[2px] min-w-0">
          <span className="font-[var(--font-display)] font-[600] text-[0.9375rem] text-[var(--color-chalk)] truncate">
            {DEMO_LAUNCH.tokenName}
          </span>
          <span className="font-[var(--font-mono)] text-[0.6875rem] text-[var(--color-pale-cyan)]">
            {DEMO_LAUNCH.tokenSymbol} / {DEMO_LAUNCH.chain}
          </span>
        </div>
        <LiveLight />
      </div>

      {/* Countdown: the tabular typographic centerpiece */}
      <Countdown
        targetIso={targetIso}
        initialRemainingMs={initialRemainingMs}
        label={DEMO_LAUNCH.sequenceLabel}
      />

      {/* Cap-meter track preview */}
      <CapMeterTeaser />
    </div>
  );
}

/**
 * The "live" amber light, OFF in the teaser. It is a small bounded element
 * (the halo paint area stays small) carrying data-motion="live-light" so the
 * console reuses the same vocabulary. Here it shows the OFF state with a word,
 * never color-alone.
 */
function LiveLight() {
  return (
    <span
      className="inline-flex items-center gap-[var(--space-xs)]"
      data-motion="live-light"
      data-live="false"
    >
      <span
        aria-hidden
        className="block w-[10px] h-[10px] rounded-[var(--radius-control)] border border-[color-mix(in_oklch,var(--color-chalk)_40%,transparent)] bg-[color-mix(in_oklch,var(--color-chalk)_8%,transparent)]"
      />
      <span className="font-[var(--font-body)] font-[600] text-[0.625rem] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
        Sale not open
      </span>
    </span>
  );
}

/** Pad a number to two tabular digits. */
function pad(n: number): string {
  return String(Math.max(0, n)).padStart(2, "0");
}

interface Remaining {
  hh: string;
  mm: string;
  ss: string;
  done: boolean;
}

function remainingFromMs(diffMs: number): Remaining {
  const diff = Math.max(0, diffMs);
  const totalSec = Math.floor(diff / 1000);
  const hh = Math.floor(totalSec / 3600);
  const mm = Math.floor((totalSec % 3600) / 60);
  const ss = totalSec % 60;
  return { hh: pad(hh), mm: pad(mm), ss: pad(ss), done: diff <= 0 };
}

/**
 * The sober tabular countdown. The server passes a fixed `initialRemainingMs`
 * (computed once at request time) so SSR and the first client render show the
 * identical snapshot purely from props, with no impure clock read during
 * render. The interval starts on mount and ticks each second against the live
 * clock, recomputing from `targetIso` (within ~1s of the SSR value, so no
 * visible jump). Tabular Martian Mono so digits never reflow.
 */
function Countdown({
  targetIso,
  initialRemainingMs,
  label,
}: {
  targetIso: string;
  initialRemainingMs: number;
  label: string;
}) {
  const [remaining, setRemaining] = React.useState<Remaining>(() =>
    remainingFromMs(initialRemainingMs)
  );

  React.useEffect(() => {
    const targetMs = Date.parse(targetIso);
    const tick = () => setRemaining(remainingFromMs(targetMs - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [targetIso]);

  return (
    <div className="flex flex-col gap-[var(--space-sm)]" data-motion="countdown">
      <span className="font-[var(--font-body)] font-[600] text-[0.625rem] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)]">
        {label} opens in
      </span>
      <div className="flex items-end gap-[var(--space-sm)]">
        <CountdownUnit value={remaining.hh} unit="hh" label="Hours" />
        <Colon />
        <CountdownUnit value={remaining.mm} unit="mm" label="Minutes" />
        <Colon />
        <CountdownUnit value={remaining.ss} unit="ss" label="Seconds" />
      </div>
    </div>
  );
}

function CountdownUnit({
  value,
  unit,
  label,
}: {
  value: string;
  unit: "hh" | "mm" | "ss";
  label: string;
}) {
  return (
    <span className="flex flex-col items-center gap-[2px]" data-motion="countdown-unit" data-unit={unit}>
      <span className="font-[var(--font-mono)] font-[450] text-[clamp(2rem,5vw,3rem)] leading-[1] text-[var(--color-chalk)] tabular-nums">
        {value}
      </span>
      <span className="font-[var(--font-body)] font-[600] text-[0.5625rem] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)]">
        {label}
      </span>
    </span>
  );
}

function Colon() {
  return (
    <span
      aria-hidden
      className="font-[var(--font-mono)] text-[clamp(2rem,5vw,3rem)] leading-[1] text-[var(--color-pale-cyan)] pb-[14px]"
    >
      :
    </span>
  );
}

/**
 * A static cap-meter track teaser: the recessed well track, soft-cap and
 * hard-cap dimension marks in amber (the goal thresholds, a legitimate amber
 * use), and a tabular readout. It shows the track empty (sale not open), which
 * is the honest pre-T-zero state. The full filling animation lives on the
 * console route. Carries the data-motion cap-meter hooks for Phase 4.5.
 */
function CapMeterTeaser() {
  const softPct = Math.round((DEMO_PRESALE.softCap / DEMO_PRESALE.hardCap) * 100);
  const fmt = (n: number) =>
    n >= 1000 ? `$${(n / 1000).toLocaleString("en-US")}k` : `$${n}`;
  return (
    <div className="flex flex-col gap-[var(--space-sm)]" data-motion="cap-meter">
      <div className="flex items-baseline justify-between gap-[var(--space-md)]">
        <span className="font-[var(--font-body)] font-[600] text-[0.625rem] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)]">
          Cap meter
        </span>
        <span className="font-[var(--font-mono)] text-[0.75rem] text-[var(--color-chalk)] tabular-nums" data-motion="cap-readout">
          $0 / {fmt(DEMO_PRESALE.hardCap)} &middot; 0%
        </span>
      </div>

      {/* The ruled track */}
      <div
        className="relative h-[18px] w-full border border-[color-mix(in_oklch,var(--color-chalk)_24%,transparent)] bg-[var(--color-well-deep)] overflow-hidden"
        data-motion="cap-track"
        role="img"
        aria-label={`Cap meter: empty, sale not open. Soft cap ${fmt(DEMO_PRESALE.softCap)} at ${softPct} percent, hard cap ${fmt(DEMO_PRESALE.hardCap)}.`}
      >
        {/* The fill element starts at scaleX(0) for Phase 4.5; here it is empty */}
        <div
          data-motion="cap-fill"
          className="absolute inset-y-0 left-0 w-full origin-left bg-[var(--color-chalk)] opacity-90"
          style={{ transform: "scaleX(0)" }}
          aria-hidden
        />
        {/* Soft-cap dimension mark (amber: a goal threshold) */}
        <span
          aria-hidden
          data-motion="cap-mark"
          data-cap="soft"
          className="absolute inset-y-0 w-px bg-[var(--color-amber)]"
          style={{ left: `${softPct}%` }}
        />
        {/* Hard-cap dimension mark at the far edge */}
        <span
          aria-hidden
          data-motion="cap-mark"
          data-cap="hard"
          className="absolute inset-y-0 right-0 w-px bg-[var(--color-amber)]"
        />
      </div>

      {/* Dimension labels under the marks */}
      <div className="relative h-[14px]">
        <span
          className="absolute -translate-x-1/2 font-[var(--font-body)] font-[600] text-[0.5rem] uppercase tracking-[0.1em] text-[var(--color-amber)] whitespace-nowrap"
          style={{ left: `${softPct}%` }}
        >
          Soft {fmt(DEMO_PRESALE.softCap)}
        </span>
        <span className="absolute right-0 font-[var(--font-body)] font-[600] text-[0.5rem] uppercase tracking-[0.1em] text-[var(--color-amber)] whitespace-nowrap">
          Hard {fmt(DEMO_PRESALE.hardCap)}
        </span>
      </div>
    </div>
  );
}
