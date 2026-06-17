"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { fmtUsdFull, fmtInt } from "@/lib/launch-detail";

/**
 * The cap meter: a ruled, dimensioned track that fills in discrete confident
 * increments as contributions land. Drawn as a blueprint schematic, not a stock
 * progress bar.
 *
 * Drawing language: a recessed-well track, a chalk fill, amber tick marks at the
 * soft-cap and hard-cap dimensions (the thresholds are the goal, so amber), the
 * raised amount and percentage in tabular Martian Mono in the margin.
 *
 * The fill is driven by transform: scaleX() on a 100%-wide element with
 * transform-origin: left, so Phase 4.5 can seat it via GSAP (transform-only,
 * GPU-friendly) and the craft pass animates it with a CSS transition.
 *
 * Structural markup contract:
 *   - wrapper:  data-motion="cap-meter"
 *   - track:    data-motion="cap-track"
 *   - fill:     data-motion="cap-meter-fill" (alias: cap-fill), ref=capMeterRef
 *   - mark:     data-motion="cap-mark" data-cap="soft|hard"
 *   - readout:  data-motion="cap-readout"
 */

interface CapMeterProps {
  raised: number;
  softCap: number;
  hardCap: number;
  participants: number;
  asset: string;
  capMeterRef?: React.Ref<HTMLDivElement>;
}

export function CapMeter({
  raised,
  softCap,
  hardCap,
  participants,
  asset,
  capMeterRef,
}: CapMeterProps) {
  const pct = hardCap > 0 ? Math.min(100, (raised / hardCap) * 100) : 0;
  const softPct = hardCap > 0 ? (softCap / hardCap) * 100 : 0;
  const pctLabel = Math.round((raised / hardCap) * 100);
  const softReached = raised >= softCap;
  const hardReached = raised >= hardCap;

  return (
    <div data-motion="cap-meter" className="flex flex-col gap-[10px]">
      {/* Readout row: raised / hard cap + percentage, tabular mono */}
      <div className="flex items-end justify-between gap-[12px]">
        <div className="flex flex-col gap-[2px]">
          <span className="font-[var(--font-body)] text-[0.6875rem] font-[600] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
            Raised
          </span>
          <span
            data-motion="cap-readout"
            className="font-[var(--font-mono)] text-[1.05rem] font-[450] tabular-nums text-[var(--color-chalk)]"
          >
            {fmtUsdFull(raised)}{" "}
            <span className="text-[0.8125rem] text-[var(--color-pale-cyan)]">
              / {fmtUsdFull(hardCap)} {asset}
            </span>
          </span>
        </div>
        <div className="flex flex-col items-end gap-[2px]">
          <span className="font-[var(--font-body)] text-[0.6875rem] font-[600] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
            Subscribed
          </span>
          <span className="font-[var(--font-mono)] text-[1.05rem] font-[450] tabular-nums text-[var(--color-chalk)]">
            {pctLabel}%
          </span>
        </div>
      </div>

      {/* The track + fill + dimension marks */}
      <div className="relative pt-[18px]">
        {/* Soft-cap dimension mark (amber: the threshold is the goal) */}
        <CapMark
          cap="soft"
          leftPct={softPct}
          reached={softReached}
          label="Soft cap"
          value={fmtUsdFull(softCap)}
        />
        {/* Hard-cap dimension mark, pinned at the right end */}
        <CapMark
          cap="hard"
          leftPct={100}
          reached={hardReached}
          label="Hard cap"
          value={fmtUsdFull(hardCap)}
          alignEnd
        />

        {/* Recessed track */}
        <div
          data-motion="cap-track"
          className={cn(
            "relative h-[14px] w-full overflow-hidden rounded-none",
            "bg-[var(--color-well)] border border-[color-mix(in_oklch,var(--color-chalk)_16%,transparent)]"
          )}
        >
          {/* Hairline tick gridlines inside the track for the dimensioned feel */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to right, color-mix(in oklch, var(--color-chalk) 10%, transparent) 0 1px, transparent 1px 10%)",
            }}
          />
          {/* The chalk fill (scaleX driven) */}
          <div
            ref={capMeterRef}
            data-motion="cap-meter-fill"
            data-motion-alias="cap-fill"
            className={cn(
              "absolute inset-y-0 left-0 w-full origin-left",
              "bg-[color-mix(in_oklch,var(--color-chalk)_82%,var(--color-pale-cyan))]",
              "transition-transform duration-[var(--motion-duration-base)] ease-[var(--motion-ease-out-strong)]"
            )}
            style={{ transform: `scaleX(${pct / 100})` }}
            role="progressbar"
            aria-valuenow={Math.round(raised)}
            aria-valuemin={0}
            aria-valuemax={hardCap}
            aria-label={`Cap meter: ${fmtUsdFull(raised)} of ${fmtUsdFull(hardCap)} ${asset} raised`}
          />
          {/* Soft-cap line drawn across the track */}
          <span
            aria-hidden="true"
            className={cn(
              "absolute inset-y-0 w-px",
              softReached
                ? "bg-[var(--color-amber)]"
                : "bg-[color-mix(in_oklch,var(--color-amber)_55%,transparent)]"
            )}
            style={{ left: `${softPct}%` }}
          />
        </div>

        {/* Participant count line under the meter */}
        <p className="mt-[8px] font-[var(--font-mono)] text-[0.75rem] tabular-nums text-[var(--color-pale-cyan)]">
          {fmtInt(participants)} {participants === 1 ? "wallet" : "wallets"} contributed
        </p>
      </div>
    </div>
  );
}

interface CapMarkProps {
  cap: "soft" | "hard";
  leftPct: number;
  reached: boolean;
  label: string;
  value: string;
  alignEnd?: boolean;
}

function CapMark({ cap, leftPct, reached, label, value, alignEnd }: CapMarkProps) {
  return (
    <div
      data-motion="cap-mark"
      data-cap={cap}
      className="absolute top-0 flex flex-col"
      style={{
        left: `${leftPct}%`,
        transform: alignEnd ? "translateX(-100%)" : "translateX(-50%)",
      }}
    >
      <span
        className={cn(
          "whitespace-nowrap font-[var(--font-body)] text-[0.625rem] font-[600] uppercase tracking-[0.1em]",
          reached ? "text-[var(--color-amber)]" : "text-[var(--color-pale-cyan)]",
          alignEnd ? "self-end text-right" : "self-center text-center"
        )}
      >
        {label}
        <span className="ml-[5px] font-[var(--font-mono)] tabular-nums normal-case tracking-normal">
          {value}
        </span>
      </span>
      {/* The dimension leader tick down to the track */}
      <span
        aria-hidden="true"
        className={cn(
          "mt-[1px] h-[6px] w-px",
          reached
            ? "bg-[var(--color-amber)]"
            : "bg-[color-mix(in_oklch,var(--color-amber)_55%,transparent)]",
          alignEnd ? "self-end" : "self-center"
        )}
      />
    </div>
  );
}
