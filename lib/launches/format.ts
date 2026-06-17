/**
 * Presentation helpers for launch records.
 *
 * Pure functions and lookup tables only; no data access, no React. Shared by the
 * launches manifest (/launches) and the launch-detail page (/launches/[slug]) so
 * a chain name, a status label, a tier name, or a raise figure reads the same
 * everywhere (content-and-copy.md: one term per concept).
 *
 * All figures format with tabular-friendly grouping; the components that render
 * them set Martian Mono with tabular figures so columns stay true.
 */

import type {
  Chain,
  Launch,
  LaunchStage,
  LaunchStatus,
  TierId,
} from "@/lib/data/types";

// ------------------------------------------------------------
// Chains
// ------------------------------------------------------------

export interface ChainMeta {
  id: Chain;
  /** Full chain name, shown on the badge (never color-alone). */
  name: string;
  /** Short two-letter mark for the badge glyph. */
  mark: string;
}

/** Canonical chain order used for the filter rail and badges. */
export const CHAIN_ORDER: Chain[] = [
  "ethereum",
  "base",
  "arbitrum",
  "solana",
  "bnb",
];

export const CHAIN_META: Record<Chain, ChainMeta> = {
  ethereum: { id: "ethereum", name: "Ethereum", mark: "ET" },
  base: { id: "base", name: "Base", mark: "BA" },
  arbitrum: { id: "arbitrum", name: "Arbitrum", mark: "AR" },
  solana: { id: "solana", name: "Solana", mark: "SO" },
  bnb: { id: "bnb", name: "BNB Chain", mark: "BN" },
};

// ------------------------------------------------------------
// Tiers
// ------------------------------------------------------------

/** Canonical tier order for the filter rail. */
export const TIER_ORDER: TierId[] = ["starter", "full-dapp", "multichain"];

export const TIER_NAME: Record<TierId, string> = {
  starter: "Starter",
  "full-dapp": "Presale + Vesting + Staking",
  multichain: "Full Multichain",
};

/** A shorter tier label for the dense row badge. */
export const TIER_SHORT: Record<TierId, string> = {
  starter: "Starter",
  "full-dapp": "Full dApp",
  multichain: "Multichain",
};

// ------------------------------------------------------------
// Stages
// ------------------------------------------------------------

/** Canonical stage order for the filter rail. */
export const STAGE_ORDER: LaunchStage[] = ["presale", "vesting", "staking"];

export const STAGE_NAME: Record<LaunchStage, string> = {
  presale: "Presale",
  vesting: "Vesting",
  staking: "Staking",
};

// ------------------------------------------------------------
// Status
// ------------------------------------------------------------

export type StatusTone = "amber" | "green" | "neutral" | "red";

export interface StatusMeta {
  id: LaunchStatus;
  label: string;
  tone: StatusTone;
}

export const STATUS_META: Record<LaunchStatus, StatusMeta> = {
  "presale-live": { id: "presale-live", label: "Presale live", tone: "amber" },
  "claim-open": { id: "claim-open", label: "Claim open", tone: "amber" },
  vesting: { id: "vesting", label: "Vesting in progress", tone: "neutral" },
  completed: { id: "completed", label: "Completed", tone: "green" },
  paused: { id: "paused", label: "Paused", tone: "red" },
};

// ------------------------------------------------------------
// Number / money / date formatting
// ------------------------------------------------------------

/**
 * Compact USD-equivalent figure for the raise column: "$1.24M", "$748.9K",
 * "$92K". Keeps one or two significant decimals so a raise reads precise, not
 * rounded to a vanity figure.
 */
export function formatUsdCompact(value: number): string {
  if (value >= 1_000_000) {
    const m = value / 1_000_000;
    // 2 decimals under 10M, 1 decimal at/above, trimmed of trailing zeros
    const decimals = m >= 10 ? 1 : 2;
    return `$${trimZeros(m.toFixed(decimals))}M`;
  }
  if (value >= 1_000) {
    const k = value / 1_000;
    const decimals = k >= 100 ? 1 : 1;
    return `$${trimZeros(k.toFixed(decimals))}K`;
  }
  return `$${value.toLocaleString("en-US")}`;
}

function trimZeros(s: string): string {
  return s.replace(/\.0+$/, "").replace(/(\.\d*?)0+$/, "$1");
}

/** Participant / wallet count with thousands separators: "1,840". */
export function formatCount(value: number): string {
  return value.toLocaleString("en-US");
}

/**
 * raiseResult as a percentage of raiseTarget, rounded to a whole number.
 * "107", "100", "73". Used for the result-against-target readout.
 */
export function raisePct(result: number, target: number): number {
  if (target <= 0) return 0;
  return Math.round((result / target) * 100);
}

/** Short month-and-year coordinate for a launch date: "Nov 2025". */
export function formatMonthYear(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Full launch date for the row coordinate / detail: "12 Nov 2025". */
export function formatFullDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

// ------------------------------------------------------------
// Testnet rehearsal flag
// ------------------------------------------------------------

/**
 * Whether a launch was a testnet portfolio rehearsal rather than a real mainnet
 * raise. Every demo on this site is sandboxed, so contract addresses on the
 * detail page resolve to testnets across the board; the contract network is
 * therefore NOT a reliable signal of which launches were live raises. The honest
 * editorial signal lives in the launch's own summary, which names the one
 * genuine testnet rehearsal explicitly. Keying the manifest tag here keeps it
 * truthful and independent of how the detail records are seeded.
 */
export function isTestnetRehearsal(launch: Launch): boolean {
  return /\btestnet\b/i.test(launch.oneLineSummary ?? "");
}
