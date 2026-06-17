# Shape Brief: Launch Detail (`/launches/[slug]`)

Status: **CONFIRMED**
Command: `impeccable shape launch-detail`
Register: brand (portfolio; the design is the proof)
Theme: blueprint-dark (cyanotype ground; this surface does NOT invert)
Style mandate: **LAUNCH LOG**, documentary, not a case-study pitch.

> Discovery note (mediated mode): every discovery input below was answered from on-disk context (`BRIEF.md`, `PRODUCT.md`, `DESIGN.md`, `.portfolio-factory/client-decisions.md`). No question required a fresh Client decision, so no round-trip was opened. Sources are cited inline. The image / visual-direction probe gate is **skipped, reason: no built-in image generation in this harness**; visual direction is nailed in words below, drawn from `DESIGN.md` and the locked client decisions.

---

## 1. Feature Summary

The launch-detail page is the record of one engagement Aphelion Labs shipped, told as a launch log: a dated, dimensioned account of what the client team needed, the exact configuration Aphelion ran (presale parameters, a vesting schedule with cliff, staking terms), the deployed contract addresses on each chain, the timeline from kickoff to claim-open, and the outcome. It is the deepest proof surface on the site and the one Etienne sends before a sales call. Its job is to convert a skeptic into a buyer by being checkable: every claim resolves to an artifact a stranger can open and verify (`PRODUCT.md` Design Principle 1; `BRIEF.md` Surfaces, "Launch detail").

This is not a glossy case study with a hero shot and a pull quote. It reads like the printed plan and after-action log for a real launch (`client-decisions.md` Q9, "Documentary / launch-LOG feel, not a glossy case-study").

## 2. Primary User Action

**Sofia Crane (freelance smart-contract auditor) clicks a contract address, opens it on the correct block explorer, and finds it real, then traces the vesting schedule against the dates and confirms the cliff math is honest.** If that single path works, she does not tell her client to walk (`PRODUCT.md` Users, Sofia; Design Principle 1).

Everything else on the page is secondary to that path resolving. The page must also serve, without competing for that primary action:

- **Marcus Adeyemi (skeptic / advisor):** finds the launch-day runbook reference and named prior clients who would take his call, and is reassured a disaster was engineered against (`PRODUCT.md` Users, Marcus; `BRIEF.md` Users).
- **Renske de Wit (buyer / ops):** sees that the claim window opened on schedule and the cliff math is right, told soberly (`PRODUCT.md` Users, Renske).

## 3. Design Direction

**Log feel, not pitch feel.** The page is a launch log: sober, dated, dimensioned, sequential. Sections read as entries in a record, not as marketing beats. No "results that wow," no celebratory hero metric, no testimonial-as-hero. The outcome is stated the way a flight controller logs a completed sequence: specific, accountable, including the bad news where there was any (`PRODUCT.md` Design Principles 1, 2, 5; `client-decisions.md` Q9).

- **Color strategy: Drenched.** The cyanotype ground (`oklch(28.0% 0.0634 251.8)`, ~#0E2A47) is the surface; chalk-white and pale-cyan are the linework; structure separates by tonal step on the blue ramp plus hairline rule, never by glow or drop shadow (`DESIGN.md` Colors, "The Matte Print Rule", "No-Shadow Rule"; `client-decisions.md` Q2). This surface stays in the blue. It does **not** invert to plan-paper; only the admin-panel preview (a different surface) inverts (`client-decisions.md` Q3, Q9).
- **The one signal, held sacred.** Sodium amber (`oklch(78.2% 0.1544 69.9)`, ~#F6A431) means only: live, authorized, claim-open, T-zero, the active/current step, the primary CTA. On this page amber marks the claim-open moment on the timeline, the "live / claim-open" status tag, the current point on the vesting curve if the launch is mid-vest, and the primary CTA. Nothing decorative is amber (`DESIGN.md` "The One Signal Rule"; `client-decisions.md` Q2, Principle 4).
- **Two honest sub-state colors only:** drafting-green (`~#5FB58A`, confirmed / completed / claim-succeeded) and signal-red (`~#E5736B`, failed / paused / wrong-network), each always paired with a glyph and a word, never color-alone, always outranked by amber (`DESIGN.md` "Two Sub-States Rule").
- **Theme scene sentence:** *Sofia, a contract auditor, is on a 16-inch laptop at 11pm checking a launchpad's claims before she greenlights her client to sign; she is not in a hurry but she is hunting for the one number that does not reconcile, and the page in front of her is the launch plan printed in cyanotype blue with every dimension labeled and one amber mark where the claim opened.* The blue is a committed colored ground, not dark mode (`BRIEF.md` Visual vision; `client-decisions.md` Q3).
- **Named anchor references** (objects, not adjectives): (a) an **architectural cyanotype blueprint** with a ruled title block and dimension marks; (b) a **NASA / mission-control flight-sequence log and event timeline** (sober, exact, T-minus notation); (c) an **engineering drawing's revision/title block** for the per-launch metadata header (project, token, chains, tier, dates as a dimensioned index). These are the north-star objects from `DESIGN.md` Overview ("the launch plan pinned to the drafting table") expressed for this surface.
- **Type:** Saira (display / title-block) for the launch title and section heads; Archivo for running prose and labels; Martian Mono (tabular, ligatures off) for ALL on-chain data: addresses, hashes, chain ids, caps, token amounts, raise figures, participant counts, vesting percentages, dates-as-data. Mono is scoped to on-chain/numeric data only, never headlines or body prose (`DESIGN.md` Typography, "Data-Only Mono Rule", "Tabular Numerals Rule").
- **Anti-direction (reject on sight):** no faux-blueprint JPG texture / grunge / torn-paper / coffee-stain; the blueprint is a system of grid, rule, dimension, and value, never a stock texture. No second accent color. No generic Chart.js/Recharts look (rounded tooltips, drop shadow, dropped-in legend, multi-color series). No decorative monospace. No hero-metric template. No identical card grid down the page. No em dash anywhere. No "verified/raised X" claim without a checkable artifact behind it (`client-decisions.md` Q10; `BRIEF.md` Reject on sight; `DESIGN.md` Do's and Don'ts).

## 4. Scope

- **Fidelity:** production-ready. This ships in a runnable Next.js app (`CLAUDE.md`; portfolio-factory standard).
- **Breadth:** one route template, `/launches/[slug]`, that renders for **every** launch in the collection (each `/launches/[slug]` resolves). The page is the canonical detail view; `/launches` (the index) is a separate, already-shaped surface that links in here.
- **Interactivity:** shipped-quality. Specifically interactive: the copyable contract-address control and the hoverable vesting curve (Section 7). The rest is read-only content rendered server-side from the adapter.
- **Time intent:** polish until it ships; this is a load-bearing proof surface, not an exploration.
- Scope answers are task-scoped (they do not persist to `PRODUCT.md` / `DESIGN.md`).

## 5. Layout Strategy

A single-column launch log on the strict drafting grid, read top to bottom as a record, with a dense dimensioned right rail / inset wells for the on-chain data (dual-register density: the argument breathes, the data is launch-day dense, on one grid) (`client-decisions.md` Q5; `DESIGN.md` Overview).

Top to bottom:

1. **Title block (the drawing's header).** A ruled title-block panel: project name and token symbol (Saira display), then a dimensioned index row of the launch's defining facts as labeled fields, the way a blueprint title block carries drawing-number / scale / date: chains (badges), tier, status (amber tag if live/claim-open, green if completed), launch date, raise outcome (result vs target). A back-reference to `/launches`. No hero photo (this surface is schematic, not photographic; `BRIEF.md` Imagery; `client-decisions.md` Q9). A short one or two line "what this was" standfirst in Archivo under the title block, not stuffed into the block.

2. **The brief: what the team needed.** A proper text block at full measure (62 to 72ch): the client's situation in Aphelion's operational voice (hard date, what was half-built, what the cheap tools did not cover). Prose, not a card (`content-and-copy.md` "No long prose in cards"; `DESIGN.md` Cards/Containers).

3. **The configuration Aphelion ran.** The spec, drawn as a dimensioned data sheet, three labeled sub-blocks on hairline-ruled wells:
   - **Presale parameters:** soft cap, hard cap, price, per-wallet min/max, accepted asset, presale open/close timestamps, whitelist/fair-launch mode.
   - **Vesting schedule:** TGE unlock %, cliff length, linear release duration, total tokens vested, plus **the vesting curve visual** (Section 7) rendered inline tied to real dates.
   - **Staking terms** (only on launches where staking was in scope): lock period(s), APR range (honest, not 9000%), reward token, total staked / pool size. On launches with no staking, this sub-block is omitted, not shown empty (honest state; `BRIEF.md` Content requirements; `client-decisions.md` invented specifics).

4. **Contract addresses, per chain.** The artifact that convinces Sofia. A dense ruled table or definition list, one group per chain: chain badge + chain name, then each deployed contract (Presale, Token, Vesting, Claim, Staking as applicable) as a row of `label → monospace address → copy control → explorer link`. Mainnet where the launch was real, testnet where it was a portfolio demo, each labeled as such (`BRIEF.md` Content requirements; `client-decisions.md` invented specifics; `DESIGN.md` Do's, "make every contract address monospace, copyable, and explorer-linked").

5. **Timeline: kickoff to claim-open.** A launch-sequence drawn as a blueprint timeline (vertical on narrow, can run horizontal on wide), dated, sequential, with each milestone a discrete step that "landed on schedule": kickoff, contracts deployed, audit-pattern review, presale open, soft cap reached, hard cap / sale close, TGE, cliff, **claim open** (the amber step), staking live (where applicable). Sober T-minus / dated notation, never an adrenalized countdown (`client-decisions.md` Q6, Q9; `DESIGN.md` Signature Component: the Drafting Table).

6. **Outcome.** Stated as a log entry, not a brag: raise result vs target, participant/wallet count, claim window opened on time (yes, with the date), support tickets about missing tokens (the honest, specific number, e.g. "zero"), and any incident and its recovery if there was one (the failure playbook is a selling point; `PRODUCT.md` Design Principle 2; `BRIEF.md` Content requirements, testimonials).

7. **Operations + proof cross-links (for Marcus).** A ruled callout linking to the launch-day runbook reference on `/operations`, and **the named client / testimonial** for this launch (a real-seeming person, role, org, and a specific outcome line), positioned as "someone who would take your call," not as a glossy testimonial card (`PRODUCT.md` Users, Marcus; `BRIEF.md` Content requirements).

8. **Footer nav within the collection.** Previous / next launch, and back to the full `/launches` index, as ruled ghost links.

Hierarchy: the title block and the contract-address table get the most structural weight (they are the proof); the vesting curve and timeline are the designed centerpieces; prose blocks breathe; everything sits on visible hairline rules and the drafting grid. Asymmetry is allowed if it reads like a considered drawing (`client-decisions.md` Q5; `brand.md` Layout).

## 6. Key States

The instrument tells the truth, including the bad news; every state is first-class, designed, and in-voice (`PRODUCT.md` Design Principle 2; `client-decisions.md` Q9).

- **Default / populated (launch found):** the full log renders. Sub-variants by launch status, which change the title-block tag, the current point on the vesting curve, and the amber on the timeline:
  - **Completed** (vesting finished, claim long open): status tag green + "Completed"; vesting curve shows the full curve, current marker at 100%; timeline all steps landed; amber only on the historical claim-open step.
  - **Vesting in progress:** status tag amber + "Claim open" or green + "Vesting" per the moment; vesting curve drawn with an amber "today" marker partway along the linear ramp showing the current unlocked %; timeline amber on claim-open (passed), later steps still ruled but unreached.
  - **Claim open (recent):** amber "Claim open" tag; the claim-open timeline step is the live amber step.
- **Loading:** the drafting grid and title-block frame rule in first (skeleton as ruled placeholders / dimension lines measuring out), so the page reads as a drawing being plotted, not as generic gray skeleton bars. Honors `prefers-reduced-motion` (collapses to final state) (`DESIGN.md` Motion; `client-decisions.md` Q6).
- **Not found (bad slug):** an in-voice 404 for this surface, not a generic Next.js notFound. Copy acknowledges + redirects: e.g. "No launch log at that address. The launch may have been renamed, or the link is stale. Browse all 14 launches." with a link to `/launches`. Uses `notFound()` semantics but a designed, on-brand body (`content-and-copy.md` empty-state pattern; `DESIGN.md` Do's, honest states).
- **Partial-data within a found launch (honest omissions):** a presale-only launch has no vesting curve and no staking block; rather than showing an empty chart, those sections are omitted and (where it aids the auditor) a single ruled line states the honest fact: e.g. "Fair-launch presale, no vesting schedule on this engagement." A single-chain launch shows one chain group, not an empty multi-chain table (`PRODUCT.md` Design Principle 2).
- **Copy success (micro-state):** clicking a contract-address copy control confirms in-voice and reverts (Section 7).
- **Vesting-curve hover (micro-state):** hovering/focusing a point on the curve surfaces the unlocked % and the date (Section 7).
- **Error (adapter failure fetching the launch):** the project-level error boundary catches it; copy says what happened + how to fix, in voice: e.g. "We could not load this launch log right now. Refresh, or browse all launches." Not "Something went wrong." (`content-and-copy.md` error pattern.)

## 7. Interaction Model

Two bespoke interactions carry this surface; both are sober, mechanical, and respect `prefers-reduced-motion`. Motion is the satisfying click of a step completing, never hype (`client-decisions.md` Q6; `DESIGN.md` Motion).

### Copyable contract address UX (the Sofia-convincer)

- **Presentation:** each address is Martian Mono, tabular, ligatures off, with the **chain identified** (a chain badge carrying mark + name, never color-alone) and labeled by contract role (Presale / Token / Vesting / Claim / Staking). Mainnet vs testnet is labeled explicitly (`BRIEF.md` Content requirements).
- **Copy control:** a square (0px, or 2px max) ghost/secondary control adjacent to each address, min 44px touch target, with an accessible label ("Copy Presale contract address"). On click it writes the full `0x...` (or base58 Solana) address to the clipboard via the Clipboard API and confirms in-voice: the control swaps to a drafting-green check + "Copied" for ~1.5s, then reverts. Confirmation never relies on color alone (check glyph + word) (`DESIGN.md` Accessibility, state colors; Buttons).
- **Explorer link:** each address links to the correct explorer for its chain, opening in a new tab with `rel="noopener noreferrer"` and an accessible label ("Open Presale contract on Basescan"). Explorer mapping (real hosts, verified chain identities): Ethereum -> etherscan.io (Sepolia testnet -> sepolia.etherscan.io), Base -> basescan.org (Base Sepolia -> sepolia.basescan.org), Arbitrum -> arbiscan.io (Arbitrum Sepolia -> sepolia.arbiscan.io), BNB -> bscscan.com (testnet -> testnet.bscscan.com), Solana -> solscan.io or explorer.solana.com (with `?cluster=devnet` for testnet). Address path is `/address/{addr}` for EVM explorers and `/account/{addr}` (Solscan) or `/address/{addr}` (Solana Explorer). The link target must resolve to a real address (the craft phase sources/verifies real testnet addresses; Blockscout chain identities are confirmed: Ethereum 1 / Sepolia 11155111, Base 8453 / Base Sepolia 84532, Arbitrum One 42161 / Arbitrum Sepolia 421614). A "verified" claim that does not resolve on an explorer is a defect (`PRODUCT.md` Design Principle 1; `DESIGN.md` Don'ts).
- **Mobile:** addresses that would shrink below legibility wrap or truncate-with-copy (middle-ellipsis with the copy control writing the FULL address), never scale below legible size (`PRODUCT.md` Accessibility).

### The vesting curve hover (the cliff-and-linear truth)

- **The visual:** a real cliff-and-linear release curve, drawn as blueprint linework (chalk / pale-cyan stroke on the ground), tied to actual dates, NOT a decorative chart and NOT a stock chart-library output. X axis is time (dated ticks: TGE, cliff end, full-vest date, in Martian Mono); Y axis is cumulative unlocked % (0 to 100, tabular). The shape: flat or step at TGE (the TGE unlock %), flat across the cliff, then a linear ramp to 100% at full vest. Dimension marks and coordinate labels live in the margins, blueprint-style (`BRIEF.md` Must-have features, "A vesting schedule visual"; `DESIGN.md` Signature Component: the Drafting Table; `client-decisions.md` Q9, Q10).
- **Hover / focus:** hovering or keyboard-focusing a point on the curve surfaces a ruled readout (a dimension callout, not a rounded drop-shadowed tooltip) showing the **unlocked percentage** and the **date** at that point. The readout is in the blueprint language: a thin leader line to the axis, mono numerals, square corners. Keyboard accessible: the curve exposes focusable sample points (e.g. TGE, cliff end, quarter marks, full vest) so a keyboard/screen-reader user gets the same date+% readout; each has an accessible description ("Cliff ends 12 May 2025, 15% unlocked") (`PRODUCT.md` Accessibility; `BRIEF.md` Must-have features).
- **Live launches:** an amber "today" marker sits on the curve at the current unlocked %, the one place amber appears in the chart (live = amber). On completed launches there is no live marker (`DESIGN.md` One Signal Rule).
- **Motion:** on first reveal the curve may stroke itself along its path once (the drawing completing itself), a single mechanical beat, ease-out into a hard stop; reduced-motion users get the final drawn curve instantly. No looping, no pulse (`client-decisions.md` Q6).

### Page-level interaction

Read-only otherwise. Scroll reveals are minimal and in-character (a rule extends, a dimension line measures out, one beat per element, not a fade-up cascade). Prev/next-launch and back-to-index are standard ruled ghost links. Focus rings are a crisp chalk-white or amber 2px ruled outline, never removed (`client-decisions.md` Q6; `DESIGN.md` Accessibility).

## 8. Content Requirements

All content flows through the adapter (`getAdapter()`); components never read mock data directly. Real, specific, human content; no Lorem ipsum, no filler names, no em dashes (`content-and-copy.md`; `CLAUDE.md`).

### Mock-data spec (what to seed in `lib/data/mock/data.ts`)

This launch-detail page consumes the **same `Launch` collection** seeded for `/launches`. Seed **12 to 16 launches total** so the collection and every `/launches/[slug]` resolve; this is the shared collection, not a detail-only set (`BRIEF.md` Content requirements; `client-decisions.md` invented specifics). The detail page requires that the set, as a whole, includes this range so the curve and the multi-chain claim have something to show:

- **Chains represented across the set:** Ethereum, Base, Arbitrum, BNB, Solana.
- **At least two launches that are the SAME launch on TWO chains** (carry the multi-chain claim; their detail pages show two chain groups in the address table and a reconciled note) (`client-decisions.md` invented specifics).
- **Tier spread:** some Starter Presale (presale-only), some Presale+Vesting+Staking, a few Full Multichain (`client-decisions.md` Tiers).
- **Status spread:** at least one completed, one vesting-in-progress, one recently claim-open (so all three default sub-variants in Section 6 are exercised).
- **Vesting range so the curve has range:** at least one **steep cliff** (e.g. 6-month cliff, low TGE like 5%), at least one **no-cliff** (TGE then immediate linear), the rest in between; cliffs 1 to 6 months, linear release 6 to 24 months, TGE unlock 5 to 20% (`BRIEF.md` Content requirements; `client-decisions.md` invented specifics).
- **Presale-only launches** (no vesting, no staking) to exercise the honest-omission partial state.

### Per-`Launch` fields the detail page needs (informs `lib/data/types.ts`, Phase 3.7)

- `slug` (URL-safe, human: e.g. `/launches/meridian-protocol`, never `launch-1`), `projectName`, `tokenSymbol`, `tier`, `status` (`completed` | `vesting` | `claim-open`), `launchDate`, `oneLineSummary`.
- `needed`: prose, the client's situation (2 to 5 sentences, operational voice).
- `presale`: { softCap, hardCap, price, perWalletMin, perWalletMax, acceptedAsset, openAt, closeAt, mode (`fair-launch` | `whitelist`) }.
- `vesting` (nullable for presale-only): { tgeUnlockPct, cliffMonths, linearMonths, totalTokens, tgeDate, cliffEndDate, fullVestDate }.
- `staking` (nullable): { lockPeriods, aprLow, aprHigh, rewardToken, totalStaked }.
- `chains`: array of { chain (enum), network (`mainnet` | `testnet`), contracts: array of { role (`presale` | `token` | `vesting` | `claim` | `staking`), address } }. Addresses are real-shaped and resolvable; testnet where the work was a demo, mainnet where the launch was real (the craft phase sources/verifies real addresses) (`BRIEF.md` Content requirements).
- `timeline`: ordered array of { label, date, kind } milestones (kickoff, deploy, review, presale-open, soft-cap, sale-close, TGE, cliff, claim-open, staking-live), each with `landedOnSchedule: boolean`.
- `outcome`: { raiseTarget, raiseResult, participantCount, claimOpenedOnTime (bool + date), missingTokenTickets (number), incidentNote (nullable, in-voice prose if there was a recovery) }.
- `client`: { name, role, org, quote (a specific outcome line, e.g. "Claim opened on time for 3,100 wallets, zero support tickets about missing tokens") } (`BRIEF.md` Content requirements, testimonials; varied real-seeming names across cultures, real-looking roles/orgs).
- `runbookRef`: a link/anchor into `/operations` for Marcus's runbook reference.

### Copy this page authors

- **Title-block field labels:** uppercase Archivo labels at 0.12em tracking ("PROJECT", "TOKEN", "CHAINS", "TIER", "STATUS", "LAUNCH DATE", "RAISE").
- **Status tags:** "Claim open" (amber + dot), "Vesting" (green + dot), "Completed" (green + check), each glyph + word, never color-alone.
- **Section heads** (Saira): e.g. "What the team needed", "The configuration we ran", "Contracts on chain", "Launch sequence", "Outcome". Operational, plainspoken, no AI-slop uplift.
- **Copy-button micro-copy:** label "Copy {role} contract address"; success "Copied".
- **Explorer link label:** "Open {role} contract on {Explorer}".
- **404 (bad slug):** "No launch log at that address. The launch may have been renamed, or the link is stale. Browse all 14 launches." (number matches the seeded count).
- **Adapter-error copy:** "We could not load this launch log right now. Refresh, or browse all launches."
- **Honest-omission lines:** e.g. "Fair-launch presale, no vesting schedule on this engagement."; "Single-chain launch on Base."
- **Vesting-curve readout:** "{pct}% unlocked, {date}"; axis caption "Cumulative unlocked %"; the cliff annotation "Cliff: {n} months", the TGE annotation "TGE unlock: {pct}%".
- **Numbers:** plausible and specific (raises 80k to 4.2M USD-equiv, participants a few hundred to several thousand, APRs honest). Dates recent and realistic (spread across the last year or two). Tabular figures throughout (`content-and-copy.md` Numbers/dates).

## 9. Recommended References

For the `craft` phase, load (impeccable references):

- **`spatial-design.md`** (required): the dual-register drafting grid, the title block, the dense data table, the dimensioned wells, the rhythm between breathing prose and dense data.
- **`typography.md`** (required): the Saira / Archivo / Martian Mono hierarchy, tabular figures, the Data-Only Mono Rule, measure caps.
- **`interaction-design.md`**: the copyable-address control and the vesting-curve hover/focus affordances (feedback, keyboard, touch targets).
- **`motion-design.md`**: the curve self-stroking reveal, the loading "plot-in", in-character scroll reveals, reduced-motion fallbacks.
- **`color-and-contrast.md`**: amber discipline on this surface, the green/red sub-states with glyph+word, AA/AAA verification on the cyanotype ground.
- **`responsive-design.md`**: address wrap/truncate-with-copy on narrow, the timeline vertical-to-horizontal shift, the data table at 375px cell by cell.
- **`ux-writing.md`**: the honest states, the 404 and error copy, the operational voice.

Project references (always): `references/adapter-architecture.md` (all data via `getAdapter()`), `references/content-and-copy.md` (no em dashes, real records), `references/imagery-plan.md` + `lib/images.tsx` (this surface is schematic; confirm whether the manifest assigns any slot here, likely none beyond CSS/SVG schematics, and render any it does).

## 10. Open Questions

Resolve during build; none block the brief:

1. **Real testnet/mainnet addresses:** the craft runner must source/verify real-shaped, resolvable addresses for the seeded launches. Blockscout MCP is available for EVM chain identities and address checks (Ethereum 1 / Sepolia 11155111, Base 8453 / Base Sepolia 84532, Arbitrum One 42161 / Arbitrum Sepolia 421614); BNB (BscScan) and Solana (Solscan / Solana Explorer) are off-Blockscout and their links must still resolve. Decide per launch which contracts are testnet (portfolio demo) vs mainnet (real launch); the brief requires both to be labeled and to open on the correct explorer.
2. **Timeline orientation at wide widths:** vertical sequence is the safe default and required at narrow; whether it runs horizontal at >=1440px is a craft-time layout call (must still read as a launch sequence, not a generic stepper).
3. **Curve sampling for keyboard access:** exact set of focusable sample points on the vesting curve (TGE, cliff end, quarter marks, full vest is the recommended minimum); the implementer tunes density so every meaningful inflection is reachable without a mouse.
4. **Prev/next ordering:** whether prev/next traverses by launch date or by the index's current sort; default to launch date (chronological log feel) unless the `/launches` craft establishes a canonical order to mirror.
5. **Multi-chain reconciliation note:** for the two same-launch-on-two-chains records, the exact wording of the "reconciled across EVM and Solana" line is a content call for the craft/content phase; the structure (two chain groups + one reconciliation line) is fixed here.

---

**CONFIRMED.** Discovery inputs were all answered from on-disk context (`BRIEF.md`, `PRODUCT.md`, `DESIGN.md`, `.portfolio-factory/client-decisions.md`, especially client-decisions Q2/Q3/Q5/Q6/Q9/Q10 and the locked invented specifics); no question required a fresh Client taste call, so no mediated round-trip was opened. The image / visual-direction probe gate is skipped (no built-in image generation; direction nailed in words). This brief is ready to hand to `impeccable craft launch-detail`.
