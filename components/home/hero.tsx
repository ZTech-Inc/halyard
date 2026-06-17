"use client";

import * as React from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { Countdown } from "./countdown";
import { DEMO_LAUNCH } from "@/lib/demo-launch";

/**
 * Hero: the title-block composition. The page's emphasis anchor.
 *
 * Structure follows motion-plan.md Section 2 exactly so Phase 4.5 attaches the
 * "systems online" page-load orchestration without restructuring:
 *   - scope:     <section data-motion="hero-load"> (heroRef in 4.5)
 *   - beat 1:    title-block frame rules, data-motion="hero-rule", with a
 *                defined transform-origin so the seat-in can scale them.
 *   - beat 2:    <h1 data-motion="hero-headline"> (the Saira display line, LCP)
 *   - beat 3:    the countdown (data-motion="countdown", from countdown.tsx)
 *   - beat 4:    <ul data-motion="hero-checklist"> of <li data-motion="hero-check">
 *                rows, each with an inline <svg data-motion="check-glyph">
 *   - beat 5:    the amber CTA carries data-motion="hero-signal"
 *
 * Everything renders in its FINAL (visible / armed) state by default, so
 * reduced-motion and no-JS users get the finished hero instantly. Phase 4.5
 * sets the from-state inside gsap.matchMedia({ no-preference }) and plays.
 *
 * No hero photograph, no hero image, no big gradient stat number (per brief).
 * The one amber element is the primary CTA. The countdown digits are amber by
 * the One Signal Rule (T-zero is a "live/go" family meaning).
 */

interface HeroProps {
  /** Server-computed ISO T-zero for the next sandbox rehearsal. */
  tzeroIso: string;
  /** Milliseconds remaining at server render time (pure prop for the clock). */
  remainingMs: number;
}

const CHECKLIST: string[] = [
  "Contracts deployed and verified",
  "Vesting schedule loaded, cliff math checked",
  "Admin panel armed, pause and reopen tested",
  "Claim window scheduled to the cliff",
];

export function Hero({ tzeroIso, remainingMs }: HeroProps) {
  return (
    <section
      data-motion="hero-load"
      aria-labelledby="hero-headline"
      className="relative px-[var(--space-margin)] pt-[var(--space-xl)] pb-[var(--space-section)]"
    >
      <div className="mx-auto w-full max-w-[var(--grid-max-width)]">
        {/* Title-block top rule + coordinate furniture (beat 1) */}
        <div className="relative">
          <div
            data-motion="hero-rule"
            aria-hidden="true"
            className="h-[2px] w-full origin-left bg-[var(--color-chalk)]"
          />
          <div className="mt-[var(--space-sm)] flex items-baseline justify-between gap-[var(--space-md)]">
            <span className="font-[var(--font-body)] font-[600] text-[0.75rem] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
              Aphelion Labs / Halyard
            </span>
            <span
              className="font-[var(--font-mono)] text-[0.75rem] tracking-[-0.01em] text-[var(--color-pale-cyan)]"
              style={{ fontFeatureSettings: '"tnum" 1' }}
            >
              SHEET 01 / LAUNCH PLAN
            </span>
          </div>
        </div>

        {/* Headline (beat 2) + lede + the clock, on the drafting grid */}
        <div className="mt-[var(--space-xl)] grid grid-cols-1 gap-[var(--space-xl)] lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1
              id="hero-headline"
              data-motion="hero-headline"
              className="font-[var(--font-display)] font-[600] text-[var(--text-display)] leading-[var(--leading-display)] tracking-[var(--tracking-display)] text-balance"
            >
              <span className="text-gradient">You have a date.</span>
              <br />
              <span className="text-[var(--color-chalk)]">We get you to it.</span>
            </h1>

            <p className="mt-[var(--space-lg)] max-w-[60ch] font-[var(--font-body)] text-[var(--text-body)] leading-[var(--leading-body)] text-[var(--color-chalk)]">
              Aphelion takes a token team from a fixed listing date to a live
              presale, vesting, claim, and staking flow, on one chain or across
              two, with an admin panel your ops lead can run alone at 2am. The
              same launch system, drawn here as the plan before T-zero.
            </p>

            {/* CTAs. The amber primary is the one warm signal (beat 5). */}
            <div className="mt-[var(--space-xl)] flex flex-wrap items-center gap-[var(--space-md)]">
              <Link
                href="/start"
                data-motion="hero-signal"
                className="btn-amber no-underline"
              >
                Start a launch
              </Link>
              <Link href="/launches" className="btn-secondary no-underline">
                Browse the launch manifest
              </Link>
            </div>
          </div>

          {/* The clock panel: countdown + the systems-online checklist */}
          <div className="lg:col-span-5">
            <div className="border border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] bg-[color-mix(in_oklch,var(--color-well)_60%,transparent)]">
              {/* Title-block header bar for the clock panel */}
              <div className="flex items-center justify-between border-b border-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)] px-[var(--space-md)] py-[var(--space-sm)]">
                <span className="font-[var(--font-body)] font-[600] text-[0.6875rem] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)]">
                  {DEMO_LAUNCH.sequenceLabel}
                </span>
                <span
                  className="font-[var(--font-mono)] text-[0.6875rem] tracking-[-0.01em] text-[var(--color-pale-cyan)]"
                  style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
                >
                  {DEMO_LAUNCH.tokenSymbol} / {DEMO_LAUNCH.chain}
                </span>
              </div>

              <div className="px-[var(--space-md)] py-[var(--space-lg)]">
                {/* Countdown (beat 3) */}
                <Countdown targetIso={tzeroIso} remainingMs={remainingMs} />

                <p className="mt-[var(--space-md)] font-[var(--font-body)] text-[0.8125rem] leading-[1.5] text-[var(--color-pale-cyan)]">
                  Sandbox rehearsal on {DEMO_LAUNCH.network}. The buy button goes
                  live the second the clock reaches zero, not a minute after.
                </p>

                {/* Status checklist (beat 4): lights going green down a list */}
                <ul
                  data-motion="hero-checklist"
                  className="mt-[var(--space-lg)] flex flex-col gap-[var(--space-sm)] border-t border-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)] pt-[var(--space-md)]"
                >
                  {CHECKLIST.map((line) => (
                    <li
                      key={line}
                      data-motion="hero-check"
                      data-armed="true"
                      className="flex items-start gap-[var(--space-sm)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[1px] flex h-[16px] w-[16px] flex-none items-center justify-center border border-[color-mix(in_oklch,var(--color-draft-green)_55%,transparent)] text-[var(--color-draft-green)]"
                      >
                        <Check
                          data-motion="check-glyph"
                          className="h-[11px] w-[11px]"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                      </span>
                      <span className="font-[var(--font-body)] text-[0.8125rem] leading-[1.4] text-[var(--color-chalk)]">
                        {line}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
