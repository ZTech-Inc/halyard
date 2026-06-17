/**
 * Domain types for the Halyard / Aphelion Labs portfolio site.
 * Derived from briefs/*.md content requirements (Phase 3.7).
 *
 * No `any`. Generics only where they carry weight.
 * The boot-mode PlaceholderRecord stub is deleted.
 * Content phase (Phase 4 onward) fills mock/data.ts with realistic records.
 */

// ============================================================
// Enums / union literals
// ============================================================

export type Chain = "ethereum" | "base" | "arbitrum" | "bnb" | "solana";

export type Network = "mainnet" | "testnet";

export type TierId = "starter" | "full-dapp" | "multichain";

export type LaunchStage = "presale" | "vesting" | "staking";

export type LaunchStatus =
  | "presale-live"   // amber: sale currently open
  | "claim-open"     // amber: claim window is open
  | "vesting"        // neutral: vesting in progress post-claim
  | "completed"      // drafting-green: all phases done
  | "paused";        // signal-red: sale or claim paused

export type ContractRole =
  | "presale"
  | "token"
  | "vesting"
  | "claim"
  | "staking";

export type PresaleMode = "fair-launch" | "whitelist";

export type TimelineKind =
  | "kickoff"
  | "deploy"
  | "review"
  | "presale-open"
  | "soft-cap"
  | "hard-cap"
  | "sale-close"
  | "tge"
  | "cliff"
  | "claim-open"
  | "staking-live";

export type UrgencyLevel = "normal" | "rush" | "critical";

// ============================================================
// Launch (briefs/launches.md + briefs/launch-detail.md)
// ============================================================

export interface ContractAddress {
  role: ContractRole;
  address: string;
}

export interface ChainDeployment {
  chain: Chain;
  network: Network;
  contracts: ContractAddress[];
}

export interface PresaleParams {
  softCap: number;          // USD-equivalent
  hardCap: number;
  price: number;            // per token, USD-equivalent
  perWalletMin: number;
  perWalletMax: number;
  acceptedAsset: string;    // e.g. "USDC", "ETH", "SOL"
  openAt: string;           // ISO 8601
  closeAt: string;
  mode: PresaleMode;
}

export interface VestingSchedule {
  tgeUnlockPct: number;     // 0-100
  cliffMonths: number;      // 0 = no cliff
  linearMonths: number;     // duration of linear release after cliff
  totalTokens: number;
  tgeDate: string;          // ISO 8601
  cliffEndDate: string | null;  // null if cliffMonths = 0
  fullVestDate: string;
}

export interface StakingTerms {
  lockPeriods: number[];    // in days
  aprLow: number;           // honest APR, not 9000%
  aprHigh: number;
  rewardToken: string;
  totalStaked: number;      // USD-equivalent
}

export interface TimelineMilestone {
  label: string;
  date: string;             // ISO 8601
  kind: TimelineKind;
  landedOnSchedule: boolean;
}

export interface LaunchOutcome {
  raiseTarget: number;
  raiseResult: number;
  participantCount: number;
  claimOpenedOnTime: boolean;
  claimOpenDate: string | null; // ISO 8601
  missingTokenTickets: number;
  incidentNote: string | null;  // in-voice prose if there was a recovery
}

export interface LaunchClient {
  name: string;
  role: string;
  org: string;
  quote: string;            // specific outcome line, no em dashes
}

/**
 * Launch: the full record for a single engagement Aphelion shipped.
 * Covers both the list view (launches.md) and the detail view
 * (launch-detail.md). Detail-only fields are nullable.
 */
export interface Launch {
  // List-level fields
  id: string;
  slug: string;
  projectName: string;
  tokenSymbol: string;
  chains: Chain[];
  tier: TierId;
  stages: LaunchStage[];
  raiseTarget: number;
  raiseResult: number;
  participants: number;
  status: LaunchStatus;
  launchDate: string;          // ISO 8601 (the default sort key)

  // Detail-level fields (nullable until full record is seeded)
  oneLineSummary: string | null;
  needed: string | null;       // prose, 2-5 sentences, operational voice
  presale: PresaleParams | null;
  vesting: VestingSchedule | null;
  staking: StakingTerms | null;
  chainDeployments: ChainDeployment[];
  timeline: TimelineMilestone[];
  outcome: LaunchOutcome | null;
  client: LaunchClient | null;
  runbookRef: string | null;   // anchor into /operations
}

// ============================================================
// VestingPoint: for the vesting curve chart
// ============================================================

export interface VestingPoint {
  date: string;             // ISO 8601
  unlockedPercent: number;  // 0-100 cumulative
}

// ============================================================
// TeamMember (briefs/team.md)
// ============================================================

export interface NamedLaunchCredit {
  launchSlug: string;
  launchName: string;
  tokenSymbol: string;
  chain: Chain;
  outcome: string;          // concrete in-voice outcome line
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  location: string;
  bio: string;              // one specific sentence, no filler
  portraitSlot: string;     // key in lib/images.ts manifest
  launchCredit: NamedLaunchCredit;
}

// ============================================================
// Tier (briefs/tiers.md)
// ============================================================

export interface TierCapabilityRow {
  dimension: string;        // e.g. "Chains", "Contracts", "Admin panel"
  value: string;            // the actual spec, not a checkmark
  included: boolean;
}

export interface TierAddOn {
  name: string;
  priceMin: number;
  priceMax: number;
  unit: string;             // e.g. "per engagement", "per chain", "per month"
  description: string;
}

export interface Tier {
  id: TierId;
  name: string;             // human name, e.g. "Starter Presale"
  priceMin: number;
  priceMax: number;
  whoItIsFor: string;       // one-line descriptor
  capabilities: TierCapabilityRow[];
  addons: TierAddOn[];
  recommended: boolean;     // exactly one tier is true; marks the amber tick
}

// ============================================================
// IntakeInput / IntakeResult (briefs/start.md)
// ============================================================

export interface IntakeInput {
  launchDate: string;       // ISO 8601 target date
  chains: Chain[];
  raiseTarget: number;
  hasVesting: boolean;
  hasStaking: boolean;
  contractState: "none" | "partial" | "ready";
  urgencyWeeks: number;     // derived from launchDate
}

export interface IntakeResult {
  recommendedTier: TierId;
  reason: string;           // plain-language explanation, in Aphelion voice
  urgencyLevel: UrgencyLevel;
  rushAddOnRecommended: boolean;
}

// ============================================================
// Operations runbook (briefs/operations.md)
// The runbook / guardrails / playbook are structured editorial
// content served through the adapter so the page has a single
// data path; the named operators are the one genuinely dynamic
// region (drawn from launches + their clients).
// ============================================================

/** Who owns a runbook step: Aphelion, the client's ops lead, or both. */
export type RunbookOwner = "aphelion" | "client" | "shared";

/** The three timed phases of the launch-day procedure. */
export type RunbookPhaseId = "pre-sale" | "sale-day" | "claim-window";

export interface RunbookStep {
  id: string;
  /** Timeframe marker, set in mono (e.g. "T-7d", "T-0", "+1h", "Cliff"). */
  timeframe: string;
  /** The one-line action, the collapsed summary. */
  action: string;
  owner: RunbookOwner;
  /** How the operator knows the step passed. */
  verification: string;
  /** The why, and the failure branch this step guards against. */
  detail: string;
}

export interface RunbookPhase {
  id: RunbookPhaseId;
  /** Coordinate index for the title block, e.g. "OPS-01.A". */
  index: string;
  title: string;
  /** One-line framing of the phase. */
  summary: string;
  steps: RunbookStep[];
}

export interface AdminGuardrail {
  id: string;
  /** The dangerous action the panel refuses. */
  dangerousAction: string;
  /** What the panel does instead (the engineered constraint). */
  prevents: string;
  /** The named real-world disaster this guardrail engineers against. */
  disasterAverted: string;
}

export interface RecoveryStep {
  /** The numbered immediate action. */
  action: string;
}

export interface FailureScenario {
  id: string;
  /** Coordinate index for the QRH page, e.g. "QRH-01". */
  index: string;
  /** The symptom, in the buyer's words. */
  condition: string;
  /** The numbered recovery steps Aphelion takes. */
  immediateActions: RecoveryStep[];
  /** How the operator confirms it is resolved, plus the honest outcome. */
  verification: string;
}

/**
 * A named prior operator who ran a sale on this runbook and would take
 * a reference call. Resolves to a launch log via launchSlug (Principle 1:
 * every claim resolves to a checkable artifact).
 */
export interface NamedOperator {
  id: string;
  name: string;
  role: string;
  org: string;
  /** One specific, checkable outcome line. */
  outcome: string;
  launchSlug: string;
  launchName: string;
}

/**
 * OperationsDoc: the whole controlled document, fetched as one record so
 * the page has a single adapter call. The runbook/guardrails/playbook are
 * stable editorial content; the operators list is the dynamic region.
 */
export interface OperationsDoc {
  /** Document revision date (ISO 8601) shown in the masthead title block. */
  revisedAt: string;
  /** Document owner shown in the masthead. */
  owner: string;
  /** Count of launches the runbook has been run on (links into /launches). */
  launchesRunOn: number;
  runbook: RunbookPhase[];
  guardrails: AdminGuardrail[];
  failurePlaybook: FailureScenario[];
  operators: NamedOperator[];
}
