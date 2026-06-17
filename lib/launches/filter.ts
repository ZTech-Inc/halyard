/**
 * Filter and sort logic for the launches manifest, plus URL-state codec.
 *
 * Pure functions only, so the AND-across-groups / OR-within-group semantics and
 * the URL serialization are testable and shared between the server (reading the
 * initial query string) and the client island (writing it on change).
 *
 * Filter semantics (briefs/launches.md section 7):
 *   - Three groups: Chain, Tier, Stage. Each is multi-select.
 *   - Within a group: OR (Base or Arbitrum -> launches on either chain).
 *   - Across groups: AND (selected chain AND selected tier AND selected stage).
 *   - This is what makes "Solana AND staking" legitimately empty, which is the
 *     designed honest empty state, not a bug.
 */

import type {
  Chain,
  Launch,
  LaunchStage,
  TierId,
} from "@/lib/data/types";
import { CHAIN_ORDER, STAGE_ORDER, TIER_ORDER } from "./format";

export interface LaunchFilters {
  chains: Chain[];
  tiers: TierId[];
  stages: LaunchStage[];
}

export const EMPTY_FILTERS: LaunchFilters = {
  chains: [],
  tiers: [],
  stages: [],
};

export type SortKey = "date" | "raise" | "participants" | "status" | "project";
export type SortDir = "asc" | "desc";

export interface LaunchSort {
  key: SortKey;
  dir: SortDir;
}

/** The honest, manifest-true default: newest launch first. */
export const DEFAULT_SORT: LaunchSort = { key: "date", dir: "desc" };

export function filtersActive(f: LaunchFilters): boolean {
  return f.chains.length > 0 || f.tiers.length > 0 || f.stages.length > 0;
}

export function filterCount(f: LaunchFilters): number {
  return f.chains.length + f.tiers.length + f.stages.length;
}

/**
 * Apply the filter set to a launch list. AND across groups, OR within a group.
 * An empty group matches everything (it imposes no constraint).
 */
export function applyFilters(
  launches: Launch[],
  f: LaunchFilters
): Launch[] {
  return launches.filter((l) => {
    const chainOk =
      f.chains.length === 0 || l.chains.some((c) => f.chains.includes(c));
    const tierOk = f.tiers.length === 0 || f.tiers.includes(l.tier);
    const stageOk =
      f.stages.length === 0 || l.stages.some((s) => f.stages.includes(s));
    return chainOk && tierOk && stageOk;
  });
}

// ------------------------------------------------------------
// Sorting
// ------------------------------------------------------------

/**
 * Status ordering for the Status sort: live/active states surface first when
 * sorting descending (the operator's eye goes to what is happening now).
 */
const STATUS_RANK: Record<Launch["status"], number> = {
  "presale-live": 5,
  "claim-open": 4,
  vesting: 3,
  completed: 2,
  paused: 1,
};

export function sortLaunches(
  launches: Launch[],
  sort: LaunchSort
): Launch[] {
  const out = [...launches];
  const factor = sort.dir === "asc" ? 1 : -1;
  out.sort((a, b) => {
    let cmp = 0;
    switch (sort.key) {
      case "date":
        cmp = a.launchDate.localeCompare(b.launchDate);
        break;
      case "raise":
        cmp = a.raiseResult - b.raiseResult;
        break;
      case "participants":
        cmp = a.participants - b.participants;
        break;
      case "status":
        cmp = STATUS_RANK[a.status] - STATUS_RANK[b.status];
        break;
      case "project":
        cmp = a.projectName.localeCompare(b.projectName);
        break;
    }
    if (cmp === 0) {
      // Stable tiebreak: newest first, then name.
      cmp =
        a.launchDate.localeCompare(b.launchDate) ||
        a.projectName.localeCompare(b.projectName);
      return -cmp; // newest first regardless of primary direction
    }
    return cmp * factor;
  });
  return out;
}

// ------------------------------------------------------------
// URL state codec
// ------------------------------------------------------------

const CHAIN_SET = new Set<string>(CHAIN_ORDER);
const TIER_SET = new Set<string>(TIER_ORDER);
const STAGE_SET = new Set<string>(STAGE_ORDER);
const SORT_KEYS = new Set<string>([
  "date",
  "raise",
  "participants",
  "status",
  "project",
]);

function parseList(raw: string | null | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

/**
 * Read filters + sort from URL search params. Unknown tokens are dropped so a
 * hand-edited or stale link degrades to the valid subset rather than erroring.
 * Accepts either a URLSearchParams or a plain record (Next.js server
 * `searchParams` shape).
 */
export function filtersFromParams(
  params: URLSearchParams | Record<string, string | string[] | undefined>
): { filters: LaunchFilters; sort: LaunchSort } {
  const get = (key: string): string | undefined => {
    if (params instanceof URLSearchParams) return params.get(key) ?? undefined;
    const v = params[key];
    return Array.isArray(v) ? v[0] : v;
  };

  const chains = parseList(get("chain")).filter((c) =>
    CHAIN_SET.has(c)
  ) as Chain[];
  const tiers = parseList(get("tier")).filter((t) =>
    TIER_SET.has(t)
  ) as TierId[];
  const stages = parseList(get("stage")).filter((s) =>
    STAGE_SET.has(s)
  ) as LaunchStage[];

  // De-dup while preserving first occurrence.
  const filters: LaunchFilters = {
    chains: [...new Set(chains)],
    tiers: [...new Set(tiers)],
    stages: [...new Set(stages)],
  };

  const rawSort = (get("sort") ?? "").toLowerCase();
  const rawDir = (get("dir") ?? "").toLowerCase();
  const sort: LaunchSort =
    SORT_KEYS.has(rawSort)
      ? {
          key: rawSort as SortKey,
          dir: rawDir === "asc" ? "asc" : "desc",
        }
      : DEFAULT_SORT;

  return { filters, sort };
}

/**
 * Serialize filters + sort to a query string (without the leading "?").
 * Empty groups and the default sort are omitted so a clean view yields a clean,
 * shareable URL. Tokens are emitted in canonical order for stable links.
 */
export function paramsFromFilters(
  filters: LaunchFilters,
  sort: LaunchSort
): string {
  const sp = new URLSearchParams();

  const ordered = <T extends string>(values: T[], order: T[]): T[] =>
    order.filter((o) => values.includes(o));

  const chains = ordered(filters.chains, CHAIN_ORDER);
  const tiers = ordered(filters.tiers, TIER_ORDER);
  const stages = ordered(filters.stages, STAGE_ORDER);

  if (chains.length) sp.set("chain", chains.join(","));
  if (tiers.length) sp.set("tier", tiers.join(","));
  if (stages.length) sp.set("stage", stages.join(","));

  const isDefaultSort =
    sort.key === DEFAULT_SORT.key && sort.dir === DEFAULT_SORT.dir;
  if (!isDefaultSort) {
    sp.set("sort", sort.key);
    sp.set("dir", sort.dir);
  }

  return sp.toString();
}

/**
 * Toggle a single value in a filter group, returning a new filter set.
 */
export function toggleFilter<K extends keyof LaunchFilters>(
  filters: LaunchFilters,
  group: K,
  value: LaunchFilters[K][number]
): LaunchFilters {
  const current = filters[group] as Array<LaunchFilters[K][number]>;
  const next = current.includes(value)
    ? current.filter((v) => v !== value)
    : [...current, value];
  return { ...filters, [group]: next };
}

/** Join a list of human names with commas and a final "and". */
function joinAnd(items: string[]): string {
  if (items.length === 0) return "";
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

/**
 * The honest empty-state message for a filter combination that matches nothing.
 * Acknowledge + value + action (content-and-copy.md, briefs/launches.md
 * section 8): it names what DOES exist so the message reads accountable rather
 * than broken. Generalizes the canonical "No Solana staking launches yet" case
 * to any empty combination, always staying truthful to the seeded data.
 *
 * Returns the message in two parts so the component can set the recovery action
 * ("Try a broader filter, or browse all N.") as its own line.
 */
export function describeEmptyResult(
  filters: LaunchFilters,
  all: Launch[],
  labels: {
    chain: (c: Chain) => string;
    tier: (t: TierId) => string;
    stage: (s: LaunchStage) => string;
  }
): { headline: string; detail: string; action: string } {
  const total = all.length;
  const action = `Try a broader filter, or browse all ${total}.`;

  const selChains = filters.chains.map(labels.chain);
  const selStages = filters.stages.map(labels.stage);
  const selTiers = filters.tiers.map(labels.tier);

  // Canonical case: a chain crossed with a stage that chain never ran. Name the
  // chains where that stage DID run, so the visitor sees the honest gap.
  if (filters.chains.length && filters.stages.length) {
    const ranOn = new Set<Chain>();
    for (const l of all) {
      if (l.stages.some((s) => filters.stages.includes(s))) {
        l.chains.forEach((c) => ranOn.add(c));
      }
    }
    const elsewhere = CHAIN_ORDER.filter(
      (c) => ranOn.has(c) && !filters.chains.includes(c)
    ).map(labels.chain);

    const stagePhrase = joinAnd(selStages).toLowerCase();
    const chainPhrase = joinAnd(selChains);
    const headline = `No ${chainPhrase} ${stagePhrase} launches yet.`;
    const detail = elsewhere.length
      ? `We have run ${stagePhrase} on ${joinAnd(
          elsewhere
        )}, and ${chainPhrase} launches without it.`
      : `We have not shipped that combination on a launch yet.`;
    return { headline, detail, action };
  }

  // Tier crossed with chain or stage that the tier never used.
  if (filters.tiers.length && (selChains.length || selStages.length)) {
    const crossed = joinAnd([...selChains, ...selStages]);
    const tierPhrase = joinAnd(selTiers);
    return {
      headline: `No ${tierPhrase} launches match ${crossed} yet.`,
      detail: `Every launch on the manifest is real and dated. This filter just narrows past what we have shipped so far.`,
      action,
    };
  }

  // Generic fallback (a single group that happens to match nothing in this set).
  const allSel = joinAnd([...selChains, ...selTiers, ...selStages]);
  return {
    headline: allSel
      ? `No launches match ${allSel} yet.`
      : `No launches match these filters yet.`,
    detail: `Every launch on the manifest is real and dated. This filter just narrows past what we have shipped so far.`,
    action,
  };
}
