/**
 * Static content for /framework.
 *
 * Framework information is static (from briefs/framework.md), not adapter data:
 * the page documents what Halyard is, so its copy lives here, in the operational,
 * calm-under-deadline, plainspoken-technical, accountable, unshowy Aphelion
 * voice (PRODUCT.md Brand Personality). No AI-slop uplift, no crypto-culture
 * tells, no em dashes, one term per concept.
 *
 * The dimensioned numbers on the modules come from the single canonical demo
 * launch (lib/demo-launch.ts + the presale/vesting/staking detail in
 * lib/console/demo-sim.ts, which is the project's documented single source of
 * truth for the fully-specified demo launch). Reusing it means the module
 * diagram, the console teaser, and the console never disagree, which is the
 * Client's locked invariant.
 */

import { DEMO_LAUNCH } from "@/lib/demo-launch";
import {
  DEMO_PRESALE,
  DEMO_VESTING,
  DEMO_STAKING,
} from "@/lib/console/demo-sim";

export interface ModuleSpec {
  id: "presale" | "vesting" | "claim" | "staking";
  index: string; // title-block coordinate, e.g. "MOD-01"
  name: string;
  /** One in-voice sentence: what this module does. */
  summary: string;
  /** Dimensioned facts drawn on the schematic block (label + value pairs). */
  facts: { label: string; value: string }[];
  /** The honest line that names what the module will and will not do. */
  guarantee: string;
}

/** USD-equivalent compact formatter for caps and raises. */
function usd(n: number): string {
  if (n >= 1000) return `$${(n / 1000).toLocaleString("en-US")}k`;
  return `$${n.toLocaleString("en-US")}`;
}

export const MODULES: ModuleSpec[] = [
  {
    id: "presale",
    index: "MOD-01",
    name: "Presale contract",
    summary:
      "Takes contributions against a soft and hard cap on a fixed schedule, and closes the second the cap or the clock says so.",
    facts: [
      { label: "Soft cap", value: usd(DEMO_PRESALE.softCap) },
      { label: "Hard cap", value: usd(DEMO_PRESALE.hardCap) },
      { label: "Per wallet", value: `${usd(DEMO_PRESALE.perWalletMin)} to ${usd(DEMO_PRESALE.perWalletMax)}` },
      { label: "Accepts", value: DEMO_PRESALE.acceptedAsset },
      { label: "Mode", value: DEMO_PRESALE.mode === "whitelist" ? "Whitelist" : "Fair launch" },
    ],
    guarantee:
      "The buy button is live the second the sale opens, not a minute after, and it stops at the hard cap rather than overshooting it.",
  },
  {
    id: "vesting",
    index: "MOD-02",
    name: "Vesting contract",
    summary:
      "Holds the allocation and releases it on a cliff-then-linear schedule, so nothing unlocks early and nothing dumps at once.",
    facts: [
      { label: "TGE unlock", value: `${DEMO_VESTING.tgeUnlockPct}%` },
      { label: "Cliff", value: `${DEMO_VESTING.cliffMonths} months` },
      { label: "Linear", value: `${DEMO_VESTING.linearMonths} months` },
      { label: "Allocation", value: `${(DEMO_VESTING.totalTokens / 1_000_000).toLocaleString("en-US")}M ${DEMO_LAUNCH.tokenSymbol}` },
    ],
    guarantee:
      "The cliff is enforced by the contract, not by a promise: this is the exact failure, a vesting contract releasing everything at once, that the schedule is built to make impossible.",
  },
  {
    id: "claim",
    index: "MOD-03",
    name: "Claim page",
    summary:
      "Opens at the cliff and lets each wallet pull exactly its unlocked amount, with the branded buyer frontend the holder actually sees.",
    facts: [
      { label: "Opens", value: "At the cliff" },
      { label: "Not before", value: "Enforced" },
      { label: "Frontend", value: "Branded per client" },
      { label: "Wallets", value: "MetaMask, Reown, Phantom" },
    ],
    guarantee:
      "Claim opens at the cliff, not before, and the holder sees it open: no hidden window, no manual gate, no support ticket asking where the tokens went.",
  },
  {
    id: "staking",
    index: "MOD-04",
    name: "Staking contract",
    summary:
      "Lets claimed tokens earn at an honest rate across fixed lock periods, with rewards that are funded, not invented.",
    facts: [
      { label: "Lock periods", value: `${DEMO_STAKING.lockPeriods.join(", ")} days` },
      { label: "APR", value: `${DEMO_STAKING.aprLow}% to ${DEMO_STAKING.aprHigh}%` },
      { label: "Reward token", value: DEMO_STAKING.rewardToken },
      { label: "In scope", value: "Optional per launch" },
    ],
    guarantee:
      "The APR is a real, funded number, not a 9000 percent headline that drains the reward pool in a week.",
  },
];

/** The signal-flow connectors between modules, named for the motion designer. */
export interface FlowEdge {
  id: string; // matches the SVG path id, e.g. "flow-presale-vesting"
  from: ModuleSpec["id"];
  to: ModuleSpec["id"];
  label: string;
}

export const FLOW_EDGES: FlowEdge[] = [
  { id: "flow-presale-vesting", from: "presale", to: "vesting", label: "Contribution" },
  { id: "flow-vesting-claim", from: "vesting", to: "claim", label: "Unlock" },
  { id: "flow-claim-staking", from: "claim", to: "staking", label: "Claimed token" },
];

// ============================================================
// EVM + Solana parity
// ============================================================

export interface ParityLayer {
  label: string;
  /** What sits on the EVM side. */
  evm: string;
  /** What sits on the Solana side. */
  solana: string;
  /** True if this layer is the SAME on both chains (the shared spine). */
  shared: boolean;
}

export const EVM_CHAINS = ["Ethereum", "Base", "Arbitrum", "BNB"] as const;
export const SOLANA_CHAIN = "Solana" as const;

export const PARITY_LAYERS: ParityLayer[] = [
  {
    label: "Launch config",
    evm: "One config: caps, schedule, vesting, staking",
    solana: "Same config, same values",
    shared: true,
  },
  {
    label: "Schedule and state",
    evm: "Reconciled at close",
    solana: "Reconciled at close",
    shared: true,
  },
  {
    label: "Contract language",
    evm: "Solidity (audited pattern)",
    solana: "Anchor / Rust (audited pattern)",
    shared: false,
  },
  {
    label: "Wallet adapters",
    evm: "MetaMask, WalletConnect / Reown",
    solana: "Phantom",
    shared: false,
  },
  {
    label: "Admin and buyer frontend",
    evm: "One Next.js surface",
    solana: "Same Next.js surface",
    shared: true,
  },
];

export const PARITY_CLAIM =
  "The same launch runs on both chains from one configuration, and the two installations reconcile to the same numbers at close. The contract language differs; the launch does not.";

// ============================================================
// Re-skinning model
// ============================================================

export interface ReskinLayer {
  kind: "core" | "skin";
  label: string;
  detail: string;
}

export const RESKIN_CORE: ReskinLayer = {
  kind: "core",
  label: "Audited core",
  detail:
    "The presale, vesting, claim, and staking contracts and their module logic, held constant across every launch and changed only when the audit says so.",
};

export const RESKIN_SKINS: ReskinLayer[] = [
  {
    kind: "skin",
    label: "Branded buy page",
    detail: "Your name, your colors, your copy, on the proven buy flow.",
  },
  {
    kind: "skin",
    label: "Branded claim page",
    detail: "The holder-facing claim surface, themed to your launch.",
  },
  {
    kind: "skin",
    label: "Theme and content",
    detail: "Tokens and copy swapped per client; the logic underneath is untouched.",
  },
];

export const RESKIN_CLAIM =
  "Every launch ships the same audited contracts. What changes per client is the skin: the branded buy page, the claim page, the theme. The core is proven once and reused; the surface is dressed for you. You are not paying us to write new contracts under deadline, and you are not the first launch to run this code.";

// ============================================================
// Admin panel preview
// ============================================================

export interface AdminControl {
  id: string;
  label: string;
  /** The operator-facing description of what the control does. */
  description: string;
  /** The current read-only value shown in the preview. */
  value: string;
  /** The state glyph: neutral config, a live/go state, or a guarded state. */
  state: "config" | "live" | "guarded";
}

export const ADMIN_CONTROLS: AdminControl[] = [
  {
    id: "configure-presale",
    label: "Configure presale",
    description: "Soft and hard cap, price, per-wallet limits, accepted asset.",
    value: `${usd(DEMO_PRESALE.softCap)} / ${usd(DEMO_PRESALE.hardCap)} cap, ${DEMO_PRESALE.acceptedAsset}`,
    state: "config",
  },
  {
    id: "set-vesting",
    label: "Set vesting",
    description: "TGE unlock, cliff length, linear release window.",
    value: `${DEMO_VESTING.tgeUnlockPct}% TGE, ${DEMO_VESTING.cliffMonths}mo cliff, ${DEMO_VESTING.linearMonths}mo linear`,
    state: "config",
  },
  {
    id: "open-claim",
    label: "Open claim",
    description: "Arms the claim window. The panel will not let you open it before the cliff.",
    value: "Armed for cliff date",
    state: "live",
  },
  {
    id: "pause",
    label: "Pause sale",
    description: "Halts contributions immediately. Reopening resumes the cap meter where it stopped.",
    value: "Sale running",
    state: "guarded",
  },
];

export const ADMIN_PREVIEW_NOTE =
  "A read-only peek at the operator surface Renske would run during the sale. Every control here is rendered, none is live: this is a printed plan view, not the panel itself.";
