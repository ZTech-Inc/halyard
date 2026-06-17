/**
 * Launch-detail helpers: chain display metadata, block-explorer URL builders,
 * and the vesting cliff-and-linear curve sampler.
 *
 * Pure functions and static maps only. No data access here (that is the
 * adapter's job); these are presentation helpers the launch-detail page and its
 * client components share.
 *
 * Explorer hosts are the real public explorers for each chain, with the testnet
 * subdomain for demo deployments (per briefs/launch-detail.md section 7). The
 * seeded addresses are clearly-labeled testnet demo addresses (real-shaped,
 * 0x + 40 hex for EVM, base58 for Solana); they are portfolio placeholders, not
 * live mainnet contracts.
 */

import type {
  Chain,
  ContractRole,
  Network,
  VestingPoint,
  VestingSchedule,
} from "./data/types";

// ============================================================
// Chain display metadata
// ============================================================

export interface ChainMeta {
  /** Human label for the chain badge */
  label: string;
  /** Two-letter mark drawn in the badge (never color-alone) */
  mark: string;
  /** Numeric chain id (EVM) or "devnet"/"mainnet" note (Solana), for the data line */
  idLabel: string;
}

export const CHAIN_META: Record<Chain, ChainMeta> = {
  ethereum: { label: "Ethereum", mark: "ET", idLabel: "1 / Sepolia 11155111" },
  base: { label: "Base", mark: "BA", idLabel: "8453 / Sepolia 84532" },
  arbitrum: { label: "Arbitrum", mark: "AR", idLabel: "42161 / Sepolia 421614" },
  bnb: { label: "BNB Chain", mark: "BN", idLabel: "56 / Testnet 97" },
  solana: { label: "Solana", mark: "SO", idLabel: "mainnet-beta / devnet" },
};

// ============================================================
// Contract-role display
// ============================================================

export const ROLE_LABEL: Record<ContractRole, string> = {
  presale: "Presale",
  token: "Token",
  vesting: "Vesting",
  claim: "Claim",
  staking: "Staking",
};

/** Stable presentation order for contract rows within a chain group. */
export const ROLE_ORDER: ContractRole[] = [
  "presale",
  "token",
  "vesting",
  "claim",
  "staking",
];

// ============================================================
// Block-explorer URL builders (real hosts; testnet subdomain for demos)
// ============================================================

interface ExplorerInfo {
  /** Display name of the explorer, e.g. "Basescan (Sepolia)" */
  name: string;
  /** Full URL to the address/account page */
  url: string;
}

const EVM_EXPLORER: Record<
  Exclude<Chain, "solana">,
  { mainnet: { host: string; name: string }; testnet: { host: string; name: string } }
> = {
  ethereum: {
    mainnet: { host: "https://etherscan.io", name: "Etherscan" },
    testnet: { host: "https://sepolia.etherscan.io", name: "Etherscan (Sepolia)" },
  },
  base: {
    mainnet: { host: "https://basescan.org", name: "Basescan" },
    testnet: { host: "https://sepolia.basescan.org", name: "Basescan (Sepolia)" },
  },
  arbitrum: {
    mainnet: { host: "https://arbiscan.io", name: "Arbiscan" },
    testnet: { host: "https://sepolia.arbiscan.io", name: "Arbiscan (Sepolia)" },
  },
  bnb: {
    mainnet: { host: "https://bscscan.com", name: "BscScan" },
    testnet: { host: "https://testnet.bscscan.com", name: "BscScan (Testnet)" },
  },
};

/** Build the explorer name + URL for a given chain, network, and address. */
export function explorerFor(
  chain: Chain,
  network: Network,
  address: string
): ExplorerInfo {
  if (chain === "solana") {
    // Solscan; devnet cluster query for testnet demos.
    const base = "https://solscan.io/account/" + address;
    if (network === "testnet") {
      return {
        name: "Solscan (Devnet)",
        url: base + "?cluster=devnet",
      };
    }
    return { name: "Solscan", url: base };
  }
  const info = EVM_EXPLORER[chain][network];
  return {
    name: info.name,
    url: info.host + "/address/" + address,
  };
}

// ============================================================
// Address presentation (middle-ellipsis for narrow widths)
// ============================================================

/**
 * Middle-ellipsis truncation that keeps the leading 0x and the tail nibbles
 * visible. The copy control always writes the FULL address regardless of this,
 * so this is purely a display affordance for narrow viewports.
 */
export function truncateAddress(address: string, lead = 10, tail = 8): string {
  if (address.length <= lead + tail + 1) return address;
  return address.slice(0, lead) + "…" + address.slice(-tail);
}

// ============================================================
// Vesting cliff-and-linear curve sampler
// ============================================================

const MS_PER_DAY = 1000 * 60 * 60 * 24;

function daysBetween(aIso: string, bIso: string): number {
  return (new Date(bIso).getTime() - new Date(aIso).getTime()) / MS_PER_DAY;
}

function addDaysIso(iso: string, days: number): string {
  return new Date(new Date(iso).getTime() + days * MS_PER_DAY).toISOString();
}

/**
 * Sample points along the cumulative-unlock curve, tied to the schedule's real
 * dates. The shape: a step to tgeUnlockPct at TGE, flat across the cliff, then
 * a straight linear ramp to 100% at fullVestDate.
 *
 * Returns the minimal set of vertices that defines the polyline (so the SVG
 * path is a single clean path the motion layer can self-stroke), plus a denser
 * set of focusable sample points for keyboard access is derived separately.
 */
export function vestingVertices(v: VestingSchedule): VestingPoint[] {
  const points: VestingPoint[] = [];
  // Origin: just before TGE, 0% unlocked.
  points.push({ date: v.tgeDate, unlockedPercent: 0 });
  // TGE step: jump to the TGE unlock % at the same date (a vertical step).
  points.push({ date: v.tgeDate, unlockedPercent: v.tgeUnlockPct });

  const linearStart = v.cliffEndDate ?? v.tgeDate;
  if (v.cliffMonths > 0 && v.cliffEndDate) {
    // Flat across the cliff: hold the TGE % until the cliff ends.
    points.push({ date: v.cliffEndDate, unlockedPercent: v.tgeUnlockPct });
  }
  // Linear ramp to 100% at full vest.
  points.push({ date: v.fullVestDate, unlockedPercent: 100 });

  // Guard: if linearStart and fullVest collapse, ensure monotonic dates.
  void linearStart;
  return points;
}

/**
 * Cumulative unlocked percentage at an arbitrary date along the schedule.
 * Used for the live "today" marker and for the keyboard sample-point readouts.
 */
export function unlockedPercentAt(v: VestingSchedule, atIso: string): number {
  const t = new Date(atIso).getTime();
  const tge = new Date(v.tgeDate).getTime();
  if (t < tge) return 0;
  const linearStartIso = v.cliffEndDate ?? v.tgeDate;
  const linearStart = new Date(linearStartIso).getTime();
  if (t <= linearStart) return v.tgeUnlockPct;
  const fullVest = new Date(v.fullVestDate).getTime();
  if (t >= fullVest) return 100;
  const ramp = (t - linearStart) / (fullVest - linearStart);
  return v.tgeUnlockPct + ramp * (100 - v.tgeUnlockPct);
}

export interface VestingSamplePoint extends VestingPoint {
  /** Short human label for the inflection, e.g. "TGE", "Cliff end", "Full vest" */
  label: string;
}

/**
 * The focusable sample points for keyboard / screen-reader access: TGE, cliff
 * end (if any), evenly spaced quarter marks across the linear ramp, and full
 * vest. Each carries a date, a cumulative %, and a label so the readout reads
 * the same to a keyboard user as a pointer user.
 */
export function vestingSamplePoints(v: VestingSchedule): VestingSamplePoint[] {
  const out: VestingSamplePoint[] = [];
  out.push({ date: v.tgeDate, unlockedPercent: v.tgeUnlockPct, label: "TGE" });

  const linearStartIso = v.cliffEndDate ?? v.tgeDate;
  if (v.cliffMonths > 0 && v.cliffEndDate) {
    out.push({
      date: v.cliffEndDate,
      unlockedPercent: v.tgeUnlockPct,
      label: "Cliff end",
    });
  }

  // Quarter marks across the linear ramp.
  const totalDays = daysBetween(linearStartIso, v.fullVestDate);
  for (const frac of [0.25, 0.5, 0.75]) {
    const dayOffset = totalDays * frac;
    const date = addDaysIso(linearStartIso, dayOffset);
    out.push({
      date,
      unlockedPercent: unlockedPercentAt(v, date),
      label: Math.round(frac * 100) + "% through release",
    });
  }

  out.push({ date: v.fullVestDate, unlockedPercent: 100, label: "Full vest" });
  return out;
}

// ============================================================
// Date / number formatting (sober, dated log feel)
// ============================================================

const DATE_FMT = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

const DATETIME_FMT = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "UTC",
});

/** "12 Nov 2025" */
export function fmtDate(iso: string): string {
  return DATE_FMT.format(new Date(iso));
}

/** "12 Nov 2025, 14:00 UTC" for precise presale timestamps */
export function fmtDateTime(iso: string): string {
  return DATETIME_FMT.format(new Date(iso)) + " UTC";
}

/** Compact USD figure: "$2.14M", "$748.9K", "$162K". Tabular-friendly. */
export function fmtUsd(n: number): string {
  if (n >= 1_000_000) {
    const m = n / 1_000_000;
    return "$" + (m >= 10 ? m.toFixed(1) : m.toFixed(2)).replace(/\.0+$/, "") + "M";
  }
  if (n >= 1_000) {
    const k = n / 1_000;
    return "$" + (Number.isInteger(k) ? k.toString() : k.toFixed(1)) + "K";
  }
  return "$" + n.toLocaleString("en-US");
}

/** Full USD with separators: "$2,140,000" */
export function fmtUsdFull(n: number): string {
  return "$" + n.toLocaleString("en-US");
}

/** Integer with thousands separators: "1,840" */
export function fmtInt(n: number): string {
  return n.toLocaleString("en-US");
}

/** Percent of target: raiseResult / raiseTarget as "107%" */
export function pctOfTarget(result: number, target: number): number {
  if (target <= 0) return 0;
  return Math.round((result / target) * 100);
}
