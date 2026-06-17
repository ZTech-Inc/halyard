import { NavBar } from "@/components/ui/nav-bar";
import { SiteNav } from "@/components/site-nav";

/**
 * Loading state for the launch-detail route. The drafting grid and title-block
 * frame rule in first (ruled placeholders / dimension lines measuring out), so
 * the page reads as a drawing being plotted, not a generic gray skeleton.
 * No shimmer animation (reduced-motion safe by construction). The global
 * reduced-motion block collapses the faint pulse to a static state.
 */
export default function LaunchDetailLoading() {
  return (
    <>
      <NavBar>
        <SiteNav />
      </NavBar>
      <main
        id="main"
        className="px-[var(--space-margin)] pt-[var(--space-xl)] pb-[var(--space-section)]"
        aria-busy="true"
        aria-label="Loading launch log"
      >
        <div className="mx-auto w-full max-w-[var(--grid-max-width)]">
          {/* breadcrumb rule */}
          <div className="mb-[var(--space-md)] h-[12px] w-[160px] bg-[color-mix(in_oklch,var(--color-chalk)_12%,transparent)]" />

          {/* title-block frame */}
          <div className="border border-[color-mix(in_oklch,var(--color-chalk)_16%,transparent)] bg-[var(--color-raised)]">
            <div className="h-[2px] w-full bg-[color-mix(in_oklch,var(--color-chalk)_30%,transparent)]" />
            <div className="px-[var(--space-lg)] py-[var(--space-lg)]">
              {/* headline placeholder */}
              <div className="h-[clamp(44px,8vw,84px)] w-[min(100%,520px)] bg-[color-mix(in_oklch,var(--color-chalk)_10%,transparent)]" />
              <div className="mt-[var(--space-sm)] h-[14px] w-[88px] bg-[color-mix(in_oklch,var(--color-chalk)_10%,transparent)]" />

              {/* dimensioned index row */}
              <div className="mt-[var(--space-lg)] grid grid-cols-2 gap-[var(--space-md)] border-t border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] pt-[var(--space-md)] sm:grid-cols-3 lg:grid-cols-5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="flex flex-col gap-[8px]">
                    <div className="h-[10px] w-[56px] bg-[color-mix(in_oklch,var(--color-chalk)_10%,transparent)]" />
                    <div className="h-[18px] w-[80%] bg-[color-mix(in_oklch,var(--color-chalk)_8%,transparent)]" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* dimension-line placeholders for the body */}
          <div className="mt-[var(--space-section)] flex flex-col gap-[var(--space-md)]">
            <div className="h-[1px] w-full bg-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)]" />
            <div className="h-[12px] w-[120px] bg-[color-mix(in_oklch,var(--color-chalk)_10%,transparent)]" />
            <div className="h-[clamp(28px,4vw,40px)] w-[min(100%,380px)] bg-[color-mix(in_oklch,var(--color-chalk)_8%,transparent)]" />
            <div className="mt-[var(--space-sm)] grid grid-cols-1 gap-[var(--space-md)] lg:grid-cols-2">
              <div className="h-[260px] border border-[color-mix(in_oklch,var(--color-chalk)_12%,transparent)] bg-[var(--color-well)]" />
              <div className="h-[260px] border border-[color-mix(in_oklch,var(--color-chalk)_12%,transparent)] bg-[var(--color-well)]" />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
