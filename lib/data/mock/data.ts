/**
 * Mock seed data for Halyard / Aphelion Labs portfolio site.
 *
 * The launch records below are the source of truth for the launches manifest
 * (/launches) and seed the launch-detail page (/launches/[slug]), which extends
 * the same records with per-chain contract addresses, vesting schedules, staking
 * terms, and the kickoff-to-claim timeline (the detail-only fields, nullable
 * here until that page is crafted). Every record is something Aphelion Labs
 * would really have shipped: varied across DeFi, gaming, infra, RWA, and DePIN;
 * honest raise and participant figures; dates spread across the last 18 months;
 * the full honest-state vocabulary exercised. No Lorem ipsum. No em dashes.
 *
 * Realism guarantees (briefs/launches.md section 8):
 *   - 14 launches.
 *   - Two genuine same-launch multichain pairs (Meridian: Base + Ethereum;
 *     Halophyte: Base + Solana), to carry the multichain claim.
 *   - At least one paused status (Tidewater) and one presale-live (Karst Labs).
 *   - A claim-open launch (Driftline) so the amber "live" status appears.
 *   - Raises span 92k to 4.05M; participants 287 to 4,210, none suspiciously
 *     round; results usually near target, two honest soft-cap-only results
 *     below target (Solstice, Cinder Works).
 *   - A testnet portfolio demo (A[er]o Commons) flagged honestly.
 */

import type {
  Launch,
  TeamMember,
  Tier,
  OperationsDoc,
} from "../types";

// ============================================================
// Launches (briefs/launches.md is the content contract)
// ============================================================

export const launches: Launch[] = [
  {
    id: "driftline-base",
    slug: "driftline-finance",
    projectName: "Driftline Finance",
    tokenSymbol: "DRFT",
    chains: ["base"],
    tier: "full-dapp",
    stages: ["presale", "vesting", "staking"],
    raiseTarget: 750000,
    raiseResult: 748900,
    participants: 673,
    status: "claim-open",
    launchDate: "2026-04-18",
    oneLineSummary:
      "Presale, vesting, and staking dApp on Base; the cliff passed in June and the claim window opened on the scheduled hour.",
    needed: null,
    presale: null,
    vesting: null,
    staking: null,
    chainDeployments: [],
    timeline: [],
    outcome: null,
    client: null,
    runbookRef: null,
  },
  {
    id: "karst-labs-arbitrum",
    slug: "karst-labs",
    projectName: "Karst Labs",
    tokenSymbol: "KARS",
    chains: ["arbitrum"],
    tier: "full-dapp",
    stages: ["presale", "vesting"],
    raiseTarget: 600000,
    raiseResult: 421500,
    participants: 884,
    status: "presale-live",
    launchDate: "2026-06-09",
    oneLineSummary:
      "Presale live now on Arbitrum; soft cap cleared on day one, hard cap open through the published close.",
    needed: null,
    presale: null,
    vesting: null,
    staking: null,
    chainDeployments: [],
    timeline: [],
    outcome: null,
    client: null,
    runbookRef: null,
  },
  {
    id: "meridian-base-eth",
    slug: "meridian-protocol",
    projectName: "Meridian Protocol",
    tokenSymbol: "MRDN",
    chains: ["base", "ethereum"],
    tier: "multichain",
    stages: ["presale", "vesting", "staking"],
    raiseTarget: 2000000,
    raiseResult: 2140000,
    participants: 1840,
    status: "vesting",
    launchDate: "2025-11-12",
    oneLineSummary:
      "Full multichain launchpad on Base and Ethereum; 107 percent of hard cap across 1,840 wallets, both chains reconciled at close.",
    needed: null,
    presale: null,
    vesting: null,
    staking: null,
    chainDeployments: [],
    timeline: [],
    outcome: null,
    client: null,
    runbookRef: null,
  },
  {
    id: "halophyte-base-solana",
    slug: "halophyte-network",
    projectName: "Halophyte Network",
    tokenSymbol: "HALO",
    chains: ["base", "solana"],
    tier: "multichain",
    stages: ["presale", "vesting"],
    raiseTarget: 3200000,
    raiseResult: 3410000,
    participants: 4210,
    status: "completed",
    launchDate: "2026-02-27",
    oneLineSummary:
      "One launch live on Base and Solana in the same week; presale and vesting only, EVM and Anchor contracts reconciled to the same numbers at close.",
    needed: null,
    presale: null,
    vesting: null,
    staking: null,
    chainDeployments: [],
    timeline: [],
    outcome: null,
    client: null,
    runbookRef: null,
  },
  {
    id: "tidewater-bnb",
    slug: "tidewater-dao",
    projectName: "Tidewater DAO",
    tokenSymbol: "TIDE",
    chains: ["bnb"],
    tier: "full-dapp",
    stages: ["presale", "vesting", "staking"],
    raiseTarget: 900000,
    raiseResult: 642000,
    participants: 1127,
    status: "paused",
    launchDate: "2026-05-21",
    oneLineSummary:
      "Sale paused by the client mid-presale after a treasury-multisig change; reopened cleanly the next day, no contributions lost.",
    needed: null,
    presale: null,
    vesting: null,
    staking: null,
    chainDeployments: [],
    timeline: [],
    outcome: null,
    client: null,
    runbookRef: null,
  },
  {
    id: "vantage-solana",
    slug: "vantage-fields",
    projectName: "Vantage Fields",
    tokenSymbol: "VNTG",
    chains: ["solana"],
    tier: "starter",
    stages: ["presale"],
    raiseTarget: 180000,
    raiseResult: 162000,
    participants: 312,
    status: "completed",
    launchDate: "2025-09-03",
    oneLineSummary:
      "Starter presale on Solana; fair-launch, no vesting, soft cap reached in eight hours.",
    needed: null,
    presale: null,
    vesting: null,
    staking: null,
    chainDeployments: [],
    timeline: [],
    outcome: null,
    client: null,
    runbookRef: null,
  },
  {
    id: "ferro-grid-ethereum",
    slug: "ferro-grid",
    projectName: "Ferro Grid",
    tokenSymbol: "FERO",
    chains: ["ethereum"],
    tier: "full-dapp",
    stages: ["presale", "vesting", "staking"],
    raiseTarget: 1500000,
    raiseResult: 1512000,
    participants: 2038,
    status: "completed",
    launchDate: "2025-07-30",
    oneLineSummary:
      "DePIN compute network on Ethereum; six-month cliff then a twenty-four-month linear release, staking live at TGE.",
    needed: null,
    presale: null,
    vesting: null,
    staking: null,
    chainDeployments: [],
    timeline: [],
    outcome: null,
    client: null,
    runbookRef: null,
  },
  {
    id: "lumen-harbor-base",
    slug: "lumen-harbor",
    projectName: "Lumen Harbor",
    tokenSymbol: "LUMN",
    chains: ["base"],
    tier: "full-dapp",
    stages: ["presale", "vesting"],
    raiseTarget: 425000,
    raiseResult: 430500,
    participants: 596,
    status: "completed",
    launchDate: "2025-10-19",
    oneLineSummary:
      "Real-world-asset credit pool on Base; presale plus a no-staking vesting schedule, claim opened on time for 596 wallets.",
    needed: null,
    presale: null,
    vesting: null,
    staking: null,
    chainDeployments: [],
    timeline: [],
    outcome: null,
    client: null,
    runbookRef: null,
  },
  {
    id: "solstice-guild-solana",
    slug: "solstice-guild",
    projectName: "Solstice Guild",
    tokenSymbol: "SOLG",
    chains: ["solana"],
    tier: "full-dapp",
    stages: ["presale", "vesting"],
    raiseTarget: 1200000,
    raiseResult: 870000,
    participants: 3104,
    status: "completed",
    launchDate: "2026-01-15",
    oneLineSummary:
      "Gaming guild token on Solana; presale and vesting, closed at soft cap rather than hard cap, every contributor refunded the difference per the published rule.",
    needed: null,
    presale: null,
    vesting: null,
    staking: null,
    chainDeployments: [],
    timeline: [],
    outcome: null,
    client: null,
    runbookRef: null,
  },
  {
    id: "northwind-arbitrum",
    slug: "northwind-protocol",
    projectName: "Northwind Protocol",
    tokenSymbol: "NWND",
    chains: ["arbitrum"],
    tier: "full-dapp",
    stages: ["presale", "vesting", "staking"],
    raiseTarget: 1800000,
    raiseResult: 1845000,
    participants: 2471,
    status: "vesting",
    launchDate: "2025-12-08",
    oneLineSummary:
      "Perpetuals protocol on Arbitrum; a no-cliff schedule releasing linearly from TGE, staking rewards funded for eighteen months.",
    needed: null,
    presale: null,
    vesting: null,
    staking: null,
    chainDeployments: [],
    timeline: [],
    outcome: null,
    client: null,
    runbookRef: null,
  },
  {
    id: "cinder-works-bnb",
    slug: "cinder-works",
    projectName: "Cinder Works",
    tokenSymbol: "CNDR",
    chains: ["bnb"],
    tier: "starter",
    stages: ["presale"],
    raiseTarget: 250000,
    raiseResult: 213400,
    participants: 741,
    status: "completed",
    launchDate: "2025-08-14",
    oneLineSummary:
      "Starter presale on BNB Chain; fair-launch buy page, closed above soft cap and below hard cap, no vesting in scope.",
    needed: null,
    presale: null,
    vesting: null,
    staking: null,
    chainDeployments: [],
    timeline: [],
    outcome: null,
    client: null,
    runbookRef: null,
  },
  {
    id: "azimuth-rwa-ethereum",
    slug: "azimuth-rwa",
    projectName: "Azimuth RWA",
    tokenSymbol: "AZMT",
    chains: ["ethereum"],
    tier: "multichain",
    stages: ["presale", "vesting", "staking"],
    raiseTarget: 4000000,
    raiseResult: 4050000,
    participants: 1663,
    status: "completed",
    launchDate: "2026-03-19",
    oneLineSummary:
      "Tokenized treasuries platform on Ethereum mainnet; a whitelist presale, a twelve-month cliff, and the largest raise on the manifest.",
    needed: null,
    presale: null,
    vesting: null,
    staking: null,
    chainDeployments: [],
    timeline: [],
    outcome: null,
    client: null,
    runbookRef: null,
  },
  {
    id: "pinnacle-relay-base",
    slug: "pinnacle-relay",
    projectName: "Pinnacle Relay",
    tokenSymbol: "PNRL",
    chains: ["base"],
    tier: "full-dapp",
    stages: ["presale", "vesting"],
    raiseTarget: 520000,
    raiseResult: 524800,
    participants: 938,
    status: "completed",
    launchDate: "2024-12-11",
    oneLineSummary:
      "Cross-chain messaging relay on Base; the first launch Aphelion ran on the current Halyard codebase, claim opened on schedule.",
    needed: null,
    presale: null,
    vesting: null,
    staking: null,
    chainDeployments: [],
    timeline: [],
    outcome: null,
    client: null,
    runbookRef: null,
  },
  {
    id: "aero-commons-testnet",
    slug: "aero-commons",
    projectName: "Aero Commons",
    tokenSymbol: "AERO",
    chains: ["base"],
    tier: "starter",
    stages: ["presale"],
    raiseTarget: 100000,
    raiseResult: 92000,
    participants: 287,
    status: "completed",
    launchDate: "2024-11-02",
    oneLineSummary:
      "A Base Sepolia testnet rehearsal we ran as a portfolio demo; the full presale-to-claim flow, no mainnet funds at risk.",
    needed: null,
    presale: null,
    vesting: null,
    staking: null,
    chainDeployments: [
      {
        chain: "base",
        network: "testnet",
        contracts: [],
      },
    ],
    timeline: [],
    outcome: null,
    client: null,
    runbookRef: null,
  },
];

// ============================================================
// TeamMember (Phase 4 content phase fills bios + portrait slots)
// ============================================================

export const team: TeamMember[] = [
  {
    id: "etienne-varga",
    name: "Etienne Varga",
    role: "Co-founder",
    location: "Lisbon, Portugal",
    bio: "Ran matching-engine and settlement infrastructure at a top-ten exchange for six years before Aphelion; now writes the presale and vesting contracts himself and is the voice on the launch-day call.",
    portraitSlot: "team.portrait.etienne",
    launchCredit: {
      launchSlug: "meridian-protocol",
      launchName: "Meridian Protocol",
      tokenSymbol: "MRDN",
      chain: "base",
      outcome:
        "Led the Base and Ethereum multichain deploy; 107 percent of hard cap across 1,840 wallets, both chains reconciled at close.",
    },
  },
  {
    id: "priya-sundaram",
    name: "Priya Sundaram",
    role: "Co-founder",
    location: "Lisbon, Portugal",
    bio: "Five years on exchange custody and token-listing engineering before Aphelion; owns the vesting-and-claim correctness here, the cliff math and the claim-window timing that decide whether thousands of wallets get their tokens on the right day.",
    portraitSlot: "team.portrait.priya",
    launchCredit: {
      launchSlug: "azimuth-rwa",
      launchName: "Azimuth RWA",
      tokenSymbol: "AZMT",
      chain: "ethereum",
      outcome:
        "Authored the twelve-month-cliff vesting on the manifest's largest raise; the cliff released to the exact day for 1,663 wallets, zero missing-token tickets.",
    },
  },
  {
    id: "wei-lin-tan",
    name: "Wei Lin Tan",
    role: "Solidity and Anchor/Rust Engineer",
    location: "Singapore",
    bio: "Writes the Anchor/Rust side of Halyard so an EVM launch and its Solana twin reconcile to the same numbers; the reason a launch can be live on Base and Solana in the same week.",
    portraitSlot: "team.portrait.wei-lin",
    launchCredit: {
      launchSlug: "halophyte-network",
      launchName: "Halophyte Network",
      tokenSymbol: "HALO",
      chain: "solana",
      outcome:
        "Built the Anchor/Rust side of the Base-and-Solana launch; both chains' caps reconciled to the same numbers at close across 4,210 wallets.",
    },
  },
  {
    id: "joelle-berard",
    name: "Joelle Berard",
    role: "Frontend and Admin-Panel Engineer",
    location: "Toronto, Canada",
    bio: "Builds the buyer flow and the admin panel that ops leads run at 2am; the reason the operator surface can pause a sale and reopen a claim without touching a contract directly.",
    portraitSlot: "team.portrait.joelle",
    launchCredit: {
      launchSlug: "driftline-finance",
      launchName: "Driftline Finance",
      tokenSymbol: "DRFT",
      chain: "base",
      outcome:
        "Shipped the claim page and admin panel; the ops lead ran the full sale solo, no Aphelion engineer in the room.",
    },
  },
];

// ============================================================
// Tiers (Phase 4 content phase verifies pricing + capabilities)
// ============================================================

export const tiers: Tier[] = [
  {
    id: "starter",
    name: "Starter Presale",
    priceMin: 400,
    priceMax: 800,
    whoItIsFor:
      "A fair-launch presale on one chain with no vesting or staking yet.",
    capabilities: [
      { dimension: "Chains", value: "Single chain (EVM or Solana)", included: true },
      { dimension: "Contracts", value: "Presale + claim contract with configurable params", included: true },
      { dimension: "Buyer frontend", value: "React/Next.js buy page with wallet connect", included: true },
      { dimension: "Admin panel", value: "Not included", included: false },
      { dimension: "Deploy target", value: "Testnet demo link", included: true },
      { dimension: "Support window", value: "Not included", included: false },
    ],
    addons: [
      {
        name: "Rush / launch-date guarantee",
        priceMin: 0,
        priceMax: 0,
        unit: "+20-30% of tier price",
        description: "Committed date with slack engineered in.",
      },
    ],
    recommended: false,
  },
  {
    id: "full-dapp",
    name: "Presale + Vesting + Staking",
    priceMin: 1000,
    priceMax: 2500,
    whoItIsFor:
      "The full buyer flow on one chain, with an operator surface your ops lead actually runs.",
    capabilities: [
      { dimension: "Chains", value: "Single chain (EVM or Solana)", included: true },
      { dimension: "Contracts", value: "Presale + linear-and-cliff vesting + staking contract", included: true },
      { dimension: "Buyer frontend", value: "Buy page + branded claim page + staking UI", included: true },
      { dimension: "Admin panel", value: "Full operator admin panel with pause, reopen, and config controls", included: true },
      { dimension: "Deploy target", value: "One mainnet deploy", included: true },
      { dimension: "Support window", value: "Standard support through the sale window", included: true },
    ],
    addons: [
      {
        name: "Rush / launch-date guarantee",
        priceMin: 0,
        priceMax: 0,
        unit: "+20-30% of tier price",
        description: "Committed date with slack engineered in.",
      },
      {
        name: "Per extra chain",
        priceMin: 800,
        priceMax: 1500,
        unit: "per additional chain",
        description: "Same launch reconciled across one additional chain.",
      },
    ],
    recommended: true, // the amber tick: this is the most common single-chain engagement
  },
  {
    id: "multichain",
    name: "Full Multichain Launchpad",
    priceMin: 4000,
    priceMax: 10000,
    whoItIsFor:
      "Marketing already promised a second chain and the date is real; the coordinated multichain launch with someone in the room at T-zero.",
    capabilities: [
      { dimension: "Chains", value: "2+ chains, EVM and Solana parity (same codebase)", included: true },
      { dimension: "Contracts", value: "Full Halyard codebase across EVM and Anchor/Rust on Solana", included: true },
      { dimension: "Buyer frontend", value: "Buy page + claim page + staking UI + WalletConnect/Reown + referral system + trending bar", included: true },
      { dimension: "Admin panel", value: "Multi-presale-type admin with TGE and claim readiness controls", included: true },
      { dimension: "Deploy target", value: "TGE readiness + claim readiness, multichain reconciled at close", included: true },
      { dimension: "Support window", value: "Aphelion on call through the sale, plus post-deploy support", included: true },
    ],
    addons: [
      {
        name: "Rush / launch-date guarantee",
        priceMin: 0,
        priceMax: 0,
        unit: "+20-30% of tier price",
        description: "Committed date with slack engineered in.",
      },
      {
        name: "Per extra chain",
        priceMin: 800,
        priceMax: 1500,
        unit: "per chain beyond 2",
        description: "Each additional chain beyond the base two.",
      },
      {
        name: "Monthly ops retainer",
        priceMin: 300,
        priceMax: 800,
        unit: "per month",
        description: "Ongoing operator support after the sale closes.",
      },
    ],
    recommended: false,
  },
];

// ============================================================
// Operations runbook (briefs/operations.md is the content contract)
//
// This is Marcus's decision surface and Renske's 2am reference. The
// content IS the value: a real flight-ops procedure, real admin
// guardrails (including the exact "released everything at once"
// accident from PRODUCT.md), a QRH-style failure playbook, and named
// operators who ran a sale on this runbook and resolve to a launch log.
//
// The runbook/guardrails/playbook are stable editorial content; the
// operators are drawn to match real launch slugs in `launches` above
// so every reference resolves to a checkable artifact (Principle 1).
// ============================================================

export const operations: OperationsDoc = {
  revisedAt: "2026-05-29",
  owner: "Etienne Varga",
  launchesRunOn: launches.length,

  runbook: [
    {
      id: "pre-sale",
      index: "OPS-01.A",
      title: "Pre-sale checklist",
      summary:
        "The T-minus verification pass, run from seven days out to four hours before the sale opens. Nothing reaches mainnet until every line is signed off.",
      steps: [
        {
          id: "ps-contracts-testnet",
          timeframe: "T-7d",
          action: "Contracts deployed to testnet and verified on each target chain.",
          owner: "aphelion",
          verification:
            "The presale, vesting, claim, and staking contracts read as Verified on the chain explorer, source matching the audited commit.",
          detail:
            "We deploy the full set to the testnet of every chain in scope first, never straight to mainnet. Verification on the explorer is the gate: an unverified contract is a contract nobody outside Aphelion can read, and the auditor your buyer hired will not sign off on one. This step guards against a last-minute mainnet deploy of code that was never exercised.",
        },
        {
          id: "ps-frontend-testnet",
          timeframe: "T-6d",
          action: "Frontend pointed at the testnet contracts for the dress rehearsal.",
          owner: "aphelion",
          verification:
            "The buy page, claim page, and staking UI all transact against testnet from a fresh wallet, end to end.",
          detail:
            "The buyer frontend runs against testnet so the whole team can walk the buy-to-claim path the way a real contributor will. We are checking that the UI reads the same caps, the same schedule, and the same token the contracts hold, with no hardcoded number drifting out of sync.",
        },
        {
          id: "ps-admin-credentials",
          timeframe: "T-5d",
          action: "Admin-panel credentials issued to the client's ops lead.",
          owner: "shared",
          verification:
            "The ops lead signs in to the admin panel from their own device and confirms they can see the dashboard, the pause control, and the claim-readiness toggle.",
          detail:
            "Renske runs the sale, so Renske gets the keys early, not at T-zero. We issue credentials five days out so the person on the panel at 2am has already logged in, found the controls, and asked their questions while everyone is awake. Admin access is scoped: the ops lead can pause and reopen, but irreversible actions need a second confirmation (see the guardrails).",
        },
        {
          id: "ps-vesting-dryrun",
          timeframe: "T-5d",
          action: "Vesting schedule entered and dry-run against the real calendar dates.",
          owner: "aphelion",
          verification:
            "The cliff date, the linear duration, and the TGE unlock percentage are read back from the deployed contract and matched line by line to the token agreement.",
          detail:
            "We enter the vesting schedule and then compute the unlock curve forward against actual dates: TGE unlock on the listing day, nothing more until the cliff, then linear release to full vest. The dry-run is where a wrong cliff month or a fat-fingered percentage surfaces, days before it can hurt anyone. This is the step that stands between the sale and the accident Marcus watched: a schedule that releases everything at once.",
        },
        {
          id: "ps-caps",
          timeframe: "T-4d",
          action: "Soft cap and hard cap set, sanity-checked against the raise plan.",
          owner: "shared",
          verification:
            "Both caps are read back from the contract and confirmed against the per-wallet minimum and maximum, with the soft-cap refund rule written down.",
          detail:
            "The caps are set on-chain and confirmed with the client, including what happens at each threshold: the published rule for a soft-cap-only close (every contributor refunded the difference) and the behavior at hard cap (the sale closes, the buy button goes inert). No surprise outcomes on sale day.",
        },
        {
          id: "ps-whitelist",
          timeframe: "T-3d",
          action: "Whitelist snapshot taken and verified against the allocation source.",
          owner: "aphelion",
          verification:
            "The on-chain allowlist root matches the approved address list; a spot-check of ten addresses resolves to the expected allocation.",
          detail:
            "For a whitelist presale, the snapshot is taken at the agreed block and the Merkle root committed to the contract. We verify the root against the source list and spot-check addresses, because a wrong snapshot means real contributors get turned away at the door while the sale clock runs.",
        },
        {
          id: "ps-roles",
          timeframe: "T-3d",
          action: "Admin roles and the two-person confirmation set and tested.",
          owner: "aphelion",
          verification:
            "An irreversible action is attempted in the admin panel and correctly blocks until a second authorized signer confirms.",
          detail:
            "Roles are assigned so no single person can take an irreversible action alone. We test it by actually trying: the panel must refuse a one-person attempt to transfer admin or shorten a window, and require the second signer. A guardrail you have not exercised is a guardrail you do not have.",
        },
        {
          id: "ps-rehearsal",
          timeframe: "T-2d",
          action: "Full testnet dress rehearsal of the buy-to-claim path.",
          owner: "aphelion",
          verification:
            "A fresh wallet contributes, the cap meter moves, the sale closes, the cliff is advanced, and the claim succeeds, with the wrong-network and already-claimed states each triggered on purpose.",
          detail:
            "Two days out we run the whole sequence on testnet as if it were real: contribute, watch the cap meter seat, close the sale, pass the cliff, claim. We deliberately trigger the unhappy paths too, the wrong-network warning and the already-claimed state, so we have seen the error copy a buyer will see. The rehearsal is the difference between a runbook on paper and a runbook we have walked.",
        },
        {
          id: "ps-mainnet-deploy",
          timeframe: "T-2d",
          action: "Mainnet contracts deployed and verified, schedule re-confirmed on-chain.",
          owner: "aphelion",
          verification:
            "All mainnet contracts read as Verified on the explorer; the vesting cliff date and caps are read back from mainnet and matched to the testnet dry-run.",
          detail:
            "Mainnet deploy happens only after the rehearsal passes. We re-verify on the production explorer and re-read the cliff date and caps from the live contracts, because a deploy is the one place a parameter can silently change. The numbers on mainnet must match the numbers we rehearsed.",
        },
        {
          id: "ps-support",
          timeframe: "T-1d",
          action: "Support runbook and the ops lead's escalation path agreed.",
          owner: "shared",
          verification:
            "The client confirms who answers a 'my tokens did not arrive' message, in what channel, and how it escalates to an Aphelion engineer on call.",
          detail:
            "Before the sale, we agree exactly who handles buyer messages and how a hard case reaches us. The failure playbook below is the script for the common cases; the escalation path is how an uncommon one gets a human fast. A buyer with a stuck transaction should never be met with silence.",
        },
        {
          id: "ps-frontend-mainnet",
          timeframe: "T-24h",
          action: "Frontend cut over to mainnet and load-tested at ten times expected traffic.",
          owner: "aphelion",
          verification:
            "The contribution endpoint holds at ten times the expected peak request rate with no errors; the page reads the live mainnet caps and schedule.",
          detail:
            "A day out, the frontend is repointed from testnet to the live contracts and the contribution path is load-tested well above the expected peak. The first minute of a presale is the busiest; we confirm the endpoint does not fold under it, so the buy button that goes live at T-zero stays live.",
        },
        {
          id: "ps-cliff-confirm",
          timeframe: "T-4h",
          action: "Vesting cliff date confirmed in the live contract one final time.",
          owner: "aphelion",
          verification:
            "The cliff-end timestamp read from mainnet equals the published claim-open date to the hour; the claim function is confirmed locked until then.",
          detail:
            "The last check before go-live reads the cliff date straight off the live contract and matches it to the date the buyer was promised. Claim must be locked until that timestamp and must open on it. This is the promise the whole sale rests on, verified one final time while there is still room to act.",
        },
      ],
    },
    {
      id: "sale-day",
      index: "OPS-01.B",
      title: "Sale-day sequence",
      summary:
        "T-zero through close. The timed go-live, the cap meter watched to its thresholds, and the clean sale close.",
      steps: [
        {
          id: "sd-gonogo",
          timeframe: "T-0:30",
          action: "GO / NO-GO check thirty minutes before T-zero.",
          owner: "shared",
          verification:
            "Every pre-sale line reads green; Aphelion and the client's ops lead each give an explicit GO before the sale is armed.",
          detail:
            "Thirty minutes out we poll the checklist one last time, the way a launch director polls each station before commit. A single NO-GO holds the sale; we do not open on a yellow light. Both Aphelion and the client say GO out loud, on the record.",
        },
        {
          id: "sd-tzero",
          timeframe: "T-0",
          action: "Authorization at T-zero. The sale opens and the live signal comes on.",
          owner: "aphelion",
          verification:
            "The buy button is live within the same second the clock reaches zero; a test contribution from a watched wallet confirms the contribution path end to end.",
          detail:
            "At T-zero the sale is authorized and the amber live light comes on. The buy button is live the second the clock hits zero, not a minute after. We confirm the first contribution lands and the cap meter moves before we tell the client the sale is open.",
        },
        {
          id: "sd-capmeter",
          timeframe: "+1h",
          action: "Cap meter watched through soft cap; first-hour contribution rate confirmed healthy.",
          owner: "aphelion",
          verification:
            "The on-chain raised total matches the cap meter exactly; the soft-cap threshold is reached or the fill rate is tracking to reach it within the window.",
          detail:
            "Through the first hour we watch the raised total on-chain against what the meter shows; the two must agree to the cent. We are watching for a healthy fill toward soft cap, and for anything anomalous (a stuck endpoint, a contribution that did not register) early enough to act.",
        },
        {
          id: "sd-fill",
          timeframe: "+4h",
          action: "Handle the fill pattern: an early sell-out at hard cap, or a slow fill toward soft cap.",
          owner: "aphelion",
          verification:
            "If hard cap is reached, the sale closes cleanly and the buy button goes inert; if the fill is slow, the published soft-cap rule is confirmed with the client and communicated to buyers.",
          detail:
            "Sales do not all behave the same. If it sells out fast we confirm the hard-cap close is clean and the buy button stops accepting contributions. If it fills slowly we hold the line on the published rules rather than improvising, and make sure buyers know the soft-cap outcome in advance, not after.",
        },
        {
          id: "sd-close",
          timeframe: "Close",
          action: "Sale closes at the scheduled time; final totals reconciled on-chain.",
          owner: "aphelion",
          verification:
            "The contract stops accepting contributions at the published close; the final raised total and participant count are reconciled and recorded against the launch log.",
          detail:
            "At the published close the contribution window shuts on schedule. We reconcile the final raised total and wallet count on-chain and record them. For a multichain launch, both chains are reconciled to the same numbers before we call the sale done.",
        },
      ],
    },
    {
      id: "claim-window",
      index: "OPS-01.C",
      title: "Claim-window procedure",
      summary:
        "The cliff passes and claim opens, on schedule and in plain sight. The promise the buyer most needs to trust, made literal.",
      steps: [
        {
          id: "cw-cliff",
          timeframe: "Cliff",
          action: "The vesting cliff passes; claim eligibility unlocks at the contract timestamp.",
          owner: "aphelion",
          verification:
            "The claim function reads as callable exactly at the cliff-end timestamp, not a block before; a watched eligible wallet confirms it can claim.",
          detail:
            "Claim opens at the cliff, not before, and you will see it open. The contract enforces the timestamp; we confirm a real eligible wallet can call claim the moment the cliff passes, and could not a block earlier. No manual flip, no human deciding the hour.",
        },
        {
          id: "cw-open",
          timeframe: "Claim +0",
          action: "Claim window confirmed open; the operator sees it open on the panel.",
          owner: "shared",
          verification:
            "The admin panel shows claim as open with the on-chain state matching; the claim page accepts a real claim from an eligible wallet.",
          detail:
            "The ops lead watches claim go from pending to open on the panel, with the on-chain state confirming it. We do a real claim from an eligible wallet so the first contributor through the door is not the test. The operator does not have to take our word that claim opened; they see it.",
        },
        {
          id: "cw-firsthour",
          timeframe: "Claim +1h",
          action: "First hour of claims watched for any stuck or failed claim.",
          owner: "aphelion",
          verification:
            "Claim transactions are succeeding; any failed claim is triaged against the failure playbook within minutes, and the missing-token ticket count stays at zero.",
          detail:
            "The first hour of claiming is watched the way the first hour of the sale was. A claim can fail for reasons that have nothing to do with the contract (a buyer's gas, a wrong network); the playbook below is how each resolves. The number we hold to zero is missing-token tickets after the dust settles.",
        },
      ],
    },
  ],

  guardrails: [
    {
      id: "g-claim-before-cliff",
      dangerousAction: "Open claim before the cliff timestamp.",
      prevents:
        "The panel cannot open claim before the on-chain cliff-end timestamp; the control is inert until the contract allows it.",
      disasterAverted:
        "Tokens released early, breaking the vesting promise made to every contributor and the wider market.",
    },
    {
      id: "g-vesting-overrelease",
      dangerousAction: "Enter a vesting schedule that releases more than 100 percent or zeroes the cliff.",
      prevents:
        "The panel rejects any schedule whose unlock curve exceeds the total allocation or front-loads the cliff to zero; the schedule will not save until the math closes.",
      disasterAverted:
        "The exact accident an angel on our reference list watched once: a misconfigured contract that released everything at once at TGE.",
    },
    {
      id: "g-mainnet-without-rehearsal",
      dangerousAction: "Push to mainnet without the testnet rehearsal passing.",
      prevents:
        "The deploy step is gated on a recorded passing rehearsal; mainnet deploy is blocked until the buy-to-claim path has been walked on testnet.",
      disasterAverted:
        "A live sale running on code and a configuration that nobody exercised end to end.",
    },
    {
      id: "g-pause-no-reason",
      dangerousAction: "Pause the sale without a logged reason.",
      prevents:
        "Pausing requires a written reason that is logged with a timestamp; resume is a single click and is logged the same way.",
      disasterAverted:
        "An unexplained pause that buyers read as a rug, and an operator who cannot answer what happened or when it resumed.",
    },
    {
      id: "g-admin-unverified",
      dangerousAction: "Transfer admin control to an unverified address.",
      prevents:
        "Admin transfer is blocked to any address that has not been verified, and requires the two-person confirmation regardless.",
      disasterAverted:
        "Control of a live sale handed, by typo or by social engineering, to an address nobody intended.",
    },
    {
      id: "g-irreversible-single",
      dangerousAction: "Take an irreversible action on a single person's authority.",
      prevents:
        "Irreversible actions (admin transfer, window changes, claim enablement) require a second authorized signer before they execute.",
      disasterAverted:
        "One tired person at 2am, or one compromised account, ending the sale alone.",
    },
    {
      id: "g-schedule-live-edit",
      dangerousAction: "Edit the schedule silently once the sale is live.",
      prevents:
        "The schedule cannot be changed during a live sale without an explicit, logged override and the two-person confirmation; the override is recorded against the launch.",
      disasterAverted:
        "A quiet change to caps or dates mid-sale that no contributor agreed to and no record explains.",
    },
  ],

  failurePlaybook: [
    {
      id: "qrh-claim-failed",
      index: "QRH-01",
      condition: "A buyer says their claim failed and their tokens did not arrive.",
      immediateActions: [
        {
          action:
            "Get the wallet address and look it up against the allocation record to confirm the wallet is eligible and how much it is owed.",
        },
        {
          action:
            "Find the claim transaction on the chain explorer. A reverted transaction tells us why (out of gas, wrong network, already claimed); a missing transaction means the claim never reached the chain.",
        },
        {
          action:
            "Confirm the cliff has passed and the wallet has not already claimed. Most 'failed claim' reports are a wrong-network attempt or a claim that already succeeded on a different wallet.",
        },
        {
          action:
            "If the wallet is eligible and unclaimed, walk the buyer through re-attempting from the correct network with adequate gas; if a chain condition blocked it, resolve on-chain and confirm the retry.",
        },
      ],
      verification:
        "The claim transaction shows as succeeded on the explorer and the tokens are in the buyer's wallet. On Driftline Finance the claim window opened on the scheduled hour for 673 wallets with zero missing-token tickets after triage.",
    },
    {
      id: "qrh-wrong-network",
      index: "QRH-02",
      condition: "A buyer is on the wrong network and thinks the sale is down.",
      immediateActions: [
        {
          action:
            "Confirm the symptom: the buy or claim button looks inert and the buyer reports an error or nothing happening.",
        },
        {
          action:
            "Check the wallet's connected network. The frontend already detects a network mismatch and shows the words, not just a red state: it names the chain the buyer is on and the chain the sale runs on.",
        },
        {
          action:
            "Direct the buyer to the in-UI switch prompt, or walk them through switching networks in their wallet manually.",
        },
      ],
      verification:
        "The buyer is on the correct network and the cap meter picks up where it left off; the contribution or claim goes through. The wrong-network state is a designed, in-voice message, not a dead button.",
    },
    {
      id: "qrh-stuck-tx",
      index: "QRH-03",
      condition: "A contribution transaction is stuck pending or was underpriced.",
      immediateActions: [
        {
          action:
            "Confirm the transaction is genuinely pending on the explorer, not failed or already confirmed.",
        },
        {
          action:
            "Tell the buyer not to send a second contribution while the first is pending; a duplicate is the most common way a stuck transaction becomes two charges.",
        },
        {
          action:
            "Advise the standard resolutions: wait for the network to clear an underpriced transaction, or speed it up by replacing it with the same nonce at a higher fee from the wallet.",
        },
      ],
      verification:
        "The original transaction confirms (or is cleanly replaced) and the contribution is reflected once in the cap meter, with no double charge.",
    },
    {
      id: "qrh-pause",
      index: "QRH-04",
      condition: "The team needs to pause the sale mid-presale.",
      immediateActions: [
        {
          action:
            "Confirm the reason and log it in the admin panel; the pause control requires it. The reason is timestamped against the launch.",
        },
        {
          action:
            "Pause from the panel. Contributions stop being accepted immediately; nothing already contributed is touched, lost, or altered.",
        },
        {
          action:
            "Communicate the pause and the reason to buyers in the agreed channel, so the pause reads as control, not a problem.",
        },
        {
          action: "When clear to proceed, resume with a single click. The resume is logged the same way the pause was.",
        },
      ],
      verification:
        "The sale resumes cleanly with no contributions lost and the pause-and-resume recorded. On Tidewater DAO the client paused mid-presale after a treasury-multisig change and reopened the next day with no contributions lost.",
    },
    {
      id: "qrh-config-change",
      index: "QRH-05",
      condition: "The claim window is approaching and a configuration needs a last-minute change.",
      immediateActions: [
        {
          action:
            "Confirm what must change and why, in writing. A change this close is an override, treated as one.",
        },
        {
          action:
            "Initiate the change through the logged-override path; the panel requires the two-person confirmation before it will execute.",
        },
        {
          action:
            "Re-run the relevant verification (the cliff date, the caps, the eligibility) against the live contract after the change, exactly as in the pre-sale checklist.",
        },
      ],
      verification:
        "The change is recorded with both signers, the affected parameter reads correctly on-chain, and claim opens on the verified schedule.",
    },
  ],

  operators: [
    {
      id: "op-driftline",
      name: "Sasha Mwangi",
      role: "Head of operations",
      org: "Driftline Finance",
      outcome:
        "Ran the claim window solo from the admin panel; it opened on the scheduled hour for 673 wallets with zero missing-token tickets.",
      launchSlug: "driftline-finance",
      launchName: "Driftline Finance",
    },
    {
      id: "op-halophyte",
      name: "Daniel Okonkwo",
      role: "Co-founder",
      org: "Halophyte Network",
      outcome:
        "Took a launch live on Base and Solana in the same week; both chains reconciled to the same numbers at close across 4,210 wallets.",
      launchSlug: "halophyte-network",
      launchName: "Halophyte Network",
    },
    {
      id: "op-tidewater",
      name: "Lena Fischer",
      role: "Operations lead",
      org: "Tidewater DAO",
      outcome:
        "Paused the sale mid-presale after a treasury-multisig change and reopened it cleanly the next day, no contributions lost.",
      launchSlug: "tidewater-dao",
      launchName: "Tidewater DAO",
    },
  ],
};
