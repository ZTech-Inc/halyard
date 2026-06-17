"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  STAGE_ORDER,
  STAGE_META,
  spineNodeState,
  type DemoStage,
} from "@/lib/console/demo-sim";

/**
 * The lifecycle spine: the launch-sequence of named states drawn as blueprint
 * linework. Both wayfinding and the motion centerpiece (Phase 4.5 snaps each
 * node pending -> active -> complete on transition).
 *
 * Drawing language: a ruled connector line with a node per stage. Completed
 * nodes carry a drafting-green check glyph; the active node is amber; pending
 * nodes are pale-cyan linework. State color is always paired with a glyph and a
 * word, never color-alone.
 *
 * Layout: horizontal at >=834px (the wide spine), vertical at narrow widths.
 *
 * Structural markup contract (Phase 4.5 resolves these):
 *   - outer:   data-motion="status-spine" (alias: lifecycle-spine), ref=spineRef
 *   - node:    data-motion-stage="<stage>" + data-step + data-state
 *   - glyph:   data-motion="step-glyph"
 */

interface StatusSpineProps {
  current: DemoStage;
  spineRef?: React.Ref<HTMLOListElement>;
}

export function StatusSpine({ current, spineRef }: StatusSpineProps) {
  return (
    <ol
      ref={spineRef}
      data-motion="status-spine"
      data-motion-alias="lifecycle-spine"
      aria-label="Launch lifecycle progress"
      className={cn(
        "relative isolate w-full list-none",
        // Vertical at narrow, horizontal row at >=834px
        "flex flex-col gap-0",
        "md:flex-row md:gap-0"
      )}
    >
      {STAGE_ORDER.map((stage, i) => {
        const state = spineNodeState(stage, current);
        const meta = STAGE_META[stage];
        const isLast = i === STAGE_ORDER.length - 1;
        return (
          <li
            key={stage}
            data-motion="lifecycle-step"
            data-motion-stage={stage}
            data-step={stage}
            data-state={state}
            aria-current={state === "active" ? "step" : undefined}
            className={cn(
              "group/step relative flex min-w-0 flex-1",
              // narrow: a row [node | label]; wide: a column [node above label]
              "flex-row items-start gap-[10px] py-[8px]",
              "md:flex-col md:items-start md:gap-[8px] md:py-0 md:pr-[10px]"
            )}
          >
            {/* Connector rule + node */}
            <div className="relative flex flex-none items-center md:h-[22px] md:w-full">
              {/* The ruled connector line to the next node */}
              {!isLast && (
                <span
                  aria-hidden="true"
                  className={cn(
                    // narrow: vertical hairline down the left gutter
                    "absolute left-[10px] top-[22px] h-[calc(100%+8px)] w-px",
                    // wide: horizontal hairline across the row
                    "md:left-[22px] md:top-[10px] md:h-px md:w-[calc(100%-22px)]",
                    state === "complete"
                      ? "bg-[var(--color-draft-green)]"
                      : "bg-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)]"
                  )}
                />
              )}
              {/* The node mark */}
              <span
                className={cn(
                  "relative z-10 flex h-[22px] w-[22px] flex-none items-center justify-center",
                  "rounded-none border",
                  "transition-[background-color,border-color,color] duration-[var(--motion-duration-base)] ease-[var(--motion-ease-out)]",
                  state === "complete" &&
                    "border-[var(--color-draft-green)] bg-[color-mix(in_oklch,var(--color-draft-green)_18%,transparent)] text-[var(--color-draft-green)]",
                  state === "active" &&
                    "border-[var(--color-amber)] bg-[color-mix(in_oklch,var(--color-amber)_20%,transparent)] text-[var(--color-amber)]",
                  state === "pending" &&
                    "border-[color-mix(in_oklch,var(--color-pale-cyan)_45%,transparent)] bg-[var(--color-well)] text-[var(--color-pale-cyan)]"
                )}
              >
                {state === "complete" ? (
                  <Check
                    size={13}
                    strokeWidth={2.5}
                    aria-hidden="true"
                    data-motion="step-glyph"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    data-motion="step-glyph"
                    className={cn(
                      "block h-[7px] w-[7px] rounded-none",
                      state === "active"
                        ? "bg-[var(--color-amber)]"
                        : "bg-[color-mix(in_oklch,var(--color-pale-cyan)_55%,transparent)]"
                    )}
                  />
                )}
              </span>
            </div>

            {/* Label block */}
            <div className="flex min-w-0 flex-col gap-[1px] pt-[1px] md:pt-[2px]">
              <span
                className={cn(
                  "font-[var(--font-mono)] text-[0.625rem] uppercase tracking-[0.1em]",
                  "tabular-nums",
                  state === "active"
                    ? "text-[var(--color-amber)]"
                    : "text-[color-mix(in_oklch,var(--color-pale-cyan)_75%,transparent)]"
                )}
              >
                {meta.coord}
              </span>
              <span
                className={cn(
                  "font-[var(--font-display)] text-[0.875rem] font-[500] leading-[1.1]",
                  "truncate md:whitespace-normal",
                  state === "pending"
                    ? "text-[color-mix(in_oklch,var(--color-chalk)_62%,transparent)]"
                    : "text-[var(--color-chalk)]"
                )}
              >
                {meta.label}
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
