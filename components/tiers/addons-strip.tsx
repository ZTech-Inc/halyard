import * as React from "react";
import type { Tier, TierAddOn } from "@/lib/data/types";
import { cn } from "@/lib/utils";
import { formatUSD } from "./price-range";

/**
 * AddonsStrip: the "options / revisions" strip beneath the schedule.
 *
 * Modeled on the revisions table under a drawing's title block: clearly
 * subordinate to the three tiers, a dimensioned label/figure list, NOT cards.
 * Each line is one option that extends a tier, with one honest clause on what
 * it buys. (briefs/tiers.md Layout 3.)
 *
 * Add-ons are stored per-tier in the data; the canonical set is deduplicated
 * by name here so the strip shows each option once. The rush guarantee is a
 * percentage uplift (priceMin/Max are 0; the figure lives in `unit`); the
 * other two are real USD ranges. Both display cases are handled honestly.
 */

interface AddonsStripProps {
  tiers: Tier[];
}

/** Collect each distinct add-on once, in a stable launch-director order. */
function canonicalAddons(tiers: Tier[]): TierAddOn[] {
  const byName = new Map<string, TierAddOn>();
  for (const tier of tiers) {
    for (const addon of tier.addons) {
      if (!byName.has(addon.name)) byName.set(addon.name, addon);
    }
  }
  const order = [
    "Rush / launch-date guarantee",
    "Per extra chain",
    "Monthly ops retainer",
  ];
  const ordered: TierAddOn[] = [];
  for (const name of order) {
    const a = byName.get(name);
    if (a) {
      ordered.push(a);
      byName.delete(name);
    }
  }
  // Any add-on not in the known order still ships, appended.
  for (const a of byName.values()) ordered.push(a);
  return ordered;
}

/** Render an add-on's figure: a real range, or a percentage uplift. */
function addonFigure(addon: TierAddOn): { value: string; unit: string } {
  // Percentage-style add-on: priceMin/Max are 0, the figure is in `unit`.
  if (addon.priceMin === 0 && addon.priceMax === 0) {
    return { value: addon.unit, unit: "" };
  }
  return {
    value: `${formatUSD(addon.priceMin)} to ${formatUSD(addon.priceMax)}`,
    unit: addon.unit,
  };
}

function AddonsStrip({ tiers }: AddonsStripProps) {
  const addons = canonicalAddons(tiers);

  return (
    <div
      className={cn(
        "border-t border-l border-r",
        "border-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)]"
      )}
    >
      {addons.map((addon, i) => {
        const fig = addonFigure(addon);
        return (
          <div
            key={addon.name}
            className={cn(
              // dimensioned row: name + clause on the left, figure on the right
              "grid gap-(--space-md) p-(--space-md) items-baseline",
              "grid-cols-1 sm:grid-cols-[1fr_auto]",
              "border-b border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)]"
            )}
          >
            <div className="flex flex-col gap-[4px]">
              <span className="font-(--font-display) font-[600] text-[1.0625rem] leading-[1.15] text-(color:--color-chalk)">
                {addon.name}
              </span>
              <span className="font-(--font-body) text-[0.875rem] leading-[1.5] text-(color:--color-pale-cyan)">
                {addon.description}
              </span>
            </div>
            <div className="flex items-baseline gap-[8px] sm:justify-end whitespace-nowrap">
              <span className="font-(--font-mono) tabular-nums text-[0.9375rem] tracking-[-0.01em] text-(color:--color-chalk)">
                {fig.value}
              </span>
              {fig.unit && (
                <span className="font-(--font-body) text-[0.6875rem] uppercase tracking-[0.12em] text-(color:--color-pale-cyan)">
                  {fig.unit}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export { AddonsStrip };
