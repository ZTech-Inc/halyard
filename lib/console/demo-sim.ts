/**
 * The launch-console simulation model.
 *
 * A sandboxed, deterministic walkthrough of one token-launch lifecycle. Nothing
 * here touches a chain: the demo wallet, balances, contract addresses, and every
 * post-action amount are seeded so the numbers are tabular and consistent across
 * states (per briefs/console.md section 8). The console route renders this; the
 * one demo launch is distinct from the /launches catalog.
 *
 * This module is the single source of truth for:
 *   - the fully-specified demo launch (presale params, vesting schedule, staking
 *     terms, contract addresses), reusing the project's VestingSchedule type so
 *     the existing curve sampler in lib/launch-detail.ts draws it,
 *   - the DemoStage state machine: the ordered stages, their metadata, and the
 *     pure derivations (cap fill, token allocation, in-voice status copy) the UI
 *     reads per stage.
 *
 * Pure data and pure functions only. No React, no data access. The console
 * orchestrator (a client component) holds the current stage in state and calls
 * these to render.
 */

import type {
  ChainDeployment,
  PresaleParams,
  StakingTerms,
  VestingSchedule,
} from "@/lib/data/types";
import { DEMO_LAUNCH } from "@/lib/demo-launch";

// ============================================================
// The lifecycle state machine
// ============================================================

/**
 * The demo launch lifecycle. The visitor advances through these in order. The
 * connection state (disconnected / connecting / connected / wrong-network) is
 * tracked separately by the orchestrator; this is the launch's own progression.
 */
export type DemoStage =
  | "pre-sale"
  | "live"
  | "soft-cap"
  | "hard-cap"
  | "closed"
  | "cliff-pending"
  | "claim-open"
  | "claimed"
  | "staked";

/** The stages in lifecycle order. Index is the spine position. */
export const STAGE_ORDER: DemoStage[] = [
  "pre-sale",
  "live",
  "soft-cap",
  "hard-cap",
  "closed",
  "cliff-pending",
  "claim-open",
  "claimed",
  "staked",
];

export function stageIndex(stage: DemoStage): number {
  return STAGE_ORDER.indexOf(stage);
}

export function isStage(value: string): value is DemoStage {
  return (STAGE_ORDER as string[]).includes(value);
}

/** The next stage in the sequence, or null at the end of the happy path. */
export function nextStage(stage: DemoStage): DemoStage | null {
  const i = stageIndex(stage);
  if (i < 0 || i >= STAGE_ORDER.length - 1) return null;
  return STAGE_ORDER[i + 1];
}

// ============================================================
// Stage metadata: the spine labels + the sim-advance affordance copy
// ============================================================

export interface StageMeta {
  /** Short spine label (Saira title-block lettering). */
  label: string;
  /** Coordinate index drawn in the spine margin, e.g. "S-00". */
  coord: string;
  /**
   * The verb+object label for the sim-advance control that LEAVES this stage,
   * e.g. on "pre-sale" the control reads "Advance to sale open". Null on the
   * terminal stage.
   */
  advanceLabel: string | null;
}

export const STAGE_META: Record<DemoStage, StageMeta> = {
  "pre-sale": {
    label: "Pre-sale",
    coord: "S-00",
    advanceLabel: "Advance to sale open",
  },
  live: {
    label: "Live",
    coord: "S-01",
    advanceLabel: "Advance to soft cap",
  },
  "soft-cap": {
    label: "Soft cap",
    coord: "S-02",
    advanceLabel: "Advance to hard cap",
  },
  "hard-cap": {
    label: "Hard cap",
    coord: "S-03",
    advanceLabel: "Advance to sale close",
  },
  closed: {
    label: "Closed",
    coord: "S-04",
    advanceLabel: "Advance to cliff window",
  },
  "cliff-pending": {
    label: "Cliff pending",
    coord: "S-05",
    advanceLabel: "Advance to the cliff",
  },
  "claim-open": {
    label: "Claim open",
    coord: "S-06",
    advanceLabel: null, // leaving claim-open is the Claim action, not a time-advance
  },
  claimed: {
    label: "Claimed",
    coord: "S-07",
    advanceLabel: null, // leaving claimed is the Stake action
  },
  staked: {
    label: "Staked",
    coord: "S-08",
    advanceLabel: null,
  },
};

/** The visual state of a spine node, the single source of truth motion reads. */
export type SpineNodeState = "pending" | "active" | "complete";

export function spineNodeState(
  node: DemoStage,
  current: DemoStage
): SpineNodeState {
  const ni = stageIndex(node);
  const ci = stageIndex(current);
  if (ni < ci) return "complete";
  if (ni === ci) return "active";
  return "pending";
}

// ============================================================
// The fully-specified demo launch
// ============================================================

/**
 * The seeded demo wallet. A real-shaped address (0x + 40 hex), a demo balance,
 * and the post-action amounts so allocation numbers stay consistent across
 * stages. Truncates-with-copy on mobile via lib/launch-detail.truncateAddress.
 */
export interface DemoWallet {
  address: string;
  /** Demo native balance, e.g. ETH on Base. */
  balanceEth: number;
  /** Demo stablecoin balance the contribution is drawn from. */
  balanceUsdc: number;
}

export const DEMO_WALLET: DemoWallet = {
  address: "0x1234567890abcDEF1234567890ABCdef12345678",
  balanceEth: 1.5,
  balanceUsdc: 12000,
};

/** The chain this demo launch runs on. EVM, so MetaMask/WalletConnect apply. */
export const SALE_CHAIN = "base" as const;
export const SALE_NETWORK = "testnet" as const;

/**
 * The wrong-network the demo starts a visitor on, so the honest
 * "you are on Ethereum, this sale runs on Base" line lands when a visitor
 * triggers the wrong-network path. The connect picker can resolve straight to
 * the correct network; the wrong-network demo is reachable from a control.
 */
export const WRONG_NETWORK_CHAIN = "ethereum" as const;

/** Token decimals (stated, per the brief's content requirements). */
export const TOKEN_DECIMALS = 18;

/**
 * Presale parameters. Soft cap and hard cap both present so both thresholds are
 * demonstrable. Price, per-wallet bounds, accepted asset, sale window. The
 * caps reuse DEMO_LAUNCH so the home hero, the framework teaser, and the console
 * never disagree.
 */
export const DEMO_PRESALE: PresaleParams = {
  softCap: DEMO_LAUNCH.softCap, // 250,000 USDC
  hardCap: DEMO_LAUNCH.hardCap, // 600,000 USDC
  price: 0.04, // USDC per HALR
  perWalletMin: 100,
  perWalletMax: 25000,
  acceptedAsset: DEMO_LAUNCH.acceptedAsset, // USDC
  openAt: "2026-07-14T16:00:00.000Z",
  closeAt: "2026-07-17T16:00:00.000Z",
  mode: "fair-launch",
};

/**
 * Vesting schedule: 12% TGE unlock, a 6-month cliff, 18-month linear release.
 * Dates are anchored to the sale close so the curve has a visible flat cliff
 * then a ramp. Reuses the VestingSchedule type so lib/launch-detail's
 * vestingVertices / unlockedPercentAt / vestingSamplePoints draw it directly.
 */
export const DEMO_VESTING: VestingSchedule = {
  tgeUnlockPct: 12,
  cliffMonths: 6,
  linearMonths: 18,
  totalTokens: 15_000_000, // HALR allocated to the presale pool
  tgeDate: "2026-07-18T16:00:00.000Z", // day after close
  cliffEndDate: "2027-01-18T16:00:00.000Z", // +6 months: claim opens here
  fullVestDate: "2028-07-18T16:00:00.000Z", // cliff end + 18 months linear
};

/** Staking terms: honest APRs (not 9000%), lock periods, reward token. */
export const DEMO_STAKING: StakingTerms = {
  lockPeriods: [30, 90, 180],
  aprLow: 6.5,
  aprHigh: 14.2,
  rewardToken: "HALR",
  totalStaked: 0,
};

/**
 * Contract addresses, per chain, real-shaped and marked testnet. Reuse the
 * project explorer builder (lib/launch-detail.explorerFor) at render time so
 * each is monospace, copyable, and explorer-linked, per the site-wide
 * "every claim resolves to a checkable artifact" rule.
 */
export const DEMO_DEPLOYMENT: ChainDeployment = {
  chain: SALE_CHAIN,
  network: SALE_NETWORK,
  contracts: [
    { role: "presale", address: "0x7C3aE2b9F4D1c6E08A5B2d4F19c8A0e3B6D7f482" },
    { role: "token", address: "0xA1F5c9D2e3B47081C6a5D4E2f9B8c0A7d3E6F195" },
    { role: "vesting", address: "0x4D9b2C1e6F3a8705B9d2C4e1F8a6B0c3D7e5F284" },
    { role: "claim", address: "0xB8e3F1a4D7c20956E3b1D4a2F6c9B0e8A5d3C176" },
    { role: "staking", address: "0x2F6a9C3e1B4d8075A2c6E4b1D9f3A0c8B7e5D263" },
  ],
};

// ============================================================
// Per-stage derived console state (pure)
// ============================================================

/**
 * The raised amount (USDC) at a given stage. Discrete, confident increments
 * matching the spine: 0 before live, a partial fill at live, the soft-cap and
 * hard-cap dimensions exactly at those stages, then held at the hard cap once
 * the sale is closed. Plus a per-contribution increment the visitor adds during
 * the live stage.
 */
export function raisedAtStage(stage: DemoStage): number {
  switch (stage) {
    case "pre-sale":
      return 0;
    case "live":
      return 138_400; // a partial fill, below soft cap
    case "soft-cap":
      return DEMO_PRESALE.softCap; // 250,000
    case "hard-cap":
    case "closed":
    case "cliff-pending":
    case "claim-open":
    case "claimed":
    case "staked":
      return DEMO_PRESALE.hardCap; // 600,000
  }
}

/** Participant (wallet) count at a given stage, tabular and plausible. */
export function participantsAtStage(stage: DemoStage): number {
  switch (stage) {
    case "pre-sale":
      return 0;
    case "live":
      return 612;
    case "soft-cap":
      return 1043;
    case "hard-cap":
    case "closed":
    case "cliff-pending":
    case "claim-open":
    case "claimed":
    case "staked":
      return 2387;
  }
}

/** The single contribution the demo wallet makes (USDC), seeded and constant. */
export const DEMO_CONTRIBUTION_USDC = 2000;

/** Tokens the demo wallet's contribution buys: contribution / price. */
export const DEMO_ALLOCATION_TOKENS = Math.round(
  DEMO_CONTRIBUTION_USDC / DEMO_PRESALE.price
); // 50,000 HALR

/**
 * The demo wallet's claimable token amount once the cliff passes: the TGE unlock
 * plus whatever has vested by the claim-open date (claim opens AT the cliff end,
 * so exactly the TGE portion is claimable on day one).
 */
export const DEMO_CLAIMABLE_TOKENS = Math.round(
  DEMO_ALLOCATION_TOKENS * (DEMO_VESTING.tgeUnlockPct / 100)
); // 6,000 HALR at the cliff

/** Whether the demo wallet has contributed at this stage (drives allocation UI). */
export function hasContributed(stage: DemoStage): boolean {
  // The wallet contributes during the live stage; from soft-cap onward it holds
  // an allocation through the rest of the lifecycle.
  return stageIndex(stage) >= stageIndex("live");
}

/** Whether the contribution input should be live (sale open, not yet hard cap). */
export function isContributionOpen(stage: DemoStage): boolean {
  return stage === "live" || stage === "soft-cap";
}

/** Whether claim is available (cliff passed). */
export function isClaimOpen(stage: DemoStage): boolean {
  return stage === "claim-open";
}

/** Whether the wallet has already claimed. */
export function hasClaimed(stage: DemoStage): boolean {
  return stage === "claimed" || stage === "staked";
}

/** Whether the wallet has staked (end of the happy path). */
export function hasStaked(stage: DemoStage): boolean {
  return stage === "staked";
}

// ============================================================
// Seeded post-action records (so amounts are consistent across states)
// ============================================================

/** The claimed record shown once the wallet claims (amount + timestamp). */
export const DEMO_CLAIM_RECORD = {
  amount: DEMO_CLAIMABLE_TOKENS,
  /** Claim lands at the cliff end (the date the claim window opens). */
  at: DEMO_VESTING.cliffEndDate as string,
};

/** The staked position shown once the wallet stakes. */
export const DEMO_STAKE_RECORD = {
  amount: DEMO_CLAIMABLE_TOKENS,
  lockDays: 90,
  apr: DEMO_STAKING.aprHigh, // the 90-day tier in this demo earns the high APR
  rewardToken: DEMO_STAKING.rewardToken,
};

// ============================================================
// In-voice status copy per stage (the instrument tells the truth)
// ============================================================

export interface StageStatus {
  /** The status tone, which drives the glyph + color (never color-alone). */
  tone: "idle" | "live" | "confirmed" | "closed";
  /** The in-voice status line shown in the buyer panel. */
  line: string;
  /** A short supporting clause, optional. */
  detail?: string;
}

export function stageStatus(stage: DemoStage): StageStatus {
  switch (stage) {
    case "pre-sale":
      return {
        tone: "idle",
        line: "Sale not open yet.",
        detail:
          "The buy button goes live the second the sale opens, not a minute after.",
      };
    case "live":
      return {
        tone: "live",
        line: "Sale is live.",
        detail: "Contributions are open and moving the cap meter.",
      };
    case "soft-cap":
      return {
        tone: "confirmed",
        line: "Soft cap reached.",
        detail: "The sale clears its minimum. Contributions continue toward the hard cap.",
      };
    case "hard-cap":
      return {
        tone: "confirmed",
        line: "Hard cap reached, contributions closed.",
        detail: "The sale is fully subscribed and moves to close.",
      };
    case "closed":
      return {
        tone: "closed",
        line: "Sale closed.",
        detail: "Allocations are final. Claim is locked until the cliff passes.",
      };
    case "cliff-pending":
      return {
        tone: "closed",
        line: "Cliff not passed.",
        detail:
          "Claim opens at the cliff, not before, and you will see it open.",
      };
    case "claim-open":
      return {
        tone: "live",
        line: "Claim available.",
        detail: "The cliff has passed. Your TGE unlock is ready to claim.",
      };
    case "claimed":
      return {
        tone: "confirmed",
        line: "Already claimed.",
        detail: "Your unlocked tokens are in the demo wallet. Staking is open.",
      };
    case "staked":
      return {
        tone: "confirmed",
        line: "Staked. Rewards accrue from the next block.",
        detail: "End of the demo lifecycle. Reset to run it again.",
      };
  }
}

// ============================================================
// The primary action per stage (the one button that changes)
// ============================================================

export type PrimaryActionKind =
  | "connect"
  | "contribute"
  | "wait-cliff"
  | "claim"
  | "stake"
  | "claimed"
  | "advance"
  | "done";

export interface PrimaryAction {
  kind: PrimaryActionKind;
  /** verb+object label. */
  label: string;
  /** Whether the action is genuinely available (amber) or inert (disabled). */
  enabled: boolean;
}

/**
 * The primary action for a connected wallet at a given stage. (The orchestrator
 * overrides this with "Connect demo wallet" when disconnected.) The label is
 * always verb+object; disabled actions read as genuinely inert.
 */
export function primaryActionForStage(stage: DemoStage): PrimaryAction {
  switch (stage) {
    case "pre-sale":
      return { kind: "advance", label: "Wait for sale open", enabled: false };
    case "live":
    case "soft-cap":
      return {
        kind: "contribute",
        label: `Contribute ${DEMO_PRESALE.acceptedAsset}`,
        enabled: true,
      };
    case "hard-cap":
    case "closed":
      return { kind: "wait-cliff", label: "Wait for cliff", enabled: false };
    case "cliff-pending":
      return { kind: "wait-cliff", label: "Wait for cliff", enabled: false };
    case "claim-open":
      return { kind: "claim", label: "Claim tokens", enabled: true };
    case "claimed":
      return { kind: "stake", label: "Stake tokens", enabled: true };
    case "staked":
      return { kind: "done", label: "Already staked", enabled: false };
  }
}
