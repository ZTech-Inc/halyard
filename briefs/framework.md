# Shape Brief: The Framework (`/framework`)

Status: **CONFIRMED**

Provenance: every design input below is answered directly by on-disk context: `PRODUCT.md`, `DESIGN.md`, `BRIEF.md`, and the binding rulings in `.portfolio-factory/client-decisions.md` (the Client authored all of these). The per-surface taste call for this page is locked in client-decisions.md section 9 ("The Framework"). No discovery round-trip was needed because those documents directly answer purpose, audience, content, color strategy, theme, scope, and anti-goals. The image/probe gate is skipped: the harness has no built-in image generation, so visual direction is nailed in words from `DESIGN.md` (per impeccable's documented fallback).

---

## 1. Feature Summary

`/framework` is the technical documentation sheet for Halyard, Aphelion's re-skinnable launchpad framework. It explains what the system *is* and how it *deploys*: the four modules (presale, vesting, claim, staking), the EVM-and-Solana parity story (one codebase, two chains, reconciled), and the re-skinning model (the same audited core, dressed per client). It is built for Sofia (the auditor who clicks past the pitch into the actual architecture) and Marcus (the skeptic asking "what stops a disaster"), with Renske (the operator) reading it to understand the surface she will run. It houses the entry to the embedded launch console (`/framework/console`) and the read-only, sandboxed admin-panel preview. Per client-decisions.md section 9, this page is decisively a **technical-schematic feel, not a product-pitch**: it should read like the documentation sheet for a system, confident enough that it *is* the pitch by being precise. The drawing is the interface (`PRODUCT.md` Design Principle 3); this is the most schematic page on the site.

## 2. Primary User Action

**Understand how Halyard's four modules connect and deploy across two chains, then drive the system yourself.** The single most important thing a visitor takes from this page: "this is one coordinated, audited system that deploys the same way on EVM and Solana, not four loose contracts and a demo." The page's job is to make that legible as a drawing, then route the now-convinced visitor into the launch console (the primary CTA) to operate it, and offer the admin-panel preview so Renske can see the operator surface she would run. Reading comprehension first; the console hand-off is the conversion.

## 3. Design Direction

- **Color strategy: Drenched** (the surface IS the color). Source: `DESIGN.md` color section and client-decisions.md Q2. The deep cyanotype Prussian ground (`oklch(28.0% 0.0634 251.8)`, ~#0E2A47) carries the whole page; chalk-white and pale-cyan are the linework; exactly one warm signal, Sodium Amber (`oklch(78.2% 0.1544 69.9)`, ~#F6A431), does signal/CTA/"this module is the live/active one" work, and nothing decorative is ever amber (Design Principle 4, "One signal, held sacred"). The two functional sub-states (drafting-green confirmed, signal-red error/paused) appear only on genuine state inside the schematic and the admin preview, never as a second accent.

- **Theme via scene sentence:** *"It is the night before T-zero, and a smart-contract auditor leans over the launch plan pinned to the drafting table, a deep cyanotype print where the presale, vesting, claim, and staking modules are drawn in chalk-white linework with every connection ruled and every dimension labeled, one amber light by the clock marking the live module."* That sentence forces the committed blueprint-dark cyanotype ground (NOT a dark-mode toggle, a colored print). No inversion on this page's main body; the **only** inversion is the read-only admin-panel preview, which flips to plan-paper (chalk-blue lines on warm near-white drafting paper, ~#F4F1E9) to mark "now you are seeing the operator's printed plan" (client-decisions.md Q3 and Q9; `DESIGN.md` "Plan-Paper Inversion"). The console teaser stays in the blueprint blue.

- **Named anchor references** (objects, not adjectives): (1) an **architectural blueprint / cyanotype print** of a building system, the kind with a title block, a grid, dimension lines, and callout leaders; (2) a **mechanical or electrical system schematic** (a block diagram where labeled modules are wired together with ruled connectors and signal-flow arrows, the way an engineer documents how a system actually connects); (3) an **aerospace/mission-control deployment sheet** where the same subsystem is shown installed on two airframes side by side (the EVM-and-Solana parity drawing). All three are drawn documents, not marketing graphics. Reflex-reject check passes at both altitudes: not crypto-neon (first reflex), not DeFi dark-SaaS / editorial-typographic (second reflex); it is a committed engineering-drawing world unique among Aphelion's siblings (client-decisions.md "Differ-from notes").

## 4. Scope

- **Fidelity: production-ready.** This ships; it is a real page in the portfolio build.
- **Breadth: one whole surface** (`/framework`), plus the two affordances it houses (the console teaser/preview that links to `/framework/console`, and the admin-panel preview which lives on or is linked from this page). The full `/framework/console` simulation and the full admin panel are separate craft targets; this page provides the *preview/teaser* of each, not the full interactive build.
- **Interactivity: shipped-quality.** The module diagram is a designed, possibly lightly-interactive schematic (hovering a module surfaces its detail); the console teaser is a live preview that animates toward T-zero; the admin-panel preview is a read-only sandboxed render. Heavy motion (the drawing stroking itself on scroll, the console lifecycle) is Phase 4.5's job; this craft pass does the light in-character motion only.
- **Time intent: polish until it ships.**
- (Scope is task-scoped per impeccable; it does not persist to PRODUCT.md/DESIGN.md.)

## 5. Layout Strategy

The page reads top-to-bottom as a documentation sheet with title-block authority, on the strict visible drafting grid (`DESIGN.md` layout; client-decisions.md Q5 dual-register density). Recommended flow:

1. **Title-block header.** A ruled header bar in the blueprint: "Halyard / Launch framework" as a drawing's title block, a one-line dimensioned descriptor of what the system is (audited-pattern presale, vesting, claim, staking on EVM and Solana, re-skinnable), a coordinate/sheet index in the margin. Composed, breathing register. Sets that this is a spec sheet, not a landing hero. No big-gradient-stat hero (a reject).

2. **The system diagram (the centerpiece).** The four modules drawn as a real **block/system schematic**: labeled blocks (Presale, Vesting, Claim, Staking) wired together with ruled connectors and signal-flow direction, showing how a contribution flows into the presale, how vesting governs the cliff-and-linear release, how claim opens at the cliff, how staking consumes the claimed token. Each block carries its key dimensioned facts (e.g. presale: soft/hard cap, schedule; vesting: cliff + linear term + TGE %; claim: opens-at-cliff; staking: lock + APR). Drawn in chalk and pale-cyan linework with dimension marks and coordinate labels; amber marks only the currently-active/live module or the signal-flow that is "on." This is first-class designed schematic, never a stock chart (Design Principle 3; the "no generic chart-library output" reject). This block is dense and dimensioned; it is the page's anchor and gets the most vertical and visual weight.

3. **The EVM-and-Solana parity drawing.** A side-by-side schematic: the *same* system installed on two chains, one column EVM (Solidity, the EVM chain marks: Ethereum / Base / Arbitrum / BNB), one column Solana (Anchor/Rust, the Solana mark), a ruled centerline showing what is shared (the launch config, the schedule, the reconciled state) versus what is chain-specific (the contract language, the wallet adapters: MetaMask + WalletConnect/Reown on EVM, Phantom on Solana). The drawing *is* the parity claim: identical structure, two installations, reconciled down the middle. Dimensioned, symmetric, ruled. Not two pitch cards.

4. **The re-skinning model.** Explained as a drawing, not a feature blurb: the audited core (the contracts, the module logic) held constant, with the client-facing skin (branded buy page, claim page, theme) as a swappable layer ruled around it. A schematic of "one core, many skins" (e.g. the core block with several labeled skin layers, or a before/after of the same module under two client brands). Makes the product's actual business model legible: Aphelion ships the same proven core, re-skinned per launch.

5. **The console teaser + the admin-panel preview** (interaction model below). A ruled section that previews the signature surface and routes into it, plus the read-only operator preview that flips to plan-paper.

Hierarchy: the system diagram dominates; parity and re-skinning are equal-weight supporting drawings; the console teaser is the call to action that ends the page. Argument prose (what each module is, in-voice) lives in proper text blocks at 62 to 72ch measure, NOT stuffed into cards (`DESIGN.md` cards rule; the "no long prose in cards" ban). The three supporting drawings are distinct ruled schematics, NOT three identical icon-heading-blurb cards marching down the page (a hard reject). Asymmetry is allowed where it reads as a considered drawing.

## 6. Key States

The instrument tells the truth, including the bad news (Design Principle 2). Every state is first-class and in-voice.

- **Default / populated:** the full documentation sheet renders: title block, system diagram with all four modules and their dimensioned facts, the parity drawing, the re-skinning drawing, the console teaser, the admin-panel preview. The demo-launch config (one fully-specified fake launch: token, symbol, caps, schedule, vesting, staking, from client-decisions.md) supplies the real numbers drawn on the modules.
- **Loading:** the schematic arrives as a drawing being drawn (skeleton as ruled outlines / un-inked linework that resolves), not a generic spinner; in-character with the "drawing completes itself" motion language. Reduced-motion: render the final state immediately.
- **Empty / partial (within the diagram):** if a module has no data to dimension for a given context (e.g. a launch with no staking), the module reads as honestly inactive ("staking not in scope for this configuration"), labeled and dimmed, never broken or blank. Honest, in-voice, paired with words not color alone.
- **Module hover / active (interactive default):** hovering or focusing a module block surfaces its detail (the dimensioned facts, a one-line description) and marks it the active step (the amber tick / active treatment); only one module is "live" at a time, holding amber discipline.
- **Console teaser states:** the teaser shows a sober tabular countdown ("Sale opens in HH:MM:SS") with the amber "live" light *off* until T-zero in the preview; reduced-motion shows the static state. It is a teaser, so it does not run the full lifecycle here; it invites the visitor into `/framework/console`.
- **Admin-panel preview states:** clearly labeled "Preview, read-only" and "Sandboxed", on plan-paper. Shows the operator surface (configure presale, set vesting, open claim, pause) in a read-only render; controls are visibly inert (disabled reads as genuinely inert, never washed-out amber that still looks clickable, per `PRODUCT.md` accessibility). Re-check every state's contrast on the paper inversion.
- **Error (data/adapter):** if the framework/demo data fails to load, an in-voice message: what happened + how to recover, in the blueprint voice, never "Something went wrong." Paired with a glyph and words.

## 7. Interaction Model

- **The module diagram:** hover/focus a module block to surface its detail and mark it active (amber). On touch, tap to expand the module's dimensioned facts inline (no off-screen popover; if a focused detail panel is needed it is an inline ruled panel, not a clipped anchored popover). Keyboard-navigable; visible in-character focus ring (2px ruled chalk-white or amber outline). Connectors may subtly indicate flow direction on the active path. The diagram is comprehensible fully static (motion is enhancement, not load-bearing).

- **The launch-console teaser (the primary CTA into `/framework/console`):** a ruled preview block embedded on the page showing a glimpse of the console (the countdown as a tabular typographic centerpiece, the cap-meter track, the "live" amber light awaiting T-zero), with a clear primary amber CTA: verb + object, e.g. **"Open the launch console"** / **"Drive a launch"**. Clicking routes to `/framework/console`. The teaser is the one amber-CTA moment on the page; it animates toward T-zero in-character (Phase 4.5 owns the full motion) and collapses to its static state under reduced-motion. It must read as "operate the real thing", an invitation, not a hype countdown.

- **The admin-panel preview:** reached from this page (inline section or a clearly-labeled link). It opens the read-only, sandboxed operator surface on **plan-paper** (the only inversion in the product), marking "now you are seeing the operator's printed plan." Read-only: every operator control (configure presale, set vesting, open claim, pause) is rendered but inert and visibly non-interactive, with an explicit "Preview, read-only, sandboxed" label so it is never mistaken for a live tool. If presented as an overlay rather than an inline section, it is a centered modal/sheet (backdrop, focus trap, Escape, click-outside, full-screen on mobile), never a clipped popover; an inline ruled plan-paper panel is equally acceptable and likely better here.

- **Feedback:** all interactions are crisp and mechanical (sequence-step-completing), ease-out into a hard stop, no bounce, transform/opacity only, `prefers-reduced-motion` honored (client-decisions.md Q6; `DESIGN.md` motion).

## 8. Content Requirements

All copy in the operational, calm-under-deadline, plainspoken-technical, accountable, unshowy voice (`PRODUCT.md` Brand Personality). No AI-slop uplift ("empowering your launch journey," "seamless web3 experience"), no crypto-culture tells, no em dashes (instant reject). One term per concept.

- **Title block:** system name and a one-line dimensioned descriptor. Concrete, e.g. naming the four modules and the two-chain deployment, not "the future of launches."
- **Module copy (x4):** for Presale, Vesting, Claim, Staking, a short in-voice description of what the module does and the honest dimensioned facts it carries. Vesting names cliff + linear term + TGE %; presale names soft/hard cap + schedule; claim states "opens at the cliff, not before"; staking names lock period + honest APR + reward token (no 9000% APRs). Short and scannable on the schematic; longer explanation (if any) in a proper text block.
- **Parity drawing copy:** label the shared spine (launch config, schedule, reconciled state) vs the chain-specific layer (Solidity vs Anchor/Rust; the EVM wallet adapters vs Phantom); name the chains (Ethereum, Base, Arbitrum, BNB, Solana). In-voice line carrying the claim: the same launch, both chains, reconciled.
- **Re-skinning copy:** explain the audited core held constant and the client skin as the swappable layer; tie it to the business reality (the same proven contracts, dressed per client). A concrete line, not "fully customizable."
- **Console teaser copy:** a sober invitation plus the countdown microcopy in the brand voice (reference line: "Sale opens in 02:41:08. The buy button is live the second it does, not a minute after."). CTA is verb + object.
- **Admin-panel preview copy:** the "Preview, read-only, sandboxed" labeling, plus in-voice labels for the operator controls (configure presale, set vesting, open claim, pause) and a short line on what the preview is (a peek at the surface Renske would run).
- **States copy:** loading, empty/inactive-module ("staking not in scope for this configuration"), and error messages all written in-voice with the what-happened/how-to-recover pattern.
- **Dynamic content / ranges:** the demo-launch config (one fully-specified fake launch from client-decisions.md) drives the dimensioned numbers; the diagram must read correctly whether a module is in scope or not. All numbers plausible and specific, tabular.
- **All on-chain data** (any contract address, chain id, cap, amount, countdown digit shown here) is Martian Mono, tabular, ligatures off; addresses (if shown) are copyable and explorer-linked (Design Principle 1; the data-only-mono rule). Mono is never used for prose or headings.

## 9. Recommended References

Load during implementation (`craft framework`):

- **spatial-design.md** (always): the system diagram, the parity side-by-side, the strict visible drafting grid, dual-register density, dimensioned margins. The most load-bearing reference for this page.
- **typography.md** (always): the Saira title-block display, Archivo body/labels, Martian Mono scoped to on-chain data, tabular figures, 62 to 72ch measure on prose.
- **interaction-design.md**: module hover/active behavior, the console-teaser CTA, the admin-panel preview affordance, inline-panel-vs-modal decision, keyboard/focus.
- **motion-design.md**: the in-character "drawing completes itself" reveals, the console teaser's countdown toward T-zero, sequence-step easing, `prefers-reduced-motion` collapse (light pass here; Phase 4.5 owns the full layer).
- **color-and-contrast.md**: holding amber discipline (one signal), verifying chalk-white AAA body, pale-cyan AA, amber both as text and as a control fill (dark-on-amber), and re-checking every state on the plan-paper inversion.
- **responsive-design.md**: the schematic must recompose (not just shrink) at narrow (~375px) / mid (~834px) / wide (~1440px); the side-by-side parity drawing stacks gracefully on narrow; addresses/mono data wrap or truncate-with-copy rather than shrink below legibility.
- **ux-writing.md**: the in-voice module copy, the honest states, the CTA microcopy, the admin-preview labeling.

## 10. Open Questions

Resolvable by the implementer during build; none block the brief:

- **Module-diagram interactivity depth:** whether the module blocks are hover-to-reveal-detail or fully static with all facts always visible. Recommendation: static-legible by default with hover/focus *enhancing* (surfacing the active state and any secondary detail), so the drawing is complete without interaction and accessible. Final call during craft, validated in-browser.
- **Admin-panel preview placement:** inline plan-paper section on `/framework` vs a modal/sheet opened from a link vs a deeper linked preview. Recommendation: an inline ruled plan-paper section on this page (it is the cleanest read and avoids modal-as-first-thought), clearly labeled read-only/sandboxed; if it grows large, a centered modal/sheet is the fallback, never a clipped popover. The full admin panel, if it warrants its own surface later, is out of scope for this page.
- **Re-skinning visualization form:** "one core, many skins" layered schematic vs a same-module-under-two-brands before/after. Recommendation: whichever reads most clearly as a drawing at all three widths; decide in-browser. Must not become decorative.
- **Console teaser fidelity:** how much of the console to preview here without duplicating `/framework/console`. Recommendation: a static-to-lightly-animated glimpse (countdown + cap-meter track + the awaiting amber light) that invites the click, not a second full simulation.

---

**CONFIRMED.** This brief is locked. Provenance and per-surface taste calls are sourced to `PRODUCT.md`, `DESIGN.md`, `BRIEF.md`, and `.portfolio-factory/client-decisions.md` (sections 2, 3, 5, 6, 9, 10). Ready for `craft framework`.
