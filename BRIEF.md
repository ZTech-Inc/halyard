# Halyard, Client Brief

## The client

Aphelion Labs is a four-person token-launch outfit based in Lisbon, with a contractor in Singapore and one in Toronto. They are not a protocol and they are not a fund. They are the team that other teams hire in the last six weeks before a token goes live, when the contracts are half-written, the sale date is already announced on a calendar nobody can move, and the founders have realized that "we will just use PinkSale" does not cover vesting cliffs, a branded claim page, a staking program, an admin panel their non-technical ops lead can actually operate, and the same thing working on a second chain because marketing already promised a Solana presence.

They started in 2024 as two ex-exchange engineers (Etienne Varga and Priya Sundaram) doing emergency contract reviews. The reviews kept turning into rebuilds: the off-the-shelf launchpad fit the demo and broke on the real tokenomics. By late 2025 they had quietly shipped fourteen launches and had a reputation in a handful of founder Telegram groups as the people who get you to launch day without a public incident. What they did not have was anything a stranger could look at. Every deal came from a referral and a voice note. They turned down two larger engagements in early 2026 because the buyers wanted to see prior work and Aphelion had nothing to send but a Notion doc and a testnet link that had already been recycled.

They hired the agency to build the thing they keep recommending themselves for: a portfolio site that proves Aphelion can take a token team from "we have a date" to a live, audited-pattern, multi-chain presale-to-claim-to-stake flow, with the admin surface and the launch-day discipline that the cheap tools skip. The site has to do the convincing that Etienne currently does on a 40-minute call, so he can stop doing the call.

Note for the agency: the deliverable is the AGENCY-built PORTFOLIO SITE for Aphelion Labs. It showcases and demonstrates the launchpad framework Aphelion builds for clients. It is not the launchpad dApp itself. Every "live demo," "claim flow," or "admin preview" on the site is an embedded, sandboxed demonstration of work Aphelion has shipped, not a production launch tool a visitor would actually run a sale on.

## The product / engagement

The site presents and demonstrates **Halyard**, Aphelion's re-skinnable launchpad framework: a set of audited-pattern Solidity contracts (presale, linear-and-cliff vesting, claim, staking) with an Anchor/Rust equivalent on Solana, plus a Next.js admin panel and a buyer-facing presale/claim/stake frontend that connects MetaMask, WalletConnect/Reown, and Phantom. The proof Aphelion is selling is not "we can write a presale contract." Anyone can. It is "we deliver the whole launch as one coordinated system, on two chains, before your date, and your ops lead can run it without us in the room."

So the portfolio site has to do three jobs at once. It has to pitch (Aphelion is the safe pair of hands for a deadline launch). It has to prove (real prior launches, real contract addresses on real testnets and a couple of mainnets, real numbers: raise targets, participant counts, vesting schedules honored, claim windows that opened on time). And it has to demonstrate, with an embedded sandbox the visitor can poke, that the presale-to-claim-to-stake flow and the admin panel are real and considered, not slideware.

The framework is sold in three tiers. Starter Presale (a fair-launch presale contract, a branded buy page, wallet connect, one chain) at 400 to 800 USD. Presale plus Vesting plus Staking dApp (the full buyer flow, a vesting schedule with cliffs, a claim page, a staking program, the admin panel, one chain) at 1,000 to 2,500 USD. Full Multichain Launchpad (everything, the same launch deployed and reconciled across EVM and Solana, a launch-day runbook, and Aphelion on call through the sale) at 4,000 to 10,000 USD.

## Users

**Etienne Varga, co-founder and the person the site replaces.** Forty-ish, dry, has shipped enough launches to be unimpressed by anyone's roadmap. He sends the link before a sales call and wants the prospect to arrive already half-convinced. His frustration: the current "portfolio" is him, on a call, drawing the same architecture on a whiteboard for the fifth time this month. He needs the Work surface to carry the conversation so the call can start at "when is your date" instead of "are you real."

**Renske de Wit, the buyer.** Twenty-nine, head of operations at a mid-size token project with a hard listing date eight weeks out and a CTO who is underwater. She is technical enough to read a vesting schedule and burned enough to distrust a green checkmark. She is the one who will have to run the admin panel at 2am during the sale. What she needs: evidence the claim page will actually open when it is supposed to, that the vesting cliff math is right, and that the admin surface is something a tired human can operate without bricking the sale. What frustrates her: tools that demo beautifully and then have no answer for "the sale is live and a buyer says their tokens did not arrive."

**Marcus Adeyemi, the skeptic with the checkbook.** Forty-four, an angel and informal advisor to three of Renske's-type projects. He has seen a launchpad rug a team by accident (a misconfigured vesting contract that released everything at once) and once on purpose. He does not read Solidity but he reads outcomes. He arrives at the site to answer one question: if my team hands these people the keys to the sale, what stops a disaster. He wants to see the launch-day runbook, the admin guardrails, and named prior clients who would take his call.

**Sofia Crane, the technical evaluator.** Thirty-three, a freelance smart-contract auditor the buyer sometimes loops in before signing. She will click straight past the pitch into the contract addresses, the test counts, the chains, and the actual vesting and staking logic. If the "verified" claims do not resolve to something she can open on a block explorer, she tells her client to walk. She is the reason every proof on the site has to be real and checkable, not decorative.

## Surfaces

- **Home (`/`).** The pitch. Aphelion gets you from a launch date to a live, multi-chain presale-to-claim-to-stake flow, with the admin and the discipline the cheap tools skip. Lands the countdown-to-launch metaphor and routes the three audiences (buyer, skeptic, evaluator) to their proof.
- **Launches (`/launches`).** The proof, as a collection. Prior launches Aphelion shipped, each a card with chain badges, raise outcome, participant count, and launch status. Filterable by chain (Ethereum, Base, Arbitrum, Solana, BNB), by tier, and by stage (presale / vesting / staking). This is the surface Etienne sends before a call.
- **Launch detail (`/launches/[slug]`).** One engagement, told as a launch log. What the team needed, the configuration Aphelion ran (presale params, vesting schedule with cliff, staking terms), the contract addresses on each chain (monospace, copyable, explorer-linked), the timeline from kickoff to claim-open, and the outcome. The artifact that convinces Sofia.
- **The Framework (`/framework`).** What Halyard is and how it deploys. The presale, vesting, claim, and staking modules; the EVM-and-Solana parity story; the re-skinning model. Houses the **embedded launch console**: a sandboxed, fake-money demonstration of the buyer flow (connect, contribute, watch the cap fill) and a peek at the admin panel.
- **Launch console demo (`/framework/console`).** The signature interactive surface. A staged, sandboxed walkthrough of one launch lifecycle: presale open, contribution, soft-cap and hard-cap, sale close, vesting cliff, claim window opening, stake. Visitors drive it with a demo wallet; nothing touches a real chain.
- **Tiers (`/tiers`).** The three packages with what each includes, honest ranges, and a short "which tier am I" guide based on chains, date pressure, and whether staking is in scope.
- **Operations (`/operations`).** The launch-day discipline. The runbook, the admin guardrails, the failure-and-recovery playbook (a buyer says their claim failed: here is what we do). This is Marcus's surface and Renske's reassurance.
- **The team (`/team`).** Who Aphelion is, the four of them, the backstory, the fourteen-and-counting launches, the why-us.
- **Start a launch (`/start`).** The intake. Launch date, chains, raise target, whether vesting and staking are in scope, current state of the contracts. Routes to a tier and starts the conversation Etienne used to start by phone.

## Must-have features

- **A working multi-chain wallet connect** in the demo surfaces: MetaMask and WalletConnect/Reown for EVM, Phantom for Solana, presented through a single connect affordance. In the portfolio context this is sandboxed (a demo-wallet mode), but the connect-and-network-switch interaction must be real, including the network-picker and the wrong-network state.
- **The launch console**: a deterministic, sandboxed simulation of one launch lifecycle the visitor can drive. Presale countdown, a contribution input that moves a cap meter, soft-cap and hard-cap thresholds, sale close, a vesting cliff, a claim button that unlocks on schedule, and a stake action. It must feel like operating the real thing, with honest states (sale not open yet, cap reached, cliff not passed, claim available, already claimed).
- **A launch filter** on `/launches`: filter by chain, tier, and stage, with multi-select chains and a clear empty state ("no Solana staking launches yet" reads as honest, not broken).
- **A vesting schedule visual** on launch-detail and in the console: a real cliff-and-linear-release curve tied to dates, not a decorative chart. Hover a point, see the unlocked percentage and the date.
- **Copyable, explorer-linked contract addresses** everywhere a contract is referenced, monospace, with the chain identified and a real testnet/mainnet explorer link.
- **An admin-panel preview**: a read-only, sandboxed view of the operator surface (configure presale, set vesting, open claim, pause), so Renske can see what she would be running. Clearly labeled as a preview.
- **The intake form** on `/start`: launch date (with a "how many weeks out" derived urgency), chain multi-select, raise target, vesting yes/no, staking yes/no, contract state. Real validation, a real submitted state, routes to a recommended tier.
- **Theme handling**: the public surfaces are committed to one mood (see Visual vision); the operator/console surfaces may invert by function if it genuinely reads better. Whatever is chosen is deliberate and consistent, not a reflexive light-and-dark toggle on everything.

## Brand personality & voice

- **Operational.** Aphelion talks like a launch director, not a marketer. Times, sequences, contingencies. "Claim opens at the cliff, not before, and you will see it open."
- **Calm under deadline.** The whole value is that they are unbothered by your date. The voice never panics and never hypes; it reassures by being specific.
- **Plainspoken and technical.** They say "vesting cliff" and "soft cap" and "wrong network" without dumbing it down, but they never hide behind jargon to seem clever.
- **Accountable.** They name what can go wrong and what they do about it. The failure playbook is a selling point, not a disclaimer.
- **Unshowy.** No rocket emojis, no "gm," no countdown-to-the-moon energy. The countdown here is a launch sequence, sober and exact.

Voice example, in a headline: "You have a date. We get you to it." In microcopy on the console: "Sale opens in 02:41:08. The buy button is live the second it does, not a minute after." In an error state: "Wrong network. You are on Ethereum; this sale runs on Base. Switch and the cap meter picks up where it left off."

## Anti-references

- Not neon-on-black crypto. No glowing cyan/magenta, no particle field, no grid-floor horizon, no purple aura. This is the first trap and it is an instant reject.
- Not the generic DeFi/finance dark-mode startup look (no Linear/Vercel slate-and-glow, no glassmorphism cards, no gradient-mesh hero).
- Not navy-and-gold institutional finance, and not the "audited, trustless, secure" security-vendor brochure with shields and hooded figures.
- Not a memecoin or NFT-mint site: no countdown-to-moon adrenaline, no mascot, no hype.
- Not a Webflow agency template: no three-up icon-heading-blurb cards marching down the page, no big-gradient-stat hero.
- Critically, not the look of Aphelion's category siblings the agency has built before: not a warm-paper ink ledger or certificate, not a precision-instrument graphite datasheet, not an engineering-handbook field manual, not a warm-dim riso record-label. This client gets its own committed world.

## Content requirements

- **12 to 16 prior launches** across Ethereum, Base, Arbitrum, BNB, and Solana, varied by tier and by what was in scope (some presale-only, some full presale-vesting-staking, a few genuinely multi-chain). Each with a client project name, token symbol, the chains, a raise outcome (target and result, in a believable range: 80k to 4.2M USD-equivalent raised), a participant count (a few hundred to several thousand wallets), and a launch status (claim-open, vesting-in-progress, completed). At least two should be the same launch on two chains, to carry the multi-chain claim.
- **Real-shaped contract addresses** for each launch on each chain, with the chain identified, monospace and copyable, linked to the right explorer (Etherscan/Basescan/Arbiscan/BscScan for EVM, Solana Explorer/Solscan for Solana). Testnet where the work was a portfolio demo, mainnet where the launch was real.
- **Vesting schedules** with believable terms: cliffs of 1 to 6 months, linear release over 6 to 24 months, TGE unlock percentages of 5 to 20 percent. At least one with a steep cliff and one with no cliff, so the curve visual has range.
- **Staking terms** on the relevant launches: lock periods, APR ranges (honest, not 9000%), and reward token.
- **5 to 8 testimonials** with named people, roles, and a specific outcome ("claim opened on time for 3,100 wallets, zero support tickets about missing tokens"), attributed to the buyer personas' world (ops leads, founders, an advisor).
- **The 4-person team** with real bios: Etienne Varga (co-founder, ex-exchange eng), Priya Sundaram (co-founder, contracts), plus the Singapore and Toronto contractors (give them names, roles, a launch each they led).
- **The operations content**: a real launch-day runbook (T-minus checklist), the admin guardrails (what the panel will not let you do), and the failure-and-recovery playbook as actual prose, not bullet stubs.
- **Tier content**: what each of the three tiers includes, the honest price ranges, and the "which tier" guidance.
- **Demo launch data** for the console: one fully-specified fake launch (token name, symbol, presale cap, soft/hard cap, schedule, vesting, staking) that the simulation runs on.

## Visual vision (mine, the design process fills in the rest)

I want this to feel like a **launch-operations blueprint**: the drafting table where a launch is planned, the cyanotype print of a flight plan, mission-control before T-zero, rendered as a printed engineering document rather than a screen full of glow. The metaphor is a countdown and a launch sequence, but sober and exact, the way an actual flight controller's world is calm, not the way a crypto site fakes urgency. This is deliberately the opposite of every category sibling the agency has shipped, and a hard rejection of crypto-neon.

Axes, chosen to be hard to guess from "web3 launchpad":

- **Color: drenched, single-hue, cool.** A committed deep cyanotype / Prussian blueprint blue as the dominant ground, the blue of an architectural blueprint print or a blueprint photographic process, not a glowing screen-blue. On it, chalk-white and pale-cyan drafting linework, hairline gridlines and dimension marks, the way a real blueprint is white-on-blue. ONE warm accent does all the signal work: a sodium / launch-amber (the "authorized," "live," "claim-open," "T-zero" color), used sparingly so it reads like a launch light coming on against a wall of blue. This is a drenched-cool-with-one-warm-signal palette. Not neon: the blue is matte and photographic, the amber is a warm sodium glow, not an electric one.
- **Theme: committed deep blueprint, by the scene, not by reflex.** The public surfaces live in the blue. This is not "dark mode," it is a colored ground, a cyanotype. There is no light-mode toggle on the marketing surfaces; the mood is the print. The ONE sanctioned inversion is functional: the admin-panel preview and possibly the dense launch tables MAY flip to a pale drafting-paper "plan view" (chalk-blue lines on near-white) if the operator data genuinely reads better as a printed plan than as a blueprint, decided by legibility alone. If it inverts, it inverts as a blueprint's paper counterpart, not as a generic white SaaS dashboard.
- **Corner radius: sharp, drafting-sharp.** Square corners, hairline-ruled boxes, dimension lines, the geometry of a technical drawing. No pills, no soft cards. The few interactive controls may take the barest 2px softening at most; structure stays knife-edged.
- **Type: technical-drafting with real personality.** A display face with engineered, slightly architectural character doing big load-bearing work in the hero and section heads, the lettering of a drawing's title block. A clean, sturdy grotesque for body and UI labels. A monospace scoped strictly to on-chain data: addresses, hashes, chain ids, caps, token amounts, countdown digits. Numbers are tabular and beautiful; the countdown and the cap meter are typographic centerpieces. Do not name fonts; the design process picks faces off a real catalog and avoids the reflex list (no Inter, DM Sans, Space Grotesk, Plus Jakarta, Syne, IBM Plex anything, Outfit, Instrument, and friends).
- **Layout: strict visible drafting grid, with a title-block sensibility.** Hairline gridlines and rules are part of the look, not hidden. Dimension marks, callout leaders, coordinate labels in the margins, the furniture of a blueprint. Tables and the vesting curve and the cap meter are first-class designed components. Dense where the launch data and the console live; composed and exact where the argument lives. Asymmetry is allowed if it reads like a considered drawing, not a random editorial sprawl.
- **Imagery: drafting and schematic, not photographic-led.** Lead on SVG: the vesting cliff-and-linear curve, the cap meter, a launch-sequence timeline, schematic diagrams of the presale-to-claim-to-stake flow drawn as a blueprint would draw a system. Blueprint linework, grid, dimension annotations, a drawable launch-sequence motif. Real photography is allowed only for genuine human moments on the team surface (the four of them, real and unglamorous), warm against the blue. No 3D coins, no iridescent renders, no stock-people-pointing-at-a-laptop.
- **Motion: a launch sequence, mechanical and staged.** The signature interaction is the launch console running its lifecycle: the countdown ticking to zero, the sale opening with the amber light coming on, the cap meter filling, the vesting curve drawing itself, the claim unlocking at the cliff with the mechanical confidence of a sequence step completing. One orchestrated page-load on Home that feels like systems coming online, lights going green down a checklist. No parallax drift, no float, no neon pulse, no aurora. Motion is the satisfying click of a step in a sequence completing on schedule.

Mood scene: it is the night before a launch, and instead of a dark terminal full of green text, you are looking at the launch plan pinned to a drafting table, a deep blueprint blue, chalk-white linework, every dimension labeled, and one amber light by the clock that will turn on at T-zero. It feels like the launch is already under control.

I care most about: the blueprint blue staying matte and photographic and never tipping into neon; the single amber signal staying disciplined so it always means "live / authorized / go"; the countdown and cap meter being genuine typographic and motion centerpieces; the vesting curve and the contract addresses being real and checkable; the console feeling like operating a real launch. I am open on: the exact display and body faces, the precise blueprint blue and sodium amber, whether the admin/tables invert to plan-paper, the specific schematic and data-viz forms, and the exact grid and annotation treatment, as long as none of it drifts toward any anti-reference.

## Success criteria

Etienne stops doing the 40-minute convincing call. A buyer like Renske arrives, drives the launch console, reads one launch-detail log, sees the runbook, and shows up to the call already asking "when can you start" instead of "are you real." A skeptic like Marcus finds the operations playbook and the named prior clients and is reassured a disaster is engineered against. An evaluator like Sofia clicks into the contract addresses and the vesting logic, opens them on an explorer, and finds them real. The site has to convert credibility, not traffic: the measure is that the deals Aphelion turned down for lack of a portfolio would now close.

## Reject on sight

- Any crypto-neon move: glowing cyan/magenta, a particle or grid-floor background, glassmorphism, a faint-purple aura, a glowing horizon, or a 3D rendered coin. Instant send-back; this is the trap.
- A hero with a big gradient number and three identical stat cards, or identical icon-heading-blurb cards marching down any page.
- A "verified" or "audited" or "raised X" claim with no checkable artifact behind it: a raise number with no launch detail, a green badge linking nowhere, contract addresses that are not monospace, copyable, and explorer-linked.
- Inter, DM Sans, Space Grotesk, or any reflex-list face as the workhorse; monospace used for body prose instead of being scoped to on-chain data; a timid hero where the countdown and cap meter should be loud typographic centerpieces.
- A colored block or a broken image where a real schematic or a real team photograph belongs; a paragraph of prose stuffed into a card; the blueprint blue rendered as a glowing neon screen-blue instead of a matte photographic print.
- The look of any prior Aphelion-sibling the agency shipped (warm-paper ledger, graphite instrument datasheet, engineering handbook, riso record-label), or an em dash anywhere.
