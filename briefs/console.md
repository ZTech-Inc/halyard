# Shape Brief: Launch Console Demo (`/framework/console`)

> Status: **CONFIRMED**
> Command: `impeccable shape console` | Target: the route `/framework/console`
> Coordination: mediated. Discovery answered from on-disk context (PRODUCT.md, DESIGN.md, BRIEF.md, `.portfolio-factory/client-decisions.md`); the source for each answer is cited inline. No genuinely-unresolved questions remained for the Client, so the round-trip was skipped per the runner spec (empty question list).
> Visual-direction probe: **skipped, harness has no built-in image generation.** Direction is nailed in words below from DESIGN.md "Signature Component: The Launch Console" and client-decisions.md Q9.

---

## 1. Feature Summary

The launch console is a sandboxed, deterministic walkthrough of one complete token launch lifecycle, the signature interactive surface of the whole site and its primary motion/interaction centerpiece. A visitor connects a demo wallet and drives a single invented launch from "presale not open yet" through contribution, soft-cap and hard-cap, sale close, the vesting cliff, the claim window opening, and a stake, then peeks at the read-only admin panel that an operator would use to configure it. It exists so Renske (the buyer) and Sofia (the evaluator) can feel the real thing rather than read a promise: nothing touches a chain, the simulation is deterministic, the states are honest, and it is labeled a demonstration of work Aphelion has shipped, not a production launch tool. (PRODUCT.md Product Purpose; BRIEF.md `/framework/console` + Must-have features; client-decisions.md "Signature interactive surface".)

## 2. Primary User Action

**Drive one launch through its full lifecycle and watch each state resolve honestly and on schedule.** The single most important thing the visitor should understand: when the amber light comes on, the sale is genuinely live; when the cliff has not passed, claim is genuinely locked; and the operator surface that controls all of it is real and considered. Everything else (the admin peek, the wallet picker, the network-switch handling) supports that one realization. The buyer should leave thinking "a tired human could run this at 2am without bricking the sale."

## 3. Design Direction

- **Color strategy: Drenched** (the project default, held). The whole buyer-flow console lives inside the cyanotype print: deep Prussian-blue ground, chalk-white and pale-cyan drafting linework, and the single sodium-amber signal doing all of the "live / authorized / go / claim-open / T-zero / active-step / primary-CTA" work. No second accent. The two functional state colors (drafting-green for confirmed/completed, signal-red for error/wrong-network/paused) appear only on genuine operator states and never outrank amber. (DESIGN.md §2; client-decisions.md Q2, Q9.)
- **The one functional inversion (locked).** The **buyer-flow console stays on the cyanotype blue**; the **read-only admin-panel preview flips to plan-paper** (warm near-white `--color-paper`, Prussian/chalk-blue linework `--color-paper-line` / `--color-paper-text`, the same single amber as a fill carrying dark text, green/red deepened to clear contrast on paper). This is the only functional inversion on the entire site and it carries meaning: "now you are seeing the operator's printed plan, before it goes to the blueprint press." It must read as a blueprint's paper counterpart, never as a generic white SaaS dashboard. Re-check every state's contrast in the inverted theme; an inversion is not free contrast. (client-decisions.md Q3 + Q9; DESIGN.md "The Plan-Paper Inversion"; PRODUCT.md Accessibility.)
- **Theme scene sentence.** "It is the small hours before T-zero; an operator sits at the drafting table running the launch sequence on the pinned cyanotype plan, one amber light by the clock waiting to come on, and beside it the paper worksheet where the same launch was dimensioned before it was printed."
- **Named anchor references** (objects/systems, not adjectives): a **flight controller's launch-sequence console** (sober tabular countdown, lights arming green down a checklist, one authorize light); an **architectural blueprint with its title block and dimension marks** (the cap meter and vesting curve drawn as ruled schematics, coordinate labels in the margins); a **drafting-table worksheet / plan-paper** for the admin inversion (the same drawing before it was blueprinted). Explicitly NOT: a crypto-neon trading terminal, a glassmorphism DeFi dashboard, a memecoin presale widget with a moon countdown. (DESIGN.md Overview + Signature Component; BRIEF.md Visual vision + Anti-references.)

## 4. Scope

- **Fidelity: production-ready.** This is the site's proof-of-craft surface; it has to feel shipped, not sketched.
- **Breadth: a whole surface with two panels and several modals.** The buyer-flow console (the lifecycle driver) and the admin-panel preview (read-only, inverted), plus the wallet-connect modal and the network-switch modal.
- **Interactivity: a shipped-quality interactive component**, not a static mock and not a video. The lifecycle is a real client-side state machine driven by user input, deterministic and sandboxed.
- **Time intent: polish until it ships.** This is where the heavy Phase 4.5 motion layer lands; the craft pass lays down honest structure, states, and a light motion pass, and leaves clean refs/markup for the motion-designer.
- **Deliberately EXCLUDED from scope** (state these in-product so the sandbox reads as honest, not broken): no real wallet signatures or transactions; no real chain reads/writes (the demo wallet and balances are seeded); no real funds; persistence is session-only (a Reset control returns the sim to T-minus); the admin panel is **read-only preview**, its controls show what an operator configures but do not mutate a backend; only the one demo launch runs here (the full launch catalog lives on `/launches`). (BRIEF.md note "the deliverable is the AGENCY-built PORTFOLIO SITE... every live demo is an embedded, sandboxed demonstration"; client-decisions.md "All demos are sandboxed".)

## 5. Layout Strategy

A dimensioned, dual-panel drafting sheet, not a centered hero. Reads top-down as a launch worksheet:

- **Sandbox header / title block.** A ruled title-block bar identifying this as the sandbox: the demo launch name + token symbol, a "SANDBOX, DEMO WALLET, NO REAL CHAIN" label set as a coordinate annotation (honest, not buried fine print), the demo-wallet connect affordance at the right, and a Reset-simulation control. This is the furniture that frames the drawing.
- **The lifecycle spine (primary emphasis).** A horizontal (wide) / vertical (narrow) launch-sequence timeline of the named states (Pre-sale -> Live -> Soft cap -> Hard cap / Closed -> Cliff pending -> Claim open -> Claimed -> Staked), drawn as blueprint linework with the current step marked in amber and completed steps in drafting-green with a glyph. It is both wayfinding and the motion centerpiece (steps "click" into place as they complete). This carries the most visual weight.
- **The buyer panel (the working area, cyanotype).** The dense operator area: the sober tabular **countdown** in Martian Mono; the ruled, dimensioned **cap meter** (recessed well track, chalk fill, amber tick marks at the soft-cap and hard-cap dimensions, percentage in tabular mono); the **contribution input** (mono token-amount field with a "Contribute" primary action, live the instant the sale opens); and a **vesting curve** drawn as a cliff-then-linear blueprint schematic, hoverable to a date + unlocked percentage, with the **claim** and **stake** controls beneath it. Launch-day density: tight rows, hairline dividers, tabular numerals. Inline panels (not modals) carry transaction status, the contribution form, and disclosures.
- **The admin-panel preview (secondary, plan-paper, clearly labeled).** A visually distinct inverted region (or a toggle/tab into a plan-paper surface) labeled "Operator preview, read-only" as a title block. It shows the same launch as the operator configures it: presale params, vesting schedule (cliff + linear + TGE %), claim-window control, and a pause control, each rendered as a worksheet field on paper, with a clear "preview, not wired" affordance. The inversion is the only one on the site and is the point: the contrast between the blue working console and the paper plan tells the operator story. Keep it on the same strict grid so it reads as the same drawing inverted, not a different app.
- **Modals** (centered, focus-trapped, backdrop, mobile sheet): the wallet-connect picker and the network-switch dialog. Never anchored popovers that clip behind the header.

Even the whitespace is ruled; the layout is the drawing (DESIGN.md Design Principle 3). Dense where the data and console live, composed where labels and instructions sit (client-decisions.md Q5).

## 6. Key States

This is an instrument that tells the truth, including the bad news (PRODUCT.md Principle 2). Every state below is first-class, designed, and in-voice; every state color is paired with a glyph + word, never color alone.

**Lifecycle states (the core machine, deterministic):**

1. **Pre-sale (sale not open yet).** Countdown running; buy/contribute control visibly disabled-but-not-amber (genuinely inert, muted, `cursor: not-allowed`), with the in-voice reason. Cap meter at 0, marks shown. Feeling: calm anticipation, the light is off.
2. **Live (presale open).** The amber "live" light comes on (the one place the amber halo glow appears, DESIGN.md Elevation). Contribution input armed (amber underline seats in). The pivotal beat.
3. **Cap-reached, soft cap.** Soft-cap dimension hit; meter marks the threshold in amber; an in-voice "Soft cap reached" status. Sale continues toward hard cap.
4. **Cap-reached, hard cap.** Hard cap hit; contribution input closes ("Hard cap reached, contributions closed"); sale auto-advances toward close. Feeling: the goal is met, under control.
5. **Closed (sale close).** Sale ends (by hard cap or by clock). Console moves to post-sale; claim is visible but locked.
6. **Cliff-pending (cliff not passed).** Claim control disabled with "Cliff not passed. Claim opens at the cliff, not before, and you will see it open." Vesting curve shows the locked region and the cliff date marked. (A demo time-advance control lets the visitor move the clock forward to the cliff, since they will not wait real months; label it as a sim control.)
7. **Claim-open (claim available).** Cliff reached; claim step completes (amber -> drafting-green, mechanical click); claim control becomes the live primary action. The promise the buyer most needs to trust, made literal.
8. **Claimed (already claimed).** After claim: "Already claimed" with the claimed amount and timestamp; control inert; stake becomes available.
9. **Staked.** After stake: stake position shown (amount, lock period, APR, reward token from the demo data); confirmation in drafting-green. End of the happy path.

**Connection / network states (real interaction, sandboxed outcome):**

10. **Disconnected (first arrival).** Single "Connect demo wallet" affordance; the console is readable but the buyer actions prompt connection. Acknowledge + value + action copy.
11. **Connecting.** Modal shows the in-progress connection (the demo wallet "connects" deterministically).
12. **Connected.** Demo wallet address (mono, truncated-with-copy on mobile), demo balance shown; buyer actions enabled per lifecycle.
13. **Wrong network.** Honest, named, paired with words and a switch action: "Wrong network. You are on Ethereum; this sale runs on Base. Switch and the cap meter picks up where it left off." Opens / routes to the network-switch modal. Signal-red + glyph + words, never red alone.
14. **Network switching.** The network-switch modal's in-progress state, resolving to the correct network.

**System states:**

15. **Loading / hydrating.** The console boots into its starting lifecycle state (respect `prefers-reduced-motion`: collapse the orchestrated arming sequence to its final frame instantly). No layout jump.
16. **Reset.** The Reset-simulation control returns the machine to Pre-sale (T-minus) so the visitor can run it again; confirm if a run is in progress.
17. **Error (sandbox-scoped).** If an action cannot proceed (e.g. contribution exceeds remaining cap, or amount unparseable): what happened + why + fix, under the field, signal-red + glyph. "We could not read that amount. Enter a number of [TOKEN], for example 250." / "That contribution would exceed the remaining cap of X. Try a smaller amount."

**Admin-preview states (plan-paper, read-only):** each operator control (configure presale, set vesting, open claim, pause) shows its configured value and a clearly-labeled read-only / preview affordance; "pause" shows what a paused sale looks like (signal-red + "Paused" + glyph) without actually pausing a backend. Reduced-motion and disabled rules re-verified on paper.

## 7. Interaction Model

- **Entry.** The visitor lands from `/framework`. The console shows its starting state (Pre-sale, disconnected). Honest sandbox labeling is visible immediately.
- **Wallet connect = a centered focused-attention modal (locked pattern).** A single connect affordance opens a centered modal with a dimmed backdrop, a focus trap, Escape and click-outside to close, and a full-screen sheet on mobile, never an anchored popover that clips behind the header. The picker offers **MetaMask** and **WalletConnect / Reown** for EVM and **Phantom** for Solana, presented as one connect surface. In the sandbox each resolves deterministically to the demo wallet; the interaction (pick, connect, connected) is real. (BRIEF.md Must-have wallet connect; DESIGN.md Navigation/Modal pattern; runner spec modal rule.)
- **Network-switch = the same centered-modal pattern.** Reached from the wrong-network state; a centered dialog that switches to the sale's network and returns the buyer to where they were, with the cap meter preserved. Same backdrop / focus-trap / Escape / mobile-sheet behavior.
- **The lifecycle progression mechanics.** The machine advances by (a) user action (contribute moves the cap meter in discrete confident increments; claim when open; stake when claimed) and (b) deterministic time, with an explicit, labeled **sim time-advance** control so the visitor can move the clock to "sale opens," "sale closes," and "cliff passes" without waiting real durations. Each transition is a mechanical sequence-step beat: the step on the spine snaps from pending to active (amber) to complete (green), the cap meter seats to its new fill, the countdown reflows on tabular figures, the amber live-light comes on at open and the claim step "clicks" complete at the cliff. Motion is the satisfying click of a step completing on schedule, never a hype countdown; ease-out into a hard stop, no bounce. (client-decisions.md Q6; DESIGN.md Signature Component + Do's.)
- **Inline panels (not modals)** carry transaction-status feedback, the contribution form, and disclosures, per the runner's "pick the pattern by what the moment needs" rule. Modals are reserved for connect and network-switch.
- **Hover/feedback.** The vesting curve is hoverable to a tooltip-as-dimension-callout (date + unlocked %), drawn in the blueprint language (no rounded Chart.js tooltip). Cap-meter marks label their thresholds. Controls show focus as a crisp 2px ruled chalk/amber outline; primary "go" controls are amber with dark-on-amber text.
- **Admin peek.** A clearly-labeled toggle/region reveals the plan-paper operator preview; entering it is the visual "you are now on the operator's printed plan" moment. It is read-only: controls display configuration and a preview affordance; they do not drive the buyer simulation (or if a control is demonstrated live, it is explicitly a preview gesture, labeled).
- **Reduced motion.** All of the above has an instant-final-state fallback; the console remains fully operable without animated transitions.

## 8. Content Requirements

**The one demo launch (fully specified, seeded into `lib/data/mock/data.ts`, served via `getAdapter()`; invent within client-decisions.md locked ranges, no em dashes, no Lorem):**

- **Project + token:** a plausible invented launch distinct from the `/launches` catalog entries (e.g. a mid-size project name + a 3-5 char token symbol). Decimals stated.
- **Chain:** a single primary chain for the happy path (Base reads well given the "you are on Ethereum, this sale runs on Base" wrong-network line); EVM so MetaMask/WalletConnect are the relevant connectors, with Phantom present in the picker as the Solana option.
- **Presale params:** presale cap, **soft cap** and **hard cap** (so both thresholds are demonstrable), price per token, per-wallet min/max, sale open + close timestamps (sober, exact).
- **Vesting:** TGE unlock % (within 5-20%), a **cliff** (within 1-6 months) and **linear release** (within 6-24 months), with the cliff date the claim opens at. Pick values that make the curve visibly have a cliff then a ramp.
- **Staking:** lock period, an **honest APR** (not 9000%), and the reward token.
- **Demo wallet:** a real-shaped address (mono, copyable, truncates with copy on mobile), a seeded demo balance, and seeded post-action amounts (contribution, claimable, claimed, staked) so the numbers are tabular and consistent across states.
- **Contract addresses:** real-shaped, mono, copyable, explorer-linked, chain identified, marked testnet (this is a sandbox), per the site-wide "every claim resolves to a checkable artifact" rule.

**Copy and microcopy (operational, calm, plainspoken; the launch-director voice, one term per concept):**

- Sandbox label: an honest one-liner that this is a demonstration on a demo wallet, no real chain, no real funds.
- Status lines, in-voice, exactly as the brand examples: "Sale opens in 02:41:08. The buy button is live the second it does, not a minute after." / "Soft cap reached." / "Hard cap reached, contributions closed." / "Cliff not passed. Claim opens at the cliff, not before, and you will see it open." / "Claim available." / "Already claimed." / "Wrong network. You are on Ethereum; this sale runs on Base. Switch and the cap meter picks up where it left off." / "Staked. Rewards accrue from the next block."
- Buttons: verb + object ("Connect demo wallet", "Contribute [TOKEN]", "Claim tokens", "Stake tokens", "Switch network", "Reset simulation", "Advance to sale open"). Never "OK" / "Submit" / "Learn more".
- Errors: what + why + fix (see State 17). Empty/first-arrival: acknowledge + value + action.
- Admin-preview labels: "Operator preview, read-only", field labels for presale config / vesting schedule / claim window / pause, each making clear it is a preview of the panel Renske would run, not a live control here.
- No emoji, no crypto-culture tells ("gm", "to the moon"), no AI-slop uplift ("seamless web3", "empowering your launch journey"), no em dash anywhere.

## 9. Recommended References

For the craft runner and the Phase 4.5 motion-designer, in priority order:

- **`interaction-design.md`** (primary): the state machine, the wallet-connect and network-switch modal patterns, focus management, inline-panel vs modal decisions, disabled/armed control states.
- **`motion-design.md`** (primary, this is the motion centerpiece): the sequence-step "click", the amber-light-comes-on beat, the cap-meter seat, the vesting-curve self-draw, the claim-step completion; `prefers-reduced-motion` collapse. (Heavy layer is Phase 4.5; light pass at craft.)
- **`spatial-design.md`**: the dual-panel dimensioned layout, the drafting grid, dense-vs-composed density, the title-block furniture.
- **`color-and-contrast.md`**: the one-signal amber discipline, dark-on-amber controls, and especially the **plan-paper inversion** contrast re-check for every state.
- **`ux-writing.md`**: the honest in-voice states, error/empty patterns, button verb+object.
- **`typography.md`**: tabular Martian Mono for the countdown / cap meter / amounts / addresses (data-only mono rule), Saira title-block heads.
- **`responsive-design.md`**: the wide horizontal spine -> narrow vertical spine, the modal -> mobile sheet, address truncate-with-copy, 44px targets, dense panels checked cell-by-cell at 375px.
- Plus the project's `references/adapter-architecture.md` (all demo data through `getAdapter()`) and `references/content-and-copy.md` (voice + no-em-dash + realism).

## 10. Open Questions

Routine inputs are resolved on disk; these are genuine build-time decisions left to the craft runner / motion-designer, not Client blockers:

1. **Admin-preview presentation: inline split-region vs a tab/toggle into a full plan-paper surface.** Both honor the locked "console = blue, admin = paper, one inversion" ruling. Decide by what reads best at narrow widths and what keeps the inversion legible as "the same drawing, inverted" rather than two apps. (Lean: a clearly-labeled toggle/section so the blue-to-paper flip is a deliberate beat.)
2. **The sim time-advance affordance.** A discrete "Advance to next milestone" stepper vs a scrubber along the lifecycle spine. It must stay sober (no adrenalized fast-forward) and clearly labeled as a sandbox control. (Lean: a discrete stepper tied to the spine steps, so each advance is one mechanical beat.)
3. **Whether the admin "pause" demonstrates the paused buyer-console state live** (flip the buyer panel to "Paused" to show the guardrail) **or** shows it only as a paper-side preview. Either is in-bounds since the panel is read-only; pick whichever tells the guardrail story more honestly without implying the visitor is operating a real backend.
4. **Solana/Phantom depth in the happy path.** The demo launch runs the EVM happy path (so the wrong-network "Ethereum -> Base" line lands); Phantom is present in the connect picker as the Solana option. Decide whether selecting Phantom shows a short in-voice "this demo launch runs on Base; the Solana parity flow is shown on `/launches`" message or a parallel sandboxed Solana state. (Lean: the honest redirect message, to keep one deterministic happy path.)

---

**CONFIRMED.** Discovery inputs resolved from PRODUCT.md, DESIGN.md, BRIEF.md, and `.portfolio-factory/client-decisions.md` (cited inline); the locked client decisions for this page (signature surface, sandboxed deterministic sim, full lifecycle states, dual buyer/admin panels, the single plan-paper inversion, wallet-connect + network-switch as centered modals, honest named states) are all reflected. No Client round-trip was required; image-probe gate skipped (no built-in image generation). Ready for `craft console`.
