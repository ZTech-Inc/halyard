"use client";

import * as React from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { RunbookStep as RunbookStepData, RunbookOwner } from "@/lib/data/types";

/**
 * RunbookStep: one disclosure row in a runbook phase (briefs/operations.md
 * OPS-01). Collapsed it reads as a checklist line: a mono timeframe, the
 * one-line action, and the owner. Expanded it reveals the verification and the
 * detail (the why + the failure branch it guards).
 *
 * Motion contract (motion-plan.md Section 5, "Accordion / disclosure"): the
 * body opens via grid-template-rows 0fr -> 1fr (never height), content
 * overflow-hidden, opacity following; the caret flips via transform: rotate.
 * The trigger carries aria-expanded; reduced-motion collapses to instant via
 * the global CSS floor. Hover/press use the established .hover-lift-step +
 * .press-step utility classes (motion-plan.md Section 4), not bespoke styles.
 *
 * This is a structured text block, not a card: long detail prose lives at a
 * proper measure, never stuffed into a card (content-and-copy.md).
 */

const OWNER_LABEL: Record<RunbookOwner, string> = {
  aphelion: "Aphelion",
  client: "Client ops",
  shared: "Aphelion + client",
};

interface RunbookStepProps {
  step: RunbookStepData;
  /** Index within the phase, for the ruled step number. */
  ordinal: number;
}

export function RunbookStep({ step, ordinal }: RunbookStepProps) {
  const [open, setOpen] = React.useState(false);
  const bodyId = `${step.id}-body`;
  const ordinalLabel = String(ordinal).padStart(2, "0");

  return (
    <li className="border-b border-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)] last:border-b-0">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={bodyId}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "hover-lift-step press-step",
          "group/step flex w-full items-start gap-[var(--space-md)] text-left",
          "bg-transparent px-[var(--space-sm)] py-[var(--space-data)]",
          "min-h-[44px]"
        )}
      >
        {/* Step ordinal: ruled mono index */}
        <span
          aria-hidden="true"
          className="mt-[2px] hidden w-[1.75rem] flex-none font-[var(--font-mono)] text-[0.6875rem] tabular-nums text-[var(--color-pale-cyan)] sm:block"
          style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
        >
          {ordinalLabel}
        </span>

        {/* Timeframe chip: mono, tabular, the dense data register */}
        <span
          className="mt-[1px] inline-flex flex-none items-center justify-center border border-[color-mix(in_oklch,var(--color-chalk)_20%,transparent)] bg-[var(--color-well)] px-[var(--space-sm)] py-[2px] font-[var(--font-mono)] text-[0.6875rem] tabular-nums text-[var(--color-chalk)]"
          style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
        >
          {step.timeframe}
        </span>

        {/* Action + owner */}
        <span className="flex min-w-0 flex-1 flex-col gap-[2px]">
          <span className="font-[var(--font-body)] text-[0.9375rem] leading-[1.4] text-[var(--color-chalk)]">
            {step.action}
          </span>
          <span className="font-[var(--font-body)] text-[0.6875rem] uppercase tracking-[0.1em] text-[var(--color-pale-cyan)]">
            Owner: {OWNER_LABEL[step.owner]}
          </span>
        </span>

        {/* Disclosure caret: flips on open (transform only) */}
        <ChevronRight
          aria-hidden="true"
          className={cn(
            "mt-[2px] h-[16px] w-[16px] flex-none text-[var(--color-pale-cyan)]",
            "transition-transform duration-[var(--motion-duration-fast)] ease-[var(--motion-ease-out)]",
            open && "rotate-90 text-[var(--color-chalk)]"
          )}
          strokeWidth={2}
        />
      </button>

      {/* Disclosure body: grid-template-rows 0fr -> 1fr, no height animation */}
      <div
        id={bodyId}
        role="region"
        className={cn(
          "grid transition-[grid-template-rows] duration-[var(--motion-duration-base)] ease-[var(--motion-ease-out)]",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <div
            className={cn(
              "ml-0 flex flex-col gap-[var(--space-md)] border-l-2 border-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)] pl-[var(--space-md)]",
              "pb-[var(--space-md)] pl-[var(--space-md)] pt-[2px] sm:ml-[2.75rem]",
              "transition-opacity duration-[var(--motion-duration-base)] ease-[var(--motion-ease-out)]",
              open ? "opacity-100" : "opacity-0"
            )}
          >
            <div className="flex flex-col gap-[var(--space-xs)]">
              <span className="font-[var(--font-body)] text-[0.6875rem] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
                Verification
              </span>
              <p className="max-w-[68ch] font-[var(--font-body)] text-[0.875rem] leading-[1.6] text-[var(--color-chalk)]">
                {step.verification}
              </p>
            </div>
            <div className="flex flex-col gap-[var(--space-xs)]">
              <span className="font-[var(--font-body)] text-[0.6875rem] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
                Why it is on the list
              </span>
              <p className="max-w-[68ch] font-[var(--font-body)] text-[0.875rem] leading-[1.6] text-[var(--color-pale-cyan)]">
                {step.detail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}
