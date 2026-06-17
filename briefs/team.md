# Shape Brief: Team (`/team`)

Status: **CONFIRMED**

Command: `shape team` (impeccable, run via impeccable-runner, mediated coordination).
Register: `brand` (portfolio site; the design is the product). Theme: blueprint-dark (Halyard's cyanotype ground; no inversion on this surface).

## Audit trail (how this brief was confirmed without a live Client)

This page's design inputs are answered by binding on-disk rulings authored by the Client, so the question list to the Client was empty and the runner self-confirmed against those sources (per `impeccable-integration.md`: "Empty question lists (everything answered from on-disk context) skip the round-trip entirely"). Sources quoted inline below:

- `client-decisions.md` Q9, Team (`/team`): "**Portrait-forward but unglamorous, low formality, high credibility.** This is the ONE place real photography is allowed and required: the four of them, real and human, warm against the blue (the warm of the photos plays against the cool ground, that contrast is wanted). Real bios, the backstory, the fourteen-and-counting launches, a launch each contractor led. Not corporate headshots-on-white; not glamour. Honest, plainly-lit people. Text supports the portraits, portraits lead."
- `BRIEF.md` Content requirements: "The 4-person team with real bios: Etienne Varga (co-founder, ex-exchange eng), Priya Sundaram (co-founder, contracts), plus the Singapore and Toronto contractors (give them names, roles, a launch each they led)."
- `BRIEF.md` The client: "started in 2024 as two ex-exchange engineers ... By late 2025 they had quietly shipped fourteen launches ... They turned down two larger engagements in early 2026 because the buyers wanted to see prior work and Aphelion had nothing to send."
- `DESIGN.md` Imagery rule and `client-decisions.md` Visual vision: "Real photography is allowed only for genuine human moments on the team surface (the four of them, real and unglamorous), warm against the blue."
- Assignment brief (this spawn): style PORTRAIT-FORWARD but not a corporate headshot grid; the four people; invent plausible names and specific backstories for the Singapore and Toronto contractors; the why-us argument is "small, expert, accountable, not a big agency with layers"; density breathing/editorial for argument, portrait-forward; must NOT feel like "meet the team!" three-column identical cards.

The invented contractor identities, bios, and named-launch outcomes below are new content the runner authored to satisfy the brief's explicit instruction to invent them; they are consistent with the locked launch/chain/tier ranges in `client-decisions.md` and will be cross-referenced to real launch records seeded in `lib/data/mock/data.ts` during craft.

---

## 1. Feature Summary

`/team` is the credibility surface: who Aphelion Labs actually is. Four real, plainly-lit people, the 2024-to-now backstory (two ex-exchange engineers whose contract reviews kept becoming rebuilds, fourteen-plus launches shipped on referral alone, two larger deals lost in early 2026 for lack of a portfolio, which is why this site exists), and the why-us argument the buyer and the skeptic need: a small, expert, individually-accountable team, not a big agency with layers between you and the person who writes your vesting contract. It is portrait-led: the faces carry it, the text supports.

## 2. Primary User Action

Understand, in under a minute of scanning, that four named, specifically-credentialed humans (not an anonymous agency) will personally run their launch, and that each has already shipped a real launch with a checkable outcome. The emotional target for Marcus (the skeptic) and Renske (the buyer): "I know exactly who is accountable, and they have done this before." Secondary action: follow a person's named launch through to its launch-detail log (`/launches/[slug]`), proving the page's claims resolve to artifacts.

## 3. Design Direction

- **Color strategy: Committed (project default), held.** The cyanotype ground carries the surface; chalk-white and pale-cyan linework; the single sodium amber stays disciplined (here it does signal work only: the active/"you are here" nav tick, the one primary CTA at the foot, a live count indicator on the "fourteen-and-counting" figure if it reads as a live status, and nothing decorative). No second accent. Per `DESIGN.md` The One Signal Rule. The deliberate move on this page: the **warmth of real human skin tones in the portraits plays against the cool blue ground** (`client-decisions.md` Q9: "the warm of the photos plays against the cool ground, that contrast is wanted"). That warm-against-cool is the page's signature; it is photographic, not an amber spend.
- **Theme scene sentence:** "An angel investor, two weeks from wiring his portfolio company's launch budget, reads four faces and four short histories off the printed team sheet pinned to the drafting table, deciding whether these specific people are the safe pair of hands; the room is the same deep-blue print as the rest of the plan, but the faces are warm and real, lit like passport photos, not glamour shots." This forces blueprint-dark, portrait-forward, unglamorous, with warm photographic faces as the one warmth.
- **Anchor references (objects/documents, not adjectives):** (1) a NASA or flight-program **mission crew roster / flight-controller console card**, a sober document that lists the person, the station they hold, and the mission they flew, never a glamour profile; (2) the **masthead / contributors page of a serious print field journal** (e.g. an engineering or architecture review), where a few people are introduced with real authority and a portrait, asymmetrically, not in a grid; (3) the **title block of an architectural drawing set**, where the people responsible are named in a ruled block with their role and stamp. All three are "named, accountable people on a technical document," which is exactly the why-us argument made visual.
- **Per-surface overrides vs project default:** none on color/theme/corner/motion. The only surface-specific commitment is that this is the single page where photographic imagery leads (every other surface is schematic-led per `DESIGN.md`).
- **Visual probe:** skipped, no built-in image generation in this harness (impeccable's documented skip-with-reason). Direction is nailed in words above and is fully constrained by `DESIGN.md`.

## 4. Scope

- **Fidelity:** production-ready. This ships.
- **Breadth:** one page, `/team`. It shares the global NavBar/Footer shell and `components/ui/` toolbox; it does not introduce new chrome.
- **Interactivity:** shipped-quality component. Static-leaning content with light interaction (portrait hover treatment, the named-launch links, copy-nothing here, one CTA). The heavy/signature motion layer is Phase 4.5's job; craft does a light motion pass only.
- **Time intent:** polish until it ships, but do not gold-plate motion (Phase 4.5 owns the real motion layer).

## 5. Layout Strategy

The hard requirement: **portrait-forward, but NOT four identical headshot-name-bio cards in a 3-or-4-column grid** (`impeccable` absolute ban on identical card grids; assignment's explicit "must NOT feel like 'meet the team!'"). Strategy is an **editorial, asymmetric "team sheet" laid on the drafting grid**, three distinct movements down the page, breathing margins for the argument, portraits as the load-bearing visual:

1. **Opening title-block + thesis (breathing).** A title-block header in the drafting display face: section label ("THE TEAM" / a coordinate index like "SHEET 07, PERSONNEL"), the headline that states the why-us thesis in-voice (operational, accountable), and a short standfirst paragraph at real measure (62 to 72ch) carrying the backstory compression. This is a proper text block, not a card. To its side or beneath, a small ruled "operating facts" strip as dimensioned annotation, not stat-cards: founded 2024; 14+ launches shipped; 4 people; 2 chains. Set as labelled dimension marks on a hairline, tabular figures, amber only if one figure is genuinely "live." Avoids the hero-metric template (no big gradient number + supporting stats).

2. **The four people, as an asymmetric ruled roster (portrait-forward).** Reject the equal grid. Treat the two co-founders and the two contractors as two registers of one roster:
   - The **two co-founders (Etienne, Priya)** get the larger treatment: bigger portraits, a fuller bio line, set as two large alternating "plates" (portrait left / text right, then text left / portrait right, or a single wide two-up band), each bounded by hairline rules with a title-block strip carrying name, role, location as a coordinate label. Generous internal rhythm.
   - The **two contractors (Singapore, Toronto)** get a tighter but still portrait-led pair: smaller portraits, same fields, sat in a denser two-up band beneath, clearly the same roster but a second tier of scale. This scale difference (founders larger, contractors tighter) is what breaks the identical-card monotony while staying one coherent personnel sheet.
   - Each person reads as a ruled entry on the drawing (hairline-bounded, square 0px, value-stepped panel where a panel is used), never a soft floating card, never four clones. Portrait, name (display face), role + location (label/coordinate furniture), one specific bio sentence (body, short), and one named launch + concrete outcome as a linked artifact line (the launch name in title-case, the outcome in-voice, the link going to that launch's detail log).

3. **The why-us argument + close (breathing).** A short, in-voice argument block stating "small, expert, accountable, not a big agency with layers": that the person who scopes your launch is the person who writes the contract and is on call at T-zero; that there is no account-manager layer; that fourteen-plus launches were shipped by these four. Real prose at measure, not bullets-as-cards. Close with the single primary CTA ("Start a launch") routing to `/start`, and a quiet secondary link to the proof index ("See the fourteen launches" -> `/launches`).

Spacing is on the strict modular scale (`DESIGN.md` density rules): the argument sections breathe on generous dimensioned `section` margins; the roster is a touch denser but still ruled. Whitespace is ruled, never random sprawl. Asymmetry is allowed because it reads as a considered drawing (`BRIEF.md` layout axis).

## 6. Key States

This is a content surface served from the adapter (`getAdapter().listTeam()` or equivalent, defined during craft), so it carries real states even though the data is mock-seeded.

- **Default / populated:** four team members render with portraits, fields, and linked named launches. The canonical state; design to this.
- **Loading:** the portraits and roster panels show a ruled skeleton in the blueprint language: hairline-bounded panels with a faint pale-cyan shimmer-free placeholder block where each portrait sits and short rule-stubs where text will land. No spinner; it should read as "the sheet is being drawn." Honors `prefers-reduced-motion` (static placeholder, no shimmer).
- **Image error / portrait fails to load:** never a broken `<img>`. Each portrait slot falls back to a ruled monogram tile in the blueprint palette (the person's initials in the display face on a value-stepped panel with a hairline border), so the roster stays intact and on-brand. (Handled at the image-component level; noted here so craft builds it.)
- **Empty (defensive, should not occur with seeded data):** if the team list returns empty, show an in-voice acknowledge-value-action message in a proper text block, not a blank page: "The team sheet is not loading right now. Aphelion is four people in Lisbon, Singapore, and Toronto. Reach us from the start page while we fix this." with a link to `/start`. This is a defensive guard, since the four are always seeded.
- **No true error-submission state** on this page (no form here). The page's only interactive failure surface is the portrait fallback above.

## 7. Interaction Model

- **Portrait hover/focus (light, craft-level):** on hover/focus of a person's entry, a restrained in-character treatment, a hairline rule brightening to full chalk along the panel edge, or a short amber "active station" tick seating in at the title-block strip (amber = the active selection, consistent with chips/nav). Transform/opacity only, ease-out, no bounce, no scale-pop, respects `prefers-reduced-motion`. No tooltip. Touch: the entry is tappable to its named-launch link; 44px min targets.
- **Named-launch link:** each person's "led: <Launch>" line is a real link to `/launches/<slug>`. Link text stands alone and is meaningful out of context (the launch name + a verb, e.g. "See the Meridian Base launch log"), per `content-and-copy.md`. This is the page proving its own claims resolve to artifacts (Design Principle 1).
- **Primary CTA:** one amber primary button at the close, "Start a launch" -> `/start`. Dark-on-amber text, square (2px max), the one amber control on the page.
- **Secondary link:** "See the fourteen launches" -> `/launches`, ghost/secondary, no amber.
- **Scroll (Phase 4.5 territory, not craft):** the roster entries may "draw in" as ruled panels seating on scroll (one mechanical beat per entry, not a fade-up cascade), per `client-decisions.md` Q6. Craft lays the structural markup (refs, data-motion hooks) and does a light reveal only; the real scroll choreography is the motion-designer's pass.
- **No modal anywhere on this page.** Nothing here demands focused-attention interruption.

## 8. Content Requirements

All four are real, specifically-credentialed, unglamorous. Bios are ONE specific sentence each (not vague "passionate about web3"); every person carries ONE named launch with a concrete, in-voice outcome that links to a real seeded launch-detail record. Voice: operational, plainspoken-technical, accountable, unshowy (`PRODUCT.md` Brand Personality). No em dashes. No filler.

**Fields per person:** portrait (image slot), full name, role, location (city), one specific bio sentence, one named-launch credit line (launch name + token symbol + chain + concrete outcome + link to `/launches/<slug>`).

The four (founders verbatim from brief; contractors invented per instruction, names varied and realistic across cultures per `content-and-copy.md`):

1. **Etienne Varga.** Co-founder. Lisbon, Portugal. Ex-exchange engineer. Bio sentence (concrete): something on the order of "Ran matching-engine and settlement infrastructure at a top-ten exchange for six years before Aphelion; now writes the presale and vesting contracts himself and is the voice on the launch-day call." Named launch: a flagship EVM multi-chain launch he led (e.g. token symbol plus Base/Ethereum), outcome in the locked ranges (raise in 80k to 4.2M band, participant count a few hundred to several thousand, claim opened on schedule). Links to that launch's detail log.

2. **Priya Sundaram.** Co-founder. Lisbon, Portugal (relocated; ex-exchange engineer alongside Etienne, per brief). Bio sentence (concrete): on the order of "Spent five years on exchange custody and token-listing engineering; owns Aphelion's vesting-and-claim correctness, the cliff math and the claim-window timing that decide whether 3,000 wallets get their tokens on the right day." Named launch: a launch where the vesting/claim correctness was the story (a steep-cliff or large-participant launch), with a checkable outcome (e.g. "claim opened on time for ~3,100 wallets, zero missing-token tickets"). Links to its detail log.

3. **Contractor, Singapore (INVENTED): Wei Lin Tan.** Solidity and Anchor/Rust contract engineer (the cross-chain/Solana parity specialist). Singapore. Bio sentence (concrete): on the order of "Writes the Anchor/Rust side of Halyard so an EVM launch and its Solana twin reconcile to the same numbers; the reason a launch can be live on Base and Solana in the same week." Named launch: one of the genuinely multi-chain launches (the same launch on two chains, which the brief requires exist), with an outcome like "deployed the EVM-and-Solana parity for <Launch>; both chains' caps reconciled at close." Links to its detail log.

4. **Contractor, Toronto (INVENTED): Joelle Bérard.** Frontend and admin-panel engineer (builds the buyer-facing claim/stake frontend and the operator admin panel). Toronto, Canada. Bio sentence (concrete): on the order of "Builds the buyer flow and the admin panel Renske-type ops leads run at 2am; the reason the operator surface can pause a sale and reopen a claim without touching a contract." Named launch: a launch where the operator/admin surface or claim UX was the story, with an outcome like "shipped the admin panel and claim page for <Launch>; the ops lead ran the full sale solo." Links to its detail log.

(Exact raise figures, symbols, chains, slugs, and participant counts are assigned when `lib/data/mock/data.ts` is seeded in craft, drawn from the locked ranges in `client-decisions.md` so each person's named launch is a real record on `/launches`. Every credit line must resolve to an existing slug; no dead links.)

**Backstory / argument copy (page-level, not per-person):**
- **Standfirst (top):** compress the 2024-to-now story in two or three in-voice sentences: started 2024 as two ex-exchange engineers doing emergency contract reviews that kept turning into rebuilds; quietly shipped fourteen-plus launches on referral; built this site because they kept losing deals when buyers asked to see prior work and there was nothing to send but a Notion doc. Operational and dry, not a founding-myth.
- **Why-us block (close):** state plainly: four people, no agency layers; the person who scopes your launch writes your contract and is on the call at T-zero; accountability is a name and a face, not a support queue. (Maps the assignment's "small, expert, accountable" verbatim.)
- **Operating-facts strip:** Founded 2024 | 14+ launches | 4 people | EVM + Solana. As dimensioned annotation, tabular figures, not stat-cards.

**Microcopy / labels:**
- Section label: a title-block coordinate (e.g. "PERSONNEL / SHEET 07") in the label face, uppercase, tracked.
- Role labels and location: label-face coordinate furniture (uppercase, 0.12em tracking).
- Named-launch link text: verb + object, stands alone ("See the <Launch> launch log").
- CTA: "Start a launch". Secondary: "See the fourteen launches".
- Image alt text: describes the person and that it is a plain working portrait, carries information not "photo of a man". E.g. "Etienne Varga, Aphelion co-founder, photographed plainly against a neutral wall."

**Imagery (portrait specs, for the Phase 3.5 Creative Director manifest in `lib/images.tsx`):**
- This page needs **four portrait slots** plus zero schematic slots (it is the one photographic page). Suggested slot keys: `team-etienne`, `team-priya`, `team-wei-lin`, `team-joelle`.
- Treatment: real, plainly-lit, unglamorous working portraits of varied, realistic people (varied gender/ethnicity/age consistent with the named identities and locations), warm skin tones reading against the cool blue ground. NOT corporate headshots-on-white, NOT glamour, NOT "stock people pointing at a laptop" (a `BRIEF.md` reject). Think honest passport-adjacent or environmental working portraits.
- Source: custom-generated in-theme if available; otherwise valid resolvable Unsplash portrait IDs (form `https://images.unsplash.com/photo-{id}?...`) with REAL photo IDs that resolve, varied so the four don't look like one shoot. Never a made-up ID (404 = bug), never a colored `div`, never a broken `<img>`.
- Rendering note (for craft + imagery-plan `where-rendered`): portraits render at meaningful size in the roster (the load-bearing visual), founders larger than contractors; on the blueprint-dark surface they sit in hairline-bounded ruled panels; they are NOT buried at a token opacity. Since the portraits are inherently warm photographs (not themed light/dark variants), they read correctly on the dark ground as-is; no dark-variant requirement applies to photographic portraits (the warm-on-cool contrast is the intent). A `next/image` with proper `sizes`. Aspect ratio consistent within each tier (founders one ratio, contractors one ratio) so the roster aligns to the grid.
- Fallback monogram tile (see Key States) for the error case, built in CSS/SVG in the blueprint palette.

**Realism / data discipline:** names varied and real; one role per person; each bio a different specific sentence (nothing copy-pasted with one word changed); each named launch a different chain/scope/outcome so the four credit lines have range; dates and figures plausible and within locked ranges; emails not shown here. Read it back as a designer reviewing for a real client pitch before finishing (`content-and-copy.md` "The test").

## 9. Recommended References (for craft)

- `spatial-design.md`, load-bearing here: the asymmetric roster, the founders-vs-contractors scale break, breathing-vs-dense rhythm on the ruled grid, avoiding the identical-card trap.
- `typography.md`, load-bearing: title-block display face for names/section labels, body at 62 to 72ch for the backstory/argument prose, label-face coordinate furniture, tabular figures on the operating-facts strip.
- `ux-writing.md`, for the bios, the backstory standfirst, the why-us argument, link text that stands alone, the defensive empty/error copy, alt text.
- `interaction-design.md`, light: the portrait hover/focus treatment, the named-launch links, touch targets, the single CTA.
- `motion-design.md`, light only at craft (the real layer is Phase 4.5): the in-character reveal hooks, `prefers-reduced-motion`, transform/opacity-only, ease-out, no bounce.
- `color-and-contrast.md`, to verify portraits-on-ground reads, chalk/pale-cyan text contrast (AAA target on body), the single amber control passes dark-on-amber AA, focus rings visible.
- `responsive-design.md`, the founders' alternating plates and the contractor two-up must recompose at ~375 / ~834 / ~1440 without collision; portraits and their title-block strips must not overlap or clip; the roster reflows to a single column on narrow without becoming four identical stacked cards (preserve the founder/contractor scale distinction).

## 10. Open Questions (for the implementer to resolve during craft)

1. **Exact launch records per person:** assign each person's named launch to a specific seeded record in `lib/data/mock/data.ts` (slug, symbol, chain(s), raise, participants, outcome) so all four credit lines link to real `/launches/<slug>` detail pages with no dead links. Etienne and Wei Lin should map to the multi-chain launches (one of the same-launch-on-two-chains records) to carry the cross-chain claim; Priya to a high-participant or steep-cliff launch; Joelle to an admin/claim-UX launch.
2. **Founders' portrait layout:** decide between two large alternating plates (portrait/text, text/portrait) vs a single wide two-up founder band, by what reads best at wide and recomposes cleanly at narrow. Either satisfies the no-identical-grid rule; pick on rhythm.
3. **Operating-facts placement:** beside the standfirst (as a title-block side annotation) vs a thin ruled strip beneath it. Decide by hierarchy so it reads as dimension annotation, not as a stat-card row.
4. **"Fourteen-and-counting" treatment:** whether the count gets the single live-amber indicator (justified only if it genuinely reads as a live/current status, e.g. "14 and counting") or stays chalk like the other operating facts. Default to chalk unless the live framing is explicit; do not spend amber on a static figure.
5. **Adapter method name and team type:** confirm the `DataAdapter` method (e.g. `listTeam()`) and the `TeamMember` type shape (including the named-launch reference field) when types are finalized in Phase 3.7; wire the page through `getAdapter()`, never direct data access.

---

**CONFIRMED.** Brief is complete and ready to hand to `craft team`. Self-confirmed by the impeccable-runner against the binding on-disk rulings cited in the audit trail (mediated coordination, empty Client question list).
