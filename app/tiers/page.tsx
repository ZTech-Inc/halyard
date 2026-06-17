import type { Metadata } from "next";
import Link from "next/link";
import { getAdapter } from "@/lib/data";
import type { Tier } from "@/lib/data/types";
import { TierSchedule } from "@/components/tiers/tier-schedule";
import { AddonsStrip } from "@/components/tiers/addons-strip";
import { DecisionGuide } from "@/components/tiers/decision-guide";
import { TiersNav, TiersFooter } from "@/components/tiers/tiers-chrome";

export const metadata: Metadata = {
  title: "Tiers | Halyard by Aphelion Labs",
  description:
    "Three Halyard engagement tiers as a launch-scope specification schedule: Starter Presale, Presale plus Vesting plus Staking, and Full Multichain Launchpad. Honest USD ranges, the real scope of each, the add-ons that extend them, and a plain guide for choosing.",
};

/**
 * /tiers, the launch-scope specification schedule.
 *
 * Not a SaaS pricing wall. The page reads top to bottom as a single drafting
 * sheet: a title block, the three-tier spec schedule (a ruled matrix of
 * value-bearing cells, never a checkmark grid), the add-ons strip, the honest
 * "which tier am I" decision guide, and the close-to-CTA.
 *
 * Data flows through getAdapter().listTiers(). The mock data is effectively
 * local-static (zero artificial latency by default), so there is no loading
 * flicker to design here; the brief's loading skeleton applies only when the
 * adapter introduces latency. Empty and error are real, in-voice states.
 */

/** A coordinate label rendered as title-block furniture. */
function CoordinateLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-(--font-body) font-[600] text-[0.6875rem] uppercase tracking-[0.12em] text-(color:--color-pale-cyan)">
      {children}
    </span>
  );
}

/** In-voice fault block: shown if the adapter returns no tiers or throws. */
function TierFault({ kind }: { kind: "empty" | "error" }) {
  return (
    <div className="border border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] bg-(--color-well) p-(--space-xl) flex flex-col gap-(--space-md) max-w-[68ch]">
      <span className="inline-flex items-center gap-[8px] font-(--font-body) font-[600] text-[0.6875rem] uppercase tracking-[0.12em] text-(color:--color-signal-red)">
        <span
          aria-hidden="true"
          className="inline-block w-[7px] h-[7px] bg-(--color-signal-red)"
        />
        {kind === "empty" ? "Tier specs unavailable" : "Tier specs failed to load"}
      </span>
      <p className="font-(--font-body) text-(length:--text-body) leading-[1.65] text-(color:--color-chalk)">
        {kind === "empty"
          ? "Tier details are not loading right now. The three packages are Starter Presale, Presale plus Vesting plus Staking, and Full Multichain Launchpad. Tell us your date and chains and we will walk them with you."
          : "We could not load the tier specs. Refresh the page, or tell us your date and chains on the start page and we will scope it directly."}
      </p>
      <div className="flex flex-wrap gap-(--space-md)">
        <Link href="/start" className="btn-amber no-underline">
          Tell us your date and chains
        </Link>
        <Link href="/operations" className="underline-draw text-(color:--color-pale-cyan)">
          See how a launch day runs
        </Link>
      </div>
    </div>
  );
}

export default async function TiersPage() {
  let tiers: Tier[] = [];
  let failed = false;
  try {
    tiers = await getAdapter().listTiers();
  } catch {
    failed = true;
  }

  return (
    <>
      <TiersNav />
      <main id="main" className="flex-1">
        {/* ============================================================
            TITLE BLOCK
            ============================================================ */}
        <section className="px-(--space-margin) pt-(--space-xl) pb-(--space-lg)">
          <div className="mx-auto max-w-(--grid-max-width)">
            <div className="flex items-center justify-between gap-(--space-md) pb-(--space-md) border-b border-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)]">
              <CoordinateLabel>Sheet 06 / Tiers</CoordinateLabel>
              <CoordinateLabel>Aphelion Labs / Halyard</CoordinateLabel>
            </div>
            <div className="pt-(--space-lg) grid gap-(--space-lg) lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end">
              <h1 className="font-(--font-display) font-[600] text-(length:--text-display) leading-(--leading-display) tracking-(--tracking-display) text-(color:--color-chalk) max-w-[18ch]">
                Three ways to reach your date.
              </h1>
              <p className="font-(--font-body) text-(length:--text-body) leading-[1.65] text-(color:--color-pale-cyan) max-w-[60ch]">
                Ranges, not &ldquo;contact us.&rdquo; What each tier actually
                covers, the add-ons that extend it, and how to tell which one is
                yours. The price you see is the price we scope against.
              </p>
            </div>
          </div>
        </section>

        {/* ============================================================
            THE SPEC SCHEDULE (or the fault state)
            ============================================================ */}
        <section className="px-(--space-margin) py-(--space-xl)">
          <div className="mx-auto max-w-(--grid-max-width)">
            <div className="flex items-baseline justify-between gap-(--space-md) mb-(--space-lg)">
              <CoordinateLabel>Scope schedule</CoordinateLabel>
              <CoordinateLabel>Read down your constraints</CoordinateLabel>
            </div>
            {failed ? (
              <TierFault kind="error" />
            ) : tiers.length === 0 ? (
              <TierFault kind="empty" />
            ) : (
              <TierSchedule tiers={tiers} />
            )}
          </div>
        </section>

        {/* ============================================================
            ADD-ONS STRIP (the revisions table)
            ============================================================ */}
        {!failed && tiers.length > 0 && (
          <section className="px-(--space-margin) py-(--space-xl) border-t border-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)]">
            <div className="mx-auto max-w-(--grid-max-width)">
              <div className="flex items-baseline justify-between gap-(--space-md) mb-(--space-lg)">
                <CoordinateLabel>Options / revisions</CoordinateLabel>
                <CoordinateLabel>Extends any tier</CoordinateLabel>
              </div>
              <p className="font-(--font-body) text-(length:--text-body) leading-[1.65] text-(color:--color-pale-cyan) max-w-[64ch] mb-(--space-lg)">
                Each option attaches to the tier you pick. They are priced the
                same whether you decide now or mid-build; we would rather you add
                what you need than buy a tier up for one line.
              </p>
              <AddonsStrip tiers={tiers} />
            </div>
          </section>
        )}

        {/* ============================================================
            WHICH TIER AM I (the decision branch)
            ============================================================ */}
        <section className="px-(--space-margin) py-(--space-xl) border-t border-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)]">
          <div className="mx-auto max-w-(--grid-max-width)">
            <div className="flex items-baseline justify-between gap-(--space-md) mb-(--space-lg)">
              <CoordinateLabel>Which tier am I</CoordinateLabel>
              <CoordinateLabel>Three honest branches</CoordinateLabel>
            </div>
            <p className="font-(--font-body) text-(length:--text-body) leading-[1.65] text-(color:--color-chalk) max-w-[68ch] mb-(--space-md)">
              No quiz. Read the three variables that actually decide it: your
              chains, your date pressure, and whether your tokenomics have
              vesting cliffs or staking. Where each one lands you is below,
              including the cases where the cheaper tier is the right call.
            </p>
            <DecisionGuide />
          </div>
        </section>

        {/* ============================================================
            CLOSE TO CTA
            ============================================================ */}
        <section className="px-(--space-margin) py-(--space-section) border-t border-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)]">
          <div className="mx-auto max-w-(--grid-max-width) flex flex-col gap-(--space-lg)">
            <h2 className="font-(--font-display) font-[600] text-(length:--text-headline) leading-(--leading-headline) tracking-(--tracking-headline) text-(color:--color-chalk) max-w-[22ch]">
              Tell us the date and the chains. We will scope the rest.
            </h2>
            <p className="font-(--font-body) text-(length:--text-body) leading-[1.65] text-(color:--color-pale-cyan) max-w-[62ch]">
              The start page takes a few exact fields, derives how many weeks out
              you are, and routes you to the tier that fits. No long form, no
              sales call before you are ready.
            </p>
            <div className="flex flex-wrap items-center gap-(--space-md)">
              <Link href="/start" className="btn-amber no-underline">
                Start your launch plan
              </Link>
              <Link
                href="/operations"
                className="underline-draw text-(color:--color-pale-cyan)"
              >
                Still deciding? See how a launch day runs
              </Link>
            </div>
          </div>
        </section>
      </main>
      <TiersFooter />
    </>
  );
}
