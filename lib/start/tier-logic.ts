/**
 * Tier derivation for the /start intake form.
 *
 * One source of truth shared by:
 *   - the live client-side preview (the tier seats in as the user fills the form), and
 *   - the server action's success readout (re-derived server-side for authority).
 *
 * The base tier mapping mirrors lib/data/mock/mock-adapter.ts `recommendTier`
 * exactly (single chain + no vesting/staking -> Starter; vesting OR staking on a
 * single chain -> Presale + Vesting + Staking; 2+ chains -> Full Multichain), so
 * the live preview never disagrees with what the adapter returns on submit. The
 * adapter stays the authority on `recommendedTier` and `reason`; this module adds
 * the price range, the urgency band, and the live-preview "why" the UI needs and
 * the adapter's IntakeResult does not carry.
 *
 * Brief: briefs/start.md sections 6, 7, 8. Tiers + ranges: client-decisions "Tiers".
 * Deterministic and pure: the same inputs always yield the same result. No I/O.
 */

import type { Chain, TierId, UrgencyLevel } from "@/lib/data/types";

// ---- Chain options (the six selectable chains, in display order) ----

export interface ChainOption {
  id: Chain | "other";
  label: string;
  /** Short mark shown beside the label (never color-alone; DESIGN.md Chips). */
  mark: string;
}

export const CHAIN_OPTIONS: ChainOption[] = [
  { id: "ethereum", label: "Ethereum", mark: "ETH" },
  { id: "base", label: "Base", mark: "BASE" },
  { id: "arbitrum", label: "Arbitrum", mark: "ARB" },
  { id: "bnb", label: "BSC", mark: "BNB" },
  { id: "solana", label: "Solana", mark: "SOL" },
  { id: "other", label: "Other", mark: "+" },
];

// ---- Contract state options ----

export type ContractState = IntakeContractState;
/** Matches IntakeInput.contractState in lib/data/types.ts. */
type IntakeContractState = "ready" | "need" | "partial";

export interface ContractStateOption {
  id: IntakeContractState;
  label: string;
}

export const CONTRACT_STATE_OPTIONS: ContractStateOption[] = [
  { id: "ready", label: "We have complete contracts" },
  { id: "need", label: "We need contracts built" },
  { id: "partial", label: "We have partial contracts" },
];

// ---- Raise-target band (range control), from client-decisions content ranges ----

export const RAISE_MIN = 80_000;
export const RAISE_MAX = 4_200_000;
export const RAISE_STEP = 10_000;
export const RAISE_DEFAULT = 750_000;

// ---- Tier metadata: id -> human name + honest USD range ----
// Mirrors lib/data/mock/data.ts `tiers` (the canonical source).

export interface TierMeta {
  id: TierId;
  name: string;
  rangeUsd: [number, number];
}

export const TIER_META: Record<TierId, TierMeta> = {
  starter: { id: "starter", name: "Starter Presale", rangeUsd: [400, 800] },
  "full-dapp": {
    id: "full-dapp",
    name: "Presale + Vesting + Staking",
    rangeUsd: [1_000, 2_500],
  },
  multichain: {
    id: "multichain",
    name: "Full Multichain Launchpad",
    rangeUsd: [4_000, 10_000],
  },
};

// ============================================================
// Urgency: weeks-out -> band
// ============================================================

/**
 * Whole weeks between today (local midnight) and the launch date (local
 * midnight). Floors to whole weeks. Past or same-day returns 0.
 */
export function weeksUntil(launchDateIso: string, now: Date = new Date()): number {
  const target = new Date(`${launchDateIso}T00:00:00`);
  if (Number.isNaN(target.getTime())) return 0;
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const ms = target.getTime() - today.getTime();
  if (ms <= 0) return 0;
  return Math.floor(ms / (7 * 24 * 60 * 60 * 1000));
}

/**
 * Urgency band thresholds (briefs/start.md Open Question 1, resolved):
 *   - normal:   >= 8 weeks   (no indicator)
 *   - rush:     4 to 7 weeks (amber, rush-eligible, +20-30%)
 *   - critical: < 4 weeks    (amber warning, rush tier required, +20-30%)
 *
 * This matches the runner assignment's three bands. It is consistent with the
 * adapter's `deriveUrgency` (>=8 normal, >=3 rush, else critical) on the normal
 * boundary; the form treats the <4 band as "rush tier required" per the
 * assignment, which is a stricter copy framing of the adapter's rush/critical
 * split and does not change the recommended tier.
 */
export function urgencyBand(weeks: number): UrgencyLevel {
  if (weeks >= 8) return "normal";
  if (weeks >= 4) return "rush";
  return "critical";
}

/** A rush premium applies on the rush and critical bands (under 8 weeks). */
export function isRushEligible(weeks: number): boolean {
  return weeks < 8;
}

// ============================================================
// Tier derivation (the deterministic base mapping)
// ============================================================

export interface TierDerivationInput {
  chains: Array<Chain | "other">;
  hasVesting: boolean;
  hasStaking: boolean;
  contractState: IntakeContractState;
}

/**
 * Derive the base tier from scope. Mirrors mock-adapter.recommendTier:
 *   - 2+ chains selected            -> Full Multichain
 *   - else vesting OR staking       -> Presale + Vesting + Staking
 *   - else                          -> Starter
 */
export function deriveTier(input: TierDerivationInput): TierId {
  if (input.chains.length >= 2) return "multichain";
  if (input.hasVesting || input.hasStaking) return "full-dapp";
  return "starter";
}

/**
 * A one-sentence, input-citing "why" for the live preview. The server's
 * authoritative reason comes from the adapter; this is the calm pre-submit gloss
 * so the recommendation is never a surprise. In Aphelion's voice: plain, names
 * the actual inputs, no uplift copy, no em dashes.
 */
export function previewReason(input: TierDerivationInput): string {
  const tier = deriveTier(input);

  if (tier === "multichain") {
    const hasSolana = input.chains.includes("solana");
    const hasEvm = input.chains.some((c) => c !== "solana" && c !== "other");
    if (hasSolana && hasEvm) {
      return "An EVM chain plus Solana means one launch, two runtimes, reconciled at close.";
    }
    return "More than one chain means the same launch deployed and reconciled across each.";
  }

  if (tier === "full-dapp") {
    if (input.hasVesting && input.hasStaking) {
      return "Vesting with a cliff and a staking program need the full buyer flow and the admin panel.";
    }
    if (input.hasVesting) {
      return "Vesting with a cliff needs the claim flow and the admin panel your ops lead will run.";
    }
    return "A staking program needs the full buyer flow and the admin panel your ops lead will run.";
  }

  // starter
  if (input.contractState === "need") {
    return "A single-chain presale with no vesting or staking. We build the contracts from the audited patterns.";
  }
  if (input.contractState === "partial") {
    return "A single-chain presale with no vesting or staking. We finish and harden the contracts you have.";
  }
  return "A single-chain presale with a branded buy page and wallet connect, no vesting or staking.";
}
