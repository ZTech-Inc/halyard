/**
 * The single fully-specified demo launch that drives every "live launch"
 * surface: the Home hero countdown, the /framework console teaser, and the
 * driveable /framework/console. One record so the token name, symbol, caps,
 * schedule, and T-zero never disagree across surfaces.
 *
 * This is sandbox data: a rehearsal launch Aphelion runs on a testnet so a
 * prospect can watch the sequence without a live sale on the line. The
 * countdown targets `saleOpenAt`. The label everywhere reads as a clearly
 * sandboxed rehearsal, never a fake-urgency timer (per client-decisions Q10
 * and the home brief content requirements).
 */

export interface DemoLaunch {
  tokenName: string;
  tokenSymbol: string;
  chain: string;
  network: string;
  /** ISO 8601. The Home countdown ticks toward this. */
  saleOpenAt: string;
  softCap: number;
  hardCap: number;
  acceptedAsset: string;
  /** In-voice label for the countdown framing. */
  sequenceLabel: string;
}

export const DEMO_LAUNCH: DemoLaunch = {
  tokenName: "Halyard Reference Launch",
  tokenSymbol: "HALR",
  chain: "Base Sepolia",
  network: "testnet",
  // A rolling T-zero: the next rehearsal window opens at the top of the next
  // even hour. Computed at request time so the countdown is always live and
  // never reads as a stuck or fake timer. See nextRehearsalTzero().
  saleOpenAt: "",
  softCap: 250000,
  hardCap: 600000,
  acceptedAsset: "USDC",
  sequenceLabel: "Next sandbox rehearsal",
};

/**
 * Compute the next rehearsal T-zero: the top of the next even-numbered hour
 * (UTC), at least 30 minutes out so the countdown always shows a meaningful
 * HH:MM:SS. Deterministic given `now`, so server and client agree when the
 * client hydrates from the server-sent value.
 */
export function nextRehearsalTzero(now: Date = new Date()): Date {
  const t = new Date(now.getTime());
  t.setUTCMinutes(0, 0, 0);
  // Advance to the next even hour.
  do {
    t.setUTCHours(t.getUTCHours() + 1);
  } while (t.getUTCHours() % 2 !== 0);
  // Ensure at least 30 minutes of runway.
  if (t.getTime() - now.getTime() < 30 * 60 * 1000) {
    do {
      t.setUTCHours(t.getUTCHours() + 1);
    } while (t.getUTCHours() % 2 !== 0);
  }
  return t;
}

/**
 * A countdown snapshot for a server render: the next rehearsal T-zero as an ISO
 * string and the milliseconds remaining until it, both derived from a single
 * `now` reading captured here. A client countdown component initializes from
 * `remainingMs` (a pure prop) and then ticks against the live clock from
 * `targetIso`, so the server and the first client render agree without the
 * component reading the clock during render. Used by the Home hero and the
 * framework console teaser so their countdowns share one T-zero.
 */
export function rehearsalCountdownSnapshot(now: Date = new Date()): {
  targetIso: string;
  remainingMs: number;
} {
  const target = nextRehearsalTzero(now);
  return {
    targetIso: target.toISOString(),
    remainingMs: target.getTime() - now.getTime(),
  };
}
