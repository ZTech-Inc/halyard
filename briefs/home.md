# Shape brief: Home (`/`)

**Status: CONFIRMED**
Command: `impeccable shape home` · Register: `brand` · Theme: committed blueprint-dark (cyanotype), no toggle.

> Discovery note (audit trail). This brief was shaped autonomously inside the portfolio-factory pipeline; the Client agent stands in for the user at impeccable's gates. Every discovery input below is answered from on-disk context the Client already authored, so no Client round-trip was triggered (mediated mode, empty question list). Sources are cited inline. The visual-direction probe step is skipped, reason: the harness has no built-in image generation; visual direction is fixed in words from `DESIGN.md` and `.portfolio-factory/client-decisions.md` instead.

---

## 1. Feature Summary

The home page is Aphelion Labs' pitch surface and the front door of the Halyard portfolio site. In one screen-load it has to land the proposition (Aphelion takes a token team from a fixed launch date to a live, multi-chain presale-to-claim-to-stake flow, with the admin discipline the cheap tools skip) and then route three distinct audiences to the proof each one needs: the buyer (Renske, head of ops), the skeptic (Marcus, the angel who has watched a launchpad rug a team), and the evaluator (Sofia, the auditor who clicks straight to contract addresses). It exists to do the convincing Etienne currently does on a 40-minute call, so that a prospect arrives at the call asking "when can you start" instead of "are you real." (Sources: `PRODUCT.md` Product Purpose + Users; `BRIEF.md` Surfaces "Home (`/`)" + Success criteria; `client-decisions.md` §9 Home.)

## 2. Primary User Action

**Self-identify and enter the drawing at the right door.** The one thing a visitor must do here is recognize "this is built by people who run launches, not marketers," and follow their own audience route into proof: buyer to Operations / the console, skeptic to the failure-and-recovery playbook and named clients, evaluator to a launch log's contract addresses. The single most prominent control is the primary CTA "Start a launch" (the one amber element in the hero); the three audience routes are the secondary, equally-deliberate action. Success is a click into proof, not a scroll-past. (Sources: `BRIEF.md` Users + Success criteria; `client-decisions.md` §9 Home "three ruled entry points... distinct, dimensioned callouts pointing into the drawing.")

## 3. Design Direction

**Color strategy: Drenched (cool), with one warm signal.** This overrides the impeccable "Restrained product default" on purpose: the whole field is the deep cyanotype/Prussian blueprint ground, chalk-white and pale-cyan linework over it, and exactly one warm sodium-amber that does all signal/CTA work. This is the Client's locked palette, not a per-surface improvisation. (Source: `client-decisions.md` §2 "deeply drenched... fully committed in depth," §3 committed-mood; `DESIGN.md` §2 colors + Named Rules.)

**Theme scene sentence (forces dark/committed-blue):** *It is the night before a token launch, and instead of a dark terminal full of green text, you are looking at the launch plan pinned to a drafting table, a deep blueprint blue, chalk-white linework, every dimension labeled, and one amber light by the clock that will turn on at T-zero.* The committed blue is a colored ground (a cyanotype print), not "dark mode," and there is no light toggle on this surface. (Source: `BRIEF.md` Mood scene; `client-decisions.md` §3.)

**Named anchor references (objects, not adjectives):**
- An architectural/engineering **cyanotype blueprint print** (white-on-blue linework, hairline grid, dimension marks, a title block in the corner).
- A **flight controller's / mission-control room before T-zero** (sober tabular clock, a status checklist arming green, calm under deadline; the launch sequence, never countdown-to-the-moon).
- A **drafting table the night before launch** (a straightedge-ruled plan, a title block, a single amber light by the clock).

(Source: `DESIGN.md` §1 North Star; `BRIEF.md` Visual vision.)

**Category-reflex check (both altitudes).** First-order crypto reflex (neon-on-black, particle field, glowing screen-blue, 3D coin) is explicitly rejected. Second-order reflex (the DeFi/Linear/Vercel slate-and-glow dark-SaaS look, glassmorphism, gradient-mesh hero) is also rejected: value separation comes from the blue value-ramp and hairline rules, never from glow or drop shadow. The blueprint-as-design-system (not a stock blueprint JPG texture) is the answer that escapes both. (Source: `client-decisions.md` §10; `DESIGN.md` Named Rules.)

## 4. Scope

- **Fidelity: production-ready.** This is a real client deliverable inside the build pipeline, not a sketch.
- **Breadth: one whole surface** (the `/` route end-to-end: hero through footer), built from the shared `components/ui/` toolbox.
- **Interactivity: shipped-quality.** The page-load orchestration and the audience routing are real; the deep interactive signature (the driveable launch console) lives on `/framework/console`, not here.
- **Time intent: polish until it ships.**

(Scope is task-scoped and does not persist to PRODUCT.md/DESIGN.md. Source: portfolio-factory pipeline context, CLAUDE.md Stack.)

## 5. Layout Strategy

A single composed drawing read top to bottom on a strict, visible drafting grid with title-block furniture (coordinate labels and dimension marks in the margins, hairline rules doing the separating). This is the "composed/breathing" register of the dual-density system, not the dense one. Emphasis order:

1. **Hero (title-block composition), the emphasis anchor.** A large typographic statement set in the Saira display face, drafted and exact, treated as the lettering of a drawing's title block. The headline ("You have a date. We get you to it.") is the centerpiece; alongside it a sober tabular countdown (Martian Mono, tabular figures) reads as a flight-controller's clock, and a short "systems online" status checklist arms down a list. The single amber primary CTA ("Start a launch") is the one warm element. No hero photograph, no hero image, no big gradient stat number. The hero leads with type, not motion or an image; the motion is the one-time page-load orchestration over this composition. (Source: `client-decisions.md` §9 Home; `DESIGN.md` §1, §3 Display.)
2. **The proposition, stated once,** as a short ruled text block at real measure (62-72ch), not stuffed into a card: the date-to-live-multi-chain-flow claim in the operational voice.
3. **The presale-to-claim-to-stake flow,** drawn as a blueprint schematic in chalk/pale-cyan linework with dimension annotations (a drawn system diagram, never a stock chart). This is the "the drawing is the interface" payload on home: it previews the lifecycle the console demonstrates. (Source: `client-decisions.md` §9 Home "a schematic of the presale-to-claim-to-stake flow appears as blueprint linework"; `DESIGN.md` §5 Drafting Table.)
4. **The three audience routes,** as three *distinct, dimensioned callouts* (buyer / skeptic / evaluator), each ruled differently and pointing into a different part of the drawing. Explicitly NOT three identical icon-heading-blurb cards marching across (a reject). Each names its reader's question and links to that reader's surface. (Source: `client-decisions.md` §9 Home + §10; `BRIEF.md` Reject-on-sight.)
5. **A proof strip / credibility line** (the fourteen-and-counting launches, a couple of named outcomes) that resolves to checkable artifacts: any number links to `/launches` or a launch log, never a bare stat card. (Source: `DESIGN.md` Design Principle 1; `BRIEF.md` content requirements.)
6. **A closing CTA band + footer** (the deep-well footer) repeating "Start a launch" and the primary nav.

Whitespace is ruled: section rhythm uses the `--spacing-section` scale, generous but dimensioned, never loose editorial sprawl. Asymmetry is allowed where it reads as a considered drawing. (Source: `client-decisions.md` §5 density; `DESIGN.md` spacing tokens.)

## 6. Key States

The home page is mostly static marketing, but its data-backed elements (proof numbers, the launch-status line) flow through `getAdapter()` and need honest states. Per Design Principle 2, the empty and error states are first-class and in-voice.

- **Default / populated:** the full composition with real proof numbers (launch count, raise totals, a named outcome) pulled through the adapter.
- **Page-load (the signature state):** the one orchestrated "systems online" sequence (see Interaction Model). On `prefers-reduced-motion`, this collapses instantly to the final populated state, fully legible and functional. (Source: `client-decisions.md` §6; `DESIGN.md` Do's "honor prefers-reduced-motion.")
- **Loading (proof data):** the proof strip shows ruled skeleton rows (hairline placeholder cells on the grid), never a spinner alone; the static hero/argument copy renders immediately and is never blocked by data.
- **Empty (no proof data resolved):** an honest, in-voice fallback that still stands as a page: the credibility line degrades to the qualitative claim without inventing numbers. Copy acknowledges + keeps value, e.g. "Launch records are loading. Browse the full manifest." linking to `/launches`. Never a broken or blank region. (Source: `DESIGN.md` Do's honest-states; content-and-copy empty-state pattern.)
- **Error (proof data failed):** what-why-fix in voice, e.g. "We could not load the launch totals right now. The full launch manifest is still available." with a link to `/launches` and a retry. Never "Something went wrong." (Source: content-and-copy error pattern; `BRIEF.md` voice example.)
- **CTA interactive states:** primary amber CTA has default / hover (steps to amber-bright) / focus (2px ruled chalk outline at 2px offset, never removed) / active (1px downward press); a disabled state, if ever shown, is muted and obviously inert, never washed-out amber. (Source: `DESIGN.md` §5 Buttons; `client-decisions.md` §8 disabled reject.)

## 7. Interaction Model

- **The orchestrated page-load (signature motion for home).** One choreographed, brief (well under ~1.5s) "systems coming online" sequence over the hero title block: the title-block rules draw/seat in, the countdown digits set, a short staged sequence of status rows arming in order ("lights going green down a checklist"), ending with the single amber signal coming on by the clock. Each beat is a discrete mechanical snap (a step landing on schedule), never a smooth float/fade-up drift, never parallax, never a neon pulse. Easing is a crisp ease-out into a hard stop. This is the home page's motion; it is not a hero video and not the console. (Source: `client-decisions.md` §6 + §9 Home; `DESIGN.md` Do's motion; `BRIEF.md` Motion.)
- **Reduced motion:** the sequence collapses to its final state instantly; nothing about comprehension or navigation depends on the animation.
- **Audience routing (the core interaction):** the three callouts are large ruled link targets (>=44px). Hover seats an underline rule / steps the panel one tonal value; focus shows the in-character ruled outline; click navigates to that audience's surface (buyer to `/operations` and `/framework/console`; skeptic to `/operations` failure-and-recovery and `/team`/named clients; evaluator to a `/launches` log with contract addresses). Link text stands alone and names the reader's question. (Source: `client-decisions.md` §9 Home; `DESIGN.md` §5 Navigation.)
- **Scroll reveals (minimal, in-character):** as the flow schematic and proof strip enter, schematic elements may "draw themselves" once (a rule extends, the flow strokes on), one mechanical beat each, not a cascade on every block. Gated on `prefers-reduced-motion`. (Source: `client-decisions.md` §6.)
- **The countdown is sober:** it ticks exactly, calm under deadline; it never adrenalizes (no huge flashing red numbers, no "HURRY"). It is a typographic centerpiece, tabular, in Martian Mono. (Source: `client-decisions.md` §6 + §10; `DESIGN.md` Tabular Numerals Rule.)
- **Motion mechanics (binding):** animate `transform`/`opacity` only, never layout properties; ease-out exponential into a hard stop; no bounce/elastic. (Source: `DESIGN.md` Motion; CLAUDE.md conventions.)

## 8. Content Requirements

Voice is the launch director: operational, calm under deadline, plainspoken-technical, accountable, unshowy. No em dashes anywhere; no AI-slop uplift ("empowering your launch journey," "seamless web3," "unlock the power of," "revolutionize"); no crypto-culture tells ("gm," "wagmi," "to the moon," rocket/moon emoji). (Source: `PRODUCT.md` Brand Personality; `client-decisions.md` §10; content-and-copy hard rules.)

- **Hero headline:** "You have a date. We get you to it." (the locked voice line). A short subhead in the operational voice stating the date-to-live-multi-chain-flow proposition once, concretely (name the lifecycle: presale to claim to stake, on two chains, before the date, runnable by the ops lead). (Source: `BRIEF.md` voice example + Surfaces Home.)
- **Countdown:** a sober tabular countdown to a plausible demo launch T-zero (HH:MM:SS, tabular). Framed as a launch sequence, labeled in-voice (e.g. "Next sequence rehearsal" or a clearly-sandboxed framing), never a fake urgency timer.
- **Primary CTA:** "Start a launch" (verb + object). Secondary/ghost link: "See a launch log" or "Browse the launch manifest" into `/launches`.
- **Flow schematic labels:** the lifecycle stages in plain operator terms (Presale, Soft cap, Hard cap, Sale close, Vesting cliff, Claim opens, Stake), with dimension-style annotations.
- **Three audience callouts** (distinct, each names the reader's real question, in voice):
  - *Buyer (Renske):* the 2am-admin reassurance, routes to Operations / the console. e.g. heading around "You will run this at 2am."
  - *Skeptic (Marcus):* the "what stops a disaster" question, routes to the failure-and-recovery playbook and named clients. e.g. "What stops a disaster."
  - *Evaluator (Sofia):* the "is the proof real" question, routes to a launch log's contract addresses. e.g. "Open it on a block explorer."
  (Source: `BRIEF.md` Users; `client-decisions.md` §9 Home.)
- **Proof / credibility line:** the fourteen-and-counting launches and one or two specific, plausible outcomes (e.g. a claim opened on time for N wallets with zero missing-token tickets), every number linking to its artifact. Numbers are specific and varied, not round-thousand SaaS clichés. (Source: `BRIEF.md` content requirements + testimonials; content-and-copy numbers.)
- **Empty/error/loading copy:** as specified in Key States, all in voice, acknowledge-value-action / what-why-fix.
- **Imagery:** lead on drawn SVG schematic (the flow diagram), built inline in the blueprint language; NO hero photograph (real photography is reserved for `/team`). Any `lib/images.ts` slot the Phase 3.5 manifest assigns to home is rendered visibly at its specified treatment; if home has no photographic slot, that is correct for this surface, and the schematic carries the visual weight. (Source: `client-decisions.md` §9 Home + Imagery axis; `DESIGN.md` §1.)

## 9. Recommended References

Implementation (`craft home`) should load, at minimum:

- **`spatial-design.md`** (required): the title-block composition, the visible drafting grid, dual-register spacing, the section rhythm.
- **`typography.md`** (required): the Saira display title-block treatment, the tabular-figure countdown as a centerpiece, Archivo body at 62-72ch, Martian Mono scoped to on-chain data only.
- **`motion-design.md`**: the one orchestrated page-load sequence, mechanical step beats, reduced-motion collapse, the minimal in-character scroll reveals.
- **`color-and-contrast.md`**: the drenched-blue-plus-one-amber discipline, amber both as text and as a control fill (dark-on-amber, never white-on-amber), AAA on primary body, the watched amber contrast.
- **`interaction-design.md`**: the three audience routes as link affordances, CTA states, focus rings.
- **`ux-writing.md`**: the operational voice, the verb+object CTAs, the in-voice empty/error states.
- **`responsive-design.md`**: hero type at narrow/mid/wide, the three callouts reflowing without becoming identical stacked cards, the countdown staying tabular and legible, 44px targets.

(Per the runner spec, `spatial-design.md` + `typography.md` are always loaded; the rest are added because this brief names motion, color, interaction, copy, and responsive concerns.)

## 10. Open Questions

None blocking. The Client has locked the home treatment (typographic statement + live launch-sequence, no hero image, three distinct ruled audience callouts, committed blueprint, single amber, sober countdown) in `client-decisions.md` §9 and the palette/type/motion/a11y in §§2-8. Two items resolve naturally during build, no Client decision required:

- The exact demo T-zero the hero countdown targets and its precise sandbox label come from the single fully-specified demo launch that drives the console (seeded in `lib/data/mock/data.ts`); home reuses that record so the countdown is consistent with `/framework/console`.
- Whether the proof/credibility line sits above or below the three audience callouts is a craft-time composition call within this layout; both keep numbers linked to artifacts.

---

**CONFIRMED.** Ready for `impeccable craft home`.
