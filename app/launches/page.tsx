import type { Metadata } from "next";
import { Suspense } from "react";
import { NavBar } from "@/components/ui/nav-bar";
import { Footer } from "@/components/ui/footer";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { Container } from "@/components/ui/container";
import { getAdapter } from "@/lib/data";
import {
  CHAIN_ORDER,
  CHAIN_META,
} from "@/lib/launches/format";
import { filtersFromParams } from "@/lib/launches/filter";
import { LaunchesManifest } from "@/components/launches/launches-manifest";
import { ManifestSkeleton } from "@/components/launches/manifest-skeleton";

export const metadata: Metadata = {
  title: "Launch manifest | Halyard by Aphelion Labs",
  description:
    "Every launch Aphelion Labs has shipped, as a dated manifest: chains, raise outcomes, participant counts, and status. Filter by chain, tier, and stage; every raise links to its log.",
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function LaunchesPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const launches = await getAdapter().listLaunches();
  const sp = await searchParams;
  const { filters, sort } = filtersFromParams(sp);

  const chainCount = new Set(launches.flatMap((l) => l.chains)).size;

  return (
    <>
      <NavBar>
        <SiteNav />
      </NavBar>

      <main id="main" className="flex flex-col">
        {/* Title-block header band: the composed, breathing register */}
        <header className="px-[var(--space-margin)] pb-[var(--space-lg)] pt-[var(--space-xl)]">
          <Container flush>
            <div className="flex items-baseline gap-[var(--space-md)]">
              <span className="flex-none font-[var(--font-mono)] text-[0.6875rem] uppercase tracking-[0.16em] text-[var(--color-pale-cyan)]">
                MFST-01
              </span>
              <span
                aria-hidden="true"
                className="h-[1px] flex-1 bg-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)]"
              />
              <span className="hidden flex-none font-[var(--font-body)] text-[0.6875rem] font-[600] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)] sm:inline">
                Launch manifest
              </span>
            </div>

            <h1 className="mt-[var(--space-md)] max-w-[18ch] font-[var(--font-display)] text-[var(--text-display)] font-[600] leading-[var(--leading-display)] tracking-[var(--tracking-display)] text-[var(--color-chalk)]">
              Prior launches
            </h1>

            <p className="mt-[var(--space-md)] max-w-[64ch] font-[var(--font-body)] text-[var(--text-body)] leading-[var(--leading-body)] text-[var(--color-pale-cyan)]">
              {launches.length} launches across {chainCount} chains. Every raise
              links to its log; every contract opens on a block explorer. This is
              the manifest Aphelion sends before a call, not a brochure.
            </p>

            {/* Chain legend: the marks used in the badges, named once */}
            <dl className="mt-[var(--space-lg)] flex flex-wrap [column-gap:var(--space-lg)] [row-gap:var(--space-sm)]">
              {CHAIN_ORDER.map((c) => (
                <div key={c} className="flex items-center gap-[6px]">
                  <dt className="font-[var(--font-mono)] text-[0.625rem] tracking-[0.04em] text-[var(--color-pale-cyan)]">
                    {CHAIN_META[c].mark}
                  </dt>
                  <dd className="font-[var(--font-body)] text-[0.6875rem] uppercase tracking-[0.08em] text-[var(--color-pale-cyan)]">
                    {CHAIN_META[c].name}
                  </dd>
                </div>
              ))}
            </dl>
          </Container>
        </header>

        {/* The manifest: filters + table. Suspense because the island reads
            the URL search params (Next 16 requires a boundary). */}
        <section className="px-[var(--space-margin)] pb-[var(--space-section)]">
          <Container flush>
            <Suspense fallback={<ManifestSkeleton />}>
              <LaunchesManifest
                launches={launches}
                initialFilters={filters}
                initialSort={sort}
              />
            </Suspense>
          </Container>
        </section>
      </main>

      <Footer>
        <SiteFooter />
      </Footer>
    </>
  );
}
