"use server";

import { getAdapter } from "@/lib/data";
import type { Chain, IntakeInput, TierId } from "@/lib/data/types";
import {
  CHAIN_OPTIONS,
  RAISE_MAX,
  RAISE_MIN,
  TIER_META,
  isRushEligible,
  urgencyBand,
  weeksUntil,
} from "@/lib/start/tier-logic";

/**
 * Server action for the /start intake form.
 *
 * Validates the IntakeInput, calls getAdapter().submitIntake(input) (the mock
 * adapter records the intake and returns the derived IntakeResult), then
 * enriches the result with the tier's honest price range and the weeks-out the
 * success readout shows. The adapter stays the authority on the recommended tier
 * and the reason; this action re-derives urgency/range for display so the
 * success readout is computed server-side, not trusted from the client.
 *
 * Brief: briefs/start.md section 7 ("Submission path") and section 8.
 */

const VALID_CHAINS = new Set<string>(
  CHAIN_OPTIONS.filter((o) => o.id !== "other").map((o) => o.id)
);

export type IntakeFieldError =
  | "launchDate"
  | "chains"
  | "otherChain"
  | "raiseTarget"
  | "contractState";

export interface IntakeActionSuccess {
  ok: true;
  tierId: TierId;
  tierName: string;
  rangeUsd: [number, number];
  reason: string;
  weeksOut: number;
  urgencyLevel: "normal" | "rush" | "critical";
  rushRecommended: boolean;
}

export interface IntakeActionFailure {
  ok: false;
  /** Per-field validation errors, keyed by field. */
  fieldErrors?: Partial<Record<IntakeFieldError, string>>;
  /** A submission-level (server) error, shown at the submit zone. */
  formError?: string;
}

export type IntakeActionResult = IntakeActionSuccess | IntakeActionFailure;

interface RawIntake {
  launchDate: string;
  chains: string[];
  otherChain: string;
  raiseTarget: number;
  hasVesting: boolean | null;
  hasStaking: boolean | null;
  contractState: string;
}

export async function submitIntake(raw: RawIntake): Promise<IntakeActionResult> {
  const fieldErrors: Partial<Record<IntakeFieldError, string>> = {};

  // ---- Launch date: required, must parse, must be in the future ----
  const weeksOut = weeksUntil(raw.launchDate);
  if (!raw.launchDate) {
    fieldErrors.launchDate = "Add your target listing date so we can read your runway.";
  } else {
    const target = new Date(`${raw.launchDate}T00:00:00`);
    if (Number.isNaN(target.getTime())) {
      fieldErrors.launchDate = "That date did not read. Pick the date you are launching toward.";
    } else {
      const today = new Date();
      const midnightToday = new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
      );
      if (target.getTime() <= midnightToday.getTime()) {
        fieldErrors.launchDate =
          "That date has passed. Pick the date you are actually launching toward.";
      }
    }
  }

  // ---- Chains: at least one; valid ids; "other" needs a name ----
  const selected = Array.isArray(raw.chains) ? raw.chains : [];
  const hasOther = selected.includes("other");
  const concreteChains = selected.filter(
    (c): c is Chain => VALID_CHAINS.has(c)
  );
  if (selected.length === 0) {
    fieldErrors.chains =
      "Pick at least one chain. If you are not sure, choose the one your marketing has already promised.";
  }
  if (hasOther && raw.otherChain.trim().length === 0) {
    fieldErrors.otherChain = "Name the chain so Etienne can check parity.";
  }

  // ---- Raise target: within the believable band ----
  if (
    !Number.isFinite(raw.raiseTarget) ||
    raw.raiseTarget < RAISE_MIN ||
    raw.raiseTarget > RAISE_MAX
  ) {
    fieldErrors.raiseTarget = "Set a raise target between $80,000 and $4,200,000.";
  }

  // ---- Contract state: required, one of the three ----
  if (
    raw.contractState !== "ready" &&
    raw.contractState !== "need" &&
    raw.contractState !== "partial"
  ) {
    fieldErrors.contractState = "Tell us where the contracts stand today.";
  }

  // Vesting/staking must be answered (radiogroups, no default).
  const vestingMissing = raw.hasVesting === null;
  const stakingMissing = raw.hasStaking === null;

  if (
    Object.keys(fieldErrors).length > 0 ||
    vestingMissing ||
    stakingMissing
  ) {
    return {
      ok: false,
      fieldErrors,
      formError:
        vestingMissing || stakingMissing
          ? "Answer the vesting and staking questions so the tier is right."
          : undefined,
    };
  }

  // ---- Build the validated IntakeInput and submit through the adapter ----
  const input: IntakeInput = {
    launchDate: raw.launchDate,
    chains: concreteChains,
    raiseTarget: Math.round(raw.raiseTarget),
    hasVesting: raw.hasVesting === true,
    hasStaking: raw.hasStaking === true,
    contractState: raw.contractState as IntakeInput["contractState"],
    urgencyWeeks: weeksOut,
  };

  try {
    const result = await getAdapter().submitIntake(input);
    const meta = TIER_META[result.recommendedTier];
    return {
      ok: true,
      tierId: result.recommendedTier,
      tierName: meta.name,
      rangeUsd: meta.rangeUsd,
      reason: result.reason,
      weeksOut,
      urgencyLevel: urgencyBand(weeksOut),
      rushRecommended: result.rushAddOnRecommended || isRushEligible(weeksOut),
    };
  } catch {
    return {
      ok: false,
      formError:
        "We could not file your plan just now. Your entries are still here. Try again, or email us directly at hello@aphelion.xyz.",
    };
  }
}
