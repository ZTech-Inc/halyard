"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import type { Chain, LaunchStage, TierId } from "@/lib/data/types";
import {
  CHAIN_META,
  CHAIN_ORDER,
  STAGE_NAME,
  STAGE_ORDER,
  TIER_NAME,
  TIER_ORDER,
} from "@/lib/launches/format";
import type { LaunchFilters } from "@/lib/launches/filter";

/**
 * The filter rail: three labeled groups (Chain, Tier, Stage) of square,
 * multi-select chips. Each group carries data-motion="filter-group" for the
 * Phase 4.5 motion layer. Active chips use .chip-filter-active (the amber left
 * tick, the only amber in the rail). This same component renders inline above
 * the table on wide and inside the filter sheet on narrow.
 */

interface FilterGroupProps<T extends string> {
  label: string;
  options: readonly T[];
  optionLabel: (value: T) => string;
  selected: T[];
  onToggle: (value: T) => void;
  /** Render a chain mark before the label (chains only). */
  markFor?: (value: T) => string | undefined;
  idPrefix: string;
}

function FilterGroup<T extends string>({
  label,
  options,
  optionLabel,
  selected,
  onToggle,
  markFor,
  idPrefix,
}: FilterGroupProps<T>) {
  const groupLabelId = `${idPrefix}-label`;
  return (
    <div
      data-motion="filter-group"
      role="group"
      aria-labelledby={groupLabelId}
      className="flex flex-col gap-[var(--space-sm)]"
    >
      <span
        id={groupLabelId}
        className="font-[var(--font-body)] text-[0.6875rem] font-[600] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]"
      >
        {label}
      </span>
      <div className="flex flex-wrap gap-[var(--space-sm)]">
        {options.map((opt) => {
          const active = selected.includes(opt);
          const mark = markFor?.(opt);
          return (
            <button
              key={opt}
              type="button"
              aria-pressed={active}
              onClick={() => onToggle(opt)}
              className={cn("chip-filter", active && "chip-filter-active")}
            >
              {mark && (
                <span
                  aria-hidden="true"
                  className="mr-[6px] font-[var(--font-mono)] text-[0.5625rem] tracking-[0.04em] opacity-80"
                >
                  {mark}
                </span>
              )}
              {optionLabel(opt)}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export interface FilterRailProps {
  filters: LaunchFilters;
  onToggleChain: (c: Chain) => void;
  onToggleTier: (t: TierId) => void;
  onToggleStage: (s: LaunchStage) => void;
  className?: string;
  /** Stack the groups vertically (the narrow sheet) vs. wrap (the wide rail). */
  layout?: "wrap" | "stack";
}

export function FilterRail({
  filters,
  onToggleChain,
  onToggleTier,
  onToggleStage,
  className,
  layout = "wrap",
}: FilterRailProps) {
  return (
    <div
      className={cn(
        layout === "stack"
          ? "flex flex-col gap-[var(--space-lg)]"
          : "flex flex-col gap-[var(--space-md)] lg:flex-row lg:flex-wrap lg:[column-gap:var(--space-xl)] lg:[row-gap:var(--space-md)]",
        className
      )}
    >
      <FilterGroup<Chain>
        idPrefix="filter-chain"
        label="Chain"
        options={CHAIN_ORDER}
        optionLabel={(c) => CHAIN_META[c].name}
        markFor={(c) => CHAIN_META[c].mark}
        selected={filters.chains}
        onToggle={onToggleChain}
      />
      <FilterGroup<TierId>
        idPrefix="filter-tier"
        label="Tier"
        options={TIER_ORDER}
        optionLabel={(t) => TIER_NAME[t]}
        selected={filters.tiers}
        onToggle={onToggleTier}
      />
      <FilterGroup<LaunchStage>
        idPrefix="filter-stage"
        label="Stage"
        options={STAGE_ORDER}
        optionLabel={(s) => STAGE_NAME[s]}
        selected={filters.stages}
        onToggle={onToggleStage}
      />
    </div>
  );
}
