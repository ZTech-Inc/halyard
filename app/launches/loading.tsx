import { NavBar } from "@/components/ui/nav-bar";
import { Footer } from "@/components/ui/footer";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { Container } from "@/components/ui/container";
import { ManifestSkeleton } from "@/components/launches/manifest-skeleton";

/**
 * Route-level loading state for /launches. Renders the full chrome and the
 * title-block frame immediately (structure first), with the manifest skeleton
 * in the table region. The header count shows an ellipsis glyph in place of the
 * figure (briefs/launches.md section 6, "Loading").
 */
export default function LaunchesLoading() {
  return (
    <>
      <NavBar>
        <SiteNav />
      </NavBar>

      <main id="main" className="flex flex-col">
        <header className="px-[var(--space-margin)] pb-[var(--space-lg)] pt-[var(--space-xl)]">
          <Container flush>
            <div className="flex items-baseline gap-[var(--space-md)]">
              <span className="font-[var(--font-mono)] text-[0.6875rem] uppercase tracking-[0.16em] text-[var(--color-pale-cyan)]">
                MFST-01
              </span>
              <span
                aria-hidden="true"
                className="h-[1px] flex-1 bg-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)]"
              />
              <span className="font-[var(--font-body)] text-[0.6875rem] font-[600] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
                Launch manifest
              </span>
            </div>

            <h1 className="mt-[var(--space-md)] max-w-[18ch] font-[var(--font-display)] text-[var(--text-display)] font-[600] leading-[var(--leading-display)] tracking-[var(--tracking-display)] text-[var(--color-chalk)]">
              Prior launches
            </h1>

            <p className="mt-[var(--space-md)] max-w-[64ch] font-[var(--font-body)] text-[var(--text-body)] leading-[var(--leading-body)] text-[var(--color-pale-cyan)]">
              <span className="font-[var(--font-mono)] [font-feature-settings:'tnum'_1]">
                &hellip;
              </span>{" "}
              launches. Every raise links to its log; every contract opens on a
              block explorer.
            </p>
          </Container>
        </header>

        <section className="px-[var(--space-margin)] pb-[var(--space-section)]">
          <Container flush>
            <ManifestSkeleton />
          </Container>
        </section>
      </main>

      <Footer>
        <SiteFooter />
      </Footer>
    </>
  );
}
