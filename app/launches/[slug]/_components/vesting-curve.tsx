"use client";

import * as React from "react";
import type { VestingSchedule } from "@/lib/data/types";
import {
  fmtDate,
  unlockedPercentAt,
  vestingSamplePoints,
  vestingVertices,
} from "@/lib/launch-detail";

/**
 * VestingCurve: a real cliff-and-linear cumulative-unlock curve, drawn as
 * blueprint linework (chalk / pale-cyan stroke on the cyanotype ground), tied
 * to the schedule's actual dates. NOT a stock chart library: every line is
 * ruled, every label is a dimension annotation, the only amber is the live
 * "today" marker.
 *
 * Interaction: hovering or keyboard-focusing a sample point surfaces a ruled
 * dimension-callout readout (unlocked % + date), drawn in-SVG as a leader line
 * plus mono numerals, square corners, no rounded drop-shadowed tooltip. Sample
 * points are focusable (tabindex 0) with an accessible description so a keyboard
 * or screen-reader user gets the same readout.
 *
 * Motion hooks for Phase 4.5: data-motion="vesting-curve" on the svg, a single
 * <path data-motion="vesting-path"> (so getTotalLength + dashoffset self-stroke
 * works), <circle data-motion="vesting-sample"> focusable points, and a
 * <g data-motion="vesting-today"> amber marker. The ref exposes the scope.
 */

// viewBox geometry (responsive: the svg scales to 100% width, labels scale with it)
const VB_W = 720;
const VB_H = 360;
const PAD_L = 58;
const PAD_R = 22;
const PAD_T = 26;
const PAD_B = 46;
const PLOT_W = VB_W - PAD_L - PAD_R;
const PLOT_H = VB_H - PAD_T - PAD_B;

function ms(iso: string): number {
  return new Date(iso).getTime();
}

export function VestingCurve({
  vesting,
  isLive,
  todayIso,
}: {
  vesting: VestingSchedule;
  /** Whether to show the amber "today" marker (live / vesting launches only) */
  isLive: boolean;
  /** ISO date to place the "today" marker at (defaults to now) */
  todayIso?: string;
}) {
  const svgRef = React.useRef<SVGSVGElement>(null);
  const [active, setActive] = React.useState<number | null>(null);

  const t0 = ms(vesting.tgeDate);
  const t1 = ms(vesting.fullVestDate);
  const span = Math.max(t1 - t0, 1);

  const xFor = React.useCallback(
    (iso: string) => PAD_L + ((ms(iso) - t0) / span) * PLOT_W,
    [t0, span]
  );
  const yFor = React.useCallback(
    (pct: number) => PAD_T + (1 - pct / 100) * PLOT_H,
    []
  );

  const vertices = React.useMemo(() => vestingVertices(vesting), [vesting]);
  const samples = React.useMemo(() => vestingSamplePoints(vesting), [vesting]);

  // The single polyline path (so the motion layer can self-stroke one path).
  const pathD = React.useMemo(() => {
    return vertices
      .map((p, i) => `${i === 0 ? "M" : "L"} ${xFor(p.date).toFixed(2)} ${yFor(p.unlockedPercent).toFixed(2)}`)
      .join(" ");
  }, [vertices, xFor, yFor]);

  // Area fill under the curve (a faint chalk wash, no gradient).
  const areaD = React.useMemo(() => {
    const baseY = yFor(0);
    const first = vertices[0];
    const last = vertices[vertices.length - 1];
    return (
      `M ${xFor(first.date).toFixed(2)} ${baseY.toFixed(2)} ` +
      vertices
        .map((p) => `L ${xFor(p.date).toFixed(2)} ${yFor(p.unlockedPercent).toFixed(2)}`)
        .join(" ") +
      ` L ${xFor(last.date).toFixed(2)} ${baseY.toFixed(2)} Z`
    );
  }, [vertices, xFor, yFor]);

  // Y gridlines at 0/25/50/75/100.
  const yTicks = [0, 25, 50, 75, 100];

  // X dimension ticks: TGE, cliff end (if any), full vest.
  const xTicks: { date: string; label: string }[] = [
    { date: vesting.tgeDate, label: "TGE" },
  ];
  if (vesting.cliffEndDate) {
    xTicks.push({ date: vesting.cliffEndDate, label: "Cliff end" });
  }
  xTicks.push({ date: vesting.fullVestDate, label: "Full vest" });

  // Today marker.
  const today = todayIso ?? new Date().toISOString();
  const showToday =
    isLive && ms(today) >= t0 && ms(today) <= t1;
  const todayPct = showToday ? unlockedPercentAt(vesting, today) : 0;

  const activeSample = active !== null ? samples[active] : null;

  return (
    <figure className="m-0">
      <svg
        ref={svgRef}
        data-motion="vesting-curve"
        viewBox={`0 0 ${VB_W} ${VB_H}`}
        width="100%"
        role="group"
        aria-label={`Vesting release curve. ${vesting.tgeUnlockPct}% unlocked at TGE${
          vesting.cliffMonths > 0
            ? `, then flat across a ${vesting.cliffMonths}-month cliff`
            : ""
        }, then linear release to 100% by ${fmtDate(vesting.fullVestDate)}.`}
        style={{ display: "block", overflow: "visible", touchAction: "manipulation" }}
      >
        {/* Y gridlines + labels */}
        {yTicks.map((pct) => {
          const y = yFor(pct);
          return (
            <g key={`y-${pct}`}>
              <line
                x1={PAD_L}
                y1={y}
                x2={VB_W - PAD_R}
                y2={y}
                stroke="var(--color-chalk)"
                strokeOpacity={pct === 0 ? 0.32 : 0.12}
                strokeWidth={1}
              />
              <text
                x={PAD_L - 10}
                y={y}
                textAnchor="end"
                dominantBaseline="middle"
                fill="var(--color-pale-cyan)"
                fontFamily="var(--font-mono)"
                fontSize="12"
                style={{ fontFeatureSettings: '"tnum" 1' }}
              >
                {pct}%
              </text>
            </g>
          );
        })}

        {/* Y axis caption (rotated) */}
        <text
          x={16}
          y={PAD_T + PLOT_H / 2}
          transform={`rotate(-90 16 ${PAD_T + PLOT_H / 2})`}
          textAnchor="middle"
          fill="var(--color-pale-cyan)"
          fontFamily="var(--font-body)"
          fontSize="11"
          fontWeight={600}
          letterSpacing="0.12em"
          style={{ textTransform: "uppercase" }}
        >
          Cumulative unlocked %
        </text>

        {/* X dimension ticks + dated labels */}
        {xTicks.map((tick) => {
          const x = xFor(tick.date);
          return (
            <g key={`x-${tick.label}`}>
              <line
                x1={x}
                y1={PAD_T}
                x2={x}
                y2={PAD_T + PLOT_H}
                stroke="var(--color-chalk)"
                strokeOpacity={0.16}
                strokeWidth={1}
                strokeDasharray="2 4"
              />
              {/* dimension tick mark below the baseline */}
              <line
                x1={x}
                y1={PAD_T + PLOT_H}
                x2={x}
                y2={PAD_T + PLOT_H + 6}
                stroke="var(--color-pale-cyan)"
                strokeOpacity={0.6}
                strokeWidth={1}
              />
              <text
                x={x}
                y={PAD_T + PLOT_H + 19}
                textAnchor="middle"
                fill="var(--color-chalk)"
                fontFamily="var(--font-body)"
                fontSize="10.5"
                fontWeight={600}
                letterSpacing="0.08em"
                style={{ textTransform: "uppercase" }}
              >
                {tick.label}
              </text>
              <text
                x={x}
                y={PAD_T + PLOT_H + 33}
                textAnchor="middle"
                fill="var(--color-pale-cyan)"
                fontFamily="var(--font-mono)"
                fontSize="10.5"
                style={{ fontFeatureSettings: '"tnum" 1' }}
              >
                {fmtDate(tick.date)}
              </text>
            </g>
          );
        })}

        {/* Area wash under the curve */}
        <path d={areaD} fill="var(--color-chalk)" fillOpacity={0.05} stroke="none" />

        {/* The release curve: a single chalk path */}
        <path
          data-motion="vesting-path"
          d={pathD}
          fill="none"
          stroke="var(--color-chalk)"
          strokeWidth={2}
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {/* TGE unlock annotation: a small note at the TGE step */}
        <text
          x={xFor(vesting.tgeDate) + 6}
          y={yFor(vesting.tgeUnlockPct) - 8}
          fill="var(--color-pale-cyan)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          style={{ fontFeatureSettings: '"tnum" 1' }}
        >
          TGE {vesting.tgeUnlockPct}%
        </text>

        {/* Today marker (amber, live launches only) */}
        {showToday && (
          <g data-motion="vesting-today">
            <line
              x1={xFor(today)}
              y1={PAD_T}
              x2={xFor(today)}
              y2={PAD_T + PLOT_H}
              stroke="var(--color-amber)"
              strokeWidth={1.5}
              strokeOpacity={0.7}
            />
            <circle
              cx={xFor(today)}
              cy={yFor(todayPct)}
              r={5}
              fill="var(--color-amber)"
              stroke="var(--color-well-deep)"
              strokeWidth={1.5}
            />
            <text
              x={xFor(today)}
              y={PAD_T - 8}
              textAnchor="middle"
              fill="var(--color-amber)"
              fontFamily="var(--font-body)"
              fontSize="10"
              fontWeight={600}
              letterSpacing="0.1em"
              style={{ textTransform: "uppercase" }}
            >
              Today {Math.round(todayPct)}%
            </text>
          </g>
        )}

        {/* Focusable sample points + hover/focus targets */}
        {samples.map((s, i) => {
          const cx = xFor(s.date);
          const cy = yFor(s.unlockedPercent);
          const isActive = active === i;
          return (
            <g key={`s-${i}`}>
              {/* Generous invisible hit area for pointer + touch (>=24px in plot units) */}
              <circle
                data-motion="vesting-sample"
                data-pct={s.unlockedPercent.toFixed(1)}
                data-date={s.date}
                tabIndex={0}
                role="img"
                aria-label={`${s.label}: ${Math.round(
                  s.unlockedPercent
                )}% unlocked on ${fmtDate(s.date)}`}
                cx={cx}
                cy={cy}
                r={16}
                fill="transparent"
                stroke="none"
                className="press-step"
                style={{ cursor: "pointer", outlineOffset: "2px" }}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive((cur) => (cur === i ? null : cur))}
                onFocus={() => setActive(i)}
                onBlur={() => setActive((cur) => (cur === i ? null : cur))}
              />
              {/* Visible node */}
              <circle
                cx={cx}
                cy={cy}
                r={isActive ? 4.5 : 3}
                fill={isActive ? "var(--color-chalk)" : "var(--color-ground)"}
                stroke="var(--color-chalk)"
                strokeWidth={1.5}
                style={{ pointerEvents: "none" }}
              />
            </g>
          );
        })}

        {/* Ruled dimension-callout readout (not a rounded tooltip) */}
        {activeSample && (
          <CalloutReadout
            x={xFor(activeSample.date)}
            y={yFor(activeSample.unlockedPercent)}
            pct={activeSample.unlockedPercent}
            date={activeSample.date}
          />
        )}
      </svg>
    </figure>
  );
}

/**
 * The dimension-callout readout: a thin leader line from the point up to a
 * square ruled box with mono numerals. Flips to the left near the right edge so
 * it never spills off the plot.
 */
function CalloutReadout({
  x,
  y,
  pct,
  date,
}: {
  x: number;
  y: number;
  pct: number;
  date: string;
}) {
  const boxW = 132;
  const boxH = 38;
  const flipLeft = x + boxW + 18 > VB_W - PAD_R;
  const bx = flipLeft ? x - boxW - 12 : x + 12;
  const by = Math.max(PAD_T + 2, Math.min(y - boxH - 12, VB_H - PAD_B - boxH));
  const anchorX = flipLeft ? bx + boxW : bx;
  const anchorY = by + boxH / 2;
  return (
    <g style={{ pointerEvents: "none" }}>
      {/* leader line from the point to the box */}
      <line
        x1={x}
        y1={y}
        x2={anchorX}
        y2={anchorY}
        stroke="var(--color-chalk)"
        strokeOpacity={0.5}
        strokeWidth={1}
      />
      <rect
        x={bx}
        y={by}
        width={boxW}
        height={boxH}
        fill="var(--color-well-deep)"
        stroke="var(--color-chalk)"
        strokeOpacity={0.5}
        strokeWidth={1}
      />
      <text
        x={bx + 10}
        y={by + 15}
        fill="var(--color-chalk)"
        fontFamily="var(--font-mono)"
        fontSize="13"
        fontWeight={500}
        style={{ fontFeatureSettings: '"tnum" 1' }}
      >
        {pct.toFixed(1)}% unlocked
      </text>
      <text
        x={bx + 10}
        y={by + 30}
        fill="var(--color-pale-cyan)"
        fontFamily="var(--font-mono)"
        fontSize="11.5"
        style={{ fontFeatureSettings: '"tnum" 1' }}
      >
        {fmtDate(date)}
      </text>
    </g>
  );
}
