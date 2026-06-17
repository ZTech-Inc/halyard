# Shape Brief: Tiers (`/tiers`)

Status: **CONFIRMED**
Command: `impeccable shape tiers`
Register: brand (portfolio; the design is the proof)
Theme: blueprint-dark (the committed cyanotype ground; no light/dark toggle on this public surface)

Discovery note: every input below is sourced from on-disk context (BRIEF.md, PRODUCT.md, DESIGN.md, `.portfolio-factory/client-decisions.md`, and the build assignment), not from a fresh interview. Sources are cited inline so the audit trail is clear. No round-trip to the Client was needed; no new taste call was unresolved. Visual-direction probes skipped: no built-in image generation, and this surface is schematic-led (drawn SVG, not photographic), so the code build is the prototype.

---

## 1. Feature Summary

The pricing surface for Aphelion's three Halyard engagement tiers, presented not as a SaaS pricing wall but as a **launch-scope specification sheet**: a ruled blueprint comparison of three packages (Starter Presale; Presale + Vesting + Staking dApp; Full Multichain Launchpad), each with an honest USD range, the exact scope it covers, and the add-ons that extend it. It carries the decision the buyer (Renske) and the skeptic-advisor (Marcus) arrive with, "which of these do I actually need for my date and my chains," and answers it with genuine guidance instead of a "Most Popular" ribbon. (Sources: BRIEF.md "Surfaces / Tiers"; client-decisions Q9 "Tiers"; assignment.)

## 2. Primary User Action

**Read the three scopes against your own constraints (chains, date pressure, staking), land on the tier that fits, and proceed to `/start`.** The page is a comparison-and-decision instrument first; the CTA is the consequence of having decided, not a conversion grab. Success: a buyer leaves knowing which tier is theirs and why, and arrives at the call already scoped, not asking "how much." (Sources: PRODUCT.md "Product Purpose / success = converted credibility"; client-decisions Q9.)

## 3. Design Direction

- **Color strategy: Drenched** (project default for public surfaces; DESIGN.md section 2). The cyanotype Prussian-blue ground (`--color-ground` ~oklch(28% .063 252)) carries the whole surface; structure separates by tonal steps on the blue ramp (`--color-ground-alt`, `--color-raised`, `--color-well`, `--color-well-deep`) plus chalk-white hairline rules, never by glow or drop-shadow. Chalk-white and pale-cyan are the linework. **One amber signal** (`--color-amber`) does all the "go" work: it marks the single recommended-path CTA and the active node in the decision guide, and nothing decorative. Price ranges and add-on figures are mono/tabular (`--color-chalk` on the data cells); the two functional state colors (draft-green, signal-red) do not appear on this surface (no operator state here). (Sources: DESIGN.md "Colors / The One Signal Rule"; client-decisions Q2, Q4.)
- **Theme scene sentence:** "Renske, eight weeks from a hard listing date and already burned by a tool that demoed beautifully, leans over the printed scope sheet for three launch packages, comparing what each one actually covers before she spends a euro, under the calm even light of a drafting room, not a sales deck." That scene forces the committed dark blueprint (a printed plan, matte, exact), not a bright pricing page. (Source: DESIGN.md "Theme"; client-decisions Q3.)
- **Named anchor references** (objects/documents, not adjectives): (1) an **architectural drawing's title block + revision table**, the boxed, ruled, dimensioned key in the corner of a blueprint that lists drawing number, scale, revisions; the tier matrix is built in that language. (2) A **NASA/aerospace mission requirements matrix or a spec datasheet** (rows = capabilities, columns = configurations, cells = the actual value, not a checkmark). (3) A **structural engineering "schedule"** (a door schedule / beam schedule): a dense dimensioned table where every cell carries a real spec, read by a professional deciding what to build. (Sources: DESIGN.md north star "the launch plan pinned to the drafting table"; client-decisions Q9.)

This surface inherits the project direction; **no per-surface override**. It stays in the blueprint blue (it is part of the argument, not an operator surface, so it does not invert to plan-paper, that inversion is reserved for the admin preview per client-decisions Q3).

## 4. Scope

- **Fidelity:** production-ready (this is a real build in the portfolio-factory pipeline, not a sketch).
- **Breadth:** one whole surface, the `/tiers` route, top to bottom (intro/title-block, the three-tier comparison, the add-ons, the "which tier am I" guide, the close-to-CTA).
- **Interactivity:** shipped-quality component. Mostly a read-and-decide surface; interactivity is restrained (hover affordances on the tier columns and rows, an optional row-highlight when comparing, the decision-guide as in-copy branching, copy-to-clipboard not needed here). No quiz, no configurator. The CTA routes to `/start`.
- **Time intent:** polish until it ships, to impeccable's craft standard and the fidelity floor.

(Source: assignment; impeccable shape.md "Scope" answered from pipeline context.)

## 5. Layout Strategy (three tiers + add-ons, no checkmark grid)

The page reads top to bottom as a single drafting sheet, dense where the spec lives, breathing where the argument lives (dual-register density, client-decisions Q5).

1. **Title block (top).** A ruled header treated like a drawing's title block: a coordinate label ("SHEET 06 / TIERS" or similar in-voice furniture, uppercase Archivo label), the page headline in the Saira display face (in-voice, e.g. "Three ways to reach your date," concrete not hypey), and one line of honest framing ("Ranges, not 'contact us.' What each covers, and how to tell which one is yours."). No hero metric, no gradient number.

2. **The comparison: a ruled spec schedule, NOT a card row.** This is the core and the explicit anti-pattern guard. Build it as **one continuous ruled matrix**, not three free-floating pricing cards and emphatically not a checkmark grid:
   - **Columns = the three tiers** (Starter Presale / Presale + Vesting + Staking / Full Multichain Launchpad). Each column header is a title-block cell: tier name (Saira title), the **honest USD range** as a tabular mono figure (`$400-$800`, `$1,000-$2,500`, `$4,000-$10,000`), and a one-line "who this is" descriptor.
   - **Rows = capability dimensions**, and each cell holds the **actual spec for that tier, in words or values, never a checkmark/blank**. Dimensions (drawn from the assignment): Chains (single EVM or Solana / single chain / 2+ chains EVM+Solana); Contracts (presale + claim / + linear-and-cliff vesting + staking / same codebase multichain); Frontend (React/Next.js buy page / + claim page + staking UI / + WalletConnect-Reown, referral, trending bar); Admin (none / admin panel / multi-presale-type admin); Deploy (testnet demo link / one mainnet deploy / TGE + claim readiness, multichain reconcile); Support (none / standard / on-call through the sale + post-deploy support). Where a tier genuinely lacks a dimension, the cell says so honestly in words (e.g. "Not included, single-chain only") with a muted treatment, never a bare empty cell that reads as a deficiency scoreboard. **The differentiator is the content of the cells, not a count of ticks.** (Anti-pattern source: assignment "No checkmark grids," "must not look like SaaS pricing"; BRIEF.md "Reject on sight / three identical cards"; client-decisions Q9.)
   - Rows divided by chalk hairlines (not gaps); the recommended/most-common tier column is marked by a single amber tick on its header rule (the "this is the usual fit" signal), never a glowing "Most Popular" ribbon.
   - **Responsive collapse:** at narrow widths the matrix cannot be a wide table. It collapses to **three stacked tier blocks**, each block presenting the same labeled dimensions as a ruled label/value list (dimension label left in pale-cyan, the tier's spec right). The dimension labels persist per block so a value never floats context-free. Verify no horizontal scroll, no clipped cells, mono ranges never shrink below legibility (wrap if needed). (Source: client-decisions Q8 mono legibility; impeccable fidelity floor.)

3. **Add-ons: a separate ruled "options / revisions" strip,** clearly subordinate to the three tiers (like the revisions table beneath a title block). Three add-on lines, each a label + a tabular range: Rush / launch-date guarantee (`+20-30%`), Per extra chain (`$800-$1,500`), Monthly ops retainer (`$300-$800/mo`). Each gets one honest clause on what it buys. Not cards; a dimensioned list. (Source: assignment add-ons.)

4. **"Which tier am I": an honest decision guide as a drawn branch, NOT a quiz.** A small schematic decision tree / guidance block keyed to the three real variables, in-copy and in the blueprint language (a ruled flow with leader lines, or three plainly-stated branches). The logic (from the assignment): **chains** (one chain -> Starter or T2; 2+ chains / EVM+Solana -> Full Multichain); **date pressure** (hard near date with no slack -> add the rush guarantee, and lean to the tier that includes on-call support); **staking scope** (need vesting + staking + admin -> at least T2; presale-only -> Starter). Written as a launch director's honest counsel ("If marketing already promised Solana, you are in Full Multichain, do not let anyone tell you a single-chain deploy covers it"), not a marketing funnel. It states the trade-offs plainly, including when the cheaper tier is the right call. (Source: assignment "decision tree or honest guide in copy"; client-decisions Q9; PRODUCT.md voice "accountable / plainspoken.")

5. **Close to a single CTA.** One amber primary button, verb + object ("Start your launch plan" -> `/start`), with one honest secondary line for the undecided (a ghost/secondary link, e.g. "Not sure yet? Tell us your date and chains and we will scope it" -> also `/start`, or to `/operations` for the still-skeptical). Amber appears on the CTA and the one recommended-tier tick, nowhere else. (Source: assignment CTA -> `/start`, amber go-signal; DESIGN.md buttons.)

Spacing on the strict modular scale (DESIGN.md `--space-*`); the comparison is launch-day-dense (tight rows, hairline dividers), the title block and decision guide breathe.

## 6. Key States

This surface is mostly static content rendered from the adapter; states are modest but real (the instrument tells the truth, client-decisions Q7.2).

- **Default / populated:** the full comparison, add-ons, guide, and CTA rendered. The canonical state.
- **Loading:** if tier/add-on copy is fetched through the adapter (`getAdapter().listTiers()` or equivalent), a ruled skeleton in the matrix shape (hairline-bounded placeholder rows on the blue, no spinner, no shimmer-glass), so the structure reads as "drawing in progress," not a blank flash. If the data is effectively static/local, render directly with no loading flicker, document which.
- **Empty:** not a real end-user state here (there are always three tiers). If the adapter returns no tiers (data fault), show an in-voice fault line rather than a blank page: "Tier details are not loading right now. The three packages are Starter, Presale + Vesting + Staking, and Full Multichain; reach us at [contact] and we will walk them with you." (acknowledge + value + action).
- **Error:** adapter throws, render an in-voice error block, what happened + how to fix: "We could not load the tier specs. Refresh, or tell us your date and chains on the start page and we will scope it directly." with a retry/link to `/start`. Never a raw error or a dead page.
- **Edge / responsive:** the matrix at 375px (the dense-panel cell-by-cell check, no overflow, no clipped cells, ranges legible); long dimension copy wrapping cleanly; the recommended-tick remaining the only amber.
- **Reduced motion:** any draw-in of the matrix rules or the decision branch collapses to its final state instantly; the page is fully usable and legible with zero animation.

(Sources: CLAUDE.md adapter + "real loading/empty/error states"; DESIGN.md accessibility; content-and-copy empty/error patterns.)

## 7. Interaction Model

- **Read-and-decide is the primary interaction;** keep it calm. No quiz, no configurator, no tabbed paywall.
- **Hover (pointer):** hovering a tier column (or its narrow-width block) lifts it one tonal step (`--color-ground` -> `--color-raised`) and brightens its bounding hairline to full chalk, so the column you are weighing reads as "selected on the sheet"; transform/background only, crisp ease-out, no glow. Optionally, hovering a capability **row label** subtly emphasizes that row across all three columns (a hairline brightening) to aid side-by-side reading. Light touch; this is the craft-pass motion, the heavy layer is Phase 4.5.
- **The recommended tick** is static (it marks the usual fit; it is not a toggle).
- **CTA:** click routes to `/start`. Standard button press affordance (the 1px downward press from DESIGN.md), 2px ruled focus outline, 44px min target.
- **Keyboard / focus:** the matrix is readable in source order; every link/button is focusable with a visible in-character focus ring; the column-emphasis hover has a focus-visible equivalent so keyboard users get the same "which column" affordance. Focus never removed.
- **No modal here.** Nothing on this surface demands a focus-trapping dialog (per impeccable's "modal as first thought" guard; the wallet/connect modal lives on the demo surfaces, not on tiers).

(Sources: DESIGN.md "Buttons / Cards / motion"; client-decisions Q6, Q8; impeccable interaction-design.)

## 8. Content Requirements (exact pricing, add-ons, tier scope)

All copy in the Aphelion voice: operational, calm under deadline, plainspoken-technical, accountable, unshowy. No em dashes. No AI-slop uplift ("empowering your launch journey," "seamless," "unlock"). No "Most Popular." One term per concept ("tier," "launch," "claim," "vesting cliff"). (Sources: PRODUCT.md "Brand Personality"; content-and-copy.md; client-decisions Q10.)

**The three tiers (exact, from the assignment and client-decisions Q "Tiers"):**

1. **Starter Presale, `$400-$800`.** Single chain (EVM or Solana). Presale + claim contract with configurable params. A React/Next.js buy-page frontend. A testnet demo link. (Who: a presale-only fair launch on one chain, no vesting or staking yet.)
2. **Presale + Vesting + Staking dApp, `$1,000-$2,500`.** Everything in Starter, plus linear-and-cliff vesting, a branded claim page, a staking program with rewards, the admin panel, and one mainnet deploy. (Who: the full buyer flow on one chain, with an operator surface your ops lead actually runs.)
3. **Full Multichain Launchpad, `$4,000-$10,000`.** The same codebase deployed on 2+ chains (EVM + Solana), WalletConnect/Reown, a referral system, a trending bar, a multi-presale-type admin, TGE/claim readiness, and post-deploy support with Aphelion on call through the sale. (Who: marketing promised a second chain and the date is real; the coordinated multichain launch with someone in the room at T-zero.)

**Add-ons (exact):**
- **Rush / launch-date guarantee:** `+20-30%`. Buys a committed date with slack engineered in.
- **Per extra chain:** `$800-$1,500`. Each additional chain beyond the tier's base, same launch reconciled.
- **Monthly ops retainer:** `$300-$800/mo`. Ongoing operator support after the sale.

**Capability-row labels** (for the matrix, value-bearing cells, not ticks): Chains; Contracts; Buyer frontend; Admin panel; Deploy target; Support window. (Fill each cell with the tier-specific spec from the three descriptions above.)

**"Which tier am I" guidance copy** (three honest branches keyed to chains / date / staking, written as launch-director counsel, see Layout 4). Each branch names the tier and the trade-off, including when Starter is genuinely enough. Add-on prompts surface here (rush when the date is tight; per-chain when more than two chains).

**Microcopy:** title-block label and headline; the honest framing line; the CTA ("Start your launch plan" -> `/start`); the undecided secondary line; the loading/empty/error lines from Key States. Price figures and the add-on percentages/ranges are **tabular mono** (Martian Mono, `--color-chalk`), every range shown as a real range (no single teaser price, no "from").

**Imagery:** this surface is **schematic-led, not photographic** (DESIGN.md imagery; the comparison and the decision branch ARE the drawing, built inline as CSS/SVG blueprint linework). No stock photo belongs here. If the build wants any non-schematic image slot, it must come from the Phase 3.5 `lib/images.ts` manifest with a dark variant; do not invent a URL or drop a colored div. Mock tier/add-on data is seeded through the adapter (`lib/data/mock/data.ts`) with the exact figures above.

## 9. Recommended References

For the craft implementation, load (per the brief's needs):
- **spatial-design.md** (required): the ruled matrix, the dual-register density, the title-block furniture, the responsive collapse to stacked blocks.
- **typography.md** (required): the Saira title-block heads, the tabular mono ranges, the uppercase Archivo labels, measure on the guidance prose.
- **color-and-contrast.md**: holding the single amber to the CTA + recommended tick, verifying chalk/pale-cyan AA-AAA and dark-on-amber on the button, no second accent.
- **ux-writing.md**: the honest decision-guide voice, the value-bearing cells, the empty/error lines, the verb+object CTA.
- **interaction-design.md**: the column-emphasis hover and its focus-visible equivalent, focus order, 44px targets.
- **responsive-design.md**: the 375/834/1440 behavior, the matrix-to-stack collapse, mono legibility on mobile.
- **motion-design.md** (light touch only here; Phase 4.5 owns the real layer): the in-character draw-in of rules, reduced-motion collapse.

## 10. Open Questions

Resolved during build (none block the brief):
1. **Recommended-tier tick:** the matrix marks one tier as the usual fit with the single amber tick. Default to **Presale + Vesting + Staking** as the most common engagement (it is the full single-chain flow most deadline projects need). If content/data suggests Full Multichain is the more representative sale, the builder may move the tick, exactly one tier is ticked, and only via amber.
2. **Decision-guide form:** a drawn ruled branch with leader lines vs. three plainly-stated prose branches, the builder picks whichever reads more clearly as a blueprint at all widths; either way it stays in-copy and honest, never an interactive quiz.
3. **Adapter shape for tiers:** whether tier/add-on copy is a typed adapter method or local constant is a Phase 3.7 types decision; if served through the adapter, implement the loading/error states above; if local-static, document why and skip the loading flicker.
4. **Secondary CTA destination:** the undecided link goes to `/start` (default); if `/operations` reads as the better next step for the still-skeptical (Marcus), the builder may point it there instead. The primary amber CTA always goes to `/start`.

---

**CONFIRMED.** This brief is approved and ready for `impeccable craft tiers`. All ten sections are complete; every input is sourced from the on-disk product/design/brief/decisions context; the explicit anti-patterns (commodity SaaS pricing, checkmark grid, "Most Popular" ribbon, three identical cards) are guarded in the Layout and Content sections; the single-amber discipline, blueprint-dark theme, honest-ranges, and CTA-to-`/start` decisions are locked.
