# Imagery plan: Halyard (Aphelion Labs launchpad portfolio)

Phase 3.5, Creative Director pass. This is the source of truth for the visual asset layer. The manifest lives in `lib/images.tsx`; components import from it and never hardcode an image URL.

Codex availability: **`codex` is available** (`/opt/homebrew/bin/codex`). Generation is on the table, so the high-impact photographic slots (the team portraits) are generated; everything else is either an Unsplash fallback or built inline by the craft runner as CSS/SVG, per the rules below.

---

## 1. Global style spec (the consistency anchor for every generated image)

This is a **committed blueprint-dark** site: a deep cyanotype / Prussian blueprint blue ground (`oklch(28.0% 0.0634 251.8)`, ~#0E2A47) on every public surface, chalk-white and pale-cyan drafting linework over it, exactly one warm sodium-amber signal held to mean live/authorized/go. The creative north star is "the launch plan pinned to the drafting table, the night before T-zero." The drawing is the interface.

Because of that, **most "images" on this site are not rasters**. The module diagrams, the vesting curve, the cap meter, the presale-to-claim-to-stake flow, the EVM-and-Solana parity drawing, the re-skinning schematic, the launch-sequence timeline, and the tier comparison matrix are all drawn inline by the craft runner in the blueprint language (chalk and pale-cyan strokes, hairline rules, dimension marks, coordinate labels, amber only where a value is live). They are `build-as-css-svg`. We do not generate rasters for these, and a stock chart or a faux-blueprint JPG texture behind them is a reject.

There is exactly **one photographic surface**: `/team`. The four team portraits are the only place real photography is allowed and required (per `client-decisions.md` Q9 and the team brief). They are the only rasters that carry real visual weight on the site.

The one site signature animated element (the launch console lifecycle) is **not** a raster; it is owned by the Phase 4.5 motion-designer as an animated SVG.

### Medium and treatment for the GENERATED images (the team portraits)

- **Medium:** real, plainly-lit, unglamorous **working/environmental portrait photography**. Editorial honesty, passport-adjacent, not corporate-headshot-on-white and not glamour. The feeling: "these four specific people will personally run your launch, and they look like engineers who ship, not a stock agency."
- **Subjects:** four distinct people matching the named identities (varied gender, ethnicity, age, consistent with the bios and locations). One mature man (Etienne, ~40s, Lisbon), one South Asian woman (Priya, co-founder), one East Asian man (Wei Lin, Singapore), one woman (Joelle, Toronto). They must not look like one shoot of one demographic.
- **Background / setting:** a **neutral or warm** muted ground (warm grey, oatmeal, a soft workshop or plain wall), deliberately NOT blue. The portraits sit on the cyanotype-blue page at full opacity; the **warmth of real skin against the cool blue ground is the page's intended signature** (the warm-on-cool contrast is wanted). A cool/blue-lit portrait would collapse that contrast, so light warm and keep the background neutral-warm.
- **Light:** soft, even, natural daylight or plain working light. Honest, not dramatic, not ring-lit, not moody. Think a window in a workshop, late morning.
- **Framing:** head-and-shoulders to chest-up. Consistent **aspect ratio within each tier** so the roster aligns to the drafting grid: founders portrait `1024x1280` (4:5), contractors portrait `1024x1280` (4:5) as well so all four crop cleanly; the roster differentiates founders-vs-contractors by render size, not by source aspect ratio (simpler, aligns to grid). Eyes roughly on the upper third.
- **Color / contrast:** natural warm skin tones, muted neutral wardrobe (no loud brand colors, nothing that competes with the one-amber discipline; no neon, no crypto motifs). Medium contrast, true-to-life, not graded teal-and-orange.
- **Texture:** clean photographic grain only; no added filters, no duotone, no halftone, no blueprint overlay. The portrait is the one place the site is NOT a drawing; let it be an honest photograph.
- **Transparency:** opaque. These are full-frame photographs in ruled panels, not cutouts; no alpha.
- **Must NOT:** no corporate-headshot-on-pure-white; no glamour/beauty lighting; no "stock people pointing at a laptop" (an explicit `BRIEF.md` reject); no crypto/finance props (no coins, no charts, no trading screens); no blue/cyan background or blue color grade; no group shots (four separate single portraits); no text, no logos, no watermark; no heavy bokeh that erases the working-environment feel; no AI-uncanny over-smoothing.

This treatment is the **anchor description** carried into every portrait batch so the four cohere as one personnel sheet.

---

## 2. The slots

Total slots: **14.** Of these:
- **Generated (custom, via image-gen): 4** (the team portraits).
- **Fallback (Unsplash stock): 1** (the og/social image).
- **Build-as-css-svg (craft runner draws inline, not in the manifest): 8** (every schematic / data-viz / plan-paper surface).
- **For-motion-designer (animated SVG, Phase 4.5): 1** (the launch console signature element).

Dark variants required: **0.** The portraits are warm photographs that read correctly on the dark ground as-is (the warm-on-cool contrast is the intent; a "dark portrait" would be wrong). The og image is a single social-card asset, not a themed on-page surface. Every `build-as-css-svg` surface is drawn by the craft runner directly in the blueprint (dark) palette, and the one plan-paper inversion (the admin preview) is a deliberate CSS theme the craft runner builds, not a paired raster. So no slot carries a `-dark.png` pair.

### 2A. Generated slots (team portraits) — cohesion group `team-portraits`

All four are PNG, opaque, `1024x1280` (4:5 portrait), destination `public/generated/team/<leaf>.png`. No dark variant (photographic, warm-on-cool is intended). Rendered with `next/image` and proper `sizes`; founders larger than contractors in the roster layout.

| id | person | short brief | where-rendered | fallback URL |
|---|---|---|---|---|
| `team.portrait.etienne` | Etienne Varga, co-founder, ex-exchange engineer, ~40s, Lisbon | A plain, honest working portrait of a man in his early-to-mid forties, the dry, unimpressed-but-reassuring co-founder who has shipped enough launches to be calm; soft warm daylight, neutral-warm background, chest-up, direct and steady, no glamour. The lead/style-setting image of the set. | `/team`, the personnel roster, founder plate (large), in a hairline-bounded ruled panel at full opacity on the cyanotype ground; founders render larger than contractors. | `https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1024&h=1280&q=80` |
| `team.portrait.priya` | Priya Sundaram, co-founder, contracts (vesting/claim correctness), South Asian woman | A plain working portrait of a South Asian woman, the co-founder who owns the cliff math and claim-window timing; same warm even daylight and neutral-warm background as Etienne, chest-up, composed and exact, no glamour. Same treatment as #1. | `/team`, personnel roster, founder plate (large), hairline-bounded panel, full opacity. | `https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1024&h=1280&q=80` |
| `team.portrait.wei-lin` | Wei Lin Tan, contractor, Solidity + Anchor/Rust parity engineer, East Asian man, Singapore | A plain working portrait of an East Asian man, the cross-chain engineer who makes an EVM launch and its Solana twin reconcile; same warm daylight, neutral-warm background, chest-up, focused and unshowy. Same treatment as #1, tighter tier. | `/team`, personnel roster, contractor pair (smaller than founders), hairline-bounded panel, full opacity. | `https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=crop&w=1024&h=1280&q=80` |
| `team.portrait.joelle` | Joelle Bérard, contractor, frontend + admin-panel engineer, woman, Toronto | A plain working portrait of a woman, the engineer who builds the buyer flow and the 2am-operable admin panel; same warm daylight, neutral-warm background, chest-up, practical and direct. Same treatment as #1, tighter tier. | `/team`, personnel roster, contractor pair (smaller than founders), hairline-bounded panel, full opacity. | `https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1024&h=1280&q=80` |

Per-portrait image-error fallback (handled at the component / craft level, not a manifest entry): a ruled monogram tile in the blueprint palette (the person's initials in the Saira display face on a value-stepped panel with a hairline border). Never a broken `<img>`, never a colored div.

### 2B. Fallback-only slot (og / social image) — standalone

| id | type | short brief | where-rendered | fallback (used as the actual source) |
|---|---|---|---|---|
| `og.default` | og/social image | A real-looking technical / blueprint-adjacent engineering environment: a drafting desk or engineering workspace with plans and instruments, neutral and sober, no people-pointing, no crypto imagery, no neon. Stands in as the link-preview card for the site. | Open Graph / Twitter card meta (`app` metadata), 1200x630 social preview; not rendered on-page. | `https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=1200&h=630&q=80` |

This is a fallback-only slot by the project's explicit key decision ("Any og/social image or hero background: stock Unsplash fallback, something technical/blueprint-adjacent, a real-looking engineering environment, NOT crypto imagery"). It is NOT generated. If a craft runner later prefers a drawn blueprint og card, that is a CSS/SVG-to-PNG follow-up, not part of this pass. The 1200x630 dimensions are the social-card standard (slightly over 1.9:1, within the 3:1 long:short ceiling).

### 2C. Build-as-css-svg surfaces (the craft runner draws these inline; NOT in the manifest)

These are the structural "images" of the site. They are first-class designed schematics in the blueprint language, drawn by hand in CSS/SVG by the craft runner, dark-palette-native. They are listed here so the craft runner knows the full set and that none of them is a raster or a manifest entry. None needs a dark variant (they are authored in the dark blueprint palette directly; the one plan-paper inversion is a CSS theme, below).

| id | surface / where-rendered | what it is | fallback |
|---|---|---|---|
| `home.flow.schematic` | `/` home, the presale-to-claim-to-stake section, full-width inline figure | The lifecycle drawn as blueprint linework: Presale, Soft cap, Hard cap, Sale close, Vesting cliff, Claim opens, Stake, with dimension-style annotations. Previews the console lifecycle. | build-as-css-svg |
| `framework.system.diagram` | `/framework`, the centerpiece, large inline figure | The four modules (Presale, Vesting, Claim, Staking) as a real block/system schematic wired with ruled connectors and signal-flow direction, each block carrying its dimensioned facts; amber marks only the active module. | build-as-css-svg |
| `framework.parity.drawing` | `/framework`, the EVM-and-Solana parity section, side-by-side inline figure | The same system installed on two chains: one EVM column (Solidity), one Solana column (Anchor/Rust), a ruled centerline showing shared launch config vs chain-specific layer. The drawing IS the parity claim. | build-as-css-svg |
| `framework.reskin.diagram` | `/framework`, the re-skinning section, inline figure | "One audited core, many skins" as a layered schematic: the constant core with swappable client-skin layers ruled around it. | build-as-css-svg |
| `launch-detail.vesting.curve` | `/launches/[slug]` and the console, inline figure | The real cliff-and-linear release curve drawn as blueprint linework, tied to dates, hoverable to a date + unlocked %, amber "today" marker on live launches. A designed schematic, never a chart library. | build-as-css-svg |
| `launch-detail.timeline` | `/launches/[slug]`, the launch-sequence section (and an `/operations` runbook variant) | The kickoff-to-claim-open launch sequence as a blueprint timeline, dated, sequential, each milestone a discrete step, amber on the claim-open step. | build-as-css-svg |
| `console.cap-meter` | `/framework/console` (and as a teaser on `/framework`), inline component | The ruled, dimensioned cap-meter track: recessed well, chalk fill, amber soft-cap and hard-cap marks, percentage in tabular mono. A drawn dimension, not a progress bar. | build-as-css-svg |
| `console.admin.plan-paper` | `/framework/console` admin-panel preview (and a small inset on `/operations`) | The read-only operator surface rendered on **plan-paper** (the one sanctioned inversion): warm near-white drafting paper, Prussian/chalk-blue linework, the same single amber as a fill carrying dark text, green/red deepened for paper contrast. A CSS theme inversion drawn by the craft runner, NOT a paired raster; re-check every state's contrast on paper. | build-as-css-svg (themed inversion) |

(The tiers comparison matrix, the operations runbook checklist, the start-form fields, and all chrome/nav/footer are pure ruled layout/type, not "imagery," so they are not slotted; they are noted here only so the craft runner does not look for a raster where ruled structure belongs.)

### 2D. For-motion-designer slot (Phase 4.5 animated SVG; NOT generated as a raster)

| id | surface / where-rendered | what it is | handling |
|---|---|---|---|
| `console.signature.animated` | `/framework/console`, the lifecycle spine + the "systems online" beats; the signature interactive/motion element of the whole site | The launch console running its lifecycle: the countdown to zero, the amber "live" light coming on (the one amber-halo moment), the cap meter seating in confident increments, the vesting curve stroking itself along its path, the claim step "clicking" complete at the cliff. Mechanical sequence-step motion, ease-out into a hard stop, reduced-motion collapses to final state. | `for-motion-designer: build as animated SVG`. Phase 4.5 owns it. No raster is generated. The craft runner lays down the honest static structure (the spine, the cap meter, the curve as `build-as-css-svg`) and clean refs/markup for the motion-designer. |

---

## 3. Batches and cohesion rationale

Only the four team portraits are generated, so there is exactly one cohesion group. To stay within the per-batch cap of ~3 while keeping the set coherent, it is split into two sub-batches that share the same anchor description; the second sub-batch attaches the first delivered founder portrait (`team.portrait.etienne`) with `-i` so the four read as one shoot.

### Batch A — `team-portraits-founders`
- **Cohesion rationale:** the two co-founders anchor the visual language of the personnel sheet (same warm even light, same neutral-warm ground, same honest chest-up framing, same 4:5 crop). Generating them together lets the image-gen agent set the treatment on #1 and carry it to #2. Founders get the larger roster treatment, so they lead the set.
- **Ordered slots:** `team.portrait.etienne` (style-setting lead, brief #1), `team.portrait.priya` (brief #2, explicitly "same treatment as #1").
- **Anchor description:** the §1 treatment (plain warm-daylight working portrait, neutral-warm non-blue background, chest-up, no glamour, opaque, 1024x1280).
- **Agent:** spawn one `image-gen` agent for this batch.

### Batch B — `team-portraits-contractors`
- **Cohesion rationale:** the two contractors must match the founders exactly (one coherent roster, not a second shoot), but they are a separate, smaller render tier and a fresh context keeps the batch within the cap. This sub-batch carries the same anchor description and, when Batch A has delivered, attaches `public/generated/team/etienne.png` as an `-i` reference so the light, background, and honesty match.
- **Ordered slots:** `team.portrait.wei-lin` (brief #1 for this batch, "match the founders' treatment in `-i`"), `team.portrait.joelle` (brief #2, same treatment).
- **Anchor description:** identical to Batch A (the §1 treatment); plus the delivered `team.portrait.etienne` path as the `-i` consistency reference once available.
- **Agent:** spawn one `image-gen` agent for this batch (can run after Batch A so the `-i` reference exists; if run in parallel, pass the full §1 anchor description and accept slightly looser coherence).

No other batches: the og image is a fallback-only stock slot (not generated), and every schematic is `build-as-css-svg` (drawn by the craft runner, not an image-gen batch).

---

## 4. Delegation requests for the orchestrator

Spawn **two** `image-gen` agents (`subagent_type: image-gen`; if unavailable, `general-purpose` told to read `~/.claude/agents/image-gen.md`). Pass each agent: (a) the §1 global style spec / anchor description, (b) only that batch's slots (short briefs, constraints, dimensions, transparency, destination paths), (c) for Batch B, the anchor description plus the delivered `team.portrait.etienne` path as an `-i` reference. Never pass an agent the whole plan.

1. **`team-portraits-founders`** → destinations `public/generated/team/etienne.png`, `public/generated/team/priya.png`. Slots: `team.portrait.etienne` (lead), `team.portrait.priya`. 1024x1280, opaque PNG, no dark variant. **Delivered.**
2. **`team-portraits-contractors`** → destinations `public/generated/team/wei-lin.png`, `public/generated/team/joelle.png`. Slots: `team.portrait.wei-lin`, `team.portrait.joelle`. 1024x1280, opaque PNG, no dark variant. Run after Batch A and attach `public/generated/team/etienne.png` with `-i` for shoot consistency. **Delivered.**

**Delivery note:** both batches returned successfully. All four files were delivered at 1122x1402 (4:5, slightly larger than the design-intended 1024x1280); the manifest keeps the design-intended 1024x1280 dimensions for `next/image` layout. The manifest `src` values were flipped from the Unsplash fallbacks to the `/generated/team/<leaf>.png` paths, and `pnpm exec tsc --noEmit` passes.

After the orchestrator reports delivered destinations: update `lib/images.tsx` so delivered portraits point at `/generated/team/<leaf>.png` and any failed generation stays on its verified Unsplash fallback; update §5 status below; then `pnpm run build` (or `pnpm exec tsc --noEmit`) to confirm the manifest type-checks.

---

## 5. Per-slot status (updated as batches return)

All four team portraits have been **generated and delivered**; the manifest (`lib/images.tsx`) now points each at `/generated/team/<leaf>.png`. The og slot stays on its fallback by design; every schematic remains `build-as-css-svg`. The verified Unsplash URLs recorded in §2A remain the documented fallback for each portrait should a file ever go missing.

| slot | status |
|---|---|
| `team.portrait.etienne` | `generated` (`/generated/team/etienne.png`) |
| `team.portrait.priya` | `generated` (`/generated/team/priya.png`) |
| `team.portrait.wei-lin` | `generated` (`/generated/team/wei-lin.png`) |
| `team.portrait.joelle` | `generated` (`/generated/team/joelle.png`) |
| `og.default` | `fallback:https://images.unsplash.com/photo-1487014679447-9f8336841d58` (by design, not generated) |
| `home.flow.schematic` | `build-as-css-svg` |
| `framework.system.diagram` | `build-as-css-svg` |
| `framework.parity.drawing` | `build-as-css-svg` |
| `framework.reskin.diagram` | `build-as-css-svg` |
| `launch-detail.vesting.curve` | `build-as-css-svg` |
| `launch-detail.timeline` | `build-as-css-svg` |
| `console.cap-meter` | `build-as-css-svg` |
| `console.admin.plan-paper` | `build-as-css-svg` (themed plan-paper inversion) |
| `console.signature.animated` | `for-motion-designer: build as animated SVG` |

All Unsplash fallback IDs were verified to return HTTP 200 before being committed to the manifest. No made-up IDs.
