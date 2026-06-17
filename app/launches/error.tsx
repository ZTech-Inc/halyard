"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";

/**
 * The launches error state (briefs/launches.md section 6, "Error").
 * In voice: what happened + why-if-useful + how to fix. Signal-red glyph paired
 * with the words, never red alone. A "Reload" action, plus the honest fallback
 * that the launches are also linked from the home page.
 */
export default function LaunchesError({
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
      className="flex min-h-[60vh] flex-col items-start justify-center px-[var(--space-margin)] py-[var(--space-section)]"
    >
      <div className="mx-auto w-full max-w-[var(--grid-max-width)]">
        <div className="flex items-center gap-[var(--space-md)]">
          <span className="font-[var(--font-mono)] text-[0.6875rem] uppercase tracking-[0.16em] text-[var(--color-pale-cyan)]">
            MFST-ERR
          </span>
          <span
            aria-hidden="true"
            className="h-[1px] w-[80px] bg-[color-mix(in_oklch,var(--color-signal-red)_50%,transparent)]"
          />
        </div>

        <div className="mt-[var(--space-md)] flex items-center gap-[var(--space-sm)] text-[var(--color-signal-red)]">
          <AlertTriangle size={18} aria-hidden="true" />
          <p className="font-[var(--font-body)] text-[0.75rem] font-[600] uppercase tracking-[0.12em]">
            Manifest did not load
          </p>
        </div>

        <h1 className="mt-[var(--space-md)] max-w-[20ch] font-[var(--font-display)] text-[var(--text-headline)] font-[600] leading-[var(--leading-headline)] text-[var(--color-chalk)]">
          We could not load the launch manifest just now.
        </h1>

        <p className="mt-[var(--space-md)] max-w-[58ch] font-[var(--font-body)] text-[var(--text-body)] leading-[var(--leading-body)] text-[var(--color-pale-cyan)]">
          This is on us, not your connection. Reload the page, and if it stays
          down, the launches are also linked from the home page.
        </p>

        {error.digest && (
          <p className="mt-[var(--space-sm)] font-[var(--font-mono)] text-[0.6875rem] text-[var(--color-pale-cyan)] [font-feature-settings:'tnum'_1]">
            Reference: {error.digest}
          </p>
        )}

        <div className="mt-[var(--space-lg)] flex flex-wrap items-center gap-[var(--space-md)]">
          <button
            type="button"
            onClick={reset}
            className="btn-amber press-step"
          >
            Reload the manifest
          </button>
          <Link href="/" className="btn-secondary press-step no-underline">
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
