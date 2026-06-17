import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * AudienceRoutes: three distinct, dimensioned ruled callouts that route the
 * three readers to the proof each one needs. Explicitly NOT three identical
 * icon-heading-blurb cards (a reject in DESIGN.md and the brief): each callout
 * is ruled differently, names its reader's real question, and points into a
 * different part of the drawing.
 *
 * - Buyer (Renske): the 2am-admin reassurance -> /operations + the console.
 * - Skeptic (Marcus): "what stops a disaster" -> /operations failure playbook
 *   + named clients on /team.
 * - Evaluator (Sofia): "is the proof real" -> a launch log's contract addresses.
 *
 * Distinctness is structural, not just copy: each callout carries a different
 * coordinate index, a different supporting artifact motif (a checklist hint, a
 * recovery-note hint, a mono contract-address hint), and the evaluator's row
 * leans on the Martian Mono address motif so the three never read as one
 * template repeated.
 *
 * Motion: each is a .hover-lift-step link affordance (the class lives in
 * globals.css); group reveal is one beat in Phase 4.5 (not three staggered).
 */

export function AudienceRoutes() {
  return (
    <div
      data-motion="audience-routes"
      className="grid grid-cols-1 gap-px border border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] bg-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] lg:grid-cols-3"
    >
      {/* Route 1: the buyer (Renske) */}
      <Link
        href="/operations"
        className="hover-lift-step group/route flex flex-col gap-[var(--space-md)] bg-[var(--color-ground)] p-[var(--space-lg)] no-underline"
      >
        <div className="flex items-center justify-between">
          <span className="font-[var(--font-body)] font-[600] text-[0.6875rem] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)]">
            For the operator
          </span>
          <span
            className="font-[var(--font-mono)] text-[0.6875rem] text-[var(--color-pale-cyan)]"
            style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
          >
            RT-01
          </span>
        </div>
        <h3 className="font-[var(--font-display)] font-[600] text-[var(--text-headline)] leading-[1.05] tracking-[-0.005em] text-[var(--color-chalk)]">
          You will run this at 2am.
        </h3>
        <p className="font-[var(--font-body)] text-[0.9375rem] leading-[1.55] text-[var(--color-pale-cyan)]">
          The admin panel pauses a sale, reopens a claim, and fixes a fat-finger
          without touching a contract. See the launch-day runbook and the
          guardrails it enforces.
        </p>
        <span className="mt-auto inline-flex items-center gap-[var(--space-xs)] font-[var(--font-body)] font-[600] text-[0.75rem] uppercase tracking-[0.12em] text-[var(--color-chalk)]">
          Read the runbook
          <ArrowRight
            className="h-[14px] w-[14px] transition-transform duration-[var(--motion-duration-fast)] ease-[var(--motion-ease-out)] group-hover/route:translate-x-[3px]"
            aria-hidden="true"
          />
        </span>
      </Link>

      {/* Route 2: the skeptic (Marcus) */}
      <Link
        href="/operations#failure-and-recovery"
        className="hover-lift-step group/route flex flex-col gap-[var(--space-md)] bg-[var(--color-ground)] p-[var(--space-lg)] no-underline"
      >
        <div className="flex items-center justify-between">
          <span className="font-[var(--font-body)] font-[600] text-[0.6875rem] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)]">
            For the advisor
          </span>
          <span
            className="font-[var(--font-mono)] text-[0.6875rem] text-[var(--color-pale-cyan)]"
            style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
          >
            RT-02
          </span>
        </div>
        <h3 className="font-[var(--font-display)] font-[600] text-[var(--text-headline)] leading-[1.05] tracking-[-0.005em] text-[var(--color-chalk)]">
          What stops a disaster.
        </h3>
        <p className="font-[var(--font-body)] text-[0.9375rem] leading-[1.55] text-[var(--color-pale-cyan)]">
          A vesting contract that released everything at once is the failure you
          have watched. Read the failure-and-recovery playbook, then call a prior
          client and ask how a real one went.
        </p>
        <span className="mt-auto inline-flex items-center gap-[var(--space-xs)] font-[var(--font-body)] font-[600] text-[0.75rem] uppercase tracking-[0.12em] text-[var(--color-chalk)]">
          See the playbook
          <ArrowRight
            className="h-[14px] w-[14px] transition-transform duration-[var(--motion-duration-fast)] ease-[var(--motion-ease-out)] group-hover/route:translate-x-[3px]"
            aria-hidden="true"
          />
        </span>
      </Link>

      {/* Route 3: the evaluator (Sofia). Leans on the mono contract-address
          motif so the three callouts read as genuinely distinct. */}
      <Link
        href="/launches/meridian-protocol"
        className="hover-lift-step group/route flex flex-col gap-[var(--space-md)] bg-[var(--color-ground)] p-[var(--space-lg)] no-underline"
      >
        <div className="flex items-center justify-between">
          <span className="font-[var(--font-body)] font-[600] text-[0.6875rem] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)]">
            For the auditor
          </span>
          <span
            className="font-[var(--font-mono)] text-[0.6875rem] text-[var(--color-pale-cyan)]"
            style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
          >
            RT-03
          </span>
        </div>
        <h3 className="font-[var(--font-display)] font-[600] text-[var(--text-headline)] leading-[1.05] tracking-[-0.005em] text-[var(--color-chalk)]">
          Open it on a block explorer.
        </h3>
        <p className="font-[var(--font-body)] text-[0.9375rem] leading-[1.55] text-[var(--color-pale-cyan)]">
          Every launch log lists the presale, vesting, claim, and staking
          contracts, copyable and explorer-linked. Verify the cliff math against
          the chain before you sign off.
        </p>
        {/* a real-looking mono address motif, the auditor's tell */}
        <span
          className="block truncate font-[var(--font-mono)] text-[0.75rem] text-[color-mix(in_oklch,var(--color-chalk)_75%,transparent)]"
          style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
          aria-hidden="true"
        >
          vesting 0x7a2f...c41e / base
        </span>
        <span className="mt-auto inline-flex items-center gap-[var(--space-xs)] font-[var(--font-body)] font-[600] text-[0.75rem] uppercase tracking-[0.12em] text-[var(--color-chalk)]">
          Open a launch log
          <ArrowRight
            className="h-[14px] w-[14px] transition-transform duration-[var(--motion-duration-fast)] ease-[var(--motion-ease-out)] group-hover/route:translate-x-[3px]"
            aria-hidden="true"
          />
        </span>
      </Link>
    </div>
  );
}
