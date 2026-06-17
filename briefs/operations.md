# Shape Brief: Operations (`/operations`)

Status: **CONFIRMED**

Command: `impeccable shape operations`
Register: `brand` (portfolio site; design is the product)
Image/visual-direction probe: **skipped, reason "no built-in image generation in this harness."** Visual direction is specified in words below (Section 3), per `shape.md`.

Discovery note: every discovery dimension (purpose, audience, content, design direction, scope, constraints, anti-goals) was answerable from on-disk context: `BRIEF.md` ("Surfaces", "Content requirements", anti-references), `PRODUCT.md` (Users: Marcus and Renske; Design Principles 1, 2, 4, 5), `DESIGN.md` (the cyanotype system, the One Signal Rule, the launch-console motion language), and `client-decisions.md` (per-surface taste call item 9 for Operations; reject-on-sight item 10). No genuinely unresolved taste call remained, so per the mediated-mode rule the Client round-trip was skipped (empty question list). Sources are quoted inline so the audit trail is clear.

---

## 1. Feature Summary

The Operations page is the launch-day discipline made legible: the document Etienne hands to Renske before the sale and the answer Marcus needs before he signs the check. It is three linked instruments on one sheet: the **launch runbook** (the pre-sale checklist, the sale-day sequence, the claim-window procedure, each step timed and owned), the **admin guardrails** (the specific disasters the operator surface refuses to let happen), and the **failure-and-recovery playbook** (named failure scenarios with the exact recovery procedure for each, presented as proof of competence). It closes with **named prior operators** who ran a sale on this runbook and would take Marcus's call.

It serves **Marcus Adeyemi** (the angel/advisor, the skeptic with the checkbook; "he arrives to answer one question: if my team hands these people the keys to the sale, what stops a disaster. He wants the launch-day runbook, the admin guardrails, and named prior clients who would take his call", from PRODUCT.md) and reassures **Renske de Wit** (the head of ops who "will have to run the admin panel at 2am during the sale" and distrusts tools that "demo beautifully and then have no answer for 'the sale is live and a buyer says their tokens did not arrive'", from BRIEF.md).

## 2. Primary User Action

**Read the failure-and-recovery playbook and come away believing a disaster is engineered against, not just promised against.** The single thing the visitor must understand: when something goes wrong on sale day, Aphelion already knows exactly what they do about it, step by step, and has done it before for named people. Secondary action: follow the page's one CTA into `/start` ("Start a launch") once reassured. The page converts skepticism into "when can you start," it does not collect anything itself.

## 3. Design Direction

**Color strategy: Drenched.** The whole field is the Cyanotype Ground (`oklch(28.0% 0.0634 251.8)`); structure reads by tonal steps on the blue ramp and chalk-white hairline rules, never by glow or shadow (DESIGN.md "The Matte Print Rule"). The single Sodium Amber signal (`oklch(78.2% 0.1544 69.9)`) is held sacred and scoped here to: the live/active step in a sequence, T-zero markers, the goal/threshold tick, and the one primary CTA. Drafting-green (`oklch(72.1% 0.1040 160.0)`) marks a guardrail that holds or a recovered state; signal-red (`oklch(71.0% 0.1380 26.0)`) marks the failure state in each playbook scenario, always paired with a word and a glyph, never color-alone (PRODUCT.md Accessibility; "The Two Sub-States Rule"). No second accent, ever.

**This page stays in the blueprint blue. No plan-paper inversion here.** The single sanctioned inversion in the product is the admin-panel preview reached from the console (client-decisions item 3 and item 9). Operations is an argument/proof surface and lives in the print. Where the page *depicts* an admin guardrail, it may render a small inset that reads as the operator's printed plan, but the page chrome stays cyanotype.

**Theme scene sentence:** *It is 1:50am on sale day; Renske has the launch runbook open on the second monitor, a printed engineering procedure in deep cyanotype blue with every step ruled and dimensioned, and she is following it line by line because the calm professional who wrote it already walked this exact sequence fourteen times.* The scene forces the committed dark blueprint ground (a printed procedure under low room light, not a lit white SaaS page) and forces sober, sequential, dimensioned density.

**Named anchor references** (objects and documents, not adjectives):
1. **A NASA/flight-controller launch-day procedure ("the GO/NO-GO poll and the malfunction procedures handbook")**: numbered steps, T-minus holds, explicit abort-and-recovery branches, a role responsible for each call. This is the runbook's spine and the source of the "calm under deadline" tone.
2. **An aviation QRH (Quick Reference Handbook), the "non-normal checklists" section**: the failure playbook is modeled on a QRH page, condition then immediate actions then verification, the document a professional reaches for precisely *because* something is wrong, which is why it reassures rather than alarms.
3. **An engineering drawing's title block and revision table**: each section carries a ruled title block (a coordinate index, a "last revised" date, an owner) so the page reads as a controlled document, not a marketing page.

This direction passes the category-reflex check: "crypto launchpad" would reflex to neon-on-black or a hype countdown; this is a sober printed flight-ops procedure in cyanotype. The second-order trap ("crypto-not-neon → DeFi dark-SaaS") is avoided because value comes from the blue ramp and hairlines, not glow or glass (client-decisions item 10).

## 4. Scope

- **Fidelity:** production-ready. This is a shippable portfolio surface, Marcus's decision page.
- **Breadth:** one whole surface, the `/operations` route. Not a flow; it does not branch to sub-routes (it links out to `/start`, `/launches/[slug]`, `/team`, and the console).
- **Interactivity:** shipped-quality. Static-reading-dominant with disclosure interactions (expandable runbook steps and expandable failure scenarios), copy affordances where artifacts are referenced, and one primary CTA. No data entry on this page.
- **Time intent:** polish until it ships.

Scope is task-scoped to this brief; it does not persist to PRODUCT.md/DESIGN.md.

## 5. Layout Strategy

The page is laid out as **one controlled engineering document scrolled top to bottom**, four ruled regions on the strict drafting grid, each opening with a title-block header (label + coordinate index like `OPS-01` + a "revised" date + an owner), so the whole thing reads as a procedure document, not a landing page. Density is dual-register: the runbook and guardrail regions are launch-day dense (tight rows, hairline dividers doing the separating); the framing prose breathes on dimensioned margins (client-decisions item 5).

1. **Document header / masthead (`OPS-00`).** A title-block hero, not a marketing hero and not a hero-metric template. Headline in the drafting display face (e.g. "The procedure we hand you before the sale."), a one-line operational statement, and a ruled meta-row: document owner (Etienne Varga), revision date, and a sober credibility line tied to a checkable artifact ("Run on 14 launches. Zero claim windows opened late." with the count linking into `/launches`). A left margin rail carries coordinate ticks and a section index (a clickable table of contents: Runbook / Guardrails / Failure playbook / References) that doubles as in-page navigation.

2. **The Runbook (`OPS-01`), the launch-day sequence.** The spine of the page, drawn as a vertical timed procedure in three phases, rendered as a launch-sequence timeline in blueprint linework (not a stock stepper, not icon-blurb cards):
   - **Pre-sale checklist (T-minus, days to hours before).** A dense, ruled checklist of verification steps (contracts deployed and verified on each chain, vesting schedule entered and dry-run against dates, soft/hard cap set, claim window scheduled to the cliff, admin roles assigned, a full dress-rehearsal on testnet). Each row: a step number, the action, the owner (Aphelion vs the client's ops lead), the verification ("how you know it passed"). Hairline dividers between rows.
   - **Sale-day sequence (T-zero through close).** The timed go-live sequence: the GO/NO-GO check, the amber "live" authorization at T-zero (the one place amber means "go"), cap meter watched to soft and hard cap, the close. Steps land as discrete sequence-step beats.
   - **Claim-window procedure (cliff through claim-open).** The cliff-passes-then-claim-opens sequence, the on-time verification, the "claim opened on schedule" confirmation. Ties directly to Principle 1 ("Claim opens at the cliff, not before, and you will see it open").
   Each step is collapsed to its one-line summary by default and expands to its detail (the why, the owner, the verification, the failure branch it guards). The active/current-phase marker is the only amber in this region.

3. **Admin guardrails (`OPS-02`), what the system prevents.** A ruled two-column register: left, the dangerous action; right, what the panel does instead. Framed positively as engineered constraints ("the panel will not let you", client-decisions item 9), each guardrail paired with a drafting-green "held" glyph. Examples: cannot open claim before the cliff timestamp; cannot set a vesting schedule that releases more than 100 percent or front-loads the cliff; cannot deploy to mainnet without the testnet dress-rehearsal passing; cannot pause without a logged reason and a one-click resume; cannot transfer admin to an unverified address; two-person confirmation on irreversible actions. This is a register/table, not a card grid. May carry one small plan-paper inset depicting the guardrail as it appears on the operator's printed panel (the only place the inversion is hinted), clearly labeled "operator panel preview".

4. **Failure-and-recovery playbook (`OPS-03`), the selling point.** Modeled on a QRH non-normal-checklist section. A list of named, realistic failure scenarios, each an expandable entry with a fixed three-part shape: **Condition** (the symptom, in the buyer's words: "A buyer says their claim failed and their tokens did not arrive"), **Immediate actions** (the numbered recovery steps Aphelion takes), **Verification / resolution** (how the operator confirms it is resolved, and the honest outcome). The condition line carries a signal-red state glyph + word; the resolved state carries drafting-green; the active step in a recovery carries amber. Presented as evidence of competence with a short framing line up top making the stance explicit ("Things go wrong on sale day. Here is the procedure for each, written before yours starts."), never as a legal disclaimer. Cover at least the scenarios in Section 8.

5. **Operators who ran this (`OPS-04`), named references + CTA.** Two or three named prior operators (ops leads / founders from the launches+testimonials data) with a one-line specific outcome each ("claim opened on time for 3,100 wallets, zero missing-token tickets") and a link into the relevant launch log, so a "named client who would take Marcus's call" resolves to a checkable artifact (Principle 1; BRIEF.md content requirements). The page's single primary CTA ("Start a launch" into `/start`) closes the document. These are short reference rows, not long-prose cards.

Right margin / interstitial furniture: dimension marks, coordinate labels, and callout leaders are part of the look (client-decisions item 4), used to annotate the runbook, never as decoration.

## 6. Key States

Data on this page flows through `getAdapter()` (the runbook/guardrail/playbook content as structured records; the named operators from launches+testimonials). Every state is first-class and in-voice (Principle 2, "the instrument tells the truth").

- **Default (populated):** the full document renders, runbook steps and failure scenarios collapsed to their summaries, the references section showing 2-3 named operators. This is the dominant state.
- **Loading:** the page shell, title blocks, and the section index render immediately (server-rendered); any adapter-fed region (named operators) shows a ruled skeleton placeholder that matches the row rhythm (hairline rows, no spinner), so the document frame is never blank.
- **Empty (named operators unavailable):** if the references query returns nothing, show an in-voice acknowledge-value-action line rather than a blank region: "Operator references load from the launch records. Browse all 14 launches for the named outcomes." with a link to `/launches`. The runbook, guardrails, and playbook (static editorial content) always render regardless.
- **Error (adapter throws):** the route's error boundary renders the impeccable error pattern in voice (what happened, why, what to do): "We could not load the operator references just now. The runbook and the failure playbook below are unaffected; reload to pull the named outcomes." Never a raw stack, never "Something went wrong."
- **Expanded step / expanded scenario:** an opened runbook step or failure scenario reveals its detail inline (no modal); the trigger row shows an expanded affordance; siblings stay readable. Keyboard-operable, `aria-expanded` wired.
- **Reduced motion:** with `prefers-reduced-motion`, all sequence-step reveals and the runbook draw-in collapse to their final state instantly; disclosure still toggles, just without animated height/opacity transitions (PRODUCT.md Accessibility).
- **Focus / interactive states:** every disclosure trigger, copy affordance, in-page index link, and the CTA show the in-character 2px ruled chalk/amber focus outline; disabled is genuinely inert (muted, never washed-out amber). 44px min touch targets.

## 7. Interaction Model

- **In-page section index (the title-block TOC):** clicking a section in the masthead index smooth-scrolls to that region (respecting reduced-motion with an instant jump); the index marks the current section as you scroll. This is the primary navigation within a long document.
- **Expandable runbook steps:** each step row is a disclosure. Click/Enter/Space expands it to its detail (why, owner, verification, the failure branch it guards) inline; the active-phase marker animates as a discrete sequence-step beat (a rule seats, a tick lands), never a bouncy spring. Default collapsed so the document scans as a checklist first, deepens on demand.
- **Expandable failure scenarios:** each scenario in the playbook is a disclosure with the Condition visible and Immediate-actions / Verification revealed on expand. One open at a time is acceptable (accordion) or multiple, implementer's call; either way keyboard-operable with `aria-expanded`/`aria-controls`.
- **Copy affordances:** anywhere a checkable artifact is referenced (a contract pattern, a launch link, a count), it links to the resolving surface (`/launches/[slug]`, `/launches`); any literal address shown is monospace, copyable, explorer-linked (Principle 1, "no claim without a checkable artifact").
- **Hover/feedback:** rows lift one tonal step on hover (no shadow); the active step and CTA use the established hover treatments from `globals.css` (Phase 3.7), not bespoke ones.
- **The flow from entry to completion:** Marcus arrives skeptical → scans the runbook (these people have a sequence) → reads two failure scenarios (they already know what they do when it breaks) → sees a named operator and clicks into that launch log (it is real and checkable) → follows "Start a launch" into `/start`. The page's job ends at handing a reassured visitor to the intake.
- **No modal on this page.** Disclosures are inline; there is no focus-demanding gate here, so no centered-modal pattern is needed (the modal pattern is reserved for the wallet/network gates on the console surfaces).

## 8. Content Requirements

All copy is operational, calm, plainspoken-technical, accountable, unshowy (PRODUCT.md Brand Personality). No em dashes anywhere. No AI-slop uplift ("seamless", "empowering your launch journey", "unlock the power of"). No crypto-culture tells. Cards stay short; the failure playbook prose lives in proper text blocks, not stuffed into cards (content-and-copy.md).

- **Masthead:** an operational headline (not hype): something in the register of "The procedure we hand you before the sale." A one-line statement of what the page is. A meta-row: owner (Etienne Varga), a revision date (recent, realistic), and one credibility line tied to an artifact ("Run on 14 launches. Zero claim windows opened late.").
- **Runbook content (real prose, sequenced, timed; not bullet stubs, BRIEF.md):**
  - **Pre-sale checklist** items (each: action, owner, verification): contracts deployed + verified on each target chain; vesting schedule entered and dry-run against the real calendar dates; soft cap / hard cap set and sanity-checked; claim window scheduled to the cliff timestamp; admin roles and the two-person confirmation set; a full testnet dress-rehearsal of the buy-to-claim path; the wrong-network and already-claimed states verified in the buyer UI; support runbook and the ops lead's escalation path agreed.
  - **Sale-day sequence:** the GO/NO-GO check before T-zero; authorization at T-zero (amber live); cap meter watched through soft cap and hard cap; handling an early sell-out vs a slow fill; the sale close.
  - **Claim-window procedure:** the cliff passing; the claim opening on schedule and the operator seeing it open; the on-time confirmation; what the first hour of claims is watched for.
- **Admin guardrails (positively framed "the panel will not let you", each with the prevented disaster named):** cannot open claim before the cliff timestamp; cannot enter a vesting schedule that releases more than 100 percent or that front-loads/zeroes the cliff (the exact "released everything at once" accident Marcus watched, PRODUCT.md); cannot push to mainnet without the testnet rehearsal passing; cannot pause without a logged reason, and resume is one click; cannot hand admin to an unverified address; irreversible actions require two-person confirmation; the schedule cannot be edited once the sale is live without an explicit, logged override.
- **Failure-and-recovery playbook (cover at least these named scenarios, each as Condition / Immediate actions / Verification, in voice, framed as competence):**
  1. **"A buyer says their claim failed and their tokens did not arrive."** (The headline scenario from BRIEF.md and the assignment.) Condition, the diagnostic and recovery steps (verify the wallet against the allocation record, check the claim tx on the explorer, confirm cliff/eligibility, re-attempt or manual resolution path), and the honest verification + the real prior outcome ("zero missing-token tickets across 3,100 wallets on [launch]").
  2. **"A buyer is on the wrong network and thinks the sale is down."** (Maps to the console wrong-network state.) The detection, the in-UI switch guidance, the cap-meter-resumes reassurance.
  3. **"A contribution transaction is stuck pending / underpriced."** What the operator tells the buyer, how it resolves on-chain, when it self-clears.
  4. **"The team needs to pause mid-sale."** The logged-pause procedure, what buyers see, the clean resume, why this is safe by design.
  5. **"The claim window is approaching and a config needs a last-minute change."** The override procedure, the two-person confirmation, the re-verification before claim opens.
  Up top, a one-line stance: things go wrong on sale day; here is the written procedure for each, prepared before yours starts. Explicitly NOT framed as a disclaimer.
- **Named operators (2-3, from the launches+testimonials mock data, must resolve to a launch log):** each a real-shaped name + role + org + one specific outcome (e.g. "[Name], head of ops, [project]: claim opened on time for 3,100 wallets, zero support tickets about missing tokens") linking to `/launches/[slug]`. These are the "named prior clients who would take Marcus's call" (PRODUCT.md).
- **CTA copy:** verb + object, operational: "Start a launch" (into `/start`). Possibly a secondary ghost link "Read a launch log" (into `/launches`).
- **Microcopy:** disclosure triggers read as steps ("Expand step", or the step label itself is the trigger); the empty/error lines as specified in Section 6; section-index labels are the four region names. Alt text on any schematic describes the information it carries.

Dynamic content and ranges: the named-operators list is the only adapter-fed dynamic region (expect 2-3 here, drawn from the 12-16 launches / 5-8 testimonials in the seed data, BRIEF.md content requirements). The runbook, guardrails, and playbook are structured editorial content (served through the adapter as typed records so the page has a single data path, but effectively stable).

## 9. Recommended References

During `craft operations`, load these impeccable references (the brief names them so the craft runner loads the right set):

- **`spatial-design.md`** (required): the document is a dense, multi-region ruled layout on a strict grid with dual-register density; spatial rhythm and the title-block structure are load-bearing.
- **`typography.md`** (required): a long-form procedure document; the drafting display face for title blocks, the grotesque for the runbook prose at 62-72ch measure, tabular figures on the timed/T-minus numbers, mono scoped strictly to any on-chain artifact.
- **`interaction-design.md`**: the page is disclosure-heavy (expandable steps and scenarios) plus an in-page section index; get the accordion/disclosure affordances and keyboard model right.
- **`ux-writing.md`**: the runbook, guardrails, and failure playbook are prose-heavy and must hold the operational, accountable voice; the empty/error states follow the acknowledge-value-action and what-happened-why-fix patterns.
- **`motion-design.md`**: the sequence-step reveals (a step landing, a rule seating) and the reduced-motion collapse follow the mechanical, ease-out-into-hard-stop launch-sequence language; light touch here (Phase 4.5 owns the real motion layer).
- **`color-and-contrast.md`**: amber discipline (the one signal), the green/red sub-states paired with glyph+word, and the AA/AAA verification on the drenched blue ground, including the small plan-paper inset if used.

(Skip `responsive-design.md` as a primary, but the build must still verify narrow/mid/wide; the dense guardrail register and runbook rows need a cell-by-cell check at 375px.)

## 10. Open Questions

Resolve during build; none block the brief:

1. **Plan-paper inset in the guardrails region:** whether to render the small "operator panel preview" inset showing a guardrail as it appears on the operator's printed plan, or to keep the entire page in the blueprint and let the dedicated admin-panel preview (reached from the console) carry the only inversion. Default: include one small, clearly-labeled inset if it strengthens "what the panel prevents" without diluting the page's blueprint commitment; drop it if it reads as a second theme. (client-decisions item 3/9 reserve the full inversion for the console's admin preview.)
2. **Accordion vs. multi-open disclosures** for the failure scenarios: implementer's call based on how long the scenario prose runs; one-open-at-a-time keeps a long playbook scannable, multi-open lets Marcus compare two recoveries. Either must be fully keyboard-accessible.
3. **Exact named operators (2-3)** to feature: pick from the seed launches/testimonials whichever have the most concrete, Marcus-relevant outcomes (an ops lead and an advisor-adjacent voice), once `lib/data/mock/data.ts` is seeded in the build phase. Each must link to a real launch log.
4. **Revision-date and owner values** in the title blocks: set realistic recent dates and assign owners (Etienne for the document, the relevant teammate per region) consistent with the team content seeded on `/team`.

---

**CONFIRMED.** This brief is approved and ready for `impeccable craft operations`. All ten sections are complete; discovery was satisfied from on-disk context (sources quoted inline); the image-probe gate was skipped with reason; no Client round-trip was required because no taste call remained genuinely unresolved.
