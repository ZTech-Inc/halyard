"use client";

import * as React from "react";
import { AlertTriangle, CheckCircle2, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FailureScenario as FailureScenarioData } from "@/lib/data/types";

/**
 * FailureScenario: one entry in the failure-and-recovery playbook
 * (briefs/operations.md OPS-03), modeled on an aviation QRH non-normal
 * checklist. Fixed three-part shape: Condition (the symptom, in the buyer's
 * words, carrying a signal-red glyph + word), Immediate actions (numbered
 * recovery steps), Verification / resolution (drafting-green glyph + word).
 *
 * Collapsed, the Condition is visible; expanding reveals the actions and the
 * verification. State colors are always paired with a glyph AND a word, never
 * color-alone (PRODUCT.md Accessibility; "The Two Sub-States Rule"). The active
 * step in a recovery is not amber here (amber is the live/go signal); the
 * recovery numbers are neutral mono.
 *
 * Motion: grid-template-rows 0fr -> 1fr (motion-plan.md Section 5); caret flips
 * on transform; reduced-motion collapses via the global CSS floor. Hover/press
 * use .hover-lift-step + .press-step.
 *
 * Long recovery prose lives in proper text blocks, not stuffed into a card.
 */

interface FailureScenarioProps {
  scenario: FailureScenarioData;
}

export function FailureScenario({ scenario }: FailureScenarioProps) {
  const [open, setOpen] = React.useState(false);
  const bodyId = `${scenario.id}-body`;

  return (
    <div className="border border-[color-mix(in_oklch,var(--color-chalk)_16%,transparent)] bg-[var(--color-ground)]">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={bodyId}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "hover-lift-step press-step",
          "flex w-full items-start gap-[var(--space-md)] text-left",
          "bg-transparent px-[var(--space-md)] py-[var(--space-md)]",
          "min-h-[44px]"
        )}
      >
        {/* QRH index: mono coordinate */}
        <span
          aria-hidden="true"
          className="mt-[2px] hidden flex-none font-[var(--font-mono)] text-[0.6875rem] tabular-nums text-[var(--color-pale-cyan)] sm:block"
          style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
        >
          {scenario.index}
        </span>

        {/* Condition: signal-red glyph + the word "Condition" + the symptom */}
        <span className="flex min-w-0 flex-1 flex-col gap-[var(--space-xs)]">
          <span className="flex items-center gap-[var(--space-xs)]">
            <AlertTriangle
              aria-hidden="true"
              className="h-[14px] w-[14px] flex-none text-[var(--color-signal-red)]"
              strokeWidth={2.25}
            />
            <span className="font-[var(--font-body)] text-[0.625rem] font-[600] uppercase tracking-[0.14em] text-[var(--color-signal-red)]">
              Condition
            </span>
          </span>
          <span className="font-[var(--font-body)] text-[0.9375rem] font-[600] leading-[1.4] text-[var(--color-chalk)]">
            {scenario.condition}
          </span>
        </span>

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
              "flex flex-col gap-[var(--space-lg)] px-[var(--space-md)] pb-[var(--space-lg)] pt-[var(--space-xs)]",
              "border-t border-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)]",
              "transition-opacity duration-[var(--motion-duration-base)] ease-[var(--motion-ease-out)]",
              open ? "opacity-100" : "opacity-0"
            )}
          >
            {/* Immediate actions: numbered recovery steps */}
            <div className="flex flex-col gap-[var(--space-sm)] pt-[var(--space-md)]">
              <span className="font-[var(--font-body)] text-[0.625rem] font-[600] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)]">
                Immediate actions
              </span>
              <ol className="flex flex-col gap-[var(--space-sm)]">
                {scenario.immediateActions.map((step, i) => (
                  <li key={i} className="flex items-start gap-[var(--space-sm)]">
                    <span
                      aria-hidden="true"
                      className="mt-[1px] inline-flex h-[20px] w-[20px] flex-none items-center justify-center border border-[color-mix(in_oklch,var(--color-chalk)_24%,transparent)] bg-[var(--color-well)] font-[var(--font-mono)] text-[0.6875rem] tabular-nums text-[var(--color-chalk)]"
                      style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
                    >
                      {i + 1}
                    </span>
                    <p className="max-w-[66ch] font-[var(--font-body)] text-[0.875rem] leading-[1.6] text-[var(--color-chalk)]">
                      {step.action}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Verification: drafting-green glyph + word + the honest outcome */}
            <div className="flex flex-col gap-[var(--space-xs)] border-t border-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)] pt-[var(--space-md)]">
              <span className="flex items-center gap-[var(--space-xs)]">
                <CheckCircle2
                  aria-hidden="true"
                  className="h-[14px] w-[14px] flex-none text-[var(--color-draft-green)]"
                  strokeWidth={2.25}
                />
                <span className="font-[var(--font-body)] text-[0.625rem] font-[600] uppercase tracking-[0.14em] text-[var(--color-draft-green)]">
                  Verification / resolution
                </span>
              </span>
              <p className="max-w-[66ch] font-[var(--font-body)] text-[0.875rem] leading-[1.6] text-[var(--color-pale-cyan)]">
                {scenario.verification}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
