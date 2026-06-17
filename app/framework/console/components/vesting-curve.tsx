"use client";

import * as React from "react";
import type { VestingSchedule } from "@/lib/data/types";
import {
  vestingVertices,
  vestingSamplePoints,
  fmtDate,
} from "@/lib/launch-detail";

/**
 * The vesting curve: a cliff-then-linear cumulative-unlock schedule drawn as
 * blueprint linework, tied to the demo launch's real dates. Flat across the
 * cliff, then a straight linear ramp to 100%. Hoverable / keyboard-focusable to
 * a ruled dimension callout (date + unlocked %), never a rounded chart tooltip.
 *
 * Drawn as a single clean SVG path so Phase 4.5 can self-stroke it with
 * stroke-dashoffset (a getTotalLength dash technique). The path's dasharray is
 * NOT authored inline, so the static / reduced-motion state is the fully drawn
 * curve.
 *
 * Structural markup contract (spawn spec + motion-plan section 1):
 *   - wrapper:    data-motion="vesting-curve-console" (alias: vesting-curve)
 *   - path:       id="vesting-path-console" data-motion="vesting-path", ref=vestingPathRef
 *   - sample pts: data-motion="vesting-sample" tabindex=0 data-pct data-date
 *   - today:      data-motion="vesting-today" (hidden unless live/vesting)
 */

interface VestingCurveProps {
  vesting: VestingSchedule;
  tokenSymbol: string;
  /** The "today" marker position (cumulative %) if the launch is in its vesting
   *  window, else null (the marker is hidden). */
  todayPercent: number | null;
  vestingPathRef?: React.Ref<SVGPathElement>;
}

// SVG viewBox geometry (a drawing canvas with ruled margins).
const VB_W = 560;
const VB_H = 280;
const PAD_L = 44; // left axis gutter
const PAD_R = 16;
const PAD_T = 18;
const PAD_B = 36; // bottom axis gutter
const PLOT_W = VB_W - PAD_L - PAD_R;
const PLOT_H = VB_H - PAD_T - PAD_B;

export function VestingCurve({
  vesting,
  tokenSymbol,
  todayPercent,
  vestingPathRef,
}: VestingCurveProps) {
  const vertices = React.useMemo(() => vestingVertices(vesting), [vesting]);
  const samples = React.useMemo(() => vestingSamplePoints(vesting), [vesting]);

  // Time domain: from the first vertex date to the last.
  const t0 = new Date(vertices[0].date).getTime();
  const t1 = new Date(vertices[vertices.length - 1].date).getTime();
  const span = Math.max(1, t1 - t0);

  const xOf = React.useCallback(
    (iso: string) => {
      const t = new Date(iso).getTime();
      return PAD_L + ((t - t0) / span) * PLOT_W;
    },
    [t0, span]
  );
  const yOf = React.useCallback((pct: number) => {
    return PAD_T + (1 - pct / 100) * PLOT_H;
  }, []);

  // Build the single polyline path from the vertices.
  const pathD = React.useMemo(() => {
    return vertices
      .map((v, i) => `${i === 0 ? "M" : "L"} ${xOf(v.date).toFixed(2)} ${yOf(v.unlockedPercent).toFixed(2)}`)
      .join(" ");
  }, [vertices, xOf, yOf]);

  // The filled area beneath the curve (a faint blueprint hatch region).
  const areaD = React.useMemo(() => {
    const top = vertices
      .map((v) => `L ${xOf(v.date).toFixed(2)} ${yOf(v.unlockedPercent).toFixed(2)}`)
      .join(" ");
    const startX = xOf(vertices[0].date).toFixed(2);
    const endX = xOf(vertices[vertices.length - 1].date).toFixed(2);
    const baseY = yOf(0).toFixed(2);
    return `M ${startX} ${baseY} ${top} L ${endX} ${baseY} Z`;
  }, [vertices, xOf, yOf]);

  // Y gridlines at 0/25/50/75/100%.
  const yGrid = [0, 25, 50, 75, 100];

  // Hover/focus readout state.
  const [active, setActive] = React.useState<number | null>(null);

  return (
    <figure className="flex flex-col gap-[8px]">
      <figcaption className="flex items-baseline justify-between gap-[12px]">
        <span className="font-[var(--font-body)] text-[0.6875rem] font-[600] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
          Vesting schedule, cumulative unlock
        </span>
        <span className="font-[var(--font-mono)] text-[0.6875rem] tabular-nums text-[var(--color-pale-cyan)]">
          {vesting.tgeUnlockPct}% TGE / {vesting.cliffMonths}mo cliff /{" "}
          {vesting.linearMonths}mo linear
        </span>
      </figcaption>

      <div
        data-motion="vesting-curve-console"
        data-motion-alias="vesting-curve"
        className="relative w-full overflow-hidden border border-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)] bg-[var(--color-well)]"
      >
        <svg
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          className="block h-auto w-full"
          role="img"
          aria-label={`Vesting curve for ${tokenSymbol}: ${vesting.tgeUnlockPct} percent unlocked at TGE, flat through a ${vesting.cliffMonths} month cliff, then linear release over ${vesting.linearMonths} months to 100 percent.`}
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Y gridlines + axis labels */}
          {yGrid.map((g) => {
            const y = yOf(g);
            return (
              <g key={`y${g}`}>
                <line
                  x1={PAD_L}
                  y1={y}
                  x2={VB_W - PAD_R}
                  y2={y}
                  stroke="color-mix(in oklch, var(--color-chalk) 12%, transparent)"
                  strokeWidth={1}
                />
                <text
                  x={PAD_L - 8}
                  y={y + 3}
                  textAnchor="end"
                  className="font-[var(--font-mono)]"
                  fontSize={9}
                  fill="var(--color-pale-cyan)"
                >
                  {g}%
                </text>
              </g>
            );
          })}

          {/* X axis baseline */}
          <line
            x1={PAD_L}
            y1={yOf(0)}
            x2={VB_W - PAD_R}
            y2={yOf(0)}
            stroke="color-mix(in oklch, var(--color-chalk) 28%, transparent)"
            strokeWidth={1}
          />

          {/* Cliff region shading: from TGE to cliff end (the locked flat) */}
          {vesting.cliffEndDate && (
            <rect
              x={xOf(vesting.tgeDate)}
              y={PAD_T}
              width={xOf(vesting.cliffEndDate) - xOf(vesting.tgeDate)}
              height={PLOT_H}
              fill="color-mix(in oklch, var(--color-pale-cyan) 7%, transparent)"
            />
          )}

          {/* Area beneath the curve */}
          <path
            d={areaD}
            fill="color-mix(in oklch, var(--color-chalk) 8%, transparent)"
          />

          {/* The vesting curve itself: the single clean self-strokeable path */}
          <path
            id="vesting-path-console"
            data-motion="vesting-path"
            ref={vestingPathRef}
            d={pathD}
            fill="none"
            stroke="var(--color-chalk)"
            strokeWidth={2}
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {/* Cliff-end dimension marker (the date claim opens at) */}
          {vesting.cliffEndDate && (
            <g aria-hidden="true">
              <line
                x1={xOf(vesting.cliffEndDate)}
                y1={PAD_T}
                x2={xOf(vesting.cliffEndDate)}
                y2={yOf(0)}
                stroke="color-mix(in oklch, var(--color-amber) 50%, transparent)"
                strokeWidth={1}
                strokeDasharray="3 3"
              />
              <text
                x={xOf(vesting.cliffEndDate)}
                y={PAD_T - 6}
                textAnchor="middle"
                className="font-[var(--font-body)]"
                fontSize={8.5}
                letterSpacing="0.08em"
                fill="var(--color-amber)"
              >
                CLIFF / CLAIM OPENS
              </text>
            </g>
          )}

          {/* Today marker (amber), only while live/vesting */}
          {todayPercent !== null && (
            <g data-motion="vesting-today">
              <circle
                cx={xOf(new Date().toISOString())}
                cy={yOf(todayPercent)}
                r={4}
                fill="var(--color-amber)"
                stroke="var(--color-well)"
                strokeWidth={1.5}
              />
            </g>
          )}

          {/* Focusable sample points + axis date labels at the inflections */}
          {samples.map((s, i) => {
            const x = xOf(s.date);
            const y = yOf(s.unlockedPercent);
            const isActive = active === i;
            return (
              <g key={`${s.label}-${i}`}>
                <circle
                  data-motion="vesting-sample"
                  data-pct={s.unlockedPercent.toFixed(1)}
                  data-date={s.date}
                  tabIndex={0}
                  role="button"
                  aria-label={`${s.label}: ${Math.round(s.unlockedPercent)} percent unlocked on ${fmtDate(s.date)}`}
                  cx={x}
                  cy={y}
                  r={isActive ? 5 : 3.5}
                  className="press-step cursor-pointer outline-none"
                  fill={isActive ? "var(--color-amber)" : "var(--color-chalk)"}
                  stroke="var(--color-well)"
                  strokeWidth={1.5}
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive((cur) => (cur === i ? null : cur))}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive((cur) => (cur === i ? null : cur))}
                />
              </g>
            );
          })}

          {/* Dimension callout (ruled, square; not a rounded tooltip) */}
          {active !== null && (
            <CalloutSvg
              x={xOf(samples[active].date)}
              y={yOf(samples[active].unlockedPercent)}
              label={samples[active].label}
              pct={Math.round(samples[active].unlockedPercent)}
              date={fmtDate(samples[active].date)}
            />
          )}
        </svg>
      </div>

      {/* X-axis legend: start and end dates, sober and dated */}
      <div className="flex items-center justify-between font-[var(--font-mono)] text-[0.625rem] tabular-nums text-[var(--color-pale-cyan)]">
        <span>{fmtDate(vertices[0].date)}</span>
        <span className="uppercase tracking-[0.1em] text-[color-mix(in_oklch,var(--color-pale-cyan)_75%,transparent)]">
          time
        </span>
        <span>{fmtDate(vertices[vertices.length - 1].date)}</span>
      </div>
    </figure>
  );
}

interface CalloutSvgProps {
  x: number;
  y: number;
  label: string;
  pct: number;
  date: string;
}

/** A ruled dimension callout drawn in SVG: a leader line + a square plate. */
function CalloutSvg({ x, y, label, pct, date }: CalloutSvgProps) {
  const boxW = 132;
  const boxH = 40;
  // Place above the point, flipping below if near the top edge.
  const above = y > PAD_T + boxH + 14;
  const boxY = above ? y - boxH - 12 : y + 12;
  // Keep the box within the plot horizontally.
  let boxX = x - boxW / 2;
  boxX = Math.max(PAD_L, Math.min(boxX, VB_W - PAD_R - boxW));

  return (
    <g aria-hidden="true" pointerEvents="none">
      {/* leader line */}
      <line
        x1={x}
        y1={y}
        x2={x}
        y2={above ? boxY + boxH : boxY}
        stroke="color-mix(in oklch, var(--color-chalk) 50%, transparent)"
        strokeWidth={1}
      />
      <rect
        x={boxX}
        y={boxY}
        width={boxW}
        height={boxH}
        fill="var(--color-raised)"
        stroke="color-mix(in oklch, var(--color-chalk) 40%, transparent)"
        strokeWidth={1}
      />
      <text
        x={boxX + 10}
        y={boxY + 15}
        className="font-[var(--font-body)]"
        fontSize={8.5}
        letterSpacing="0.08em"
        fill="var(--color-pale-cyan)"
      >
        {label.toUpperCase()}
      </text>
      <text
        x={boxX + 10}
        y={boxY + 30}
        className="font-[var(--font-mono)]"
        fontSize={10}
        fill="var(--color-chalk)"
      >
        {pct}% · {date}
      </text>
    </g>
  );
}
