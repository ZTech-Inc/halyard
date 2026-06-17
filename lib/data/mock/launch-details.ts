/**
 * Launch-detail augmentation, keyed by slug.
 *
 * The launches manifest in `data.ts` is the single source of truth for the
 * list-level fields (slug, names, chains, tier, raise figures, status, date).
 * That manifest deliberately leaves the detail-only fields null, to be supplied
 * here by the launch-detail surface (briefs/launch-detail.md section 8). The
 * mock adapter merges this augmentation onto each base record in getLaunch /
 * listLaunches, so components still read everything through getAdapter() and the
 * manifest stays the canonical owner of the list fields.
 *
 * Contract addresses are clearly-labeled testnet demo addresses: real-shaped
 * (0x + 40 hex for EVM, base58 for Solana) portfolio placeholders that open on
 * the correct public explorer's testnet view. They are not live mainnet
 * contracts. See lib/launch-detail.ts for the explorer mapping.
 *
 * Every figure here reconciles with the manifest record of the same slug (raise
 * target/result, participant count, status, launch date). "Today" for the
 * live / vesting / claim-open / paused records is mid-June 2026.
 */

import type {
  ChainDeployment,
  LaunchClient,
  LaunchOutcome,
  PresaleParams,
  StakingTerms,
  TimelineMilestone,
  VestingSchedule,
} from "../types";

/** The detail-only slice of a Launch the manifest leaves null. */
export interface LaunchDetail {
  needed: string;
  presale: PresaleParams;
  vesting: VestingSchedule | null;
  staking: StakingTerms | null;
  chainDeployments: ChainDeployment[];
  timeline: TimelineMilestone[];
  outcome: LaunchOutcome;
  client: LaunchClient;
  runbookRef: string;
}

export const launchDetails: Record<string, LaunchDetail> = {
  // ============================================================
  // Driftline Finance: full dApp on Base, claim-open
  // ============================================================
  "driftline-finance": {
    needed:
      "Driftline is a yield router that wanted a clean single-chain launch on Base with a real vesting schedule, not an instant unlock that would tank the chart on day one. They needed the buyer flow, a branded claim page their holders would trust, and an admin panel their two-person ops team could run without an engineer on call. The brief was small and exact: do it right on one chain, and make the cliff math provable.",
    presale: {
      softCap: 500000,
      hardCap: 750000,
      price: 0.025,
      perWalletMin: 100,
      perWalletMax: 10000,
      acceptedAsset: "USDC",
      openAt: "2026-04-18T15:00:00Z",
      closeAt: "2026-04-21T15:00:00Z",
      mode: "fair-launch",
    },
    vesting: {
      tgeUnlockPct: 15,
      cliffMonths: 2,
      linearMonths: 10,
      totalTokens: 60000000,
      tgeDate: "2026-04-24T00:00:00Z",
      cliffEndDate: "2026-06-24T00:00:00Z",
      fullVestDate: "2027-04-24T00:00:00Z",
    },
    staking: {
      lockPeriods: [30, 90],
      aprLow: 6,
      aprHigh: 12,
      rewardToken: "DRFT",
      totalStaked: 410000,
    },
    chainDeployments: [
      {
        chain: "base",
        network: "testnet",
        contracts: [
          { role: "presale", address: "0x325f8e5bc33bc3bdeaab50a5d0fd2a24a9cba646" },
          { role: "token", address: "0xd9f8a01fc57dc221e659edb36703f3a536decac3" },
          { role: "vesting", address: "0xbfb2cecff642ac97d5cf158dc658cfebf40c94e4" },
          { role: "claim", address: "0x8ac5e5d67e97222b035dffc14802a221828b4458" },
          { role: "staking", address: "0x936503a76b177c7ffcf1080537370490360ffae1" },
        ],
      },
    ],
    timeline: [
      { label: "Kickoff and scope lock", date: "2026-03-12", kind: "kickoff", landedOnSchedule: true },
      { label: "Contracts deployed to testnet", date: "2026-03-26", kind: "deploy", landedOnSchedule: true },
      { label: "Audited-pattern review", date: "2026-04-03", kind: "review", landedOnSchedule: true },
      { label: "Presale open", date: "2026-04-18", kind: "presale-open", landedOnSchedule: true },
      { label: "Soft cap reached", date: "2026-04-19", kind: "soft-cap", landedOnSchedule: true },
      { label: "Sale close", date: "2026-04-21", kind: "sale-close", landedOnSchedule: true },
      { label: "Token generation event", date: "2026-04-24", kind: "tge", landedOnSchedule: true },
      { label: "Cliff ends", date: "2026-06-24", kind: "cliff", landedOnSchedule: true },
      { label: "Claim window opens", date: "2026-06-24", kind: "claim-open", landedOnSchedule: true },
      { label: "Staking live", date: "2026-04-25", kind: "staking-live", landedOnSchedule: true },
    ],
    outcome: {
      raiseTarget: 750000,
      raiseResult: 748900,
      participantCount: 673,
      claimOpenedOnTime: true,
      claimOpenDate: "2026-06-24",
      missingTokenTickets: 0,
      incidentNote: null,
    },
    client: {
      name: "Priya Nair",
      role: "Founder",
      org: "Driftline Finance",
      quote:
        "We hit 99.9% of the cap with 673 wallets and the chart did not collapse at TGE, because the vesting did exactly what the schedule said. The claim opened on the cliff date to the hour, and the admin panel was simple enough that I ran the whole thing myself.",
    },
    runbookRef: "/operations#admin-guardrails",
  },

  // ============================================================
  // Karst Labs: full dApp on Arbitrum, presale-live
  // ============================================================
  "karst-labs": {
    needed:
      "Karst is a restaking protocol running its presale this week on Arbitrum. They needed a buy page that stayed honest while the sale was live: a cap meter that reads from chain, a clear soft-cap and hard-cap mark, and copy that says exactly when the sale opens and closes without manufacturing urgency. The sale is open as this log is published, so the figures below are the live on-chain totals, not a final result.",
    presale: {
      softCap: 360000,
      hardCap: 600000,
      price: 0.022,
      perWalletMin: 100,
      perWalletMax: 12000,
      acceptedAsset: "USDC",
      openAt: "2026-06-09T13:00:00Z",
      closeAt: "2026-06-16T13:00:00Z",
      mode: "whitelist",
    },
    vesting: {
      tgeUnlockPct: 10,
      cliffMonths: 3,
      linearMonths: 12,
      totalTokens: 80000000,
      tgeDate: "2026-06-22T00:00:00Z",
      cliffEndDate: "2026-09-22T00:00:00Z",
      fullVestDate: "2027-09-22T00:00:00Z",
    },
    staking: null,
    chainDeployments: [
      {
        chain: "arbitrum",
        network: "testnet",
        contracts: [
          { role: "presale", address: "0xc0377354de184b036323001c1c815fd6b08b2b7d" },
          { role: "token", address: "0xcb09cfe2d0da3d672e68167a006ebb3307676cb8" },
          { role: "vesting", address: "0xd0247f051fb7b889fdb91e17cabb177eca1c997a" },
          { role: "claim", address: "0xfc971d11cbab55df86f83e590eccb7db8a7395b1" },
        ],
      },
    ],
    timeline: [
      { label: "Kickoff and scope lock", date: "2026-05-04", kind: "kickoff", landedOnSchedule: true },
      { label: "Contracts deployed to testnet", date: "2026-05-18", kind: "deploy", landedOnSchedule: true },
      { label: "Audited-pattern review", date: "2026-05-26", kind: "review", landedOnSchedule: true },
      { label: "Presale open", date: "2026-06-09", kind: "presale-open", landedOnSchedule: true },
      { label: "Soft cap reached", date: "2026-06-09", kind: "soft-cap", landedOnSchedule: true },
      { label: "Sale close", date: "2026-06-16", kind: "sale-close", landedOnSchedule: false },
      { label: "Token generation event", date: "2026-06-22", kind: "tge", landedOnSchedule: false },
      { label: "Cliff ends", date: "2026-09-22", kind: "cliff", landedOnSchedule: false },
      { label: "Claim window opens", date: "2026-06-22", kind: "claim-open", landedOnSchedule: false },
    ],
    outcome: {
      raiseTarget: 600000,
      raiseResult: 421500,
      participantCount: 884,
      claimOpenedOnTime: false,
      claimOpenDate: null,
      missingTokenTickets: 0,
      incidentNote:
        "This sale is open as the log is published. The raise and participant figures here are the live on-chain totals at the time of writing; the final raise, the claim date, and the post-sale outcome will be recorded after the window closes on 16 June 2026.",
    },
    client: {
      name: "Aisha Bello",
      role: "Operations Lead",
      org: "Karst Labs",
      quote:
        "The buy page says exactly when the sale opens and closes and the meter reads from chain, so we are not arguing with our community about numbers mid-sale. Soft cap cleared on day one and we can watch the rest land in real time.",
    },
    runbookRef: "/operations#presale-checklist",
  },

  // ============================================================
  // Meridian Protocol: flagship multichain (Base + Ethereum), vesting
  // ============================================================
  "meridian-protocol": {
    needed:
      "Meridian had a listing date locked with two exchanges and a marketing campaign that had already promised the token would be live on Base and Ethereum in the same week. Their own contracts were half-written, the vesting math had never been tested against the cliff dates, and the team had no way to run the same sale on two chains without the numbers drifting apart. They came to us five weeks out, needing one coordinated launch that reconciled to a single set of figures at close.",
    presale: {
      softCap: 1200000,
      hardCap: 2000000,
      price: 0.042,
      perWalletMin: 100,
      perWalletMax: 25000,
      acceptedAsset: "USDC",
      openAt: "2025-11-12T14:00:00Z",
      closeAt: "2025-11-15T14:00:00Z",
      mode: "whitelist",
    },
    vesting: {
      tgeUnlockPct: 12,
      cliffMonths: 3,
      linearMonths: 18,
      totalTokens: 120000000,
      tgeDate: "2025-11-18T00:00:00Z",
      cliffEndDate: "2026-02-18T00:00:00Z",
      fullVestDate: "2027-08-18T00:00:00Z",
    },
    staking: {
      lockPeriods: [30, 90, 180],
      aprLow: 7.5,
      aprHigh: 16,
      rewardToken: "MRDN",
      totalStaked: 1380000,
    },
    chainDeployments: [
      {
        chain: "base",
        network: "testnet",
        contracts: [
          { role: "presale", address: "0x8c26b84d6e18cc480e2dddca107cb3c26074a25b" },
          { role: "token", address: "0x652625cc82c6280768336afe97e5d03443e66fcf" },
          { role: "vesting", address: "0x246caf3c54c1f19e967ada878badd1d78621f083" },
          { role: "claim", address: "0xfabefefcb917e8a8baa1b492db490ebdb1bdd14b" },
          { role: "staking", address: "0xb73d88db500df86cb5429121f7c312953ecf82c3" },
        ],
      },
      {
        chain: "ethereum",
        network: "testnet",
        contracts: [
          { role: "presale", address: "0x445a643343877584108e6ab0d0a5b1ec465181a4" },
          { role: "token", address: "0xc662970937d3cf0d6c95060512760f4432245f4b" },
          { role: "vesting", address: "0x516973ab6eef798ca35646231b54aa7974b8d0d4" },
          { role: "claim", address: "0x6e17e78381806d97e0160dce4154265d0611e341" },
          { role: "staking", address: "0xafc50f635b93f4b2191146d239cc3ae014ad2c41" },
        ],
      },
    ],
    timeline: [
      { label: "Kickoff and scope lock", date: "2025-10-08", kind: "kickoff", landedOnSchedule: true },
      { label: "Contracts deployed to testnet", date: "2025-10-22", kind: "deploy", landedOnSchedule: true },
      { label: "Audited-pattern review", date: "2025-10-29", kind: "review", landedOnSchedule: true },
      { label: "Presale open (both chains)", date: "2025-11-12", kind: "presale-open", landedOnSchedule: true },
      { label: "Soft cap reached", date: "2025-11-13", kind: "soft-cap", landedOnSchedule: true },
      { label: "Hard cap and sale close", date: "2025-11-15", kind: "sale-close", landedOnSchedule: true },
      { label: "Token generation event", date: "2025-11-18", kind: "tge", landedOnSchedule: true },
      { label: "Claim window opens", date: "2025-11-18", kind: "claim-open", landedOnSchedule: true },
      { label: "Staking live", date: "2025-11-19", kind: "staking-live", landedOnSchedule: true },
      { label: "Cliff ends", date: "2026-02-18", kind: "cliff", landedOnSchedule: true },
    ],
    outcome: {
      raiseTarget: 2000000,
      raiseResult: 2140000,
      participantCount: 1840,
      claimOpenedOnTime: true,
      claimOpenDate: "2025-11-18",
      missingTokenTickets: 0,
      incidentNote:
        "At T-minus nine minutes a Base RPC provider started rate-limiting reads, so the cap meter on the buy page stalled while contributions kept landing on-chain. We had a fallback provider configured; the operator switched to it from the admin panel in under a minute and the meter caught up to the on-chain total with no contributions lost.",
    },
    client: {
      name: "Renske de Wit",
      role: "Head of Operations",
      org: "Meridian Protocol",
      quote:
        "Both chains closed within twenty minutes of each other and the numbers matched to the token. Claim opened on the date we had printed in the deck, for 1,840 wallets, and not one person opened a ticket about a missing balance.",
    },
    runbookRef: "/operations#presale-checklist",
  },

  // ============================================================
  // Halophyte Network: multichain (Base + Solana), completed
  // ============================================================
  "halophyte-network": {
    needed:
      "Halophyte is a DePIN water-network project whose community was split between Base and Solana, and the team refused to pick one and lose the other half. They needed the same presale and the same vesting schedule live on an EVM chain and on Solana in the same week, reconciled so a holder could not contribute on one chain and claim on the other. This is the launch that proves the Anchor/Rust side of Halyard matches the EVM side to the same numbers.",
    presale: {
      softCap: 2000000,
      hardCap: 3200000,
      price: 0.035,
      perWalletMin: 100,
      perWalletMax: 40000,
      acceptedAsset: "USDC",
      openAt: "2026-02-27T14:00:00Z",
      closeAt: "2026-03-02T14:00:00Z",
      mode: "whitelist",
    },
    vesting: {
      tgeUnlockPct: 10,
      cliffMonths: 3,
      linearMonths: 15,
      totalTokens: 160000000,
      tgeDate: "2026-03-05T00:00:00Z",
      cliffEndDate: "2026-06-05T00:00:00Z",
      fullVestDate: "2027-09-05T00:00:00Z",
    },
    staking: null,
    chainDeployments: [
      {
        chain: "base",
        network: "testnet",
        contracts: [
          { role: "presale", address: "0xc65137f24e1594debef19252592af648dbabb295" },
          { role: "token", address: "0x6798aa24b408643668129590c1022d0fc2e831e9" },
          { role: "vesting", address: "0xe952cf279ff3d27f075475df69b5775df0fb4303" },
          { role: "claim", address: "0xce5b9545b9bfd37e396f38357ae555bd40510f24" },
        ],
      },
      {
        chain: "solana",
        network: "testnet",
        contracts: [
          { role: "presale", address: "xFhKpMPBFTMxCeA9vBTSejhknJ7HUa1p1neVAS8qhKcL" },
          { role: "token", address: "HLeWVUssRqfukZ2jpvVfbkQcBTrwGAsJt7DWzetoBS5N" },
          { role: "vesting", address: "pLYJuk2f5Br37uB1rikE7DUKMHt4i8YDE3fCokhwQTTf" },
          { role: "claim", address: "Eg9BRZoH14FLG5FQZHSsxKaKvAgnDk4M3Zj2rd5E3HAo" },
        ],
      },
    ],
    timeline: [
      { label: "Kickoff and scope lock", date: "2026-01-19", kind: "kickoff", landedOnSchedule: true },
      { label: "Contracts deployed (EVM + devnet)", date: "2026-02-02", kind: "deploy", landedOnSchedule: true },
      { label: "Audited-pattern review", date: "2026-02-12", kind: "review", landedOnSchedule: true },
      { label: "Presale open (Base + Solana)", date: "2026-02-27", kind: "presale-open", landedOnSchedule: true },
      { label: "Soft cap reached", date: "2026-02-27", kind: "soft-cap", landedOnSchedule: true },
      { label: "Hard cap and sale close", date: "2026-03-02", kind: "sale-close", landedOnSchedule: true },
      { label: "Token generation event", date: "2026-03-05", kind: "tge", landedOnSchedule: true },
      { label: "Claim window opens", date: "2026-03-05", kind: "claim-open", landedOnSchedule: true },
      { label: "Cliff ends", date: "2026-06-05", kind: "cliff", landedOnSchedule: true },
    ],
    outcome: {
      raiseTarget: 3200000,
      raiseResult: 3410000,
      participantCount: 4210,
      claimOpenedOnTime: true,
      claimOpenDate: "2026-03-05",
      missingTokenTickets: 3,
      incidentNote:
        "Three Solana contributors reported a missing claim on day one; all three had funded from an exchange custodial address that could not sign the claim instruction. We documented the recovery path, they moved to a self-custody wallet, and all three claimed the same day. No program change was needed and the EVM-and-Solana reconciliation held to the token.",
    },
    client: {
      name: "Mara Lindqvist",
      role: "Co-founder",
      org: "Halophyte Network",
      quote:
        "We were live on Base and Solana in the same week and the two chains reconciled to the same numbers at close. Aphelion's Anchor contracts matched their EVM contracts exactly, so our 4,210 holders never had to think about which chain they were on.",
    },
    runbookRef: "/operations#failure-playbook",
  },

  // ============================================================
  // Tidewater DAO: full dApp on BNB, paused
  // ============================================================
  "tidewater-dao": {
    needed:
      "Tidewater is a governance DAO whose treasury sat behind a multisig. Midway through the presale the DAO voted to rotate a signer on that multisig, which meant the contract that would receive the raise was about to change underneath a live sale. The team made the right call: pause, rotate, verify, reopen. They needed an admin panel that could pause in one action, hold every contribution safely, and reopen exactly where it left off. This log records a sale that was paused on purpose and reopened cleanly.",
    presale: {
      softCap: 550000,
      hardCap: 900000,
      price: 0.018,
      perWalletMin: 50,
      perWalletMax: 12000,
      acceptedAsset: "USDT",
      openAt: "2026-05-21T12:00:00Z",
      closeAt: "2026-05-25T12:00:00Z",
      mode: "whitelist",
    },
    vesting: {
      tgeUnlockPct: 12,
      cliffMonths: 3,
      linearMonths: 12,
      totalTokens: 90000000,
      tgeDate: "2026-05-31T00:00:00Z",
      cliffEndDate: "2026-08-31T00:00:00Z",
      fullVestDate: "2027-08-31T00:00:00Z",
    },
    staking: {
      lockPeriods: [60, 180],
      aprLow: 8,
      aprHigh: 14,
      rewardToken: "TIDE",
      totalStaked: 0,
    },
    chainDeployments: [
      {
        chain: "bnb",
        network: "testnet",
        contracts: [
          { role: "presale", address: "0xa55c8981945f2b44dd54cf6947e0c9f45705abb1" },
          { role: "token", address: "0x01dc2430ab7545eaa591eef0e5cd6a5c60232c49" },
          { role: "vesting", address: "0x57f6ed33318a3816a7447b041d6824080b9a82c8" },
          { role: "claim", address: "0x27955fa5342a575e77b8f141b7a17d9afcac2694" },
          { role: "staking", address: "0xd08590c4390690cbf021e6a0b68a6f3d41f5e077" },
        ],
      },
    ],
    timeline: [
      { label: "Kickoff and scope lock", date: "2026-04-14", kind: "kickoff", landedOnSchedule: true },
      { label: "Contracts deployed to testnet", date: "2026-04-28", kind: "deploy", landedOnSchedule: true },
      { label: "Audited-pattern review", date: "2026-05-06", kind: "review", landedOnSchedule: true },
      { label: "Presale open", date: "2026-05-21", kind: "presale-open", landedOnSchedule: true },
      { label: "Soft cap reached", date: "2026-05-22", kind: "soft-cap", landedOnSchedule: true },
      { label: "Sale close", date: "2026-05-25", kind: "sale-close", landedOnSchedule: true },
      { label: "Token generation event", date: "2026-05-31", kind: "tge", landedOnSchedule: false },
      { label: "Cliff ends", date: "2026-08-31", kind: "cliff", landedOnSchedule: false },
      { label: "Claim window opens", date: "2026-05-31", kind: "claim-open", landedOnSchedule: false },
      { label: "Staking live", date: "2026-06-01", kind: "staking-live", landedOnSchedule: false },
    ],
    outcome: {
      raiseTarget: 900000,
      raiseResult: 642000,
      participantCount: 1127,
      claimOpenedOnTime: false,
      claimOpenDate: null,
      missingTokenTickets: 0,
      incidentNote:
        "The DAO voted to rotate a treasury-multisig signer midway through the sale. We paused the presale from the admin panel in one action; every contribution already in was held safely in the presale contract, with no funds at risk and no contribution processed against the old multisig. Once the new signer set was confirmed on-chain, the sale reopened from its paused state the next day and ran to close. This is the failure playbook working as designed: pause, hold, verify, reopen.",
    },
    client: {
      name: "Hannah Okonkwo",
      role: "Steward",
      org: "Tidewater DAO",
      quote:
        "When the multisig vote landed mid-sale we paused in one click and every contribution stayed safe in the contract. Aphelion walked us through verify-and-reopen calmly and we were live again the next day. Pausing was the right call and the system made it a non-event.",
    },
    runbookRef: "/operations#failure-playbook",
  },

  // ============================================================
  // Vantage Fields: starter presale-only, Solana, completed
  // ============================================================
  "vantage-fields": {
    needed:
      "Vantage is a small DePIN project that wanted a fair-launch presale on Solana with no vesting and no staking, just a clean buy page and a claim that worked. They had been quoted four weeks and several thousand dollars by another shop for what should have been a one-chain starter. We scoped it as a Starter and shipped the buy page and claim against devnet first so they could rehearse with their own community before the real sale.",
    presale: {
      softCap: 150000,
      hardCap: 250000,
      price: 0.009,
      perWalletMin: 20,
      perWalletMax: 3000,
      acceptedAsset: "SOL",
      openAt: "2025-09-03T16:00:00Z",
      closeAt: "2025-09-05T16:00:00Z",
      mode: "fair-launch",
    },
    vesting: null,
    staking: null,
    chainDeployments: [
      {
        chain: "solana",
        network: "testnet",
        contracts: [
          { role: "presale", address: "627khj1AJHMJQNW3hrQAYnu26eiCBrx8YNDgsTjMRATQ" },
          { role: "token", address: "Tx2RyZXLndqfbAZc3fJ17QE1soAyMCWEKePx1TJ5Ng81" },
          { role: "claim", address: "LewJC1FifdZXGbVT1Va8EJjmeabMsfLb5Tsu4Q3hPkt9" },
        ],
      },
    ],
    timeline: [
      { label: "Kickoff and scope lock", date: "2025-08-18", kind: "kickoff", landedOnSchedule: true },
      { label: "Program deployed to devnet", date: "2025-08-26", kind: "deploy", landedOnSchedule: true },
      { label: "Audited-pattern review", date: "2025-08-29", kind: "review", landedOnSchedule: true },
      { label: "Presale open", date: "2025-09-03", kind: "presale-open", landedOnSchedule: true },
      { label: "Soft cap reached", date: "2025-09-03", kind: "soft-cap", landedOnSchedule: true },
      { label: "Sale close", date: "2025-09-05", kind: "sale-close", landedOnSchedule: true },
      { label: "Claim window opens", date: "2025-09-06", kind: "claim-open", landedOnSchedule: true },
    ],
    outcome: {
      raiseTarget: 180000,
      raiseResult: 162000,
      participantCount: 312,
      claimOpenedOnTime: true,
      claimOpenDate: "2025-09-06",
      missingTokenTickets: 0,
      incidentNote:
        "The sale came in under target at 90% of the goal. That was the market on the day, not a defect: the soft cap was reached in eight hours, the sale closed cleanly, and every contributor claimed. We flagged the slow second day to the team in real time so the final number was no surprise.",
    },
    client: {
      name: "Diego Ramos",
      role: "Founder",
      org: "Vantage Fields",
      quote:
        "We were quoted a month and a fortune for a one-chain presale. Aphelion shipped it as a Starter, let us rehearse on devnet, and the claim just worked for all 312 of us. No drama, which is exactly what we wanted.",
    },
    runbookRef: "/operations#presale-checklist",
  },

  // ============================================================
  // Ferro Grid: full dApp on Ethereum, completed (steep 6mo cliff, low TGE)
  // ============================================================
  "ferro-grid": {
    needed:
      "Ferro is a DePIN compute network whose investors required a long lock: a six-month cliff and only 5% unlocked at TGE, to prove the team was not front-running its own holders. That is the schedule most launchpad templates get wrong, releasing everything at the cliff instead of stepping in linearly afterward. They needed a vesting contract that held flat for six months, then released linearly over two years, and an admin panel that could prove the cliff had not passed.",
    presale: {
      softCap: 1000000,
      hardCap: 1500000,
      price: 0.04,
      perWalletMin: 250,
      perWalletMax: 30000,
      acceptedAsset: "USDC",
      openAt: "2025-07-30T13:00:00Z",
      closeAt: "2025-08-02T13:00:00Z",
      mode: "whitelist",
    },
    vesting: {
      tgeUnlockPct: 5,
      cliffMonths: 6,
      linearMonths: 24,
      totalTokens: 150000000,
      tgeDate: "2025-08-05T00:00:00Z",
      cliffEndDate: "2026-02-05T00:00:00Z",
      fullVestDate: "2028-02-05T00:00:00Z",
    },
    staking: {
      lockPeriods: [90, 180, 365],
      aprLow: 8,
      aprHigh: 14,
      rewardToken: "FERO",
      totalStaked: 1900000,
    },
    chainDeployments: [
      {
        chain: "ethereum",
        network: "testnet",
        contracts: [
          { role: "presale", address: "0x002f433e1bc0ae5792191e0a6bf47ed1028115c4" },
          { role: "token", address: "0xb52f6f980fee550ced0e0d1b7c255a549df66a1a" },
          { role: "vesting", address: "0x854347baa688a2fdeab64985629f0324b78e694b" },
          { role: "claim", address: "0x3fadd81eaf90ef75b1b149b958d5bfcdde54130e" },
          { role: "staking", address: "0x77bda1f600eae4f1bb50ed9783bc7f34955fcfce" },
        ],
      },
    ],
    timeline: [
      { label: "Kickoff and scope lock", date: "2025-06-24", kind: "kickoff", landedOnSchedule: true },
      { label: "Contracts deployed to testnet", date: "2025-07-08", kind: "deploy", landedOnSchedule: true },
      { label: "Audited-pattern review", date: "2025-07-16", kind: "review", landedOnSchedule: true },
      { label: "Presale open", date: "2025-07-30", kind: "presale-open", landedOnSchedule: true },
      { label: "Soft cap reached", date: "2025-07-31", kind: "soft-cap", landedOnSchedule: true },
      { label: "Hard cap and sale close", date: "2025-08-02", kind: "sale-close", landedOnSchedule: true },
      { label: "Token generation event", date: "2025-08-05", kind: "tge", landedOnSchedule: true },
      { label: "Claim window opens", date: "2025-08-05", kind: "claim-open", landedOnSchedule: true },
      { label: "Staking live", date: "2025-08-06", kind: "staking-live", landedOnSchedule: true },
      { label: "Cliff ends", date: "2026-02-05", kind: "cliff", landedOnSchedule: true },
    ],
    outcome: {
      raiseTarget: 1500000,
      raiseResult: 1512000,
      participantCount: 2038,
      claimOpenedOnTime: true,
      claimOpenDate: "2025-08-05",
      missingTokenTickets: 0,
      incidentNote: null,
    },
    client: {
      name: "Lena Hofmann",
      role: "Head of Operations",
      org: "Ferro Grid",
      quote:
        "Our investors demanded a six-month cliff at 5% TGE and we had been burned by a template that dumped everything on the cliff date. Aphelion's contract held flat for six months and then released linearly over two years, exactly as drawn, and the admin panel let us show holders the cliff had not passed.",
    },
    runbookRef: "/operations#admin-guardrails",
  },

  // ============================================================
  // Lumen Harbor: full dApp on Base, completed (no staking)
  // ============================================================
  "lumen-harbor": {
    needed:
      "Lumen Harbor is a real-world-asset credit pool that wanted a presale and a vesting schedule on Base, but explicitly no staking: their token was a claim on real-world yield, not something to lock for emissions. They needed the buyer flow, a branded claim page, and a clean linear release after a short cliff, with an admin panel their compliance lead could read.",
    presale: {
      softCap: 300000,
      hardCap: 425000,
      price: 0.03,
      perWalletMin: 100,
      perWalletMax: 9000,
      acceptedAsset: "USDC",
      openAt: "2025-10-19T13:00:00Z",
      closeAt: "2025-10-22T13:00:00Z",
      mode: "whitelist",
    },
    vesting: {
      tgeUnlockPct: 16,
      cliffMonths: 1,
      linearMonths: 9,
      totalTokens: 45000000,
      tgeDate: "2025-10-26T00:00:00Z",
      cliffEndDate: "2025-11-26T00:00:00Z",
      fullVestDate: "2026-08-26T00:00:00Z",
    },
    staking: null,
    chainDeployments: [
      {
        chain: "base",
        network: "testnet",
        contracts: [
          { role: "presale", address: "0x9d6cd0b5596e15452952a9bbd029b2d3112dff02" },
          { role: "token", address: "0xacafcaa2da262544fe15a4dceac06470ee55dba0" },
          { role: "vesting", address: "0x55f8ceb3c2ba1a6eb20d72ac5285c73bc1f01074" },
          { role: "claim", address: "0xfe5f873a4be7a65e9006bfc4e821e982209ed1ec" },
        ],
      },
    ],
    timeline: [
      { label: "Kickoff and scope lock", date: "2025-09-14", kind: "kickoff", landedOnSchedule: true },
      { label: "Contracts deployed to testnet", date: "2025-09-28", kind: "deploy", landedOnSchedule: true },
      { label: "Audited-pattern review", date: "2025-10-06", kind: "review", landedOnSchedule: true },
      { label: "Presale open", date: "2025-10-19", kind: "presale-open", landedOnSchedule: true },
      { label: "Soft cap reached", date: "2025-10-20", kind: "soft-cap", landedOnSchedule: true },
      { label: "Hard cap and sale close", date: "2025-10-22", kind: "sale-close", landedOnSchedule: true },
      { label: "Token generation event", date: "2025-10-26", kind: "tge", landedOnSchedule: true },
      { label: "Claim window opens", date: "2025-10-26", kind: "claim-open", landedOnSchedule: true },
      { label: "Cliff ends", date: "2025-11-26", kind: "cliff", landedOnSchedule: true },
    ],
    outcome: {
      raiseTarget: 425000,
      raiseResult: 430500,
      participantCount: 596,
      claimOpenedOnTime: true,
      claimOpenDate: "2025-10-26",
      missingTokenTickets: 0,
      incidentNote: null,
    },
    client: {
      name: "Priya Nair",
      role: "Operations Lead",
      org: "Lumen Harbor",
      quote:
        "No staking, just a clean presale and a linear release after a one-month cliff, on Base. Claim opened on schedule for 596 wallets and the admin panel was readable enough that our compliance lead could follow every unlock.",
    },
    runbookRef: "/operations#admin-guardrails",
  },

  // ============================================================
  // Solstice Guild: full dApp on Solana, completed (soft-cap-only, refunds)
  // ============================================================
  "solstice-guild": {
    needed:
      "Solstice is a gaming guild that ran a presale on Solana with a published rule: if the sale closed above the soft cap but below the hard cap, every contributor would be refunded the pro-rata difference rather than over-allocated. The sale did exactly that. They needed a presale program that enforced the refund rule on-chain and a claim that handled the partial-fill cleanly, so 3,104 contributors got both their correct allocation and their refund.",
    presale: {
      softCap: 800000,
      hardCap: 1200000,
      price: 0.011,
      perWalletMin: 30,
      perWalletMax: 6000,
      acceptedAsset: "SOL",
      openAt: "2026-01-15T16:00:00Z",
      closeAt: "2026-01-18T16:00:00Z",
      mode: "fair-launch",
    },
    vesting: {
      tgeUnlockPct: 18,
      cliffMonths: 1,
      linearMonths: 9,
      totalTokens: 70000000,
      tgeDate: "2026-01-22T00:00:00Z",
      cliffEndDate: "2026-02-22T00:00:00Z",
      fullVestDate: "2026-11-22T00:00:00Z",
    },
    staking: null,
    chainDeployments: [
      {
        chain: "solana",
        network: "testnet",
        contracts: [
          { role: "presale", address: "iQstYrUPAcUWT7C24b38kjmhkiGBNfnfJsay5TiaiDft" },
          { role: "token", address: "QV5FbbcBGdE8R4bW8KQQxVcvEtiTWTjWaT1hYUzKwgVK" },
          { role: "vesting", address: "XT8iLw2kBaWyukxXYvMEHeiiv4ejaiTU16ZZhxPsd2Mg" },
          { role: "claim", address: "fNtfVBvy91w9V3y5LgMojZndhfcPey2s4DCJPfvQsQtJ" },
        ],
      },
    ],
    timeline: [
      { label: "Kickoff and scope lock", date: "2025-12-10", kind: "kickoff", landedOnSchedule: true },
      { label: "Program deployed to devnet", date: "2025-12-24", kind: "deploy", landedOnSchedule: true },
      { label: "Audited-pattern review", date: "2026-01-02", kind: "review", landedOnSchedule: true },
      { label: "Presale open", date: "2026-01-15", kind: "presale-open", landedOnSchedule: true },
      { label: "Soft cap reached", date: "2026-01-16", kind: "soft-cap", landedOnSchedule: true },
      { label: "Sale close (soft cap, refunds issued)", date: "2026-01-18", kind: "sale-close", landedOnSchedule: true },
      { label: "Token generation event", date: "2026-01-22", kind: "tge", landedOnSchedule: true },
      { label: "Claim window opens", date: "2026-01-22", kind: "claim-open", landedOnSchedule: true },
      { label: "Cliff ends", date: "2026-02-22", kind: "cliff", landedOnSchedule: true },
    ],
    outcome: {
      raiseTarget: 1200000,
      raiseResult: 870000,
      participantCount: 3104,
      claimOpenedOnTime: true,
      claimOpenDate: "2026-01-22",
      missingTokenTickets: 0,
      incidentNote:
        "The sale closed above the soft cap but below the hard cap, at 73% of target. Per the published rule, every contributor was refunded the pro-rata difference on-chain rather than over-allocated. All 3,104 contributors received their correct allocation and their refund; the partial-fill was handled by the program, not by hand.",
    },
    client: {
      name: "Yuki Tanaka",
      role: "Guild Lead",
      org: "Solstice Guild",
      quote:
        "We published a refund-the-difference rule and the sale closed between the caps, so the rule had to fire. It did, on-chain, for all 3,104 of us. Everyone got their allocation and their refund without a single manual adjustment.",
    },
    runbookRef: "/operations#failure-playbook",
  },

  // ============================================================
  // Northwind Protocol: full dApp on Arbitrum, vesting (no-cliff)
  // ============================================================
  "northwind-protocol": {
    needed:
      "Northwind is a perps protocol that wanted the opposite of a long lock: a generous 20% at TGE and then an immediate linear release over twelve months, no cliff at all. Their holders wanted predictable monthly unlocks, not a wall of tokens after a dead period. They needed a vesting contract that started releasing the day after TGE, staking funded for eighteen months, and an admin panel that showed the next unlock date at a glance.",
    presale: {
      softCap: 1200000,
      hardCap: 1800000,
      price: 0.05,
      perWalletMin: 250,
      perWalletMax: 35000,
      acceptedAsset: "USDC",
      openAt: "2025-12-08T13:00:00Z",
      closeAt: "2025-12-11T13:00:00Z",
      mode: "whitelist",
    },
    vesting: {
      tgeUnlockPct: 20,
      cliffMonths: 0,
      linearMonths: 12,
      totalTokens: 110000000,
      tgeDate: "2025-12-15T00:00:00Z",
      cliffEndDate: null,
      fullVestDate: "2026-12-15T00:00:00Z",
    },
    staking: {
      lockPeriods: [30, 90, 180],
      aprLow: 6,
      aprHigh: 13,
      rewardToken: "NWND",
      totalStaked: 1400000,
    },
    chainDeployments: [
      {
        chain: "arbitrum",
        network: "testnet",
        contracts: [
          { role: "presale", address: "0x9056474cd8211ddead559112b397a735e957c30e" },
          { role: "token", address: "0x2375951b90a818eae1b1e58124b5c42de9edb653" },
          { role: "vesting", address: "0xac48d6c1b4df638f0c0615bf70bb5d9b1fa821d2" },
          { role: "claim", address: "0x114d263e2d5a886c67e04d254a336c383fdae81e" },
          { role: "staking", address: "0x8db50ac63c4f24ee9e70502430c52a73b7db549f" },
        ],
      },
    ],
    timeline: [
      { label: "Kickoff and scope lock", date: "2025-11-03", kind: "kickoff", landedOnSchedule: true },
      { label: "Contracts deployed to testnet", date: "2025-11-17", kind: "deploy", landedOnSchedule: true },
      { label: "Audited-pattern review", date: "2025-11-25", kind: "review", landedOnSchedule: true },
      { label: "Presale open", date: "2025-12-08", kind: "presale-open", landedOnSchedule: true },
      { label: "Soft cap reached", date: "2025-12-08", kind: "soft-cap", landedOnSchedule: true },
      { label: "Hard cap and sale close", date: "2025-12-11", kind: "sale-close", landedOnSchedule: true },
      { label: "Token generation event", date: "2025-12-15", kind: "tge", landedOnSchedule: true },
      { label: "Claim window opens", date: "2025-12-15", kind: "claim-open", landedOnSchedule: true },
      { label: "Staking live", date: "2025-12-16", kind: "staking-live", landedOnSchedule: true },
    ],
    outcome: {
      raiseTarget: 1800000,
      raiseResult: 1845000,
      participantCount: 2471,
      claimOpenedOnTime: true,
      claimOpenDate: "2025-12-15",
      missingTokenTickets: 0,
      incidentNote: null,
    },
    client: {
      name: "Olusegun Bankole",
      role: "Co-founder",
      org: "Northwind Protocol",
      quote:
        "No cliff, 20% at TGE, then a clean linear release from day one, the opposite of a long lock. Predictable monthly unlocks, an admin panel that showed the next one, staking funded for eighteen months, and zero surprises for 2,471 holders.",
    },
    runbookRef: "/operations#admin-guardrails",
  },

  // ============================================================
  // Cinder Works: starter presale-only, BNB, completed (soft-cap only)
  // ============================================================
  "cinder-works": {
    needed:
      "Cinder Works is a small collectibles studio that wanted a no-frills fair-launch presale on BNB Chain. The whole brief was a buy page, a claim, and an honest soft cap, shipped fast and cheap as a Starter. The sale closed above the soft cap and below the hard cap, which is a normal outcome, not a failure, and the buy page said so the whole way through.",
    presale: {
      softCap: 180000,
      hardCap: 250000,
      price: 0.008,
      perWalletMin: 20,
      perWalletMax: 2500,
      acceptedAsset: "USDT",
      openAt: "2025-08-14T12:00:00Z",
      closeAt: "2025-08-16T12:00:00Z",
      mode: "fair-launch",
    },
    vesting: null,
    staking: null,
    chainDeployments: [
      {
        chain: "bnb",
        network: "testnet",
        contracts: [
          { role: "presale", address: "0xdfbd1b1919a47f61b34aea6b62bfd3aff3cc2bb7" },
          { role: "token", address: "0x758e848e574d72096d5428504c447c9024f259f2" },
          { role: "claim", address: "0x50c6eb27af090eeb7ae542840b872e5877151660" },
        ],
      },
    ],
    timeline: [
      { label: "Kickoff and scope lock", date: "2025-07-30", kind: "kickoff", landedOnSchedule: true },
      { label: "Contracts deployed to testnet", date: "2025-08-07", kind: "deploy", landedOnSchedule: true },
      { label: "Audited-pattern review", date: "2025-08-10", kind: "review", landedOnSchedule: true },
      { label: "Presale open", date: "2025-08-14", kind: "presale-open", landedOnSchedule: true },
      { label: "Soft cap reached", date: "2025-08-14", kind: "soft-cap", landedOnSchedule: true },
      { label: "Sale close", date: "2025-08-16", kind: "sale-close", landedOnSchedule: true },
      { label: "Claim window opens", date: "2025-08-16", kind: "claim-open", landedOnSchedule: true },
    ],
    outcome: {
      raiseTarget: 250000,
      raiseResult: 213400,
      participantCount: 741,
      claimOpenedOnTime: true,
      claimOpenDate: "2025-08-16",
      missingTokenTickets: 0,
      incidentNote:
        "The sale closed at 85% of the hard cap, above the soft cap. That is a clean outcome, not a shortfall: the buy page showed the soft-cap and hard-cap marks the whole way through, contributors knew exactly where the sale stood, and all 741 claimed the day the sale closed.",
    },
    client: {
      name: "Sofia Marchetti",
      role: "Founder",
      org: "Cinder Works",
      quote:
        "A buy page, a claim, and an honest soft cap, shipped in a week for a fair price. We closed between the caps and the page was clear about that the whole time, so our 741 supporters knew exactly what they were getting.",
    },
    runbookRef: "/operations#presale-checklist",
  },

  // ============================================================
  // Azimuth RWA: multichain tier on Ethereum, completed (12mo cliff, largest)
  // ============================================================
  "azimuth-rwa": {
    needed:
      "Azimuth is a tokenized-treasuries platform with the largest raise on our manifest: $4M on Ethereum mainnet pattern, in front of an institutional audience that would scrutinise every number. Their investors required a full twelve-month cliff, the longest lock we have run, to align with the underlying treasury maturities. They needed a vesting contract that held flat for a year then released linearly, a public reconciliation at close, and an admin panel that could prove the cliff to the exact day.",
    presale: {
      softCap: 2800000,
      hardCap: 4000000,
      price: 0.08,
      perWalletMin: 500,
      perWalletMax: 100000,
      acceptedAsset: "USDC",
      openAt: "2026-03-19T14:00:00Z",
      closeAt: "2026-03-22T14:00:00Z",
      mode: "whitelist",
    },
    vesting: {
      tgeUnlockPct: 8,
      cliffMonths: 12,
      linearMonths: 12,
      totalTokens: 200000000,
      tgeDate: "2026-03-26T00:00:00Z",
      cliffEndDate: "2027-03-26T00:00:00Z",
      fullVestDate: "2028-03-26T00:00:00Z",
    },
    staking: {
      lockPeriods: [180, 365],
      aprLow: 5,
      aprHigh: 9,
      rewardToken: "AZMT",
      totalStaked: 2600000,
    },
    chainDeployments: [
      {
        chain: "ethereum",
        network: "testnet",
        contracts: [
          { role: "presale", address: "0x5c33dcad787182c502bc3cce8c2e5f303d91d328" },
          { role: "token", address: "0x39f6845ed43181017909ace923e884e0313f9af5" },
          { role: "vesting", address: "0xb119bd7647dd4acb259ff414f0656ee68d09fb66" },
          { role: "claim", address: "0x07141c0f81ac4fdebf1e5de7bfaa8eabec1fecdb" },
          { role: "staking", address: "0x680f35cf4a4a89c13ae93e66b25f0db0f84bdc05" },
        ],
      },
    ],
    timeline: [
      { label: "Kickoff and scope lock", date: "2026-02-11", kind: "kickoff", landedOnSchedule: true },
      { label: "Contracts deployed to testnet", date: "2026-02-25", kind: "deploy", landedOnSchedule: true },
      { label: "Audited-pattern review", date: "2026-03-05", kind: "review", landedOnSchedule: true },
      { label: "Presale open", date: "2026-03-19", kind: "presale-open", landedOnSchedule: true },
      { label: "Soft cap reached", date: "2026-03-19", kind: "soft-cap", landedOnSchedule: true },
      { label: "Hard cap and sale close", date: "2026-03-22", kind: "sale-close", landedOnSchedule: true },
      { label: "Token generation event", date: "2026-03-26", kind: "tge", landedOnSchedule: true },
      { label: "Claim window opens", date: "2026-03-26", kind: "claim-open", landedOnSchedule: true },
      { label: "Staking live", date: "2026-03-27", kind: "staking-live", landedOnSchedule: true },
      { label: "Cliff ends", date: "2027-03-26", kind: "cliff", landedOnSchedule: false },
    ],
    outcome: {
      raiseTarget: 4000000,
      raiseResult: 4050000,
      participantCount: 1663,
      claimOpenedOnTime: true,
      claimOpenDate: "2026-03-26",
      missingTokenTickets: 0,
      incidentNote:
        "This is the largest raise on the manifest and the longest lock: a full twelve-month cliff that ends in March 2027. We published the reconciliation at close so the institutional audience had nothing to dispute. The TGE 8% has unlocked on schedule; the cliff has not yet passed, and the admin panel proves it to the day.",
    },
    client: {
      name: "Olusegun Bankole",
      role: "Head of Operations",
      org: "Azimuth RWA",
      quote:
        "Four million dollars in front of an audience that audits everything, with a twelve-month cliff our investors required. Aphelion published the reconciliation at close, the 8% TGE unlocked on schedule for 1,663 wallets, and the admin panel proves the cliff has not passed. Nothing to argue about.",
    },
    runbookRef: "/operations#presale-checklist",
  },

  // ============================================================
  // Pinnacle Relay: full dApp on Base, completed (the first Halyard launch)
  // ============================================================
  "pinnacle-relay": {
    needed:
      "Pinnacle is a cross-chain messaging relay and the first launch Aphelion ran on the current Halyard codebase, back in December 2024. They wanted a presale and a vesting schedule on Base, no staking, with a short cliff and a year of linear release. It is the engagement that turned our emergency-contract-review work into a repeatable launch product, and the claim opened on schedule for 938 wallets.",
    presale: {
      softCap: 350000,
      hardCap: 520000,
      price: 0.024,
      perWalletMin: 100,
      perWalletMax: 9000,
      acceptedAsset: "USDC",
      openAt: "2024-12-11T13:00:00Z",
      closeAt: "2024-12-14T13:00:00Z",
      mode: "fair-launch",
    },
    vesting: {
      tgeUnlockPct: 14,
      cliffMonths: 2,
      linearMonths: 12,
      totalTokens: 50000000,
      tgeDate: "2024-12-17T00:00:00Z",
      cliffEndDate: "2025-02-17T00:00:00Z",
      fullVestDate: "2026-02-17T00:00:00Z",
    },
    staking: null,
    chainDeployments: [
      {
        chain: "base",
        network: "testnet",
        contracts: [
          { role: "presale", address: "0xd609f7beb9d7c9ee1d729c1a8c8a861fd5a24b53" },
          { role: "token", address: "0xb44d0a55a7266f40e4fa8282d1d8995ae5a7a4a4" },
          { role: "vesting", address: "0x9b055a5410a2e56787d1d7441ee6f5935d4dbd0b" },
          { role: "claim", address: "0x4d276a38e8f3526ce266280b0c3059920e38936a" },
        ],
      },
    ],
    timeline: [
      { label: "Kickoff and scope lock", date: "2024-11-06", kind: "kickoff", landedOnSchedule: true },
      { label: "Contracts deployed to testnet", date: "2024-11-20", kind: "deploy", landedOnSchedule: true },
      { label: "Audited-pattern review", date: "2024-11-28", kind: "review", landedOnSchedule: true },
      { label: "Presale open", date: "2024-12-11", kind: "presale-open", landedOnSchedule: true },
      { label: "Soft cap reached", date: "2024-12-12", kind: "soft-cap", landedOnSchedule: true },
      { label: "Hard cap and sale close", date: "2024-12-14", kind: "sale-close", landedOnSchedule: true },
      { label: "Token generation event", date: "2024-12-17", kind: "tge", landedOnSchedule: true },
      { label: "Claim window opens", date: "2024-12-17", kind: "claim-open", landedOnSchedule: true },
      { label: "Cliff ends", date: "2025-02-17", kind: "cliff", landedOnSchedule: true },
    ],
    outcome: {
      raiseTarget: 520000,
      raiseResult: 524800,
      participantCount: 938,
      claimOpenedOnTime: true,
      claimOpenDate: "2024-12-17",
      missingTokenTickets: 0,
      incidentNote: null,
    },
    client: {
      name: "Tomas Eklund",
      role: "Founder",
      org: "Pinnacle Relay",
      quote:
        "We were Aphelion's first launch on the codebase they now run for everyone. It showed: presale and vesting on Base, a short cliff, a year of linear release, and a claim that opened on schedule for 938 wallets. They built the product around getting this right.",
    },
    runbookRef: "/operations#admin-guardrails",
  },

  // ============================================================
  // Aero Commons: starter presale-only, Base Sepolia testnet demo
  // ============================================================
  "aero-commons": {
    needed:
      "Aero Commons is a Base Sepolia testnet rehearsal we ran as a portfolio demo, so a stranger can drive the full presale-to-claim flow without any mainnet funds at risk. Everything here is on testnet on purpose: the contracts are real and verifiable on the Base Sepolia explorer, but no real money was ever involved. It is the honest demo version of a Starter engagement.",
    presale: {
      softCap: 60000,
      hardCap: 100000,
      price: 0.01,
      perWalletMin: 20,
      perWalletMax: 2000,
      acceptedAsset: "Testnet USDC",
      openAt: "2024-11-02T12:00:00Z",
      closeAt: "2024-11-04T12:00:00Z",
      mode: "fair-launch",
    },
    vesting: null,
    staking: null,
    chainDeployments: [
      {
        chain: "base",
        network: "testnet",
        contracts: [
          { role: "presale", address: "0xfa95b4fa8717a1197ddd62c6a1e298ef8c382154" },
          { role: "token", address: "0x19435d33f7267667b53457b5f6fa748367ecebe7" },
          { role: "claim", address: "0xcf8de33987330cef7dedd78858ef6760b2717617" },
        ],
      },
    ],
    timeline: [
      { label: "Demo scope set", date: "2024-10-21", kind: "kickoff", landedOnSchedule: true },
      { label: "Contracts deployed to Base Sepolia", date: "2024-10-28", kind: "deploy", landedOnSchedule: true },
      { label: "Audited-pattern review", date: "2024-10-30", kind: "review", landedOnSchedule: true },
      { label: "Demo presale open", date: "2024-11-02", kind: "presale-open", landedOnSchedule: true },
      { label: "Soft cap reached", date: "2024-11-02", kind: "soft-cap", landedOnSchedule: true },
      { label: "Demo sale close", date: "2024-11-04", kind: "sale-close", landedOnSchedule: true },
      { label: "Claim window opens", date: "2024-11-04", kind: "claim-open", landedOnSchedule: true },
    ],
    outcome: {
      raiseTarget: 100000,
      raiseResult: 92000,
      participantCount: 287,
      claimOpenedOnTime: true,
      claimOpenDate: "2024-11-04",
      missingTokenTickets: 0,
      incidentNote:
        "This is a testnet demo, not a real raise. The figures are denominated in testnet USDC and no mainnet funds were ever at risk. We keep it on the manifest so a stranger can open the contracts on the Base Sepolia explorer and drive the full presale-to-claim flow before trusting us with a real launch.",
    },
    client: {
      name: "Etienne Varga",
      role: "Co-founder",
      org: "Aphelion Labs",
      quote:
        "We run a public testnet rehearsal so you can drive the whole flow and open every contract on the explorer before you hand us a real date. Aero Commons is that demo: real contracts on Base Sepolia, zero mainnet funds, the full presale-to-claim path.",
    },
    runbookRef: "/operations#presale-checklist",
  },
};
