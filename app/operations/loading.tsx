/**
 * Operations route loading UI (briefs/operations.md Section 6, "Loading").
 *
 * The document frame is never blank: the masthead rule, a title-block skeleton,
 * and ruled placeholder rows that match the runbook row rhythm render
 * immediately. Hairline rows, no spinner, no shimmer-gradient (motion-plan.md:
 * skeleton resolves with opacity, never a shimmer). Reduced-motion safe by
 * construction (the static skeleton does not animate).
 */
export default function OperationsLoading() {
  return (
    <main
      id="main"
      aria-busy="true"
      aria-label="Loading the operations document"
      className="px-[var(--space-margin)] py-[var(--space-xl)]"
    >
      <div className="mx-auto w-full max-w-[var(--grid-max-width)]">
        {/* Masthead rule */}
        <div className="h-[2px] w-full bg-[var(--color-chalk)]" aria-hidden="true" />
        <div className="mt-[var(--space-sm)] h-[0.6875rem] w-[14rem] max-w-[60%] bg-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)]" />

        {/* Headline skeleton */}
        <div className="mt-[var(--space-lg)] flex flex-col gap-[var(--space-sm)]">
          <div className="h-[2.5rem] w-full max-w-[40rem] bg-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)]" />
          <div className="h-[2.5rem] w-[60%] bg-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)]" />
        </div>

        {/* Runbook row rhythm skeleton */}
        <div className="mt-[var(--space-xl)] border-t border-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)]">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-[var(--space-md)] border-b border-[color-mix(in_oklch,var(--color-chalk)_12%,transparent)] px-[var(--space-sm)] py-[var(--space-data)]"
            >
              <div className="h-[1.25rem] w-[3.5rem] flex-none bg-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)]" />
              <div className="h-[1rem] w-full max-w-[28rem] bg-[color-mix(in_oklch,var(--color-chalk)_10%,transparent)]" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
