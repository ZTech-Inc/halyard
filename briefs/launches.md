# Shape brief: Launches (`/launches`)

Status: **CONFIRMED**
Command: `shape` · Target: the launches list page (route `/launches`)
Register: brand · Theme: blueprint-dark (committed, no toggle)

Discovery note: every design input below is resolved from the on-disk context, so the runner answered impeccable's discovery questions directly rather than round-tripping the Client. Sources cited inline as PRODUCT.md, DESIGN.md, BRIEF.md, and client-decisions.md (the `.portfolio-factory/client-decisions.md` rulings, especially Q3, Q5, Q9). The visual-direction probe step is skipped: the harness has no built-in image generation, and the visual lane is fully locked by DESIGN.md and client-decisions.md. No open taste call required a Client decision; the table-led layout, the filter mechanics, and the no-toggle blueprint theme were already decided in client-decisions.md Q9/Q3 and the assignment.

---

## 1. Feature Summary

The proof, as a collection. `/launches` is the index of the prior launches Aphelion Labs has shipped, presented as a dense, scannable launch manifest: one row per launch, each carrying its chains, its raise outcome, its participant count, its status, and its tier. It is filterable by chain, by tier, and by stage. This is the surface Etienne Varga sends to a prospect before a sales call, so it has to convince a technical evaluator (Sofia) that the work is real and checkable and a buyer (Renske) that the outcomes are real, both at a glance, before anyone reads a word of pitch (PRODUCT.md "Product Purpose"; BRIEF.md Surfaces "Launches"; assignment).

## 2. Primary User Action

**Scan the manifest, trust it is real, and drill into one launch.** The single most important thing: a skeptical visitor reads the table top to bottom in a few seconds, sees real chains and real outcomes laid out like a launch log (not marketing), optionally narrows by the chain or tier or stage that matches their own launch, and clicks a row through to its launch detail (`/launches/[slug]`). Filtering is the strong secondary action; the row click into proof is the primary one. Every row is a link to its launch log; the page exists to route attention into a checkable artifact, per Design Principle 1 (PRODUCT.md).

## 3. Design Direction

- **Color strategy: Drenched** (overrides nothing; it is the project default for public surfaces). The cyanotype ground *is* the surface; chalk-white and pale-cyan linework carry the data; the single sodium amber is held sacred and appears here only to mark a live/claim-open status, the active filter selection, and the page's one primary CTA. No second accent. The two functional state colors (drafting-green for completed/confirmed, signal-red for paused/failed) appear only as genuine launch status, always paired with a glyph and a word, and amber outranks them (DESIGN.md "Colors", "Named Rules"; client-decisions.md Q2).
- **Theme scene sentence:** *"Sofia, a contract auditor with three tabs of block-explorer open, scans Aphelion's launch manifest at her desk before telling her client whether to sign, looking for the row whose chain and numbers she can go verify herself."* That forces blueprint-dark: a printed launch manifest read for verification, not a bright marketing index. The dense launch tables stay in the blueprint and do **not** invert to plan-paper; only the admin-panel preview (a different surface) inverts (client-decisions.md Q3, Q9).
- **Named anchor references:** an architectural cyanotype print with a ruled title block and dimension marks; a NASA flight-controller's launch manifest / status board (sober, tabular, every row a real system); an engineering drawing's revision schedule (the dense ruled table in the corner of a blueprint sheet, hairline-divided rows, monospace figures). These are the north star from DESIGN.md ("The launch plan pinned to the drafting table, the night before T-zero"), applied to a tabular index.
- **Anti-goals (reject on sight):** a card grid of launches (explicitly rejected by the assignment and client-decisions.md Q9, the table is canonical); a generic data-grid with rounded chips and a dropped-in chart-library look; any crypto-neon move; the blue tipping into dark-SaaS (value separation comes from the blue ramp and hairline rules, never glow or drop-shadowed glass); a raise number with no link to its launch log; a "verified"/status badge that links nowhere; monospace used for anything but on-chain data; an em dash anywhere (BRIEF.md "Reject on sight"; DESIGN.md "Don'ts"; client-decisions.md Q10).

## 4. Scope

- **Fidelity:** production-ready. This page ships as part of the build.
- **Breadth:** one surface, the launches index, which is the table plus its filter controls plus the row-level link affordance into `/launches/[slug]`. The launch-detail page is shaped and built separately; this brief stops at the row click.
- **Interactivity:** shipped-quality interactive filtering (multi-select chain, tier, stage), client-side over the full launch set fetched server-side, with a real result count, a real empty/filter-empty state, and (secondary) column sorting on the dense table.
- **Time intent:** polish until it ships, to impeccable's craft standard and the project's fidelity floor.

## 5. Layout Strategy

**Table-led, dense, ruled like the revision schedule on a blueprint sheet. Not cards, not airy.** (client-decisions.md Q9; assignment.)

- **Page header / title block.** A ruled title-block band at the top: a coordinate label and section title ("LAUNCH MANIFEST" / "Prior launches"), a one-line in-voice subhead, and a live count of launches shown against the total (for example "14 launches, 5 chains"). The count is mono and tabular. This is the breathing, composed register of the dual-density system; it sits on generous dimensioned margins (DESIGN.md "Density"; client-decisions.md Q5).
- **Filter rail.** A ruled control strip directly above (wide) or stacked above (narrow) the table: three labeled filter groups (Chain, Tier, Stage) rendered as square filter chips, not dropdowns where chips read better for a small fixed set of options. Chain is the widest group (five options); tier (three) and stage (three) follow. A result-count readout and a "Clear filters" ghost action sit at the end of the rail. Active chips step to the raised tone with chalk text and a left amber tick (DESIGN.md "Chips"; client-decisions.md Q9). The rail is sticky to the top of the table region on wide so the visitor keeps the controls while scanning a long manifest.
- **The manifest table.** The canonical view. Tight rows separated by chalk hairline rules (not gaps, not zebra fills, not card borders), tabular mono for every figure so columns stay true. Column order, left to right, reading like a launch log: **Project** (project name + token symbol), **Chains** (inline chain badges, multi when multichain), **Raise** (result against target), **Participants** (wallet count), **Tier** (tier badge), **Status** (state glyph + word). The whole row is the link target into the launch detail; a faint chevron or a "View log" affordance sits at the right edge as the explicit click cue. Status and tier are badges inline in the row, never a separate card. The launch date (or claim-open date) belongs in the row as a secondary mono coordinate so the manifest reads as dated and real (DESIGN.md "Cards/Containers", "Signature Component: The Drafting Table"; client-decisions.md Q9; BRIEF.md Content requirements).
- **Density register:** launch-day-dashboard dense in the table (row height tight, 12 to 16px cell padding, hairlines dividing), composed and breathing in the header band. The grid and the hairlines stay visible enough that density reads as a populated drawing, never as cramped (DESIGN.md "Density"; client-decisions.md Q5).
- **Responsive transform (compositional, not shrink):**
  - **Wide (~1440px):** full multi-column table; sticky filter rail above it; margins per the blueprint scale.
  - **Mid (~834px):** table holds but sheds the lowest-priority columns into the row by collapsing Participants and Date under the Project cell as a secondary mono line; filter groups wrap to two rows; rail stays above the table.
  - **Narrow (~375px):** the table reflows to a **ruled stacked-row list**, one launch per stacked block, label/value pairs in the blueprint's coordinate-label idiom (LABEL on the left in pale-cyan, mono value on the right), hairline-divided between blocks, the chain badges and the status badge sitting on their own line so they never collide. This is still the manifest, just set as a narrow drawing, not a horizontally scrolling table and not a sudden card grid. The filter rail collapses to a single "Filter" control that opens a full ruled sheet (a sheet of the plan, per DESIGN.md "Navigation > Mobile"), with the same three groups and an Apply/Clear footer; the active-filter count shows on the collapsed control. Mono addresses are not shown on this page, so no truncation concern here; figures stay legible at tabular size (DESIGN.md "Accessibility", "Density").

## 6. Key States

- **Default / populated.** The full manifest, all 10 to 16 launches, no filter active, sorted newest launch first by default. The visitor sees a dense, dated, real-looking launch log; the count reads the full total. Feel: "these people have actually done this, repeatedly, and here is the ledger."
- **Loading.** Server-rendered, so the table arrives populated on first paint in the common case; for client-side refilter and slow-fetch, show a ruled skeleton of the manifest, hairline-divided rows with chalk-dim placeholder blocks at the real column rhythm (not a spinner, not a shimmer-gradient). The header count shows a mono placeholder (an ellipsis glyph in place of the figure). Feel: the drawing is still being inked; structure is already visible. Honors `prefers-reduced-motion` (no shimmer animation when reduced).
- **Filter-empty (the honest empty state, first-class).** A filter combination that legitimately matches nothing, the canonical example being a Solana + staking combination that Aphelion has not shipped. The table region shows an in-voice ruled empty panel: acknowledge + value + action, "No Solana staking launches yet. We have run staking on Base and Arbitrum, and Solana presales without it. Try a broader filter, or browse all 14." A "Clear filters" action and the still-visible filter rail let the visitor recover in one move. This must read as honest and accountable (Design Principle 2), never as broken or as a 404. The result count reads "0 of 14" so the visitor sees the filter, not a failure (PRODUCT.md Design Principle 2; DESIGN.md "Do" empty-state line; client-decisions.md Q9; assignment).
- **Error.** The adapter fails to return launches. A ruled error panel in the table region, in voice: what happened + why-if-useful + how to fix. "We could not load the launch manifest just now. This is on us, not your connection. Reload the page, and if it stays down, the launches are also linked from the home page." A "Reload" action. Signal-red glyph paired with the words, never red alone (content-and-copy.md error pattern; DESIGN.md "Inputs > Error").
- **Single-result / sparse.** One or two matches after filtering. The table holds its structure with one or two rows; no awkward collapse, no "is this broken" ambiguity, the count reads "2 of 14" so the sparseness reads as a precise filter result. (Design against the realistic shape per content-and-copy.md.)
- **Sort-active (secondary).** A column header clicked to sort (Raise high-to-low, Participants high-to-low, Status, Date). The active sort column carries a chalk dimension-mark caret (up/down); only one column sorts at a time. Sorting is a non-amber state (it is not "live/go"); amber stays reserved.
- **Hover / focus (row).** The hovered or keyboard-focused row lifts one tonal step (toward the raised blue) and the right-edge "View log" affordance brightens to chalk; focus shows the in-character 2px ruled outline. No amber on hover (hover is not "live"). Touch targets meet 44px (DESIGN.md "Accessibility", "Buttons > Hover/Focus").

## 7. Interaction Model

The filter mechanics, specified.

- **Three filter groups, all client-side, composable (AND across groups, OR within a group):**
  - **Chain** (multi-select): Ethereum, Base, Arbitrum, Solana, BNB. Selecting two chains shows launches on **either** chain. Multi-select is explicit (chips toggle independently; no "All" radio behavior). This is the widest group and the one the assignment calls out as multi-select.
  - **Tier** (multi-select, same chip idiom): Starter Presale, Presale + Vesting + Staking, Full Multichain.
  - **Stage** (multi-select): Presale, Vesting, Staking. A launch matches a stage if that stage was in scope for it (a presale-only launch matches Presale only; a full launch matches all three).
- **Across groups it is AND:** Chain ∈ {selected} AND Tier ∈ {selected} AND Stage ∈ {selected}. Within a group it is OR. This is what makes "Solana AND staking" legitimately empty (Aphelion ran Solana presales and ran staking on EVM, but not Solana staking), which is the designed honest empty state, not a bug.
- **Chip toggle:** click toggles the chip between rest (recessed well, pale-cyan label) and active (raised tone, chalk label, left amber tick). The amber tick is the only amber in the filter rail and marks "this selection is on," consistent with the one-signal rule. Filtering is instant (no Apply button on wide; the result re-renders on toggle). On narrow, the filter sheet batches changes behind an Apply button (a full-screen sheet should not thrash the underlying list on every tap), with a live in-sheet count.
- **Result count** updates live: "N of TOTAL launches" in mono tabular, so the visitor always sees how much the filter removed. When a filter is active, a "Clear filters" ghost action appears; clearing returns to the full default sort.
- **URL state (recommended):** reflect active filters in the query string (for example `?chain=base,arbitrum&stage=staking`) so Etienne can send a **pre-filtered** link ("here are our Base launches") before a call. This directly serves the page's reason to exist. Read filters from the URL on load; write on change (shallow, no scroll jump).
- **Sort:** click a sortable column header to sort by it; click again to reverse; a third state returns to default (newest first). Default sort is launch date descending. Sortable columns: Raise, Participants, Status, Date. Project sorts alphabetically. Only one active sort.
- **Row click:** the entire row is an anchor to `/launches/[slug]`; the right-edge "View log" is the visible affordance. Keyboard: each row is reachable and activates on Enter; the filter chips are buttons with `aria-pressed`; the sort headers expose `aria-sort`. Reduced motion: hover tonal step and any row-enter reveal collapse to instant.
- **Entry/flow:** visitor arrives (often from Home's evaluator route, or from Etienne's pre-filtered link) → reads the manifest or narrows it → clicks a launch → lands on the launch log. The page is a router into proof; it does not hold the visitor.

## 8. Content Requirements

This section is the source of truth for the `Launch` domain type that Phase 3.7 reifies in `lib/data/types.ts` and seeds in `lib/data/mock/data.ts`. Build the launch records here; the launch-detail brief extends the same records with per-chain contract addresses, vesting schedule, staking terms, and the timeline. Keep one term per concept: "launch" (not "project" or "deal"), "chain", "raise", "tier", "stage", "status".

**Quantity:** 12 to 16 launch records (ship a number in that range, target ~14). Vary them; nothing copy-pasted with one word changed (content-and-copy.md; BRIEF.md Content requirements).

**Per-launch fields (the `Launch` shape):**
- `slug` (URL-safe, human, for example `northwind-protocol`, not `launch-1`).
- `projectName` (the client token project, invented, varied across cultures and sectors; not "Acme").
- `tokenSymbol` (3 to 5 chars, uppercase, plausible, for example `NWND`, `ORCA` is taken so avoid real tickers, prefer invented).
- `chains` (array of one or more of: Ethereum, Base, Arbitrum, Solana, BNB). **At least two launches are the same launch deployed on two chains** to carry the multichain claim (for example a Full Multichain launch on Base + Solana). Most launches are single-chain.
- `tier` (one of: `starter` = Starter Presale, `full-dapp` = Presale + Vesting + Staking, `multichain` = Full Multichain). The tier badge label on the row uses the human name.
- `stages` (array, subset of: `presale`, `vesting`, `staking`). A Starter launch has `presale` only; a full-dapp launch typically has all three or presale+vesting; a multichain launch has all three. This array is what the Stage filter matches against.
- `raiseTarget` and `raiseResult` (USD-equivalent, in the believable range **80,000 to 4,200,000**; result is usually at or near target, occasionally a soft-cap-only result below target to keep it honest; display as compact mono, for example "$1.24M raised of $1.5M target", with tabular figures). Vary widely; not every figure is round.
- `participants` (wallet count, **a few hundred to several thousand**, for example 312, 1,840, 3,107; tabular mono; never a suspiciously round 1,000).
- `status` (one of: `claim-open` (amber, "Claim open"), `vesting` (chalk/neutral, "Vesting in progress"), `completed` (drafting-green, "Completed"), `paused` (signal-red, "Paused", rare, used on at most one to keep the honest-state range), `presale-live` (amber, "Presale live", at most one or two)). Status is always glyph + word, never color alone. Amber statuses (`claim-open`, `presale-live`) are the only amber in a row.
- `launchDate` (ISO date; spread realistically across roughly the last 18 months, late 2024 through mid-2026, **not all the same year**; the default sort key).
- `network` per chain: testnet vs mainnet (carried for the detail page; on the list it may surface as a small "testnet" mono tag where a launch was a portfolio demo rather than a mainnet launch, so the manifest stays honest about which were live raises).

**Header / chrome copy:**
- Section label: `LAUNCH MANIFEST` (uppercase label idiom). Title: "Prior launches" or "The launches" (pick one, hold it).
- Subhead, in voice, concrete: something like "Fourteen launches across five chains. Every raise links to its log; every contract opens on a block explorer." (states the count and the checkability; no uplift copy).
- Count readout: "{shown} of {total} launches" (mono).
- Filter group labels: `CHAIN`, `TIER`, `STAGE` (uppercase labels).
- Chip labels: chain names as-is; tier human names ("Starter", "Presale + Vesting + Staking", "Full Multichain"); stage names ("Presale", "Vesting", "Staking").
- Clear action: "Clear filters" (verb + object).
- Column headers: `PROJECT`, `CHAINS`, `RAISE`, `PARTICIPANTS`, `TIER`, `STATUS` (and a date column header, `LAUNCHED` or a date coordinate).
- Row affordance: "View log" (links into the launch detail; meaningful out of context).

**State copy (must be written, in voice, no em dashes):**
- Filter-empty: "No Solana staking launches yet. We have run staking on Base and Arbitrum, and Solana presales without it. Try a broader filter, or browse all 14." (acknowledge + value + action). Generalize the pattern so any empty combination reads honestly, naming what *does* exist.
- Error: "We could not load the launch manifest just now. This is on us, not your connection. Reload the page, and if it stays down, the launches are also linked from the home page." + "Reload" action.
- Loading: header count shows an ellipsis glyph in place of the figure; no prose needed beyond the skeleton.

**Realism checks (content-and-copy.md):** named projects feel like real token projects across DeFi, gaming, infra, RWA, DePIN sectors; symbols invented (avoid real-world tickers); raises and participants specific and varied; dates spaced out; at least one steep-cliff and one no-cliff launch exist in the set (so the detail-page vesting curve has range, carried in the shared records); at least one paused and one presale-live status so the honest-state vocabulary is exercised; at least two genuine multichain launches.

## 9. Recommended References

Load during `craft launches`:
- **spatial-design.md** (required): the dense table layout, the dual-density grid, the responsive table-to-stacked-row transform, the sticky filter rail, hairline-rule separation instead of gaps or cards.
- **typography.md** (required): the tabular-mono figures rule, the label idiom for filter and column headers, the title-block display for the header band, holding mono strictly to on-chain/numeric data.
- **interaction-design.md**: the multi-select filter mechanics, chip toggle states, sort affordances, URL-state, the narrow-screen filter sheet, keyboard and `aria-pressed`/`aria-sort` semantics.
- **ux-writing.md**: the empty-state (acknowledge + value + action), the error message (what + why + fix), the in-voice subhead and counts, one-term-per-concept discipline.
- **color-and-contrast.md**: amber held to live-status + active-chip-tick + primary CTA; green/red as glyph-paired functional status only; chalk/pale-cyan AA/AAA on the cyanotype ground; no second accent.
- **motion-design.md** (light pass only; Phase 4.5 owns the real motion): the in-character row-enter / skeleton-to-row beat, the chip toggle and sort caret transitions (transform/opacity only, ease-out, reduced-motion fallback). Do not gold-plate.
- **responsive-design.md**: the three-viewport behavior (1440 / 834 / 375) and the compositional reflow rather than a shrink.

## 10. Open Questions

Resolve during build; none blocks the brief.

1. **Sort default vs. relevance.** Default sort is launch date descending (newest first). If the most impressive launches are older, the builder may consider a curated default order, but date-descending is the honest, manifest-true default and is the recommendation. (Decide in build; do not invent a vanity sort that hides recency.)
2. **Secondary card/gallery toggle.** client-decisions.md Q9 permits a card/gallery view as a *secondary* toggle only if it adds scanning value. Recommendation: **omit it** for launch unless the table genuinely needs it; the table is canonical and a second view risks the card-grid the assignment rejects. If added later, it is a `bolder`/`layout` follow-up, not part of this build.
3. **Exact column set on mid (~834px).** Which columns collapse into the Project cell at mid is specced above (Participants, Date), but the builder should verify in-browser that the kept columns (Project, Chains, Raise, Tier, Status) do not collide at 834px and adjust which datum demotes if needed. Resolve against the fidelity floor, not by guessing.
4. **"Testnet" tag prominence on the list.** Whether the testnet-vs-mainnet distinction surfaces as a small row tag on the list or only on the detail page. Recommendation: a small, quiet mono "testnet" tag on the relevant rows so the manifest is honest at a glance; confirm it does not clutter the dense row. (Honest-state principle favors showing it; density favors restraint. Builder's call against the rendered table.)

---

Status: **CONFIRMED.** This brief is the design contract for `craft launches`. The launch records specified in section 8 are the source for the `Launch` domain type (Phase 3.7) and seed data; the launch-detail brief extends the same records.
