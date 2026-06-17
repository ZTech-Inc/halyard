"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Launch } from "@/lib/data/types";
import type { Chain, LaunchStage, TierId } from "@/lib/data/types";
import {
  CHAIN_META,
  STAGE_NAME,
  TIER_NAME,
  formatCount,
  formatFullDate,
  formatMonthYear,
  isTestnetRehearsal,
} from "@/lib/launches/format";
import {
  applyFilters,
  describeEmptyResult,
  DEFAULT_SORT,
  EMPTY_FILTERS,
  filterCount,
  filtersActive,
  filtersFromParams,
  paramsFromFilters,
  sortLaunches,
  toggleFilter,
  type LaunchFilters,
  type LaunchSort,
  type SortKey,
} from "@/lib/launches/filter";
import {
  ChainBadgeRow,
  StatusBadge,
  TierBadge,
  TestnetTag,
} from "./badges";
import { RaiseReadout } from "./raise-readout";
import { FilterRail } from "./filter-rail";
import { FilterSheet } from "./filter-sheet";

/**
 * The launches manifest: the canonical, dense, table-led view of every prior
 * launch (briefs/launches.md, layout TABLE-LED). Owns the client-side filter
 * state (URL-synced so links can be shared pre-filtered), sorting, and every
 * data-bearing state (populated, sparse, empty). Loading and error are handled
 * upstream (Suspense boundary + error boundary on the route).
 *
 * Responsive transform (compositional, not a shrink):
 *   - lg (>=1024px): full multi-column table, sticky filter rail above it.
 *   - md..lg (768..1023px): table holds; Participants + Date demote into the
 *     Project cell as a secondary mono line; kept columns do not collide.
 *   - < md (incl. 375px): a ruled stacked-row list, one launch per block,
 *     label/value pairs in the coordinate-label idiom, hairline-divided.
 */

interface ManifestProps {
  launches: Launch[];
  initialFilters: LaunchFilters;
  initialSort: LaunchSort;
}

export function LaunchesManifest({
  launches,
  initialFilters,
  initialSort,
}: ManifestProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [sheetOpen, setSheetOpen] = React.useState(false);

  // The URL is the single source of truth for filters and sort, so a shared
  // pre-filtered link, back/forward navigation, and our own writes all flow
  // through one channel (no local mirror, no sync effect, no cascading renders).
  // The server-parsed initial values seed the very first render before the
  // client search params hydrate; thereafter useSearchParams drives it.
  const serialized = searchParams.toString();
  const { filters, sort } = React.useMemo(() => {
    if (serialized === "") return { filters: initialFilters, sort: initialSort };
    return filtersFromParams(new URLSearchParams(serialized));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [serialized]);

  // Write filter/sort to the URL (shallow, no scroll jump). React re-renders the
  // component with the new search params, which recomputes filters/sort above.
  const update = React.useCallback(
    (nextFilters: LaunchFilters, nextSort: LaunchSort) => {
      const qs = paramsFromFilters(nextFilters, nextSort);
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router]
  );

  const onToggleChain = (c: Chain) =>
    update(toggleFilter(filters, "chains", c), sort);
  const onToggleTier = (t: TierId) =>
    update(toggleFilter(filters, "tiers", t), sort);
  const onToggleStage = (s: LaunchStage) =>
    update(toggleFilter(filters, "stages", s), sort);

  const clearFilters = () => update(EMPTY_FILTERS, sort);

  const onSort = (key: SortKey) => {
    // date/raise/participants/status default to desc first; project to asc.
    let nextSort: LaunchSort;
    if (sort.key !== key) {
      nextSort = { key, dir: key === "project" ? "asc" : "desc" };
    } else if (
      (key === "project" && sort.dir === "asc") ||
      (key !== "project" && sort.dir === "desc")
    ) {
      nextSort = { key, dir: sort.dir === "asc" ? "desc" : "asc" };
    } else {
      // third click returns to default sort
      nextSort = DEFAULT_SORT;
    }
    update(filters, nextSort);
  };

  const filtered = React.useMemo(
    () => applyFilters(launches, filters),
    [launches, filters]
  );
  const visible = React.useMemo(
    () => sortLaunches(filtered, sort),
    [filtered, sort]
  );

  const total = launches.length;
  const shown = visible.length;
  const active = filtersActive(filters);
  const activeCount = filterCount(filters);

  return (
    <div className="flex flex-col gap-[var(--space-lg)]">
      {/* Filter rail (wide) + sheet trigger (narrow), with the result count */}
      <FilterControls
        filters={filters}
        onToggleChain={onToggleChain}
        onToggleTier={onToggleTier}
        onToggleStage={onToggleStage}
        clearFilters={clearFilters}
        active={active}
        activeCount={activeCount}
        shown={shown}
        total={total}
        onOpenSheet={() => setSheetOpen(true)}
      />

      {/* The manifest itself, or the honest empty state */}
      {shown === 0 ? (
        <EmptyState
          filters={filters}
          all={launches}
          onClear={clearFilters}
        />
      ) : (
        <div data-motion="scroll-reveal">
          {/* Wide / mid: the table */}
          <ManifestTable
            launches={visible}
            sort={sort}
            onSort={onSort}
          />
          {/* Narrow: the stacked-row list */}
          <ManifestStacked launches={visible} />
        </div>
      )}

      <FilterSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        filters={filters}
        onToggleChain={onToggleChain}
        onToggleTier={onToggleTier}
        onToggleStage={onToggleStage}
        clearFilters={clearFilters}
        shown={shown}
        total={total}
      />
    </div>
  );
}

// ============================================================
// Filter controls bar (count + clear + the rail/sheet trigger)
// ============================================================

function FilterControls({
  filters,
  onToggleChain,
  onToggleTier,
  onToggleStage,
  clearFilters,
  active,
  activeCount,
  shown,
  total,
  onOpenSheet,
}: {
  filters: LaunchFilters;
  onToggleChain: (c: Chain) => void;
  onToggleTier: (t: TierId) => void;
  onToggleStage: (s: LaunchStage) => void;
  clearFilters: () => void;
  active: boolean;
  activeCount: number;
  shown: number;
  total: number;
  onOpenSheet: () => void;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-[var(--space-md)]",
        // Sticky on wide so the controls stay while scanning a long manifest.
        "lg:sticky lg:top-[60px] lg:z-30",
        "lg:bg-[var(--color-ground)] lg:py-[var(--space-md)]",
        "border-b border-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)]",
        "pb-[var(--space-md)]"
      )}
    >
      {/* Wide: full inline rail. Narrow/mid: a compact "Filter" trigger. */}
      <div className="hidden lg:block">
        <FilterRail
          filters={filters}
          onToggleChain={onToggleChain}
          onToggleTier={onToggleTier}
          onToggleStage={onToggleStage}
        />
      </div>

      <div className="flex items-center justify-between gap-[var(--space-md)]">
        {/* Narrow/mid: the sheet trigger with the active-filter count */}
        <button
          type="button"
          onClick={onOpenSheet}
          className={cn("btn-secondary lg:hidden", "press-step")}
          aria-haspopup="dialog"
        >
          Filter
          {activeCount > 0 && (
            <span
              className="ml-[8px] inline-flex min-w-[20px] items-center justify-center border border-[var(--color-amber)] px-[4px] font-[var(--font-mono)] text-[0.625rem] text-[var(--color-amber)] [font-feature-settings:'tnum'_1]"
              aria-label={`${activeCount} filters active`}
            >
              {activeCount}
            </span>
          )}
        </button>

        {/* Result count: "N of TOTAL launches", tabular mono */}
        <p
          className="font-[var(--font-mono)] text-[0.8125rem] text-[var(--color-pale-cyan)] [font-feature-settings:'tnum'_1]"
          role="status"
          aria-live="polite"
        >
          <span className="text-[var(--color-chalk)]">{shown}</span> of {total}{" "}
          launches
        </p>

        {/* Clear filters: appears only when a filter is active */}
        {active && (
          <button
            type="button"
            onClick={clearFilters}
            className={cn("btn-secondary", "press-step", "max-lg:hidden")}
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}

// ============================================================
// The table (wide + mid)
// ============================================================

function SortHeader({
  label,
  sortKey,
  sort,
  onSort,
  align = "start",
  className,
}: {
  label: string;
  sortKey: SortKey;
  sort: LaunchSort;
  onSort: (k: SortKey) => void;
  align?: "start" | "end";
  className?: string;
}) {
  const isActive = sort.key === sortKey;
  const ariaSort: "ascending" | "descending" | "none" = isActive
    ? sort.dir === "asc"
      ? "ascending"
      : "descending"
    : "none";
  return (
    <th
      scope="col"
      aria-sort={ariaSort}
      className={cn(
        "px-[var(--space-data)] py-[var(--space-sm)]",
        align === "end" ? "text-right" : "text-left",
        className
      )}
    >
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        className={cn(
          "press-step inline-flex w-full items-center gap-[6px]",
          "font-[var(--font-body)] text-[0.6875rem] font-[600] uppercase tracking-[0.12em]",
          "min-h-[32px]",
          isActive ? "text-[var(--color-chalk)]" : "text-[var(--color-pale-cyan)]",
          "transition-colors duration-[var(--motion-duration-fast)] ease-[var(--motion-ease-out)]",
          "hover:text-[var(--color-chalk)]",
          align === "end" ? "flex-row-reverse justify-start" : "justify-start"
        )}
      >
        {label}
        <SortCaret active={isActive} dir={sort.dir} />
      </button>
    </th>
  );
}

function PlainHeader({
  label,
  align = "start",
  className,
}: {
  label: string;
  align?: "start" | "end";
  className?: string;
}) {
  return (
    <th
      scope="col"
      className={cn(
        "px-[var(--space-data)] py-[var(--space-sm)]",
        align === "end" ? "text-right" : "text-left",
        "font-[var(--font-body)] text-[0.6875rem] font-[600] uppercase tracking-[0.12em]",
        "text-[var(--color-pale-cyan)]",
        className
      )}
    >
      {label}
    </th>
  );
}

function SortCaret({ active, dir }: { active: boolean; dir: "asc" | "desc" }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex h-[10px] w-[10px] items-center justify-center transition-opacity duration-[var(--motion-duration-fast)]",
        active ? "opacity-100" : "opacity-30"
      )}
    >
      <svg
        viewBox="0 0 10 10"
        className={cn(
          "h-[8px] w-[8px] transition-transform duration-[var(--motion-duration-fast)] ease-[var(--motion-ease-out)]",
          active && dir === "asc" ? "rotate-180" : "rotate-0"
        )}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      >
        <path d="M2 3.5 5 6.5 8 3.5" strokeLinecap="square" />
      </svg>
    </span>
  );
}

function ManifestTable({
  launches,
  sort,
  onSort,
}: {
  launches: Launch[];
  sort: LaunchSort;
  onSort: (k: SortKey) => void;
}) {
  return (
    <div className="hidden md:block">
      <table className="w-full table-fixed border-collapse">
        <caption className="sr-only">
          Prior launches Aphelion Labs has shipped, sortable by raise,
          participants, status, and date.
        </caption>
        <colgroup>
          {/* Project (flexible), Chains, Raise, Participants(lg), Tier(lg),
              Status, Launched(lg), View-log. Widths keep the dense schedule
              from colliding; auto on mid where lg-only columns are hidden. */}
          <col className="w-auto" />
          <col className="w-[1%] min-w-[120px]" />
          <col className="w-[1%] min-w-[120px]" />
          <col className="hidden w-[1%] min-w-[96px] lg:table-column" />
          <col className="hidden w-[1%] min-w-[108px] lg:table-column" />
          <col className="w-[1%] min-w-[148px]" />
          <col className="hidden w-[1%] min-w-[116px] lg:table-column" />
          <col className="w-[1%] min-w-[92px]" />
        </colgroup>
        <thead>
          <tr className="border-b border-[color-mix(in_oklch,var(--color-chalk)_30%,transparent)]">
            <SortHeader
              label="Project"
              sortKey="project"
              sort={sort}
              onSort={onSort}
            />
            <PlainHeader label="Chains" />
            <SortHeader
              label="Raise"
              sortKey="raise"
              sort={sort}
              onSort={onSort}
            />
            {/* Participants demotes into the project cell on md..lg */}
            <SortHeader
              label="Participants"
              sortKey="participants"
              sort={sort}
              onSort={onSort}
              align="end"
              className="hidden lg:table-cell"
            />
            <PlainHeader label="Tier" className="hidden lg:table-cell" />
            <SortHeader
              label="Status"
              sortKey="status"
              sort={sort}
              onSort={onSort}
            />
            {/* Date demotes into the project cell on md..lg */}
            <SortHeader
              label="Launched"
              sortKey="date"
              sort={sort}
              onSort={onSort}
              align="end"
              className="hidden lg:table-cell"
            />
            <th scope="col" className="px-[var(--space-data)]">
              <span className="sr-only">View launch log</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {launches.map((l) => (
            <TableRow key={l.id} launch={l} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TableRow({ launch: l }: { launch: Launch }) {
  const testnet = isTestnetRehearsal(l);
  return (
    <tr
      className={cn(
        "hover-lift-step group/row",
        "border-b border-[color-mix(in_oklch,var(--color-chalk)_12%,transparent)]",
        "bg-transparent"
      )}
    >
      {/* Project: name + symbol; on md..lg also the demoted participants+date */}
      <td className="px-[var(--space-data)] py-[var(--space-data)] align-top">
        <Link
          href={`/launches/${l.slug}`}
          className="block no-underline focus-visible:outline-2 focus-visible:outline-[var(--color-chalk)] focus-visible:outline-offset-2"
        >
          <span className="flex items-center gap-[var(--space-sm)]">
            <span className="font-[var(--font-display)] text-[1rem] font-[500] leading-[1.15] text-[var(--color-chalk)]">
              {l.projectName}
            </span>
            {testnet && <TestnetTag />}
          </span>
          <span className="mt-[2px] flex items-center gap-[var(--space-sm)]">
            <span className="font-[var(--font-mono)] text-[0.6875rem] tracking-[0.02em] text-[var(--color-pale-cyan)] [font-feature-settings:'tnum'_1]">
              {l.tokenSymbol}
            </span>
          </span>
          {/* Demoted secondary line for md..lg only */}
          <span className="mt-[8px] flex flex-wrap items-center [column-gap:var(--space-md)] [row-gap:6px] lg:hidden">
            <span className="font-[var(--font-mono)] text-[0.625rem] uppercase tracking-[0.04em] text-[var(--color-pale-cyan)] [font-feature-settings:'tnum'_1]">
              {formatCount(l.participants)} wallets
            </span>
            <span
              aria-hidden="true"
              className="h-[10px] w-[1px] bg-[color-mix(in_oklch,var(--color-chalk)_20%,transparent)]"
            />
            <span className="font-[var(--font-mono)] text-[0.625rem] uppercase tracking-[0.04em] text-[var(--color-pale-cyan)] [font-feature-settings:'tnum'_1]">
              {formatMonthYear(l.launchDate)}
            </span>
            <span className="inline-block lg:hidden">
              <TierBadge tier={l.tier} />
            </span>
          </span>
        </Link>
      </td>

      {/* Chains */}
      <td className="px-[var(--space-data)] py-[var(--space-data)] align-top">
        <ChainBadgeRow chains={l.chains} />
      </td>

      {/* Raise */}
      <td className="px-[var(--space-data)] py-[var(--space-data)] align-top">
        <RaiseReadout result={l.raiseResult} target={l.raiseTarget} />
      </td>

      {/* Participants (lg only) */}
      <td className="hidden px-[var(--space-data)] py-[var(--space-data)] text-right align-top lg:table-cell">
        <span className="font-[var(--font-mono)] text-[0.8125rem] text-[var(--color-chalk)] [font-feature-settings:'tnum'_1]">
          {formatCount(l.participants)}
        </span>
      </td>

      {/* Tier (lg only; on md..lg it rides in the project cell) */}
      <td className="hidden px-[var(--space-data)] py-[var(--space-data)] align-top lg:table-cell">
        <TierBadge tier={l.tier} />
      </td>

      {/* Status */}
      <td className="px-[var(--space-data)] py-[var(--space-data)] align-top">
        <StatusBadge status={l.status} />
      </td>

      {/* Launched (lg only) */}
      <td className="hidden px-[var(--space-data)] py-[var(--space-data)] text-right align-top lg:table-cell">
        <span className="font-[var(--font-mono)] text-[0.75rem] text-[var(--color-pale-cyan)] [font-feature-settings:'tnum'_1]">
          {formatFullDate(l.launchDate)}
        </span>
      </td>

      {/* View log affordance */}
      <td className="py-[var(--space-data)] pl-[var(--space-md)] pr-[var(--space-data)] align-top">
        <Link
          href={`/launches/${l.slug}`}
          className={cn(
            "inline-flex items-center gap-[4px] whitespace-nowrap no-underline",
            "font-[var(--font-body)] text-[0.625rem] font-[600] uppercase tracking-[0.1em]",
            "text-[var(--color-pale-cyan)]",
            "transition-colors duration-[var(--motion-duration-fast)] ease-[var(--motion-ease-out)]",
            "group-hover/row:text-[var(--color-chalk)]",
            "focus-visible:outline-2 focus-visible:outline-[var(--color-chalk)] focus-visible:outline-offset-2"
          )}
        >
          View log
          <ChevronRight size={12} aria-hidden="true" />
        </Link>
      </td>
    </tr>
  );
}

// ============================================================
// The stacked-row list (narrow)
// ============================================================

function ManifestStacked({ launches }: { launches: Launch[] }) {
  return (
    <ul
      className={cn(
        "flex flex-col md:hidden",
        "border-t border-[color-mix(in_oklch,var(--color-chalk)_30%,transparent)]"
      )}
    >
      {launches.map((l) => (
        <StackedRow key={l.id} launch={l} />
      ))}
    </ul>
  );
}

function StackedField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-baseline justify-between gap-[var(--space-md)]">
      <span className="font-[var(--font-body)] text-[0.625rem] font-[600] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
        {label}
      </span>
      <span className="min-w-0 text-right">{children}</span>
    </div>
  );
}

function StackedRow({ launch: l }: { launch: Launch }) {
  const testnet = isTestnetRehearsal(l);
  return (
    <li className="border-b border-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)]">
      <Link
        href={`/launches/${l.slug}`}
        className={cn(
          "hover-lift-step block no-underline",
          "px-[var(--space-sm)] py-[var(--space-md)]",
          "focus-visible:outline-2 focus-visible:outline-[var(--color-chalk)] focus-visible:outline-offset-[-2px]"
        )}
      >
        {/* Heading line: project + symbol + view cue */}
        <div className="flex items-start justify-between gap-[var(--space-md)]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-[var(--space-sm)]">
              <span className="font-[var(--font-display)] text-[1.0625rem] font-[600] leading-[1.1] text-[var(--color-chalk)]">
                {l.projectName}
              </span>
              {testnet && <TestnetTag />}
            </div>
            <span className="mt-[2px] block font-[var(--font-mono)] text-[0.6875rem] tracking-[0.02em] text-[var(--color-pale-cyan)] [font-feature-settings:'tnum'_1]">
              {l.tokenSymbol}
            </span>
          </div>
          <ChevronRight
            size={16}
            aria-hidden="true"
            className="mt-[2px] flex-none text-[var(--color-pale-cyan)]"
          />
        </div>

        {/* Status + chains on their own line so they never collide */}
        <div className="mt-[var(--space-md)] flex flex-col gap-[var(--space-sm)]">
          <StatusBadge status={l.status} />
          <ChainBadgeRow chains={l.chains} />
        </div>

        {/* Label/value coordinate pairs */}
        <div className="mt-[var(--space-md)] flex flex-col gap-[var(--space-sm)] border-t border-[color-mix(in_oklch,var(--color-chalk)_10%,transparent)] pt-[var(--space-md)]">
          <StackedField label="Raise">
            <RaiseReadout
              result={l.raiseResult}
              target={l.raiseTarget}
              align="end"
            />
          </StackedField>
          <StackedField label="Participants">
            <span className="font-[var(--font-mono)] text-[0.8125rem] text-[var(--color-chalk)] [font-feature-settings:'tnum'_1]">
              {formatCount(l.participants)} wallets
            </span>
          </StackedField>
          <StackedField label="Tier">
            <TierBadge tier={l.tier} />
          </StackedField>
          <StackedField label="Launched">
            <span className="font-[var(--font-mono)] text-[0.75rem] text-[var(--color-pale-cyan)] [font-feature-settings:'tnum'_1]">
              {formatFullDate(l.launchDate)}
            </span>
          </StackedField>
        </div>
      </Link>
    </li>
  );
}

// ============================================================
// Empty state (honest, in-voice)
// ============================================================

function EmptyState({
  filters,
  all,
  onClear,
}: {
  filters: LaunchFilters;
  all: Launch[];
  onClear: () => void;
}) {
  const { headline, detail, action } = describeEmptyResult(filters, all, {
    chain: (c) => CHAIN_META[c].name,
    tier: (t) => TIER_NAME[t],
    stage: (s) => STAGE_NAME[s],
  });
  return (
    <div
      role="status"
      className={cn(
        "border border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)]",
        "bg-[var(--color-well)]",
        "px-[var(--space-lg)] py-[var(--space-xl)]",
        "flex flex-col items-start gap-[var(--space-md)]"
      )}
    >
      <p className="font-[var(--font-display)] text-[var(--text-title)] font-[500] leading-[1.2] text-[var(--color-chalk)]">
        {headline}
      </p>
      <p className="max-w-[62ch] font-[var(--font-body)] text-[0.9375rem] leading-[1.6] text-[var(--color-pale-cyan)]">
        {detail} {action}
      </p>
      <button type="button" onClick={onClear} className="btn-secondary press-step">
        Clear filters
      </button>
    </div>
  );
}
