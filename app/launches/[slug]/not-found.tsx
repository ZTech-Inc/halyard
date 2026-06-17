import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NavBar } from "@/components/ui/nav-bar";
import { Footer } from "@/components/ui/footer";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";

/**
 * In-voice 404 for the launch-detail route (rendered by notFound() on a bad
 * slug). Designed and on-brand, not a generic Next.js notFound: it acknowledges,
 * explains, and redirects, in the operational launch-director voice. The count
 * ("all fourteen") matches the seeded manifest.
 */
export default function LaunchNotFound() {
  return (
    <>
      <NavBar>
        <SiteNav />
      </NavBar>

      <main
        id="main"
        className="flex min-h-[60vh] items-center px-[var(--space-margin)] py-[var(--space-section)]"
      >
        <div className="mx-auto w-full max-w-[var(--grid-max-width)]">
          <div className="max-w-[60ch] border border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] bg-[var(--color-raised)]">
            <div className="h-[2px] w-full bg-[var(--color-signal-red)]" aria-hidden="true" />
            <div className="px-[var(--space-lg)] py-[var(--space-xl)]">
              <p className="font-mono text-[0.75rem] uppercase tracking-[0.08em] text-[var(--color-signal-red)]">
                404 / No log at that address
              </p>
              <h1 className="mt-[var(--space-sm)] font-[var(--font-display)] text-[var(--text-headline)] font-[600] leading-[var(--leading-headline)] tracking-[var(--tracking-headline)] text-[var(--color-chalk)]">
                No launch log at that address
              </h1>
              <p className="mt-[var(--space-md)] font-[var(--font-body)] text-[var(--text-body)] leading-[var(--leading-body)] text-[var(--color-chalk)]">
                The launch may have been renamed, or the link is stale. Every
                launch we have shipped is on the manifest, so the one you are
                after is almost certainly a click away.
              </p>
              <Link
                href="/launches"
                className="btn-amber mt-[var(--space-lg)] inline-flex w-fit items-center gap-[8px] no-underline"
              >
                Browse all fourteen launches
                <ArrowRight aria-hidden="true" size={15} strokeWidth={2.5} />
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer>
        <SiteFooter />
      </Footer>
    </>
  );
}
