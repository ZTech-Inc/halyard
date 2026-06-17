import * as React from "react";
import Link from "next/link";
import type { Tier, TierCapabilityRow } from "@/lib/data/types";
import { cn } from "@/lib/utils";
import { PriceRange } from "./price-range";

/**
 * TierSchedule: the core of /tiers.
 *
 * NOT a SaaS pricing wall, NOT a checkmark grid, NOT three identical cards.
 * It is a launch-scope SPECIFICATION SCHEDULE in the blueprint language:
 * one continuous ruled matrix where columns are the three tiers and rows are
 * capability dimensions, and every cell carries the ACTUAL spec for that tier
 * (in words or values), never a tick or a blank. The differentiator is the
 * content of the cells, not a count of ticks. (briefs/tiers.md Layout 2.)
 *
 * Two presentations from one data set, switched by a CSS container query
 * (so the collapse is component-driven, not merely viewport-driven):
 *   - Wide container: a 4-column drafting matrix (dimension label + 3 tiers),
 *     rows divided by chalk hairlines, the recommended tier carrying a single
 *     amber edge marker and an amber "usual fit" tick on its header. No gaps:
 *     hairlines do the separating (dense register, DESIGN.md).
 *   - Narrow container: three stacked tier blocks, each a ruled panel listing
 *     the same labeled dimensions as a label/value list so a value never
 *     floats context-free. The recommended block keeps the amber tick.
 *
 * One amber accent only: the recommended-tier marker. Everything else is the
 * blue ramp + chalk/pale-cyan linework. No second accent. No glow. No shadow.
 */

interface TierScheduleProps {
  tiers: Tier[];
}

/** The dimension order, taken from the first tier (all tiers share the set). */
function dimensionLabels(tiers: Tier[]): string[] {
  const first = tiers[0];
  if (!first) return [];
  return first.capabilities.map((c) => c.dimension);
}

/** Look up a tier's spec value for a given dimension. */
function cellFor(tier: Tier, dimension: string): TierCapabilityRow | undefined {
  return tier.capabilities.find((c) => c.dimension === dimension);
}

/** A single capability value cell. Honest "not included" reads muted, never a
 *  bare empty cell that scans as a deficiency scoreboard. */
function CapabilityValue({
  row,
  className,
}: {
  row: TierCapabilityRow | undefined;
  className?: string;
}) {
  if (!row) {
    return (
      <span className={cn("text-(color:--color-pale-cyan) opacity-60", className)}>
        Not specified
      </span>
    );
  }
  return (
    <span
      className={cn(
        "font-(--font-body) text-[0.9375rem] leading-[1.5]",
        row.included
          ? "text-(color:--color-chalk)"
          : "text-(color:--color-pale-cyan) opacity-70",
        className
      )}
    >
      {row.value}
    </span>
  );
}

/** Header cell for one tier (the title-block: name, range, who-this-is). */
function TierHeader({
  tier,
  variant,
}: {
  tier: Tier;
  variant: "matrix" | "stack";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-(--space-sm)",
        variant === "matrix" ? "pb-(--space-md)" : "pb-(--space-data)"
      )}
    >
      <div className="flex items-baseline justify-between gap-(--space-sm)">
        <h3
          className={cn(
            "font-(--font-display) font-[600] text-(color:--color-chalk)",
            "leading-[1.1] tracking-(--tracking-headline)",
            variant === "matrix" ? "text-[1.25rem]" : "text-[1.375rem]"
          )}
        >
          {tier.name}
        </h3>
        {tier.recommended && (
          <span
            className={cn(
              "flex-none inline-flex items-center gap-[5px]",
              "font-(--font-body) font-[600] text-[0.625rem] uppercase",
              "tracking-[0.12em] text-(color:--color-amber)"
            )}
          >
            <span
              aria-hidden="true"
              className="inline-block w-[6px] h-[6px] bg-(--color-amber)"
            />
            Usual fit
          </span>
        )}
      </div>
      <PriceRange min={tier.priceMin} max={tier.priceMax} scale="tier" />
      <p className="font-(--font-body) text-[0.8125rem] leading-[1.45] text-(color:--color-pale-cyan)">
        {tier.whoItIsFor}
      </p>
    </div>
  );
}

function TierSchedule({ tiers }: TierScheduleProps) {
  const dims = dimensionLabels(tiers);
  const recommendedId = tiers.find((t) => t.recommended)?.id;

  return (
    <div className="@container w-full">
      {/* ============================================================
          WIDE: the drafting matrix (container >= 880px)
          A CSS grid: 1 dimension-label column + 3 tier columns.
          Rows divided by chalk hairlines, no gaps.
          ============================================================ */}
      <div
        className={cn(
          "hidden @[880px]:block",
          "border-t border-l border-r",
          "border-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)]"
        )}
        role="table"
        aria-label="Halyard tier specification schedule"
      >
        {/* Header row: empty corner + the three tier title-blocks */}
        <div
          role="row"
          className={cn(
            "grid",
            "grid-cols-[minmax(140px,0.85fr)_repeat(3,minmax(0,1fr))]"
          )}
        >
          {/* Corner cell: title-block furniture */}
          <div
            role="columnheader"
            className={cn(
              "p-(--space-md) flex flex-col justify-end gap-[2px]",
              "border-b-2 border-[color-mix(in_oklch,var(--color-chalk)_40%,transparent)]",
              "bg-(--color-well)"
            )}
          >
            <span className="font-(--font-body) font-[600] text-[0.625rem] uppercase tracking-[0.12em] text-(color:--color-pale-cyan)">
              Scope schedule
            </span>
            <span className="font-(--font-body) text-[0.6875rem] text-(color:--color-pale-cyan) opacity-70">
              Dimension by tier
            </span>
          </div>
          {tiers.map((tier) => {
            const isRec = tier.id === recommendedId;
            return (
              <div
                key={tier.id}
                role="columnheader"
                className={cn(
                  "p-(--space-md)",
                  "border-l border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)]",
                  "border-b-2",
                  isRec
                    ? "border-b-(--color-amber) bg-(--color-ground-alt)"
                    : "border-b-[color-mix(in_oklch,var(--color-chalk)_40%,transparent)]"
                )}
              >
                <TierHeader tier={tier} variant="matrix" />
              </div>
            );
          })}
        </div>

        {/* Capability rows: dimension label + a value cell per tier */}
        {dims.map((dim, rowIdx) => (
          <div
            key={dim}
            role="row"
            className={cn(
              "grid",
              "grid-cols-[minmax(140px,0.85fr)_repeat(3,minmax(0,1fr))]",
              rowIdx > 0 &&
                "border-t border-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)]"
            )}
          >
            {/* Dimension label (row header) */}
            <div
              role="rowheader"
              className={cn(
                "p-(--space-md) flex items-start",
                "bg-(--color-well)",
                "font-(--font-body) font-[600] text-[0.6875rem] uppercase",
                "tracking-[0.12em] text-(color:--color-pale-cyan)"
              )}
            >
              {dim}
            </div>
            {tiers.map((tier) => {
              const isRec = tier.id === recommendedId;
              return (
                <div
                  key={tier.id}
                  role="cell"
                  className={cn(
                    "p-(--space-md) flex items-start",
                    "border-l border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)]",
                    isRec && "bg-(--color-ground-alt)"
                  )}
                >
                  <CapabilityValue row={cellFor(tier, dim)} />
                </div>
              );
            })}
          </div>
        ))}

        {/* Footer rule + the recommended marker legend */}
        <div
          role="row"
          className={cn(
            "grid grid-cols-[minmax(140px,0.85fr)_repeat(3,minmax(0,1fr))]",
            "border-t-2 border-[color-mix(in_oklch,var(--color-chalk)_40%,transparent)]"
          )}
        >
          <div className="p-(--space-data) bg-(--color-well)" aria-hidden="true" />
          {tiers.map((tier) => {
            const isRec = tier.id === recommendedId;
            return (
              <div
                key={tier.id}
                role="cell"
                className={cn(
                  "p-(--space-md) flex items-center",
                  "border-l border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)]",
                  isRec && "bg-(--color-ground-alt)"
                )}
              >
                {isRec ? (
                  <span className="font-(--font-body) text-[0.6875rem] uppercase tracking-[0.12em] text-(color:--color-amber)">
                    The usual fit for a deadline launch
                  </span>
                ) : (
                  <span className="font-(--font-body) text-[0.6875rem] text-(color:--color-pale-cyan) opacity-60">
                    {tier.id === "starter"
                      ? "Presale only, one chain"
                      : "Two or more chains"}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ============================================================
          NARROW: three stacked tier blocks (container < 880px)
          Each block is a ruled panel; the dimension labels persist
          per block so a value never floats context-free.
          ============================================================ */}
      <div className="flex flex-col gap-(--space-lg) @[880px]:hidden">
        {tiers.map((tier) => {
          const isRec = tier.id === recommendedId;
          return (
            <div
              key={tier.id}
              className={cn(
                "border",
                isRec
                  ? "border-[color-mix(in_oklch,var(--color-chalk)_28%,transparent)] bg-(--color-ground-alt)"
                  : "border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] bg-(--color-ground)"
              )}
            >
              {/* Block header: title-block, amber edge if recommended */}
              <div
                className={cn(
                  "p-(--space-md)",
                  "border-b-2",
                  isRec
                    ? "border-b-(--color-amber)"
                    : "border-b-[color-mix(in_oklch,var(--color-chalk)_30%,transparent)]"
                )}
              >
                <TierHeader tier={tier} variant="stack" />
              </div>
              {/* Dimension label/value list */}
              <dl className="flex flex-col">
                {tier.capabilities.map((cap, i) => (
                  <div
                    key={cap.dimension}
                    className={cn(
                      "grid grid-cols-[minmax(96px,0.55fr)_1fr] gap-(--space-md)",
                      "p-(--space-md)",
                      i > 0 &&
                        "border-t border-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)]"
                    )}
                  >
                    <dt className="font-(--font-body) font-[600] text-[0.625rem] uppercase tracking-[0.12em] text-(color:--color-pale-cyan) pt-[2px]">
                      {cap.dimension}
                    </dt>
                    <dd className="m-0">
                      <CapabilityValue row={cap} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          );
        })}
      </div>

      {/* In-context CTA below the schedule */}
      <div className="mt-(--space-xl) flex flex-wrap items-center gap-(--space-md)">
        <Link href="/start" className="btn-amber no-underline">
          Start your launch plan
        </Link>
        <Link href="/start" className="underline-draw text-(color:--color-pale-cyan)">
          Not sure yet? Tell us your date and chains
        </Link>
      </div>
    </div>
  );
}

export { TierSchedule };
