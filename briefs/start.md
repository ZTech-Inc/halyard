# Shape Brief: Start a launch (`/start`)

Status: **CONFIRMED**
Command: `impeccable shape start`
Surface: the route `/start`, the intake form
Register: brand (per PRODUCT.md), but this single surface behaves as a focused product form inside the brand world.

Sources this brief is derived from (no decision here is invented; each is cited): `PRODUCT.md` (users, voice, accessibility), `DESIGN.md` (palette, type, components, motion, named rules), `BRIEF.md` (the `/start` surface, must-have intake feature, tiers, voice examples), `.portfolio-factory/client-decisions.md` decision 9 "Start a launch" (the locked taste call), decisions 2/3/4/5/6/8/10 (palette, theme, corners, density, motion, a11y, additional anti-references), and the runner assignment's key decisions for this page. Discovery answers were resolved entirely from these documents (impeccable shape cadence: "Discovery must include at least one user-answer round unless PRODUCT.md, DESIGN.md, or an already-confirmed brief directly answers the needed design inputs"); no Client round-trip was required.

---

## 1. Feature Summary

`/start` is the intake form that replaces the opening of Etienne's 40-minute sales call. A buyer who has already been convinced by the rest of the site (the launches, the console, the operations runbook) arrives here knowing roughly what they need; the form's job is to capture the few facts that determine scope, derive an honest tier recommendation, and hand off to Etienne for follow-up. It is the conversion surface: the moment a credibility-converted visitor becomes a lead. Primary user is Renske de Wit (head of ops, hard listing date, technical enough to read a vesting schedule); it must feel like a flight plan Etienne designed for his own ops intake, not a generic "contact us" form (client-decisions decision 9; BRIEF.md `/start`).

## 2. Primary User Action

Fill in the launch parameters and submit, producing a recommended tier and a confirmation that Etienne will follow up. The single most important thing the user does: **file an accurate, complete launch plan in under a minute and see Aphelion immediately understand their situation** (the derived urgency and the matched tier are the proof that it understood). Everything secondary to that, including any persuasion, is out of scope here; the rest of the site already did the selling (client-decisions decision 9: "Minimal, confident intake, NOT an explanation-heavy form ... In-voice microcopy does the reassuring; the form itself stays lean").

## 3. Design Direction

**Color strategy: Drenched.** This surface stays in the committed cyanotype blueprint ground like every other public surface; the form is sparse linework on the blue (DESIGN.md "Overview", "Colors"; client-decisions decision 2). No theme toggle, no inversion here. The single sodium amber is held to its one meaning, and on `/start` amber appears in exactly three sanctioned places: the primary CTA fill, the active/armed state of a field (the 2px amber underline seating in on focus, per DESIGN.md Inputs), and the recommended-tier marker in the success state (amber marks the "this is the live recommendation / the active selection"). Nothing else is amber; the urgency indicator's amber and red are the scoped functional signals, not decoration (DESIGN.md "Named Rules: The One Signal Rule"; client-decisions decision 10 "A second accent color creeping in").

**Theme via scene sentence:** "Renske, twenty-nine and eight weeks from a hard listing date, sits at a desk late in the planning week and fills in the launch parameters on the deep-blue intake sheet the way she would file a flight plan, brisk and exact, and watches the form quietly confirm it understood her date and her scope." The scene forces the committed blueprint blue (the print, not a lit screen; not a bright white form), and it forces lean over chatty (she is filing, not browsing). (Theme committed per DESIGN.md and client-decisions decision 3.)

**Named anchor references** (objects and documents, not adjectives):
- A **filed flight plan / pre-launch range-safety form**: a small number of exact fields on a ruled sheet, a title block at the top, no marketing, the calm of a procedure being followed.
- An **architect's drawing-request / title-block sheet**: fields sit in ruled cells with uppercase coordinate-style labels; the whole thing reads as part of one technical drawing.
- The site's own **launch console and launch-detail log**: the form is the same drafting hand (hairline rules, dimension marks, tabular mono on the numeric fields, the one amber light), so submitting feels continuous with operating the instrument the visitor just drove.

Reflex/anti-reference check (client-decisions decision 10, BRIEF anti-references): not a centered SaaS "Contact us" card on a tinted gradient; not a multi-step wizard with a progress bar and confetti; not floating-label Material inputs with pill buttons; not a Typeform one-question-at-a-time takeover; not a glassmorphic panel. The form is a ruled section of the blueprint.

## 4. Scope

- **Fidelity:** production-ready. This is a factory build surface, shipped quality, real validation, real submitted state (BRIEF.md must-have: "Real validation, a real submitted state, routes to a recommended tier").
- **Breadth:** one screen, one route (`/start`), one form with an in-place success view. No separate confirmation route.
- **Interactivity:** shipped-quality interactive component: real client-side validation, a live-derived urgency indicator and a live-derived tier preview as fields change, a real submit through a server action that calls the adapter, and a real success state. The wallet/network-connect pattern that governs the console surfaces does NOT apply here; this is a plain intake form, not a web3 interaction (runner assignment; this is not one of the demo surfaces in BRIEF "Must-have features").
- **Time intent:** polish until it ships.

## 5. Layout Strategy

A **single-column lean form on the strict drafting grid**, framed as a title-block sheet, with derived outputs reading as annotations off the inputs rather than as separate UI.

- **Header / title block.** A compact ruled title block: a short label-cased eyebrow ("INTAKE / LAUNCH PLAN" register), a one-line Saira headline that states the action plainly, and one sentence of in-voice sub-copy. This is the only prose on the page; it does not re-pitch Aphelion (client-decisions decision 9; the fields are the explanation). A coordinate index / sheet number in the margin is allowed as title-block furniture (DESIGN.md "Cards / Containers", "Layout").
- **The form body, single column, ruled rows.** Fields stack in a single narrow measure (the form column capped around 560 to 640px so labels, controls, and helper text never sprawl; the page itself can carry margin grid furniture outside that column). Each field is a ruled row: an uppercase Archivo label (0.12em tracking), the control, and where needed a single short helper or the inline error. Hairline rules divide field groups; gaps are on the modular spacing scale, denser than a marketing section but never cramped (client-decisions decision 5 dual-register: this is closer to the data register, "filing a flight plan").
- **Field order (top to bottom), grouped into two ruled blocks:**
  1. *Schedule.* Launch date (with the derived "weeks out" urgency indicator seating directly beneath/beside it as a ruled annotation).
  2. *Scope.* Chains (multi-select), raise target (range), vesting (yes/no), staking (yes/no), current state of the contracts (select).
- **Derived outputs as annotations, not cards.** Two derived readouts live in the layout: (a) the **urgency indicator**, a ruled annotation tied to the date field (dimension-mark / coordinate-label treatment, not a colored alert box, never a side-stripe border); (b) a **live "indicated tier" preview**, a quiet ruled readout near the submit control that updates as scope changes, so the recommendation is not a surprise at submit. Both are part of the drawing, drawn in the blueprint language.
- **The submit zone.** The amber primary CTA sits at the foot of the column, left-aligned to the grid (not a full-width pill). A single line of reassurance sits with it ("Etienne reads these himself ...").
- **Success state replaces the form in place.** On success the form column is replaced by the **recommendation readout**: the matched tier named and marked with the single amber tick, a one or two line "why this tier" derived explanation, an honest price range, and the confirmation that Etienne will follow up. It reads as a stamped, completed sheet, not a toast. A quiet secondary affordance lets the user amend and resubmit (edit the plan) so a wrong entry is recoverable.
- **Responsive.** Single column already; at narrow (~375px) the field rows stay full width, the date+urgency annotation stacks under the date, chain multi-select wraps its options to a ruled grid of selectable cells (square, 2px max), touch targets at least 44px (DESIGN.md a11y; client-decisions decision 8). The numeric raise target stays in tabular Martian Mono and must not shrink below legibility. At mid (~834px) and wide (~1440px) the form column holds its measure and sits left within the dimensioned page margins; surplus width becomes ruled margin / title-block furniture, not a second column of inputs.

No nested cards. The form is not wrapped in a floating card; it is ruled onto the sheet (DESIGN.md "Elevation: The No-Shadow Rule"; shared law "Cards are the lazy answer").

## 6. Key States

Every state is honest and in-voice (PRODUCT.md Design Principle 2 "The instrument tells the truth"; DESIGN.md "Inputs", a11y).

- **Idle / default.** Empty form, all fields at rest. Labels visible (no placeholder-as-label). The urgency indicator is absent or neutral until a date is entered. The live tier preview shows a neutral "indicated tier appears as you fill this in" resting state. The submit control is enabled but submitting an empty/invalid form surfaces field errors (it does not look disabled-as-amber; see Disabled).
- **Filling / live-derived (the signature non-error state).** As the user enters a date, the **urgency indicator** computes weeks-out and resolves to one of three sober bands (see Interaction Model). As they toggle vesting/staking and pick chains, the **live tier preview** updates. These are calm, mechanical updates (a value seats in), never animated alarm.
- **Per-field validating / invalid.** On blur or on submit, an invalid field shows the DESIGN.md error treatment: signal-red bottom rule plus a red glyph plus a plain-language message under the field, never red alone, never just a color change. Valid fields show no fanfare (no green check spam); correctness is the default.
- **Submitting.** On valid submit the CTA enters a busy state: label changes to an in-voice progress phrase, the control is non-interactive (and reads as genuinely busy, not as disabled-amber), and the form locks from further edits. Mechanical, brief; no spinner-as-decoration. If the action is slow, the copy stays calm ("Filing your plan ...").
- **Success (with tier recommendation).** The form column is replaced by the recommendation readout: the matched tier (Starter / Presale+Vesting+Staking / Full Multichain) named and amber-ticked, a derived one-to-two-line "why this tier" tied to the actual inputs, the honest USD range for that tier, and the Etienne-will-follow-up confirmation with a realistic response-time. A rush-tier note appears here when the date triggered it. An "amend the plan" affordance returns to the filled form.
- **Error (submission failed).** If the server action fails, an in-voice, recover-oriented message appears at the submit zone (what happened, that their entries are preserved, how to retry): the entered values are NOT lost, and a retry control is present. Plain language, signal-red paired with words and a glyph, never a bare "Something went wrong" (content-and-copy error rule; DESIGN.md state-color rules).
- **Reduced motion.** All of the above resolve instantly to their final state with no animated transitions; the form is fully usable without motion (DESIGN.md a11y; client-decisions decision 6).

## 7. Interaction Model

**The urgency indicator (derived from launch date).** On a valid future date, compute whole weeks from today to the date and resolve to a sober, dimensioned annotation. Three bands, per the runner assignment and BRIEF (`/start`):
- **Normal (about 8 weeks out or more):** a neutral chalk/pale-cyan annotation, e.g. "8 weeks out. Comfortable for a full multichain build." No amber, no alarm. (Around 6 to 8 weeks reads as standard.)
- **Rush-eligible (about 3 weeks out, the 2 to under ~6 week band):** an **amber** annotation, the signal here meaning "this is now a live, time-critical launch": "3 weeks out. Rush tier eligible, +20 to 30 percent." Amber is legitimate because the date has made the launch "live/urgent," consistent with the One Signal meaning.
- **Strong callout (under 2 weeks):** a **signal-red** annotation paired with a glyph and words, a strong but still-calm-under-deadline statement: e.g. "Under 2 weeks out. This is a same-week scramble. Tell Etienne today; he will say honestly if it is doable." Never adrenalized, never flashing (client-decisions decision 10 "Hero countdown faked as urgency"; PRODUCT.md "calm under deadline").
- A date in the past, or empty, is a validation concern, not an urgency band. Exact week thresholds are an open question for the implementer to finalize against the copy (see Open Questions); the three-band behavior is fixed.

**The tier derivation logic (deterministic, shown live and confirmed at submit).** The recommendation is computed from the inputs, honest, and explainable in one line. Baseline mapping (from the tier definitions in PRODUCT.md / BRIEF.md / client-decisions "Tiers"):
- **Starter Presale (400 to 800 USD):** single chain, no vesting, no staking. A fair-launch presale and a branded buy page (BRIEF tiers).
- **Presale + Vesting + Staking (1,000 to 2,500 USD):** single chain, but vesting and/or staking in scope (the full buyer flow, vesting with cliffs, claim, staking, admin panel).
- **Full Multichain Launchpad (4,000 to 10,000 USD):** more than one chain selected (especially an EVM chain plus Solana), regardless of vesting/staking; the same launch deployed and reconciled across chains, runbook, on-call.
- **Contract state and urgency modulate the explanation, not the base tier:** "we need contracts" or "partial contracts" strengthens the case for the higher tier and is named in the why-copy; a rush-eligible or under-2-weeks date adds the rush note and the rush-pricing caveat to the recommendation. The logic is deterministic and transparent: the same inputs always yield the same tier, and the "why" sentence cites the actual inputs ("Two chains including Solana, vesting with a cliff: this is a Full Multichain launch."). It is a recommendation and is framed as Etienne's starting point, not a hard quote (honest-ranges brand commitment, client-decisions decision 9).

**Field interactions.**
- *Launch date:* a real date control; on change it recomputes the urgency band. Reject past dates with an in-voice validation message.
- *Chains (multi-select):* ETH, Base, Arbitrum, Solana, BNB, and "other" (runner assignment). Selectable ruled cells/chips (square, chain mark plus chain name, never color-alone per DESIGN.md Chips); selecting more than one (or Solana + an EVM chain) flips the tier preview to Full Multichain. "Other" reveals a short free-text field for the chain name.
- *Raise target (range input):* a range control over the believable band (the content range is 80k to 4.2M USD-equivalent, client-decisions content ranges), the current value shown in tabular Martian Mono as a dimensioned readout (DESIGN.md Data-Only Mono rule, Tabular Numerals rule). It informs the conversation but does not by itself change the tier.
- *Vesting (yes/no) and Staking (yes/no):* clear two-state ruled toggles/segmented controls (square, the selected side marked, not color-alone). Either one set to yes lifts a single-chain plan from Starter to Presale+Vesting+Staking.
- *Current state of the contracts (select):* "we have contracts" / "we need contracts" / "we have partial contracts" (runner assignment). Feeds the why-copy.
- *Focus / armed:* on focus a field's rule brightens to full chalk and the 2px amber underline seats in (DESIGN.md Inputs "the field is now armed"); crisp ease-out, no glow.

**Flow entry to completion:** arrive → title block read in one glance → fill date (urgency annotation seats in) → set scope (tier preview seats in) → submit (CTA busy) → success readout with matched tier, why, range, and follow-up confirmation. On error, values preserved, retry in place. On success, amend-and-resubmit available.

**Submission path:** the form submits through a Next.js **server action that calls `getAdapter()`** (per CLAUDE.md adapter architecture; "forms submit through server actions that call the adapter"). The adapter persists the intake (mock adapter records it; api/db adapters are stubs). The tier is derived deterministically and can be computed client-side for the live preview and re-derived/confirmed server-side on submit so the success readout is authoritative.

## 8. Content Requirements

Voice: operational, calm under deadline, plainspoken, unshowy (PRODUCT.md Brand Personality; BRIEF voice). No em dashes anywhere. No AI-slop uplift ("empowering your launch journey," "seamless," etc., client-decisions decision 10). Concrete over generic (content-and-copy).

**Title block.**
- Eyebrow (label case): something in the "INTAKE / LAUNCH PLAN" register.
- Headline (Saira): plain and active, e.g. "File your launch plan." or "Tell us your date." Names the action; does not re-pitch.
- Sub-copy (one sentence, in-voice): e.g. "A few exact fields. Etienne reads every one and replies with a tier and a date he can actually hit." Keep it to one sentence; the fields are the explanation (client-decisions decision 9).

**Field labels and helpers (exact, lean).**
- Launch date: label "Launch date" (or "Target listing date"). Helper only if needed; the urgency annotation does the talking.
- Chains: label "Chains". Options: Ethereum, Base, Arbitrum, Solana, BNB, Other. "Other" reveals "Which chain?" text field.
- Raise target: label "Raise target". Mono readout of the current value (USD-equivalent), e.g. "$750,000". A note that it is an estimate is fine in one short phrase.
- Vesting: label "Vesting", options Yes / No. Optional one-line plain gloss is allowed but not required ("Cliffs and linear release").
- Staking: label "Staking", options Yes / No.
- Contract state: label "Contracts today", options "We have contracts" / "We need contracts" / "We have partial contracts".

**Urgency annotation copy** (the three bands, in-voice, see Interaction Model). Each names the weeks-out number and stays calm. The rush band names the "+20 to 30 percent" honestly. The under-2-weeks band is direct, not alarmist.

**Submit control.** Label is the amber go-signal and is a verb phrase, never "Submit": "Start the conversation" (runner assignment) or an equally in-voice alternative ("Send Etienne the plan", "File the plan"). Busy-state label: "Filing your plan ...". Reassurance line at the submit zone: a single sentence, e.g. "Etienne reads these himself. Expect a reply within a business day, with a tier and an honest read on your date."

**Validation messages** (what + how to fix, content-and-copy error rule). Examples to match: launch date in the past: "That date has passed. Pick the date you are actually launching toward." No chains selected: "Pick at least one chain. If you are not sure, choose the one your marketing has already promised." "Other" chosen with no name: "Name the chain so Etienne can check parity." Keep each to one calm line.

**Success readout copy.**
- Matched tier name + amber tick + honest USD range (the real ranges: 400 to 800 / 1,000 to 2,500 / 4,000 to 10,000 USD).
- "Why this tier" derived sentence citing the actual inputs (see logic). One or two lines.
- Rush note when triggered ("Your date puts this in rush tier; the range above carries a +20 to 30 percent rush premium, which Etienne will confirm.").
- Follow-up confirmation: "Etienne has your plan. He will reply within a business day from etienne@aphelion.labs (or the address you hear back from), and the call starts at 'when can you start.'" (Use a realistic Aphelion address; do not invent a fake-looking one. Confirm address format against any used elsewhere on the site.)
- Amend affordance: a ghost/secondary control, "Amend the plan".

**Error copy** (submission failed): "We could not file your plan just now. Your entries are still here. Try again, or send the same details to etienne@aphelion.labs." Signal-red with glyph and words.

**Realistic ranges / dynamic content.** Raise target band 80k to 4.2M USD-equivalent (content ranges). Weeks-out is any non-negative integer derived live. Tier is one of three. Chains are the six options. All numbers tabular mono. No placeholder names, no Lorem (content-and-copy).

**Data contract (for Phase 3.7 types + adapter).** This form needs a domain input type and an adapter method (the current `PlaceholderRecord` stub is replaced in Phase 3.7). Suggested shape, to be finalized with the types specialist:
- `IntakeInput { launchDate: string; chains: ChainId[]; otherChain?: string; raiseTargetUsd: number; vesting: boolean; staking: boolean; contractState: "have" | "need" | "partial" }`.
- `IntakeResult { recommendedTier: TierId; tierRangeUsd: [number, number]; rushEligible: boolean; weeksOut: number; reason: string }`.
- Adapter method: `submitIntake(input: IntakeInput): Promise<IntakeResult>` (mock adapter records the intake and returns the derived result; api/db adapters throw `NotImplemented`). The tier-derivation function should be a pure, testable unit so the live preview and the server confirmation share one source of truth.

## 9. Recommended References

For the `craft` implementer:
- **`spatial-design.md`** (required): the single-column ruled grid, the title-block framing, dimensioned spacing, the form column measure, the derived-annotation layout.
- **`typography.md`** (required): Saira title block, Archivo labels/body, Martian Mono scoped to the numeric readouts (raise target, weeks-out), tabular figures, the Data-Only Mono and Title-Block rules.
- **`interaction-design.md`** (required, form-heavy surface): field interaction, validation timing (blur vs submit), the multi-select and toggle patterns, the armed-field focus behavior, the submit/busy/success/error flow.
- **`ux-writing.md`** (required): labels, the three urgency-band lines, validation messages (what+how-to-fix), success and error copy, the verb-phrase CTA, in-voice tone.
- **`color-and-contrast.md`** (required): amber held to its three sanctioned uses, dark-on-amber CTA text, the scoped green/red functional signals paired with glyph+word, every state cleared to WCAG AA (AAA on body), disabled/busy reading as genuinely inert not washed-out-amber.
- **`motion-design.md`** (light pass): mechanical "value seats in" transitions for the urgency annotation, the tier preview, and the armed-field underline; transform/opacity only; `prefers-reduced-motion` collapses to final state. (Phase 4.5 owns the heavier motion layer.)
- **`responsive-design.md`**: narrow/mid/wide behavior of the form column, the chain multi-select wrapping, 44px targets, mono legibility on mobile.

## 10. Open Questions

(Implementer resolves during build; none block.)

1. **Exact week thresholds for the urgency bands.** The three behaviors are fixed (normal / rush-eligible-amber / strong-red); the precise boundaries (e.g. normal at >=6 weeks, rush at 2 to 5, strong at <2) should be finalized so they read consistently with the band copy. Pick clean integer thresholds and keep the copy in sync.
2. **Raise target control granularity.** Step size and the visible min/max of the range (within the 80k to 4.2M band), and whether there is a paired numeric entry for precision alongside the range. Keep the value in tabular mono either way.
3. **Date input affordance.** Native date input vs a ruled custom date control; native is acceptable and more robust if it can be styled to the blueprint without drifting to a default OS look. Decide by legibility and consistency.
4. **Aphelion contact address used in success/error copy.** Use a realistic address consistent with whatever appears elsewhere on the site (team page, footer); confirm the domain so it matches.
5. **Does the live tier preview show the price range before submit, or only the tier name?** Showing the range early is honest and on-brand; showing only the tier name keeps the success readout as the payoff. Lean toward showing the tier name live and reserving the full range + why for the success readout, but the implementer may show both if it reads calmer.

---

**CONFIRMED.** All ten sections are complete and consistent with PRODUCT.md, DESIGN.md, BRIEF.md, and the binding rulings in client-decisions.md (decision 9 governs this surface). Discovery inputs were fully resolved from on-disk context; no Client round-trip was required (impeccable shape cadence exception). This brief is ready to hand to `impeccable craft start`.
