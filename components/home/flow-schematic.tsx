import * as React from "react";

/**
 * FlowSchematic: the presale-to-claim-to-stake lifecycle drawn as blueprint
 * linework. The "drawing is the interface" payload on Home: it previews the
 * lifecycle the /framework/console demonstrates.
 *
 * Not a stock chart. Chalk and pale-cyan strokes, hairline rules, dimension
 * marks, coordinate labels; amber ONLY on the two threshold goals (hard cap is
 * the raise goal, claim opens is the promise made literal) per the One Signal
 * Rule. It reads as a drawn system, not a progress bar.
 *
 * Motion contract (motion-plan.md Section 3, "in-character self-stroke"):
 *   - data-motion="home-flow" scope on the figure.
 *   - the connector rail is a single <path id="flow-rail" data-motion="flow-line">
 *     so Phase 4.5 can stroke it on with stroke-dashoffset (one beat).
 *   - rendered fully drawn by default so reduced-motion / no-JS see the finished
 *     schematic; 4.5 sets dashoffset then animates to 0.
 *
 * Responsive: a horizontal ruled rail with nodes beneath on >=md; a vertical
 * stacked rail on narrow so seven stages never collide at 375px.
 */

interface Stage {
  index: string;
  label: string;
  note: string;
  /** amber marks a threshold goal (hard cap, claim opens); sparingly. */
  signal?: boolean;
}

const STAGES: Stage[] = [
  { index: "00", label: "Presale opens", note: "Buy button live at T-zero" },
  { index: "01", label: "Soft cap", note: "Minimum viable raise reached" },
  { index: "02", label: "Hard cap", note: "Raise goal", signal: true },
  { index: "03", label: "Sale close", note: "Contributions stop" },
  { index: "04", label: "Vesting cliff", note: "Tokens locked until the date" },
  { index: "05", label: "Claim opens", note: "On schedule, not before", signal: true },
  { index: "06", label: "Stake", note: "Rewards begin accruing" },
];

export function FlowSchematic() {
  return (
    <figure data-motion="home-flow" className="m-0">
      <figcaption className="sr-only">
        The Halyard launch lifecycle, from presale through claim to staking,
        drawn as a blueprint schematic. The hard cap and the claim-open step are
        marked as the two goals.
      </figcaption>

      {/* The horizontal ruled rail (>=md). One SVG path is the connector line so
          Phase 4.5 can self-stroke it. */}
      <div className="relative hidden md:block">
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 24"
          preserveAspectRatio="none"
          className="h-[24px] w-full"
        >
          <path
            id="flow-rail"
            data-motion="flow-line"
            d="M 8 12 H 1192"
            fill="none"
            stroke="var(--color-pale-cyan)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* node ticks at each of 7 stages, evenly spaced */}
          {STAGES.map((stage, i) => {
            const x = 8 + (i * (1192 - 8)) / (STAGES.length - 1);
            return (
              <g key={stage.index}>
                <line
                  x1={x}
                  y1="4"
                  x2={x}
                  y2="20"
                  stroke={
                    stage.signal ? "var(--color-amber)" : "var(--color-chalk)"
                  }
                  strokeWidth={stage.signal ? "2.5" : "1.5"}
                />
              </g>
            );
          })}
        </svg>

        <ol className="mt-[var(--space-md)] grid grid-cols-7 gap-[var(--space-sm)]">
          {STAGES.map((stage) => (
            <li key={stage.index} className="flex flex-col gap-[var(--space-xs)] pr-[var(--space-sm)]">
              <span
                className="font-[var(--font-mono)] text-[0.6875rem] tracking-[-0.01em] text-[var(--color-pale-cyan)]"
                style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
              >
                {stage.index}
              </span>
              <span
                className={
                  "font-[var(--font-display)] font-[500] text-[1rem] leading-[1.1] " +
                  (stage.signal ? "text-[var(--color-amber)]" : "text-[var(--color-chalk)]")
                }
              >
                {stage.label}
              </span>
              <span className="font-[var(--font-body)] text-[0.75rem] leading-[1.35] text-[var(--color-pale-cyan)]">
                {stage.note}
              </span>
            </li>
          ))}
        </ol>
      </div>

      {/* Vertical stacked rail (narrow): a ruled list with a left spine so the
          seven stages never collide at 375px. */}
      <ol className="relative md:hidden ml-[7px] border-l border-[color-mix(in_oklch,var(--color-pale-cyan)_50%,transparent)]">
        {STAGES.map((stage) => (
          <li key={stage.index} className="relative pl-[var(--space-lg)] pb-[var(--space-lg)] last:pb-0">
            {/* node tick on the spine */}
            <span
              aria-hidden="true"
              className={
                "absolute left-[-5px] top-[6px] block h-[9px] w-[9px] " +
                (stage.signal
                  ? "bg-[var(--color-amber)]"
                  : "bg-[var(--color-chalk)]")
              }
            />
            <div className="flex items-baseline gap-[var(--space-sm)]">
              <span
                className="font-[var(--font-mono)] text-[0.6875rem] tracking-[-0.01em] text-[var(--color-pale-cyan)]"
                style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
              >
                {stage.index}
              </span>
              <span
                className={
                  "font-[var(--font-display)] font-[500] text-[1.0625rem] leading-[1.1] " +
                  (stage.signal ? "text-[var(--color-amber)]" : "text-[var(--color-chalk)]")
                }
              >
                {stage.label}
              </span>
            </div>
            <span className="mt-[2px] block font-[var(--font-body)] text-[0.8125rem] leading-[1.4] text-[var(--color-pale-cyan)]">
              {stage.note}
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
