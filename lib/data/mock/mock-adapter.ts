import type { DataAdapter } from "../adapter";
import type { IntakeInput, IntakeResult, Launch, TierId } from "../types";
import { launches, team, tiers, operations } from "./data";
import { launchDetails } from "./launch-details";

const ARTIFICIAL_LATENCY_MS = 0; // bump to ~150 to exercise loading states in dev

async function settle<T>(value: T): Promise<T> {
  if (ARTIFICIAL_LATENCY_MS > 0) {
    await new Promise((r) => setTimeout(r, ARTIFICIAL_LATENCY_MS));
  }
  return value;
}

/**
 * Merge a launch's detail-only fields (kept in launch-details.ts, keyed by
 * slug) onto its canonical manifest record. The manifest in data.ts owns the
 * list-level fields and deliberately leaves the detail-only fields null; this
 * is where they are filled, so components still read everything through the
 * adapter and the manifest stays the single source of truth for the list.
 */
function withDetail(launch: Launch): Launch {
  const detail = launchDetails[launch.slug];
  if (!detail) return launch;
  return { ...launch, ...detail };
}

/** Derive urgency level from weeks out */
function deriveUrgency(weeks: number): "normal" | "rush" | "critical" {
  if (weeks >= 8) return "normal";
  if (weeks >= 3) return "rush";
  return "critical";
}

/** Recommend a tier from intake inputs */
function recommendTier(input: IntakeInput): IntakeResult {
  const urgency = deriveUrgency(input.urgencyWeeks);
  let tier: TierId = "starter";
  let reason = "Single-chain presale with no vesting or staking fits the Starter tier.";
  const rush = input.urgencyWeeks < 6;

  if (input.chains.length >= 2) {
    tier = "multichain";
    reason =
      "Two or more chains require the Full Multichain Launchpad so both deploys reconcile at close.";
  } else if (input.hasVesting || input.hasStaking) {
    tier = "full-dapp";
    reason =
      "Vesting or staking scope requires the Presale + Vesting + Staking tier, which includes the admin panel your ops lead will run.";
  }

  return {
    recommendedTier: tier,
    reason,
    urgencyLevel: urgency,
    rushAddOnRecommended: rush,
  };
}

export const mockAdapter: DataAdapter = {
  listLaunches: () => settle(launches.map(withDetail)),
  getLaunch: (slug) => {
    const base = launches.find((l) => l.slug === slug);
    return settle(base ? withDetail(base) : null);
  },

  listTeam: () => settle(team),

  listTiers: () => settle(tiers),

  submitIntake: async (input: IntakeInput) => {
    return settle(recommendTier(input));
  },

  getOperations: () => settle(operations),
};
