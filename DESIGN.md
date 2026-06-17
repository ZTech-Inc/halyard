---
name: Halyard
description: The launch-operations blueprint for Aphelion Labs, a deep cyanotype ground, chalk-white drafting linework, and one sodium-amber signal that means go.
colors:
  ground: "oklch(28.0% 0.0634 251.8)"
  ground-alt: "oklch(30.5% 0.0658 252.8)"
  well: "oklch(24.0% 0.0540 252.7)"
  well-deep: "oklch(20.6% 0.0468 252.5)"
  raised: "oklch(34.2% 0.0752 251.5)"
  chalk: "oklch(95.5% 0.0110 243.7)"
  chalk-dim: "oklch(94.5% 0.0128 244.3)"
  pale-cyan: "oklch(74.7% 0.0535 240.6)"
  pale-cyan-deep: "oklch(70.7% 0.0612 241.8)"
  amber: "oklch(78.2% 0.1544 69.9)"
  amber-bright: "oklch(81.8% 0.1534 73.0)"
  draft-green: "oklch(72.1% 0.1040 160.0)"
  signal-red: "oklch(71.0% 0.1380 26.0)"
  paper: "oklch(95.8% 0.0111 89.7)"
  paper-line: "oklch(45.0% 0.0550 250.0)"
  paper-text: "oklch(30.5% 0.0658 252.8)"
typography:
  display:
    fontFamily: "Saira, 'Saira SemiCondensed', 'Arial Narrow', sans-serif"
    fontSize: "clamp(2.75rem, 6.5vw, 6rem)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.01em"
    fontFeature: "'tnum' 1"
  headline:
    fontFamily: "Saira, 'Arial Narrow', sans-serif"
    fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.005em"
  title:
    fontFamily: "Saira, 'Arial Narrow', sans-serif"
    fontSize: "clamp(1.125rem, 1.6vw, 1.375rem)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1rem, 0.95rem + 0.2vw, 1.0625rem)"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0"
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.12em"
  data:
    fontFamily: "'Martian Mono', ui-monospace, 'Cascadia Mono', monospace"
    fontSize: "0.8125rem"
    fontWeight: 450
    lineHeight: 1.45
    letterSpacing: "-0.01em"
    fontFeature: "'tnum' 1, 'liga' 0, 'calt' 0"
rounded:
  none: "0px"
  control: "2px"
spacing:
  hair: "1px"
  xs: "4px"
  sm: "8px"
  data: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  section: "clamp(64px, 9vw, 128px)"
  margin: "clamp(20px, 5vw, 72px)"
components:
  button-primary:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.well-deep}"
    rounded: "{rounded.control}"
    padding: "14px 28px"
  button-primary-hover:
    backgroundColor: "{colors.amber-bright}"
    textColor: "{colors.well-deep}"
  button-secondary:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.control}"
    padding: "13px 27px"
  button-ghost:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
  chip-filter:
    backgroundColor: "{colors.well}"
    textColor: "{colors.pale-cyan}"
    rounded: "{rounded.none}"
    padding: "5px 12px"
    typography: "{typography.label}"
  chip-filter-active:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.none}"
  card:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.none}"
    padding: "{spacing.md}"
  input:
    backgroundColor: "{colors.well}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.control}"
    padding: "11px 14px"
  data-cell:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.none}"
    padding: "{spacing.data}"
    typography: "{typography.data}"
---

# Design System: Halyard

## 1. Overview

**Creative North Star: "The launch plan pinned to the drafting table, the night before T-zero."**

Halyard is a cyanotype. You are not looking at a screen; you are looking at the printed launch plan, deep Prussian blue with the work drawn on it in chalk-white, every dimension labeled, every line ruled with a straightedge. One amber light sits by the clock and it is off until the launch is authorized. This is mission control rendered as an engineering document, not a crypto site faking urgency. The brand voice is three physical words: matte (a photographic print, never a lit screen), ruled (drawn with a straightedge, hairlines and dimension marks and a title block), exact (tabular, dimensioned, on schedule). Everything downstream serves those three words.

The system runs on a single drenched cool hue. The Cyanotype Ground carries every public surface; chalk-white and pale-cyan are the linework; structure reads by value and by hairline rule, never by glow and never by a drop shadow. Exactly one warm color exists, Sodium Amber, and it is held sacred: it means live, authorized, go, claim-open, T-zero, and the primary action, and nothing decorative is ever amber. Two honest state colors (a desaturated drafting-green for confirmed, a signal-red for failed or wrong-network) tell the operator the truth without becoming a second brand accent; amber always outranks them. The density is dual-register on one grid: data and console surfaces are launch-day dense (tight rows, hairline dividers doing the separating), while the argument surfaces breathe on generous, dimensioned margins. Even the whitespace is ruled; it belongs to the grid.

This system explicitly rejects the entire crypto-neon vocabulary: no glowing cyan or magenta, no particle field, no grid-floor horizon, no purple aura, no 3D rendered coin. It rejects the DeFi dark-SaaS look (no Linear or Vercel slate-and-glow, no glassmorphism, no gradient-mesh hero), navy-and-gold institutional finance, the security-vendor shields-and-hooded-figures brochure, the memecoin hype site, and the Webflow three-up-card template. It is not a dark-mode toggle; the blue is a committed colored ground, the print itself. And it deliberately differs from every Aphelion-sibling the studio has shipped: not a warm-paper ink ledger, not a graphite instrument datasheet, not an engineering field manual, not a warm-dim riso record-label.

**Key Characteristics:**
- Drenched single-hue cool ground (deep matte cyanotype blue), with one warm sodium-amber signal held to a single meaning.
- Drafting-sharp geometry: 0px corners on all structure; a 2px ceiling on interactive controls only.
- Dual-register density on one strict, visible drafting grid: dense data and console, breathing argument, ruled whitespace throughout.
- The drawing is the interface: grid, hairline rules, dimension marks, title block, and schematic data-viz are the layout system, not decoration over a generic dashboard.
- Mechanical, sequence-step motion: one orchestrated systems-online page-load on Home, the launch console as the interactive signature, minimal in-character scroll reveals, no decorative animation.
- One functional inversion only: the read-only admin-panel preview flips to plan-paper (chalk-blue lines on a warm near-white drafting sheet); every other public surface stays on the blue.

## 2. Colors

A drenched cool field on one hue, chalk-white and pale-cyan linework over it, and a single disciplined warm signal; saturation is restrained in temperature but fully committed in depth (you are inside the print).

### Primary
- **Cyanotype Ground** (`oklch(28.0% 0.0634 251.8)`, ~#0E2A47): the dominant background of every public surface. A deep, matte, photographic Prussian blueprint blue, never a glowing screen-blue. This is the print. Chalk-white body text on it clears AAA (about 12.8:1).
- **Ground Raised** (`oklch(34.2% 0.0752 251.5)`, ~#173A5E): the slightly lifted blue for cards, callouts, and the title-block panels. Depth here comes from a step up in value plus a hairline rule, not from a shadow.

### Secondary
The single sanctioned accent. There is no third or fourth brand color.
- **Sodium Amber** (`oklch(78.2% 0.1544 69.9)`, ~#F6A431): the only accent. The launch light coming on against the wall of blue. It marks live, authorized, go, claim-open, T-zero, the active sequence step, and the primary CTA. A warm sodium glow, never electric, never yellow-neon. As text or a non-text indicator on the ground it clears AAA (about 7.1:1); as a control fill it carries dark blue-black text (about 8.7:1), never white.
- **Amber Bright** (`oklch(81.8% 0.1534 73.0)`, ~#FFB23E): the hover and active state of the amber control and the peak of the "light comes on" moment.

### Tertiary
Functional state colors, scoped to genuine operator states only; never decoration, never a second accent. Amber outranks both: amber is the headline "live/go," these are sub-states.
- **Drafting Green** (`oklch(72.1% 0.1040 160.0)`, ~#5FB58A to ~#74C79C): success, confirmed, completed, claim-succeeded. Desaturated to live on the blue without screaming. Always paired with a glyph or label, never color-alone.
- **Signal Red** (`oklch(71.0% 0.1380 26.0)`, ~#E5736B to ~#F08A82): error, failed, wrong-network, paused. Always paired with the words ("Wrong network. You are on Ethereum; this sale runs on Base.") so it never relies on color alone.

### Neutral
The blues are the neutrals; there is no warm grey and no off-the-shelf slate ramp.
- **Recessed Well** (`oklch(24.0% 0.0540 252.7)`, ~#0A2038): wells, inset data regions, the recessed track behind the cap meter.
- **Deep Well** (`oklch(20.6% 0.0468 252.5)`, ~#06182C): the footer, the deepest panels, and the dark text that sits on amber fills.
- **Chalk-White** (`oklch(95.5% 0.0110 243.7)`, ~#EAF1F7): primary text, headlines, hairline rules, dimension marks, gridlines. A soft drafting white, never pure #FFFFFF. The white-on-blue of a real blueprint.
- **Pale-Cyan Drafting** (`oklch(74.7% 0.0535 240.6)`, ~#8FB2CC): secondary linework, captions, coordinate labels, axis ticks, muted text. The fainter pencil layer of the drawing. Clears AA (about 6.5:1) for normal text.

### The Plan-Paper Inversion (functional, one surface only)
The read-only admin-panel preview, and only that surface, inverts to a printed plan view; it inverts as a blueprint's paper counterpart, never as a generic white SaaS dashboard.
- **Plan-Paper** (`oklch(95.8% 0.0111 89.7)`, ~#F4F1E9): a warm-cool drafting-paper near-white, not pure white.
- **Paper Linework** (`oklch(45.0% 0.0550 250.0)`, ~#3D5873) and **Paper Text** (`oklch(30.5% 0.0658 252.8)`, ~#14304F): Prussian and chalk-blue lines and type on the paper (text clears AAA, about 11.9:1).
- On paper, amber is used as a fill carrying dark text (the same in-gamut amber, dark blue-black on it, about 8.7:1); amber as paper linework or small paper text is deepened to ~#A45E00 (warning-grade) because bright amber on near-white fails contrast. Green deepens to ~#2E7D54 and red to ~#AC312C to clear their roles on paper. An inversion is not free contrast: every state is re-checked.

### Named Rules
**The One Signal Rule.** Amber means live, authorized, go, and nothing else, ever. It appears on a small fraction of any screen; its rarity is the entire emotional payload (when the light comes on, it means something). Spending amber on decoration is a defect, not a style choice.

**The Matte Print Rule.** The ground is a photographic print, not a lit screen. Value separation comes from the blue ramp and hairline rules, never from glow, gradient-mesh, or a drop shadow. If the blue starts reading as a near-black dark-SaaS dashboard with glowing accents, it has failed even though it is blue.

**The Two Sub-States Rule.** Drafting-green and signal-red are the only colors besides amber, they exist only for true operator state, and they never carry the meaning amber carries. A multi-color data-viz palette or a rainbow chart is prohibited.

## 3. Typography

**Display Font:** Saira (with 'Saira SemiCondensed', 'Arial Narrow', sans-serif fallback)
**Body Font:** Archivo (with system-ui, sans-serif fallback)
**Data/Mono Font:** Martian Mono (with ui-monospace, monospace fallback), scoped strictly to on-chain data

**Character:** Saira is a neo-grotesque with a geometric spine and a wide width axis; set in its condensed and semi-condensed widths it is the tall, ruled lettering of a drawing's title block, drafted to an exact width rather than merely "a condensed font." Archivo is its Press-Series sibling, a sturdy late-19th-century grotesque redrawn for high-performance UI and text, clean and mechanical at 16px on the deep blue. Martian Mono is a precision-instrument monospace (engineered for metrics equilibrium and pixel-grid legibility, with a width axis so addresses can sit condensed without shrinking below legibility); it reads like a measuring instrument, not a terminal screen. Together they are one drafting hand: a title-block display, a workhorse grotesque, and an instrument mono.

### Hierarchy
- **Display** (Saira, 600, clamp(2.75rem, 6.5vw, 6rem), line-height 0.98, tracking -0.01em): the hero statement and the largest section heads, the title-block lettering. Tabular figures on, so the countdown digits set as a typographic centerpiece.
- **Headline** (Saira, 600, clamp(1.75rem, 3.5vw, 2.75rem), line-height 1.05): section heads and launch-detail titles.
- **Title** (Saira, 500, clamp(1.125rem, 1.6vw, 1.375rem), line-height 1.2): card titles, table captions, console step labels.
- **Body** (Archivo, 400, clamp(1rem, 0.95rem + 0.2vw, 1.0625rem), line-height 1.65): all running prose, the framework narrative, the operations runbook. Measure held to 62 to 72ch. Line-height is generous because light type on the dark ground reads lighter and needs the air.
- **Label** (Archivo, 600, 0.75rem, tracking 0.12em, uppercase): coordinate labels, dimension annotations, filter and field labels, status tags, the furniture in the margins.
- **Data** (Martian Mono, 450, 0.8125rem, line-height 1.45, tabular figures on, ligatures off): contract addresses, hashes, chain ids, caps, token amounts, raise figures, participant counts, countdown digits. Tabular figures keep columns true; ligatures are disabled so an arrow sequence never corrupts a hash or an address.

### Named Rules
**The Data-Only Mono Rule.** Martian Mono appears only on on-chain data (addresses, hashes, chain ids, caps, amounts, countdown digits). Mono is forbidden for headlines, body prose, marketing copy, or "techy flavor." Mono-as-aesthetic is a reject; the mono is for legibility, not costume.

**The Tabular Numerals Rule.** Every number that updates or aligns (the countdown, the cap meter, raise targets versus results, vesting percentages, participant counts) is set with tabular figures so digits never reflow or jiggle. Numbers are a designed centerpiece, not an afterthought.

**The Title-Block Rule.** Display Saira is set in a condensed or semi-condensed width and used for load-bearing structural headings, the lettering of a drawing's title block. It is never the warm humanist voice; it is drafted and exact.

## 4. Elevation

This system is flat. There are no drop shadows on structure, ever; depth is conveyed by tonal layering on the blue ramp plus hairline rules, the way a drawing layers by line weight and the way a print has no cast shadow. A card is not lifted off the page by a shadow; it is a panel ruled onto the sheet and stepped up one value (Ground to Ground Raised). Wells recede by stepping down (Recessed Well, Deep Well). The audit test: if any surface looks like it is floating on a soft blurred shadow, it is wrong; it should look ruled onto the print.

### Shadow Vocabulary
Structural shadows are prohibited. Two non-shadow elevation devices carry the whole system:
- **Hairline rule** (`1px solid var(--color-chalk)` at reduced alpha, typically 14 to 22 percent, or full chalk for a primary rule): the primary separator. Rows in dense tables are divided by hairlines, not gaps; panels are bounded by hairlines, not borders-plus-shadow.
- **Tonal step** (a one-step move along the blue ramp): the only "elevation." Raised surfaces step toward Ground Raised; recessed surfaces step toward the wells.

The one permitted soft light is non-structural and amber-only: the live amber signal may carry a faint warm halo to read as a glow coming on (a low-spread amber-tinted shadow, used only on the live indicator and the T-zero moment, never on cards, never as ambient UI shadow). It is a light source, not an elevation.

### Named Rules
**The No-Shadow Rule.** Structure casts no shadow. Cards, panels, tables, inputs, and the hero are flat and ruled. Depth is value and hairline, never blur. A blurred drop-shadow card is a dark-SaaS tell and an instant reject.

**The Amber Is A Light, Not A Shadow Rule.** The only soft glow allowed is the amber signal's own warm halo, scoped to the live indicator and T-zero. Everything else is matte.

## 5. Components

Each component is drawn, not decorated: square geometry, hairline rules, value steps, and the single amber signal where (and only where) something is live.

### Buttons
- **Shape:** square by default (0px); interactive controls may take a 2px maximum softening (`var(--rounded-control)`), a ceiling and not a target. No pills, no `rounded-full`, ever.
- **Primary:** Sodium Amber fill (`{colors.amber}`) with Deep Well dark-blue text (`{colors.well-deep}`), padding 14px 28px, an uppercase Archivo label at 0.12em tracking. This is the "go" control; dark-on-amber, never white-on-amber. Used sparingly, because amber is the one signal.
- **Hover / Focus:** hover steps the fill to Amber Bright (`{colors.amber-bright}`) with a crisp transform (a 1px downward press on active), transitioning transform and background only. Focus shows a 2px ruled chalk-white outline at a 2px offset; focus is never removed.
- **Secondary:** Ground fill with a chalk hairline border and chalk text; hover lifts one tonal step to Ground Raised. Carries non-primary actions so the amber primary stays rare.
- **Ghost:** transparent on the ground, chalk text, an underline rule on hover; for tertiary and inline actions. No amber.
- **Disabled:** genuinely inert, muted Ground Raised fill with pale-cyan text at reduced contrast and `cursor: not-allowed`. A disabled control is never a washed-out amber that still looks clickable (a specific reject).

### Chips (filters, chain badges, status tags)
- **Style:** square (0px), Recessed Well background with an uppercase pale-cyan Archivo label; a hairline chalk rule at low alpha. Never pill-rounded.
- **State:** an active filter chip steps to Ground Raised with chalk text and a left amber tick (amber only marks the active selection, the "on" state). Chain badges carry the chain mark plus the chain name, never color-alone. A status tag pairs its state color with a glyph and a word: green dot plus "Claim open," red dot plus "Paused."

### Cards / Containers
- **Corner Style:** square, 0px. No soft cards anywhere.
- **Background:** Ground Raised (`{colors.raised}`) for a callout or launch card; Ground for an inline panel. Recessed Well for a data well.
- **Shadow Strategy:** none; see Elevation. A card is a panel ruled onto the sheet and stepped up one tonal value, bounded by a hairline.
- **Border:** a chalk-white hairline at low alpha is the panel's edge; a title-block card may carry a heavier chalk rule along its top as a header bar with a label and a coordinate index.
- **Internal Padding:** tight on data cards (12 to 16px, dividers do the separating); generous and ruled on argument cards (24px and up). Never a paragraph of prose stuffed into a card; long copy goes in a proper text block at full measure.

### Inputs / Fields
- **Style:** Recessed Well background, a chalk hairline rule (heavier on the bottom edge, like a fill-in field on a form), 2px max radius, mono or Archivo as the content demands (a token amount field is Martian Mono and tabular; a name field is Archivo).
- **Focus:** the rule brightens to full chalk and a 2px amber underline seats in (the field is now "armed"); no glow, no blur. Transition is a crisp ease-out.
- **Error:** signal-red rule plus a red glyph plus a plain-language message under the field ("We could not read that wallet address. Check it is a full 0x address and try again."). Never red alone.
- **Disabled:** muted, obviously inert, lower-contrast; not a faint amber.

### Navigation
- **Style:** a ruled top bar on the Ground with a chalk hairline beneath it, the Halyard title-block wordmark at left in Saira, the nav links as uppercase Archivo labels at 0.12em tracking. Square, flat, no shadow.
- **Default / Hover / Active:** links are pale-cyan at rest, chalk on hover with an underline rule seating in; the active route carries a short amber tick beneath it (the only amber in the chrome, marking "you are here / this is live"). Touch targets are at least 44px.
- **Mobile:** the bar collapses to the wordmark plus a square menu control; the menu opens as a full ruled panel (a sheet of the plan), not a floating rounded card. The single primary CTA ("Start a launch") stays visible.

### Signature Component: The Launch Console
The interactive heart of the system, on the cyanotype ground (it does not invert). It runs one launch lifecycle as a mechanical sequence: a sober tabular countdown in Martian Mono; the sale opening with the amber "live" light coming on (the one place the amber halo appears); a cap meter that is a ruled, dimensioned track filling in discrete confident increments (chalk fill, amber at the soft-cap and hard-cap marks, percentage in tabular mono); a vesting curve drawn as blueprint linework that strokes itself along its path (cliff then linear, hoverable to a date and an unlocked percentage); the claim unlocking at the cliff as a step-complete; and a stake action. Every state is honest and in-voice: "Sale opens in 02:41:08," "Soft cap reached," "Cliff not passed," "Claim available," "Already claimed," "Wrong network." Motion is the satisfying click of a sequence step completing on schedule, never a hype countdown. Reached from here, the read-only admin-panel preview flips to Plan-Paper to mark "now you are seeing the operator's printed plan"; that is the only inversion in the product.

### Signature Component: The Drafting Table (data-viz)
The vesting curve, the cap meter, the launch-sequence timeline, and the presale-to-claim-to-stake flow are all drawn in the blueprint language: chalk and pale-cyan linework on the ground, dimension marks and coordinate labels in the margins, amber only where a value is live or a threshold is the goal, green and red only for true state. They are first-class designed schematics, never a stock chart library dropped in. A default Chart.js or Recharts look (rounded tooltips, drop shadows, an unstyled legend, a multi-color series palette) is a reject.

## 6. Do's and Don'ts

### Do:
- **Do** keep the ground a matte, photographic Prussian cyanotype (~#0E2A47, `oklch(28% 0.063 252)`); separate surfaces by tonal steps on the blue ramp plus chalk hairline rules.
- **Do** hold amber (~#F6A431) to one meaning: live, authorized, go, claim-open, T-zero, the active step, the primary CTA. If amber appears, something is on.
- **Do** put dark blue-black text on every amber control (`{colors.well-deep}` on `{colors.amber}`, about 8.7:1). Verify amber both as text and as a control fill.
- **Do** keep all structure square (0px); cap the softening on interactive controls at 2px, as a ceiling, not a target.
- **Do** scope Martian Mono to on-chain data only, with tabular figures on and ligatures off, so addresses and hashes stay exact and columns stay true.
- **Do** set the countdown and the cap meter as loud, sober, tabular typographic centerpieces; a flight-controller's clock, calm and exact.
- **Do** draw every chart (vesting curve, cap meter, timeline, flow) as a blueprint schematic in chalk, pale-cyan, and amber, with dimension marks; make every contract address monospace, copyable, and explorer-linked.
- **Do** write honest states in voice: "Sale opens in 02:41:08," "Cliff not passed," "Already claimed," and the empty state "No Solana staking launches yet. Try a broader filter, or browse all 14."
- **Do** pair every state color with a glyph and a word (green plus "Claim open," red plus "Wrong network"); never rely on color alone.
- **Do** invert only the read-only admin-panel preview to Plan-Paper, as a blueprint's paper counterpart, and re-check contrast for every state on the paper.
- **Do** keep motion mechanical: one orchestrated systems-online page-load on Home (under about 1.5s), discrete sequence-step beats, ease-out into a hard stop; honor `prefers-reduced-motion` by collapsing to the final state.

### Don't:
- **Don't** use any crypto-neon move: no glowing cyan or magenta, no particle field, no grid-floor horizon, no purple aura, no glowing screen-blue, no 3D rendered coin. This is the trap and an instant send-back.
- **Don't** render the DeFi dark-SaaS look: no Linear or Vercel slate-and-glow, no glassmorphism cards, no gradient-mesh hero, no blurred drop shadows on structure. If value separation comes from glow or shadow instead of the blue ramp and hairlines, it has failed.
- **Don't** let the blue tip into a near-black navy dark dashboard; it must read as a matte print, not a generic dark mode.
- **Don't** introduce any second accent: no secondary blue button-accent, no teal highlight, no purple link, no multi-color or rainbow data-viz palette. One amber, full stop.
- **Don't** use Inter, DM Sans, Space Grotesk, Plus Jakarta Sans, IBM Plex anything, Outfit, Instrument, Syne, or any reflex-list face as the workhorse; don't use a decorative hacker-terminal mono; don't set body prose or headlines in mono.
- **Don't** ship a hero with a big gradient number and three identical stat cards, or identical icon-heading-blurb cards marching down any page; the three audience routes are distinct ruled callouts, not three matching cards.
- **Don't** make a "verified," "audited," or "raised X" claim without a checkable artifact: no raise number without a launch log, no green badge linking nowhere, no contract address that is not monospace, copyable, and explorer-linked.
- **Don't** use faux-blueprint kitsch: no sepia or cyan blueprint-paper JPG texture, no coffee-stain or grunge overlay, no torn-paper edge, no skeuomorphic rolled-up-drawing illustration. The blueprint is a design system (grid, rules, dimensions, value), not a stock texture.
- **Don't** spend amber on a disabled control; a disabled state is muted, lower-contrast, and obviously inert, never a washed-out amber that still looks clickable.
- **Don't** adrenalize the countdown (no huge flashing red numbers, no "HURRY"); the countdown is sober and exact, calm under deadline.
- **Don't** use crypto-culture tells (rocket, moon, fire, gem emoji, "gm," "wagmi," "to the moon," a mascot, a ticker-tape marquee) or AI-slop copy ("empowering your launch journey," "seamless web3 experience," "unlock the power of," "revolutionize").
- **Don't** drift toward any Aphelion-sibling world: not a warm-paper ink ledger or certificate, not a graphite instrument datasheet, not an engineering field manual, not a warm-dim riso record-label. And never an em dash anywhere.
