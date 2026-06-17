# Motion plan: Halyard

The motion and interaction layer for the Aphelion Labs portfolio site. Authored in Phase 3.6 (plan mode), in parallel with the Creative Director's imagery work, before the pages are built. This file is the binding contract for Phase 3.7 (scaffold-finalize, which writes the motion tokens and the hover/press utility classes into `app/globals.css`) and for Phase 4.5 (implement mode, which wires the signature element, the page-load orchestration, and the scroll-driven items).

## The motion thesis (one paragraph, the through-line)

Halyard moves like a launch sequence, not a website. The dominant feeling is mechanical, timed, sequence-step-completing: the satisfying click of a step landing on schedule, calm and exact, the way a flight controller's room is busy with real information and completely in control. There is no float, no parallax drift, no spring overshoot, no neon pulse, no aurora, no blob, no particle field, no decorative animation of any kind. Easing is a crisp ease-out into a hard stop (or stepped); never bounce, never elastic, never lazy. Every animation has a job: orient the visitor, show a relationship in the drawing, reward a real action, or express the one emotional payload (the single amber light coming on, meaning the launch is live and under control). The motion amplifies "the drawing is the interface": elements seat into place like a rule drawn with a straightedge, a dimension line measuring out, a value seating into a field. Where amber appears in motion it is held to the One Signal Rule (live / authorized / go / claim-open / T-zero / active step / primary CTA), and the one permitted soft glow is the amber signal's own warm halo at the live moment, scoped to the console live-light and the home load's final beat. `prefers-reduced-motion: reduce` collapses everything to its final state instantly and the site remains fully legible and operable. We animate `transform` and `opacity` only (and `clip-path` / a bounded `filter` sparingly for the amber halo); never layout properties; collapsibles use `grid-template-rows`, never `height`.

## Motion tokens (Phase 3.7 writes these into `app/globals.css`)

DESIGN.md and `.impeccable/design.json` define color, type, spacing, and radius tokens but no motion tokens yet. This section is the source of truth for the motion tokens Phase 3.7 must add to the `:root` block (the `globals.css` placeholder block already reserves `--duration-fast/base/slow` and `--ease-out/in-out`; replace and extend with the full set below). Every motion item in this plan, and every GSAP tween and Framer transition in Phase 4.5, binds to these names. Do not invent new timing values downstream; if a new beat is needed, add a token here first.

Durations (mechanical, brief; a launch check completes well under ~1.5s total):

```css
:root {
  /* Motion: durations (mechanical sequence-step beats, crisp and brief) */
  --motion-duration-instant: 80ms;   /* a tick, a caret flip, a copy-state swap onset */
  --motion-duration-fast: 140ms;     /* hover/press state changes, field arm, chip toggle */
  --motion-duration-base: 240ms;     /* standard scroll reveal, panel tonal step, disclosure */
  --motion-duration-slow: 360ms;     /* a schematic element drawing itself, a longer reveal */
  --motion-duration-stroke: 520ms;   /* the vesting curve / flow-line self-stroke (one beat) */

  /* Motion: page-load orchestration step cadence (Home "systems online") */
  --motion-step-gap: 90ms;           /* the gap between sequential "lights going green" beats */

  /* Motion: easings (ease-out into a hard stop; NO bounce, NO elastic) */
  --motion-ease-out: cubic-bezier(0.22, 1, 0.36, 1);      /* ease-out-quint, the house curve */
  --motion-ease-out-strong: cubic-bezier(0.16, 1, 0.3, 1); /* ease-out-expo, the harder stop for "snap into place" */
  --motion-ease-linear: linear;                            /* meter fill / scrubbed progress only */
  --motion-step-end: steps(1, end);                        /* a discrete mechanical snap (status arming, no in-between) */

  /* Motion: amber live-light halo (the ONE permitted soft glow, amber only) */
  --motion-halo-amber: 0 0 0 1px var(--color-amber), 0 0 16px -2px color-mix(in oklch, var(--color-amber) 55%, transparent);
}
```

Reduced-motion contract for the tokens: Phase 3.7 must also emit a global `@media (prefers-reduced-motion: reduce)` block in `globals.css` that neutralizes token-driven CSS motion at the source, so any CSS transition/animation referencing these tokens collapses even if an individual component forgets to guard. Recommended block:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
    scroll-behavior: auto !important;
  }
}
```

(Framer Motion items honor reduced motion via its built-in reducer / `useReducedMotion`; GSAP items via `gsap.matchMedia({ "(prefers-reduced-motion: no-preference)": ... })`. The global CSS block above is the belt-and-suspenders floor for the hover/press utility classes and any CSS-only animation.)

---

## 1. Signature element

**What it is.** The **Launch Console** at `/framework/console`: a sandboxed, deterministic simulation of one complete token launch lifecycle that the visitor drives. It is the single thing the site is remembered for and the primary showcase of Aphelion's work, because it makes the buyer feel the real instrument instead of reading a promise. It is motion AND interaction fused: a state machine the visitor drives by action (contribute, claim, stake) and by a labeled sim time-advance control (advance to sale open, sale close, cliff passes), with each lifecycle transition rendered as a mechanical sequence-step beat.

**Where it lives.** `/framework/console` (the buyer-flow console, on the cyanotype blue). A lighter teaser version of the same visual vocabulary appears on `/framework` (the console teaser block) and a sober tabular countdown appears in the Home hero; all three reuse the single seeded demo-launch record so the numbers never disagree.

**The animated sub-elements (what actually moves):**

1. **The lifecycle spine (status indicator stepping through stages).** A horizontal (wide) / vertical (narrow) launch-sequence of named states: Pre-sale, Live, Soft cap, Hard cap / Closed, Cliff pending, Claim open, Claimed, Staked. The current step is marked amber; completed steps are drafting-green with a glyph; pending steps are pale-cyan linework. On each transition the step **snaps** from pending to active (amber) to complete (green) as a discrete mechanical beat. This is both wayfinding and the motion centerpiece.
2. **The cap/progress meter (fills with contributor count + amount).** A ruled, dimensioned recessed-well track with a chalk fill, amber tick marks at the soft-cap and hard-cap dimensions, percentage in tabular Martian Mono. On each contribution the fill **seats** to its new value in a discrete confident increment (not a smooth continuous creep; a step landing), and the tabular percentage and contributor count reflow on tabular figures so digits never jiggle.
3. **The amber "live" light coming on.** At the Pre-sale -> Live transition the single amber signal turns on, carrying its warm halo (`--motion-halo-amber`), the one place the soft glow appears in the product besides the home load's final beat. This is the pivotal beat: the launch is genuinely live.
4. **The vesting curve drawing itself (timeline of cliff + linear release).** A real cliff-then-linear cumulative-unlock curve, drawn as blueprint linework (chalk / pale-cyan stroke on the ground), tied to the demo launch's real dates. On reveal it **strokes itself along its path once** (TGE step, flat across the cliff, linear ramp to 100%) as a single mechanical beat. An amber "today" marker sits on the curve at the current unlocked % only while the demo launch is in its live/vesting window. Hovering or keyboard-focusing a sample point surfaces a ruled dimension-callout readout (date + unlocked %), not a rounded tooltip.
5. **The claim unlocking at the cliff.** When the sim clock reaches the cliff, the claim step "clicks" complete (amber -> drafting-green), and the claim control becomes the live primary action. The promise the buyer most needs to trust, made literal as a step completing on schedule.

**What triggers it.** Three triggers, composed: (a) **user action** (contribute moves the meter, claim when open, stake when claimed); (b) a labeled **sim time-advance stepper** tied to the spine steps (each advance is one mechanical beat, sober, never an adrenalized fast-forward); and (c) **GSAP ScrollTrigger scrubbing** as the secondary read: scrolling the console section scrubs the lifecycle forward through its stages so a visitor who only scrolls still sees the sequence tick through GO states (the spine advances, the meter seats, the curve strokes, the amber light comes on) without having to click. The scroll-scrub and the driven state machine share one timeline so they never fight: scroll sets a target stage, user actions advance from there, and the sim stepper is the explicit control. (Resolution of console Open Question 2: a discrete stepper is the primary affordance; ScrollTrigger scrub is the passive secondary read, not a scrubber-as-primary-control.)

**Mechanism.** `GSAP timeline` + `GSAP ScrollTrigger` + a small amount of `SVG` path animation for the curve and the status-indicator glyphs, all driven through `useGSAP` in a `"use client"` component, with `gsap.context()` cleanup. Rationale: this is the definitional GSAP case, a real multi-cue timeline (well over ~3 cues), scroll-driven scrubbing, and the signature element, with state-machine-driven seeking (`timeline.tweenTo(label)` / `timeline.seek(label)`) that Framer's declarative model does not serve cleanly. The curve self-stroke uses `stroke-dashoffset` (SVG) tweened by GSAP (a `getTotalLength()` dash technique) rather than SMIL, so it shares the same timeline and the same reduced-motion gate. The cap meter fills via `transform: scaleX()` on the fill rect (transform-only, GPU-friendly), with the meter's value seated by GSAP `to()` with `--motion-ease-out-strong` for the "snap" feel. The amber halo is a `box-shadow`/`filter` toggle (`--motion-halo-amber`) class applied at the live beat (bounded paint area, the small live-light element only).

**Perf budget.** The console is a heavy interactive component and lives below the fold of `/framework` and is its own route; lazy-load the driveable build with `next/dynamic` (`{ ssr: false }` is acceptable here since it is a client state machine) so it never blocks first paint of the pages that link to it. The console route itself renders its static structure server-side (the title block, the spine skeleton, the labels, the disconnected starting state) so it is legible immediately; the GSAP timeline attaches on mount. SVG node counts stay modest (the curve is a single path plus axis ticks; the spine is a row of ruled nodes). `ScrollTrigger.refresh()` is called after the console mounts and after any layout-mutating state change. Register `ScrollTrigger` once at module scope. Target 60fps on the meter and spine transitions (transform/opacity only). No layout thrash: the meter is `scaleX`, not `width`; the spine marker is `transform`, not left/margin.

**Reduced motion.** Gate all console animation on `gsap.matchMedia({ "(prefers-reduced-motion: no-preference)": ... })`. Under reduce: the spine shows the current stage statically (no snap), the meter jumps to its value instantly, the curve renders fully drawn (no self-stroke), the amber light is simply on/off with no halo transition, and the ScrollTrigger scrub is disabled (the state machine still advances by click). The console remains fully operable and the lifecycle fully comprehensible without a single animated transition. This is non-negotiable and is the acceptance test for the signature element.

**Structural markup the craft runner must lay down in Phase 4 (so Phase 4.5 attaches motion without restructuring).** The console craft runner must build the DOM with these named hooks. Phase 4.5 resolves refs/selectors to exactly these:

- A scope container: `<section ref={consoleRef} data-motion="console-root">` wrapping the whole buyer-flow console (the `useGSAP` scope and the `ScrollTrigger` trigger).
- The lifecycle spine: a `<ol data-motion="lifecycle-spine">` with one `<li data-motion="lifecycle-step" data-step="presale|live|soft-cap|hard-cap|closed|cliff-pending|claim-open|claimed|staked" data-state="pending|active|complete">` per stage. Each step's state glyph is an inline `<svg>` with a named path (`data-motion="step-glyph"`) so the check/active mark can be drawn/swapped. The `data-state` attribute is the single source of truth the motion reads and writes; the craft runner sets the initial `data-state`, the motion (and the state machine) update it.
- The cap meter: a `<div data-motion="cap-meter">` containing a recessed track `<div data-motion="cap-track">`, a fill element `<div data-motion="cap-fill">` (the element GSAP scales via `transform-origin: left center`), the soft/hard cap tick marks `<span data-motion="cap-mark" data-cap="soft|hard">`, and a tabular readout `<span data-motion="cap-readout">` (percentage + raised amount + contributor count, Martian Mono tabular). The fill must start at `transform: scaleX(0)` with `transform-origin` set so motion only writes `scaleX`.
- The amber live-light: a `<span data-motion="live-light" data-live="false">` element (the craft runner styles its off state; motion toggles `data-live` and applies the halo class). It must be a small bounded element, not a full-width bar, so the halo's paint area is small.
- The vesting curve: a clean inline `<svg data-motion="vesting-curve">` with the release curve as a single `<path id="vesting-path" data-motion="vesting-path">` (one path, so `getTotalLength()` + dashoffset works), the axis ticks and dimension labels as sibling elements, the focusable sample points as `<circle data-motion="vesting-sample" tabindex="0" data-pct="..." data-date="...">` (TGE, cliff end, quarter marks, full vest, per launch-detail Open Question 3), and an amber `<g data-motion="vesting-today">` "today" marker (hidden unless the launch is live/vesting). The path's `stroke-dasharray`/`stroke-dashoffset` are set by GSAP, not authored inline, so the static (reduced-motion) state is the fully drawn curve.
- The countdown: a `<div data-motion="countdown">` with tabular-figure digit groups (`<span data-motion="countdown-unit" data-unit="hh|mm|ss">`) in Martian Mono, so the digit reflow stays on tabular figures.
- Each driveable control carries a stable `data-motion` hook: `data-motion="contribute-action"`, `data-motion="claim-action"`, `data-motion="stake-action"`, `data-motion="sim-advance"` (the time-advance stepper), `data-motion="reset-sim"`.

**Imagery slot needed for the signature element.** The console is drawn entirely in HTML/CSS/SVG (blueprint linework), so it needs **no photographic imagery slot**. It needs one piece of *art* that is built inline, not sourced: the schematic vocabulary itself (the curve, the meter, the spine glyphs). To flag for the Creative Director: I am **not** requesting a raster slot in `lib/images.tsx` for the console. The one imagery-adjacent dependency is an Open Graph / share card consideration only (out of scope for motion). If the Creative Director's imagery-plan wants a single hero-of-the-console still for social/OG, that is a `console-og` slot decision for them; the live signature element does not consume it. **Net: no imagery-plan slot is required for the signature element; the creative director need not reserve one on motion's behalf.**

---

## 2. Page-load orchestration

**Where.** Home (`/`) only. One orchestrated "systems coming online" reveal on first paint, over the hero title-block composition. This is the home page's signature motion (distinct from the console, which is the site's signature interactive element). No other page gets an orchestrated load; the rest use the standard scroll-reveal vocabulary (Section 3) so the load stays special to Home.

**What it reveals, in order (a single staged sequence, well under ~1.5s total).** Each beat is a discrete mechanical snap (a step landing on schedule), not a smooth fade-up drift, never parallax, never a neon pulse:

1. **Title-block rules seat in** (~0ms start). The hairline rules framing the hero title block draw/seat (a fast `scaleX`/`scaleY` from the rule's origin, or `clip-path` inset wipe), establishing the drawing's frame first. ~140ms.
2. **The headline sets** ("You have a date. We get you to it."). The Saira display headline snaps in as a block (opacity 0->1 with a 6-8px `translateY` settle on `--motion-ease-out-strong`), reading as the title-block lettering landing. ~160ms, beginning ~`--motion-step-gap` after beat 1.
3. **The countdown digits set.** The tabular Martian Mono countdown seats in (opacity + a tiny `translateY`), then begins ticking. Digits are tabular so nothing reflows. ~140ms.
4. **The status checklist arms down a list** ("lights going green down a checklist"). A short staged sequence of status rows (the systems-online lines) each arm in order with `--motion-step-end` / `steps(1)` discreteness, one after another at `--motion-step-gap` spacing, each landing with a drafting-green confirm glyph. This is the "checklist completing" heart of the load. ~3 to 5 rows, ~90ms apart.
5. **The single amber signal comes on by the clock** (the final beat). The one amber element in the hero (the primary CTA "Start a launch", or a small amber T-zero indicator by the countdown) turns on last, carrying the amber halo (`--motion-halo-amber`) as the "light coming on" payoff. This is the emotional landing: the launch reads as authorized. ~180ms.

Total budget: roughly 900ms to 1.2s end to end, comfortably under the ~1.5s ceiling. The hero is visible and stable fast: the headline text is in the DOM and painted immediately (it is the LCP element); the orchestration animates `opacity`/`transform` over already-painted, already-laid-out content, so there is no layout shift and no blocking work. Nothing on load does a big blur/filter pass (the only filter is the small amber halo on the final beat, bounded to the small CTA/indicator element), no synchronous expensive work, no giant image (Home has no hero photograph by design).

**Mechanism.** `GSAP timeline`. Rationale: this is a proper sequenced multi-cue timeline (5 ordered beats with position offsets and the `steps(1)` checklist stagger), which is exactly GSAP's wheelhouse and cleaner than orchestrating five staggered Framer variants with delays. Implement in a small `"use client"` hero component via `useGSAP(() => {...}, { scope: heroRef })`, bind durations to `--motion-duration-fast`/`base` and the step gap to `--motion-step-gap` (read via `getComputedStyle`), easings to `--motion-ease-out-strong`. Gate on `gsap.matchMedia({ "(prefers-reduced-motion: no-preference)": ... })`.

**Perf note.** Pre-paint the final state in CSS so there is no flash-of-unstyled or hidden-then-pop on slow JS: set the hero's animated parts to their *visible* final state by default in CSS, and only if `(prefers-reduced-motion: no-preference)` AND JS is ready, set them to the from-state and play (GSAP's `from()`/`fromTo()` with an immediate `gsap.set` of the from-values inside the matchMedia callback). This guarantees: reduced-motion users and no-JS users see the finished hero instantly; motion users see the orchestration. The countdown's `setInterval`/`requestAnimationFrame` tick is independent of the orchestration timeline and starts after beat 3.

**Reduced motion.** The entire sequence collapses to its final populated state instantly (matchMedia: the `no-preference` branch simply does not run; the CSS default is the final state). The amber signal is on, the checklist is armed, the countdown is ticking, with zero animated transitions. Comprehension and navigation never depend on the animation.

**Structural markup the craft runner must lay down (Home hero).**

- Hero scope: `<section ref={heroRef} data-motion="hero-load">`.
- Title-block frame rules: the hairline rule elements carry `data-motion="hero-rule"` (so the seat-in can target them) with a defined `transform-origin`.
- Headline: `<h1 data-motion="hero-headline">`.
- Countdown: reuse the `data-motion="countdown"` contract from Section 1 (Home's countdown shares the console's seeded T-zero).
- Status checklist: `<ul data-motion="hero-checklist">` with `<li data-motion="hero-check" data-armed="false">` rows; the confirm glyph is an inline `<svg data-motion="check-glyph">`. The craft runner renders these in their final (armed) visual state in CSS by default; the motion sets them to unarmed then arms them in sequence.
- Amber signal: the primary CTA (or T-zero indicator) carries `data-motion="hero-signal"` so the final beat can apply the halo class.

---

## 3. Scroll-reveal vocabulary

**The shared recipe.** Subtle, ease-out, **once** (never re-animate on scroll back up). The site is blueprint-dark and dense, so reveals are quiet: a `translateY(8px)` + `opacity 0->1`, on `--motion-ease-out`, over `--motion-duration-base` (240ms), triggered when the element is ~15% into the viewport (Framer `whileInView` with `viewport={{ once: true, amount: 0.15 }}`, or a one-shot `IntersectionObserver` for CSS items). This is the default for "a section rising in as it enters." It must read as the drawing settling onto the sheet, not a marketing fade-up cascade. No stagger on plain text blocks beyond a single beat; group a section's parts into one reveal, not a dozen scattered ones.

**The in-character variant ("the drawing completing itself").** For genuinely schematic elements (a rule extending, a dimension line measuring out, the flow diagram strokes, the vesting curve, the cap-meter track seating), the reveal is a single mechanical "draw" beat: a hairline rule `scaleX` from its origin (`--motion-duration-base`), a curve/flow-line `stroke-dashoffset` self-stroke (`--motion-duration-stroke`), or a dimension mark wiping in via `clip-path`. One beat per element, mechanical, ease-out into a hard stop. If a schematic reveal does not read as "the drawing completing itself," it does not ship. Used sparingly, not on every block.

**Mechanism split.** `Framer Motion whileInView` (via impeccable `animate`) for the standard `translateY(8px)`/opacity reveal everywhere. `GSAP ScrollTrigger` only where the reveal is **scrubbed, pinned, or part of a multi-step scene**: that is exclusively the console lifecycle scrubbing (Section 1). The schematic self-stroke reveals (flow diagram on Home, the system diagram on `/framework`, the vesting curve on launch-detail) are **GSAP-triggered but not scrubbed** (a one-shot `ScrollTrigger` with `once: true` firing a `stroke-dashoffset` tween) because the dash technique wants GSAP and they share the gsap-react cleanup; everything else is Framer. CSS is not used for scroll reveals (IntersectionObserver-based CSS is the fallback only if a component must stay non-JS; none currently requires it).

**Per page (which sections reveal, the transform, the threshold):**

- **Home (`/`).** Hero: no scroll reveal (it owns the page-load orchestration). The proposition text block: standard reveal (`translateY(8px)`/opacity, once, 15%). The **presale-to-claim-to-stake flow schematic**: in-character self-stroke (the flow line strokes on, labels seat after, GSAP one-shot ScrollTrigger). The three audience callouts: standard reveal, **one beat for the group** (not three separate staggered fades, so they never read as three identical cards animating in sequence). The proof/credibility strip: standard reveal; the count may use the delight number count-up (Section 5). Closing CTA band: standard reveal.
- **Launches (`/launches`).** Header/title block: standard reveal. The manifest table: the table arrives populated (server-rendered); rows do **not** stagger-cascade (a dense manifest cascading row-by-row reads as frantic, against the brand). At most, the table region does one standard reveal as a block on first enter. Skeleton-to-row on client refilter is a micro-state (Section 4), not a scroll reveal. Filter rail: no reveal (it is chrome, present immediately).
- **Launch detail (`/launches/[slug]`).** Title block: standard reveal. Prose blocks ("what the team needed", outcome): standard reveal, one beat each. The configuration data sheet: standard reveal as a block. The **vesting curve**: in-character self-stroke (GSAP one-shot ScrollTrigger, `stroke-dashoffset`). The **kickoff-to-claim-open timeline**: in-character, the sequence steps seat in order as a short stagger (mechanical, `--motion-step-gap`), the claim-open amber step landing last. Contract-address table: standard reveal as a block (no per-row cascade; it is dense proof, present and calm).
- **The Framework (`/framework`).** Title block: standard reveal. The **system diagram (centerpiece)**: in-character, the module blocks seat and the ruled connectors stroke on (GSAP one-shot ScrollTrigger, a small timeline: blocks fade/seat, then connector lines `stroke-dashoffset`). The **EVM-and-Solana parity drawing**: in-character, the shared-spine centerline strokes, the two columns seat. The **re-skinning drawing**: standard reveal. The console teaser: standard reveal (its internal countdown ticks; the full lifecycle is on the console route).
- **Launch console (`/framework/console`).** The signature element; its motion is the GSAP timeline + ScrollTrigger scrub (Section 1), not the standard vocabulary. The admin-panel preview (plan-paper) seats in as a standard reveal when revealed.
- **Tiers (`/tiers`).** Title block: standard reveal. The comparison spec schedule: standard reveal as a block; the ruled matrix rules may draw in once (in-character, a light `scaleX` of the bounding rules) but the rows do not cascade. Add-ons strip: standard reveal. The decision guide: standard reveal; if drawn as a ruled branch, the leader lines may stroke on (in-character, one beat). CTA band: standard reveal.
- **Operations (`/operations`).** Each of the four ruled regions (`OPS-00`..`OPS-04`) title block: standard reveal as the region enters. The runbook timeline: in-character, the active-phase marker seats; steps do not all cascade (they are disclosures, collapsed by default). Guardrails register: standard reveal as a block. Failure playbook: standard reveal per region. Named operators: standard reveal. (Disclosure open/close is a micro-state, Section 4, not a scroll reveal.)
- **Team (`/team`).** Title block + standfirst: standard reveal. The roster entries: in-character "ruled panel seating" reveal, **one mechanical beat per entry** (a panel's hairline rules seat, then the portrait + text settle), founders first then contractors, but a short controlled stagger (not a fade-up cascade) honoring client-decisions Q6. The why-us block + CTA: standard reveal.
- **Start a launch (`/start`).** Title block: standard reveal. The form is present immediately (it is the task; do not gate fields behind scroll). No scroll-reveal on the form body; its motion is the field-arm and derived-readout micro-states (Section 4).

**Reduced motion.** All reveals collapse to final state instantly (Framer reducer for `whileInView` items; the GSAP one-shot stroke reveals are inside `gsap.matchMedia` so the `no-preference` branch is skipped and the schematic renders fully drawn). Nothing about reading the page depends on a reveal.

---

## 4. Hover and press utility classes

**This is the contract with Phase 3.7 (scaffold-finalize).** Phase 3.7 implements every class below in `app/globals.css`, mechanically, from this spec. Every page then picks them up by name. The classes go through CSS (so they read as `CSS transition` in the decision audit) even though Framer Motion is in the stack: hover/press is element-local state, CSS does it with the least overhead and the most reliable `prefers-reduced-motion` / `pointer: coarse` handling. Phase 4.5 applies the existing class names rather than reinventing the styles.

**Global rules binding all classes below:**
- They transition **only** `transform`, `opacity`, `background-color`, `border-color`, `color`, `box-shadow`, `text-decoration-color` (never layout properties). Timing: `--motion-duration-fast` (140ms) on `--motion-ease-out` unless noted.
- **No bounce, no spring, no scale-up-past-1 overshoot.** Press is a 1px downward translate or an opacity/value step, never a springy scale.
- `:focus-visible` shows the in-character ruled outline (2px chalk-white or amber, at a 2px offset) and is **never removed**; focus styles are defined alongside hover so keyboard users get an equivalent affordance.
- `@media (pointer: coarse)` degrades hover to nothing (touch has no hover) and relies on `:active` for press feedback; any hover-only affordance has an always-visible or active-state equivalent on coarse pointers. Touch targets stay >=44px (a layout concern the classes assume).
- The global reduced-motion block (Section "Motion tokens") zeroes the transition durations, so these classes snap to their end state under `prefers-reduced-motion: reduce` while still changing state (the state change is information; only the animation is removed).

**The classes:**

1. **`.hover-lift-step`** (tonal-step lift, no shadow). On `:hover` (fine pointer): steps the background one tonal value up the blue ramp (`--color-ground` -> `--color-raised`, or `--color-raised` -> a defined hover tone) and brightens the bounding hairline toward full chalk. On `:active`: a 1px `translateY(1px)` press. On `:focus-visible`: the 2px ruled chalk outline. `@media (pointer: coarse)`: no hover tonal step; `:active` keeps the 1px press. No `box-shadow` ever (No-Shadow Rule). **Applies to:** launches table rows, tier comparison columns/blocks, team roster entries, operations disclosure rows, any value-stepped panel that is a link/affordance, the framework module blocks (their non-amber hover state).

2. **`.btn-amber`** (primary amber CTA). Rest: `--color-amber` fill, dark `--color-well-deep` text (never white-on-amber). On `:hover` (fine): fill steps to `--color-amber-bright`. On `:active`: 1px `translateY(1px)` press (the "go" control physically depressing). On `:focus-visible`: 2px ruled chalk-white outline at 2px offset. `@media (pointer: coarse)`: no hover brighten; `:active` press only. The amber halo is **not** part of the resting CTA (the halo is reserved for the live-light moments); a hovered CTA brightens, it does not glow. **Applies to:** the single primary CTA per page ("Start a launch", "Open the launch console", "Start your launch plan", "Contribute", "Claim tokens", "Stake tokens", the form submit).

3. **`.btn-secondary`** (secondary control). Rest: `--color-ground` fill, chalk hairline border, chalk text. On `:hover` (fine): lifts one tonal step to `--color-raised`. On `:active`: 1px press. On `:focus-visible`: 2px ruled outline. Coarse: active press only. **Applies to:** secondary actions site-wide (the non-amber buttons), "Reset simulation", "Amend the plan", "Reload"/"Retry" actions.

4. **`.btn-ghost` / `.underline-draw`** (tertiary/inline link affordance). Rest: transparent, chalk or pale-cyan text, `text-decoration-color: transparent` (or no underline). On `:hover` (fine): a drawn underline rule seats in (`text-decoration-color` transitions to chalk, or a `::after` 1px rule grows via `transform: scaleX()` from the left). On `:active`: slight opacity step. On `:focus-visible`: 2px ruled outline (not just the underline). Coarse: the underline shows on `:active`; for always-link contexts it may rest underlined. **Applies to:** inline text links, ghost actions, "View log" affordance hint text, prev/next launch links, footer links, the "See the fourteen launches" secondary link.

5. **`.nav-link`** (top-bar navigation). Rest: pale-cyan, uppercase Archivo label. On `:hover` (fine): chalk, with an underline rule seating in beneath. The **active route** carries a short amber tick beneath it (`.nav-link[aria-current="page"]` / `.nav-link-active`), the only amber in the chrome, marking "you are here". On `:focus-visible`: 2px ruled outline. Coarse: no hover; the active-route amber tick is always visible; tap target >=44px. **Applies to:** the NavBar links in the global shell.

6. **`.chip-filter`** (filter chips, chain/tier/stage). Rest: `--color-well` background, pale-cyan uppercase label, low-alpha chalk hairline. On `:hover` (fine): hairline brightens, slight background step. **Active state `.chip-filter-active` / `[aria-pressed="true"]`:** steps to `--color-raised`, chalk label, a **left amber tick** (the only amber in the filter rail, marking "this selection is on"). On `:active`: 1px press. On `:focus-visible`: 2px ruled outline. Coarse: no hover; active/pressed state is the affordance; >=44px target. Transition `background-color`/`border-color`/`opacity` only (the amber tick appears via opacity/transform, not a layout change). **Applies to:** the launches filter chips, the chain multi-select cells on `/start`, any chain/tier/stage badge that toggles.

7. **`.field-arm`** (form field focus/armed). Rest: `--color-well` background, chalk hairline (heavier on the bottom edge, like a fill-in field). On `:focus-within` / `:focus-visible`: the bottom rule brightens to full chalk and a **2px amber underline seats in** (the field is "armed"); crisp `--motion-ease-out`, no glow, no blur. Error variant `.field-error`: signal-red bottom rule + red glyph + message (paired, never red alone). Disabled `.field-disabled` / `[disabled]`: muted, lower-contrast, obviously inert (never a faint amber). Coarse: the armed underline appears on focus (tap focuses); behavior identical. **Applies to:** all `/start` inputs (date, raise-target range readout, the text fields), the console contribution input, any text/number input site-wide.

8. **`.press-step`** (generic discrete press for non-button controls). On `:active`: a 1px `translateY(1px)` or a one-step opacity drop, no scale. On `:focus-visible`: 2px ruled outline. Coarse: active state only. **Applies to:** the sim time-advance stepper, the vesting-curve sample points (focus + active), toggles/segmented controls (vesting/staking yes-no), accordion/disclosure triggers (combined with `aria-expanded` styling), sort-column headers.

9. **`.copy-affordance`** (copy-to-clipboard, contract addresses). Rest: a square ghost/secondary control adjacent to the mono address, chalk/pale-cyan glyph. On `:hover` (fine): glyph brightens to chalk, background steps one tonal value. On `:active`: 1px press. **Success state `.copy-affordance-copied`** (toggled by JS for ~1.5s): swaps to a drafting-green check glyph + "Copied" label (never color-alone), then reverts. On `:focus-visible`: 2px ruled outline; accessible label required ("Copy {role} contract address"). Coarse: no hover; the success state and the press feedback carry it; >=44px target. **Applies to:** every copyable contract address (launch detail, console, anywhere a contract is referenced), and any copy control.

**Surface -> class mapping (summary):**
- Nav links -> `.nav-link`.
- Primary amber CTA -> `.btn-amber`. Secondary buttons -> `.btn-secondary`. Inline/tertiary links + ghost actions -> `.btn-ghost` / `.underline-draw`.
- Launches table rows -> `.hover-lift-step` (+ `.press-step` for keyboard activation feel). Sort headers -> `.press-step`.
- Filter chips / chain-tier-stage toggles -> `.chip-filter` (+ `.chip-filter-active`).
- Tier comparison columns/blocks -> `.hover-lift-step`.
- Team roster entries -> `.hover-lift-step`.
- Operations disclosure rows + framework module blocks -> `.hover-lift-step` + `.press-step`.
- Form fields (start, console contribution) -> `.field-arm` (+ `.field-error` / `.field-disabled`).
- Toggles / segmented controls / sim stepper / vesting sample points -> `.press-step`.
- Copy-to-clipboard (contract addresses) -> `.copy-affordance` (+ `.copy-affordance-copied`).

---

## 5. Micro-state recipes

The transient, in-component state transitions this app needs (drawn from the briefs). Each is mechanical, transform/opacity (or `grid-template-rows` for collapsibles), ease-out, reduced-motion-safe.

- **Form submit (`/start`): idle -> submitting -> success/error.** On valid submit, the `.btn-amber` enters a busy state (label swaps to "Filing your plan ...", control non-interactive, reads as busy not disabled-amber). On success, the form column is **replaced in place** by the recommendation readout (a `AnimatePresence` crossfade/seat: the form opacity/translateY out, the readout opacity/translateY in, one beat, `--motion-duration-base`); the matched tier's amber tick seats in last (the "this is the live recommendation" beat). On error, the submit-zone error message seats in (signal-red + glyph + words), entries preserved. **Mechanism:** Framer Motion `AnimatePresence` (via impeccable `animate`). **Trigger:** server-action result. **Perf:** the readout is small; no layout thrash; reduced-motion swaps instantly.
- **Console transaction status / connection states.** Connecting (wallet modal in-progress), connected, wrong-network, switching: each status line seats in (opacity/translateY one beat) with its glyph; wrong-network is signal-red + words, routes to the network-switch modal. **Mechanism:** Framer `AnimatePresence` for the inline status panels; the modals themselves are the UI-pattern modal primitive (centered, focus-trapped), **not motion-designer territory** per the brief, beyond the standard backdrop fade + sheet-up-on-mobile which the modal primitive handles. **Trigger:** state machine. **Perf:** inline panels, transform/opacity only.
- **Filter changes (`/launches`): items re-flow, do not pop.** When chips toggle and the manifest re-filters, the visible rows re-flow with a layout animation (Framer `layout` / a FLIP-style position transition) so rows that remain slide to their new position rather than snapping/popping; rows leaving fade out, rows entering fade in (`AnimatePresence`). The result count reflows on tabular figures. **Mechanism:** Framer Motion `layout` + `AnimatePresence` (via impeccable `animate`). **Trigger:** chip toggle / clear filters. **Perf:** transform-based FLIP only; cap the animated set to the visible viewport rows; reduced-motion -> instant re-order, no slide. Keep it subtle and brief (`--motion-duration-base`); a dense manifest must not look frantic.
- **Skeleton -> row (`/launches`, `/operations` named operators, `/team` roster, Home proof strip).** On client-side fetch/refilter, ruled hairline skeleton rows render, then resolve to real rows (opacity/translateY one beat, no shimmer-gradient, no spinner). **Mechanism:** Framer `AnimatePresence` (or a CSS opacity swap). **Trigger:** data resolve. **Perf:** no shimmer animation (and none under reduced motion).
- **Accordion / disclosure (`/operations` runbook steps + failure scenarios).** Real height transition via **`grid-template-rows: 0fr -> 1fr`** (never `height`), the content wrapper `overflow: hidden`, content opacity following. The trigger row shows `aria-expanded` styling and a dimension-mark caret that flips (`transform: rotate`, `--motion-duration-fast`). **Mechanism:** `CSS transition` on `grid-template-rows` (the disclosure is element-local; impeccable's accordion idiom uses exactly this). **Trigger:** click/Enter/Space on the disclosure trigger. **Perf:** `grid-template-rows` + opacity only, no layout thrash of siblings; reduced-motion -> instant open/close (toggle still works).
- **Tab / region switch (`/framework/console` buyer-vs-admin, if a toggle is used).** The blue-console-to-plan-paper-admin flip is a deliberate beat: the outgoing panel opacity/translateY out, the incoming plan-paper panel in (`AnimatePresence`, `--motion-duration-base`), marking "now you are seeing the operator's printed plan". **Mechanism:** Framer `AnimatePresence`. **Trigger:** the admin toggle. **Perf:** transform/opacity; reduced-motion -> instant.
- **Sort caret (`/launches`).** The active sort column's caret seats/flips (`transform`, `--motion-duration-fast`). Non-amber (sorting is not "live/go"). **Mechanism:** `CSS transition`. **Trigger:** column header click.
- **Copy success (contract addresses).** Handled by `.copy-affordance-copied` (Section 4): green check + "Copied" for ~1.5s, then revert. **Mechanism:** `CSS transition` (class toggled by JS). **Trigger:** clipboard write success.
- **Vesting-curve hover/focus readout (launch detail + console).** Hovering/focusing a sample point seats in a ruled dimension-callout (date + unlocked %), a thin leader line + mono numerals, square corners (not a rounded tooltip). **Mechanism:** `CSS transition` for the readout opacity (the curve self-stroke is GSAP, Section 1); the readout content is data-bound. **Trigger:** pointer hover / keyboard focus on `data-motion="vesting-sample"`. **Perf:** opacity/transform; reduced-motion -> readout appears instantly on focus.
- **Urgency annotation + live tier preview (`/start`).** As the date field changes, the urgency annotation computes and **seats in** (a value seating, one beat, calm, never an animated alarm); as scope toggles, the live tier preview value seats in. Three sober bands (chalk normal / amber rush-eligible / signal-red under-2-weeks), each paired with words. **Mechanism:** Framer Motion (via impeccable `animate`) or `CSS transition` on the readout swap. **Trigger:** field change. **Perf:** tiny text readouts; reduced-motion -> instant.

---

## 6. Delight moments (one or two, not everywhere)

Held to two, at meaningful spots, in the mechanical brand voice (a sequence step completing, never a whimsical bounce):

1. **The amber live-light coming on (the signature delight).** At the console's Pre-sale -> Live transition (and as the final beat of the Home page-load), the single amber signal turns on with its warm halo (`--motion-halo-amber`), a `box-shadow`/bounded-`filter` swell over ~`--motion-duration-base` into a hard stop. This is the one unexpected, emotionally-loaded touch the whole system builds toward: the launch is live, the light is on, and it means something because amber is rationed everywhere else. **Mechanism:** part of the `GSAP timeline` (console) / `GSAP timeline` (home load); the halo is a `CSS`-defined class (`--motion-halo-amber`) toggled at the beat. **Trigger:** the live state. **Perf:** bounded paint (the small live-light element only); reduced-motion -> the light is simply on, no halo swell.

2. **The proof count-up (Home credibility strip), once.** The "fourteen-and-counting launches" figure (and one named-outcome number) counts up from 0 to its value a single time when the proof strip first enters the viewport, in tabular Martian Mono so digits do not reflow, ease-out into a hard stop, then holds. It reads as a counter settling on its reading, not a slot machine. Every number still links to its artifact. **Mechanism:** `Framer Motion (via impeccable animate)` (a `whileInView`-gated count, or impeccable's `delight` number-count recipe). **Trigger:** `whileInView`, `once: true`. **Perf:** trivial; reduced-motion -> the final number renders instantly with no count.

(Deliberately NOT delight: no 404 easter egg beyond the in-voice copy the briefs already specify, no hover toys, no confetti on submit, which the `/start` brief explicitly rejects. Two is the cap; the restraint is the brand.)

---

## 7. Performance and accessibility (non-negotiable, restated)

- **Animate `transform` and `opacity` only**, plus `clip-path` and a small bounded `filter`/`box-shadow` for the amber halo (paint area limited to the small live-light/CTA element). **Never** animate `width`/`height`/`top`/`left`/`margin`/`padding`; collapsibles use `grid-template-rows`. The cap meter is `scaleX`, not `width`.
- **`prefers-reduced-motion: reduce` honored everywhere, per mechanism:** Framer Motion items via its built-in reducer / `useReducedMotion`; CSS items via the global `@media (prefers-reduced-motion: reduce)` block (Section "Motion tokens") plus per-class behavior; GSAP items via `gsap.matchMedia({ "(prefers-reduced-motion: no-preference)": ... })` (the `no-preference` callback reverts automatically when the query stops matching). Acceptance test: with reduce on, the Home hero is instantly final, the console is fully operable with no animated transitions, every reveal is final, every disclosure still toggles.
- **Ease-out exponential curves** (`--motion-ease-out` = ease-out-quint, `--motion-ease-out-strong` = ease-out-expo) and `steps(1)` for discrete snaps; **no bounce, no elastic, no spring** anywhere.
- **Heavy interactive components are lazy-loaded.** The driveable console is `next/dynamic` (below the fold of `/framework`, its own route otherwise); it never blocks first paint of the linking pages. Below-the-fold GSAP scenes attach on mount; `ScrollTrigger` is registered once at module scope and `refresh()`ed after layout-mutating changes.
- **The hero is fast.** Home's LCP element (the Saira headline) is in the DOM and painted immediately; the orchestration animates already-painted content (no layout shift, no blocking JS, no giant image, Home has no hero photo). The final state is the CSS default so no-JS and reduced-motion users get the finished hero with zero wait.
- **Framer Motion bundle discipline:** prefer `m` + `LazyMotion` (impeccable's pattern) so the everyday motion layer stays light where it matters.
- **Focus is never removed**; focus-visible rings are the in-character 2px ruled chalk/amber outline at a 2px offset, defined alongside every hover state. Touch targets >=44px. Disabled controls read as genuinely inert (muted, lower-contrast), never a washed-out amber that still looks clickable.

---

## 8. Decision audit (per item: mechanism + one-line why)

The mechanism is one of the seven: `CSS transition`, `CSS animation`, `Framer Motion (via impeccable animate)`, `GSAP core`, `GSAP timeline`, `GSAP ScrollTrigger`, `SVG SMIL/JS`.

**Signature element (Launch Console):**
- Lifecycle spine stepping through stages -> **GSAP timeline** + the state machine drives `data-state`. Why: a real multi-cue sequence with state-driven seeking; GSAP's timeline `seek`/`tweenTo` fits a state machine better than declarative Framer.
- Cap meter fill (scaleX, snap to value) -> **GSAP core** (a `to()` on `scaleX` with `--motion-ease-out-strong`). Why: discrete value-seating tied to user action, part of the same GSAP scope, transform-only.
- Amber live-light coming on (+ halo) -> **GSAP timeline** beat applying a **CSS** halo class. Why: it is a cue in the lifecycle timeline; the halo itself is a CSS token, not animated geometry.
- Vesting curve self-stroke -> **GSAP timeline** driving SVG `stroke-dashoffset` (a `getTotalLength()` dash technique). Why: shares the console timeline and the gsap-react cleanup; chosen over SMIL so reduced-motion (final drawn state) and the shared gate are trivial.
- Lifecycle scroll-scrub (passive secondary read) -> **GSAP ScrollTrigger** (`scrub`). Why: scroll-driven scrubbing of a multi-step scene is the definitional ScrollTrigger case; the only `scrub` in the whole site.
- Vesting-curve hover readout -> **CSS transition** (opacity of the dimension-callout). Why: element-local hover, no orchestration.

**Page-load orchestration (Home):**
- The 5-beat "systems online" sequence (rules, headline, countdown, checklist, amber signal) -> **GSAP timeline** (with `steps(1)` for the checklist arming). Why: a proper sequenced multi-cue timeline with position offsets and a discrete stagger; cleaner and more controllable than five staggered Framer variants, and it is the home signature.
- Countdown tick -> **CSS transition** / JS interval (tabular digits). Why: a steady tick, not an orchestrated cue; independent of the load timeline.

**Scroll-reveal vocabulary:**
- Standard `translateY(8px)`/opacity section reveals (most sections, all pages) -> **Framer Motion (via impeccable animate)** `whileInView`, `once`. Why: the simple-in-view-reveal idiom impeccable already covers; no scrub/pin, so not GSAP.
- In-character schematic self-stroke reveals (Home flow diagram, framework system + parity diagrams, launch-detail vesting curve + timeline, team roster panel seating, tiers/decision leader lines) -> **GSAP ScrollTrigger** one-shot (`once: true`, no `scrub`) driving `stroke-dashoffset` / `scaleX`. Why: the dash/draw technique wants GSAP and shares the gsap-react cleanup; one-shot (not scrubbed) keeps them calm.

**Hover/press utility classes (all -> `CSS transition`, implemented by Phase 3.7):**
- `.hover-lift-step` -> **CSS transition**. Why: element-local tonal step + hairline brighten; CSS is lightest and handles coarse-pointer/reduced-motion cleanly.
- `.btn-amber` -> **CSS transition**. Why: fill-brighten + 1px press, element-local.
- `.btn-secondary` -> **CSS transition**. Why: tonal-step lift, element-local.
- `.btn-ghost` / `.underline-draw` -> **CSS transition**. Why: drawn-underline affordance, element-local.
- `.nav-link` (+ active amber tick) -> **CSS transition**. Why: hover/underline + active-route tick, chrome-local.
- `.chip-filter` (+ active amber tick) -> **CSS transition**. Why: toggle state + amber tick via opacity/transform.
- `.field-arm` (+ error/disabled) -> **CSS transition**. Why: armed-underline focus state, element-local, crisp.
- `.press-step` -> **CSS transition**. Why: discrete 1px press for non-button controls.
- `.copy-affordance` (+ copied) -> **CSS transition** (class toggled by JS). Why: hover + green-check success swap, element-local.

**Micro-state recipes:**
- Form submit idle/submitting/success/error (`/start`) -> **Framer Motion (via impeccable animate)** `AnimatePresence`. Why: in-place form->readout swap is Framer's enter/exit idiom.
- Console connection/status inline panels -> **Framer Motion (via impeccable animate)** `AnimatePresence`. Why: enter/exit status panels (modals themselves are the UI-pattern primitive, not motion).
- Launches filter re-flow (FLIP) -> **Framer Motion (via impeccable animate)** `layout` + `AnimatePresence`. Why: positional re-flow without pop is Framer `layout`'s exact job.
- Skeleton -> row resolves -> **Framer Motion (via impeccable animate)** (or CSS opacity). Why: simple opacity/translate resolve, no shimmer.
- Accordion/disclosure (`/operations`) -> **CSS transition** on `grid-template-rows`. Why: real height transition without animating `height`; element-local, impeccable's accordion idiom.
- Console buyer<->admin region flip -> **Framer Motion (via impeccable animate)** `AnimatePresence`. Why: a deliberate panel swap beat (blue -> plan-paper).
- Sort caret flip (`/launches`) -> **CSS transition**. Why: a single `transform: rotate`, element-local.
- Copy success -> **CSS transition** (via `.copy-affordance-copied`). Why: element-local class swap.
- `/start` urgency annotation + tier preview seat-in -> **Framer Motion (via impeccable animate)** / **CSS transition**. Why: a small value-seating readout; either covers it, no orchestration.

**Delight moments:**
- Amber live-light coming on (console + home final beat) -> **GSAP timeline** beat + **CSS** halo. Why: it is a cue in those timelines; the halo is a CSS token. (The signature delight.)
- Home proof count-up (once) -> **Framer Motion (via impeccable animate)** `whileInView` count. Why: a one-shot number count is impeccable's `delight` recipe; trivial and reduced-motion-safe.

**Mechanism tally:** GSAP (timeline / core / ScrollTrigger) is reserved for the signature console, the home page-load, and the in-character schematic self-stroke reveals (the high-craft custom work). Framer Motion (via impeccable `animate`/`delight`) carries the standard scroll reveals, the micro-states, and the count-up delight. CSS transition carries the entire hover/press utility-class layer (Phase 3.7) plus element-local micro-states (accordion via `grid-template-rows`, sort caret, copy success, vesting-curve readout). No `CSS animation` keyframe loops are used (no ambient pulse, by brand). No `SVG SMIL` is used (the one SVG draw, the vesting curve, goes through GSAP so it shares the timeline and the reduced-motion gate).

---

## 9. Open questions / notes for the orchestrator

- **No Client round-trip required on the signature element.** Per the spawn instruction and `client-decisions.md`, the Console is confirmed as the signature interactive element (decisions Q6, Q9, the "Signature interactive surface" lock, and the discovery sign-off). The motion direction here (mechanical sequence-step, the amber-light delight, GSAP for the console + home load, Framer for the everyday layer, CSS for hover/press) is a direct reading of the locked decisions, so I proceed without a round-trip and note the confirmation.
- **Imagery plan dependency:** none. The signature element needs no `lib/images.tsx` slot (it is HTML/CSS/SVG blueprint linework). The Creative Director need not reserve a slot on motion's behalf. (If they independently want a `console-og` social-card still, that is their call and does not affect the live motion.)
- **Phase 3.7 contract:** write the motion tokens (Section "Motion tokens") into `app/globals.css` `:root`, emit the global reduced-motion block, and implement the nine hover/press utility classes (Section 4) exactly as named. Phase 4.5 binds to these names.
- **Phase 4 (craft) structural-markup contract:** the console craft runner and the Home hero craft runner must lay down the `data-motion` hooks listed in Sections 1 and 2, so Phase 4.5 attaches motion without restructuring. The schematic-bearing pages (framework, launch-detail, home flow, team roster) should give their key SVG/schematic elements a single clean path and a `data-motion` hook so the self-stroke reveals can resolve them.
- **Delegation:** in implement mode (Phase 4.5), the GSAP work concentrates on three item-groups (the console, the home page-load, the schematic self-stroke reveals) and the Framer/CSS work is spread across all pages. If implementing inline would bloat context, return a delegation request for per-page `animate-<page>` runners (escalate the console runner to Opus); otherwise implement directly. The console is the one item-group that should escalate to Opus regardless.
