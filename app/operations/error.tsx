"use client";

import { useEffect } from "react";
import Link from "next/link";

/**
 * Operations route error boundary (briefs/operations.md Section 6, "Error").
 *
 * The impeccable error pattern in voice: what happened, why, what to do. Never
 * a raw stack, never "Something went wrong." The runbook, guardrails, and
 * failure playbook are static editorial content, so a data error only affects
 * the named-operator references; the copy says so and offers a reload.
 */
export default function OperationsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main
      id="main"
      className="px-[var(--space-margin)] py-[var(--space-section)]"
    >
      <div className="mx-auto w-full max-w-[var(--grid-max-width)]">
        <div className="h-[2px] w-full bg-[var(--color-signal-red)]" aria-hidden="true" />
        <div className="mt-[var(--space-sm)] flex max-w-[60ch] flex-col gap-[var(--space-md)] pt-[var(--space-sm)]">
          <span className="font-[var(--font-body)] text-[0.625rem] font-[600] uppercase tracking-[0.14em] text-[var(--color-signal-red)]">
            OPS-00 / Document not fully loaded
          </span>
          <h1 className="font-[var(--font-display)] font-[600] text-[var(--text-headline)] leading-[var(--leading-headline)] tracking-[var(--tracking-headline)] text-[var(--color-chalk)]">
            We could not load the operator references just now.
          </h1>
          <p className="font-[var(--font-body)] text-[var(--text-body)] leading-[var(--leading-body)] text-[var(--color-pale-cyan)]">
            The runbook and the failure playbook are unaffected; this only
            interrupted the named outcomes pulled from the launch records.
            Reload to pull them again.
          </p>
          {error.digest && (
            <p
              className="font-[var(--font-mono)] text-[0.6875rem] tabular-nums text-[color-mix(in_oklch,var(--color-pale-cyan)_70%,transparent)]"
              style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
            >
              Reference: {error.digest}
            </p>
          )}
          <div className="mt-[var(--space-sm)] flex flex-wrap items-center gap-[var(--space-md)]">
            <button type="button" onClick={reset} className="btn-secondary">
              Reload the document
            </button>
            <Link href="/launches" className="underline-draw no-underline">
              Browse the launch manifest
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
