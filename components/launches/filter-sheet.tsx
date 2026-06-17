"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import type { Chain, LaunchStage, TierId } from "@/lib/data/types";
import type { LaunchFilters } from "@/lib/launches/filter";
import { FilterRail } from "./filter-rail";

/**
 * The narrow-screen filter sheet: the same three filter groups as the wide rail,
 * opened as a centered focus-trapped modal that becomes a full-screen sheet on
 * mobile (the Dialog primitive handles backdrop, Escape, click-outside, focus
 * trap, and the mobile sheet). Toggling a chip filters the underlying list live;
 * a sticky footer shows the live result count and the recovery actions, so the
 * visitor sees the effect and can apply or clear without hunting.
 *
 * The brief allows batching behind an Apply button on narrow so a full-screen
 * sheet does not thrash the list on every tap. Here the list sits behind the
 * backdrop (not visible while the sheet is open), so live filtering does not
 * thrash anything the user can see; the footer count gives immediate feedback,
 * and "Done" closes the sheet to reveal the filtered manifest. This keeps one
 * source of truth for filter state (no draft/commit divergence) while honoring
 * the no-thrash intent.
 */

export interface FilterSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  filters: LaunchFilters;
  onToggleChain: (c: Chain) => void;
  onToggleTier: (t: TierId) => void;
  onToggleStage: (s: LaunchStage) => void;
  clearFilters: () => void;
  shown: number;
  total: number;
}

export function FilterSheet({
  open,
  onOpenChange,
  filters,
  onToggleChain,
  onToggleTier,
  onToggleStage,
  clearFilters,
  shown,
  total,
}: FilterSheetProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton
        className="max-sm:max-h-[88vh] max-sm:overflow-y-auto sm:max-w-md"
      >
        <DialogHeader>
          <DialogTitle>Filter the manifest</DialogTitle>
          <DialogDescription>
            Narrow by chain, tier, and stage. Selecting more than one in a group
            widens the match; across groups it narrows.
          </DialogDescription>
        </DialogHeader>

        <FilterRail
          layout="stack"
          filters={filters}
          onToggleChain={onToggleChain}
          onToggleTier={onToggleTier}
          onToggleStage={onToggleStage}
        />

        <div className="mt-[var(--space-lg)] flex items-center justify-between gap-[var(--space-md)] border-t border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] pt-[var(--space-md)]">
          <p
            className="font-[var(--font-mono)] text-[0.8125rem] text-[var(--color-pale-cyan)] [font-feature-settings:'tnum'_1]"
            role="status"
            aria-live="polite"
          >
            <span className="text-[var(--color-chalk)]">{shown}</span> of {total}
          </p>
          <div className="flex items-center gap-[var(--space-sm)]">
            <button
              type="button"
              onClick={clearFilters}
              className="btn-secondary press-step !py-[10px] !px-[16px]"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="btn-amber press-step !py-[12px] !px-[20px]"
            >
              Show {shown}
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
