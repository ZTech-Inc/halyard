import type { Metadata } from "next";
import Link from "next/link";
import { NavBar } from "@/components/ui/nav-bar";
import { Footer } from "@/components/ui/footer";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { FounderPlate, ContractorCard } from "@/components/team/roster";
import { getAdapter } from "@/lib/data";

export const metadata: Metadata = {
  title: "Team | Halyard by Aphelion Labs",
  description:
    "Aphelion Labs is four people: two co-founders in Lisbon, two contractors in Singapore and Toronto. The person who scopes your launch writes your contract and is on the call at T-zero.",
};

/** The operating facts, as dimensioned annotation (not stat-cards). */
const OPERATING_FACTS: Array<{ value: string; label: string }> = [
  { value: "2024", label: "Founded" },
  { value: "14+", label: "Launches shipped" },
  { value: "4", label: "People" },
  { value: "3", label: "Time zones" },
];

/** The closing stat bar (assignment copy). */
const STAT_BAR: Array<{ value: string; label: string }> = [
  { value: "14+", label: "launches" },
  { value: "4", label: "people" },
  { value: "3", label: "time zones" },
  { value: "$0", label: "launch-day incidents" },
];

export default async function TeamPage() {
  const team = await getAdapter().listTeam();
  const founders = team.filter((m) => /co-?founder/i.test(m.role));
  const contractors = team.filter((m) => !/co-?founder/i.test(m.role));
  const total = team.length;

  return (
    <>
      <NavBar>
        <SiteNav />
      </NavBar>

      <main id="main" className="flex flex-col">
        {/* ============================================================
            1. Title block + thesis + operating facts (breathing)
            ============================================================ */}
        <section
          aria-labelledby="team-heading"
          className="px-[var(--space-margin)] pt-[var(--space-xl)] pb-[var(--space-section)]"
        >
          <div className="mx-auto w-full max-w-[var(--grid-max-width)]">
            {/* Title-block top rule + coordinate furniture */}
            <div className="h-[2px] w-full bg-[var(--color-chalk)]" aria-hidden="true" />
            <div className="mt-[var(--space-sm)] flex items-baseline justify-between gap-[var(--space-md)]">
              <span className="font-[var(--font-body)] font-[600] text-[0.75rem] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
                Personnel / Sheet 07
              </span>
              <span
                className="font-[var(--font-mono)] text-[0.75rem] tracking-[-0.01em] text-[var(--color-pale-cyan)]"
                style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
              >
                APHELION LABS
              </span>
            </div>

            <div className="mt-[var(--space-xl)] grid grid-cols-1 gap-[var(--space-xl)] lg:grid-cols-12">
              {/* Headline + standfirst */}
              <div className="lg:col-span-8">
                <h1
                  id="team-heading"
                  className="font-[var(--font-display)] font-[600] text-[var(--text-display)] leading-[var(--leading-display)] tracking-[var(--tracking-display)] text-[var(--color-chalk)] text-balance"
                >
                  Four people. No layer between you and the engineer who writes your contract.
                </h1>

                <div className="mt-[var(--space-lg)] flex max-w-[66ch] flex-col gap-[var(--space-md)]">
                  <p className="font-[var(--font-body)] text-[var(--text-body)] leading-[var(--leading-body)] text-[var(--color-chalk)]">
                    Aphelion Labs started in 2024 as two ex-exchange engineers
                    taking emergency contract reviews that kept turning into
                    rebuilds. By mid-2026 the four of us had quietly shipped
                    fourteen launches, every one on a referral, from a base in
                    Lisbon with contractors in Singapore and Toronto.
                  </p>
                  <p className="font-[var(--font-body)] text-[var(--text-body)] leading-[var(--leading-body)] text-[var(--color-chalk)]">
                    We built this site because we kept losing deals when buyers
                    asked to see prior work and all we had to send was a Notion
                    doc. Two larger engagements walked in early 2026 for exactly
                    that reason. So here is the work, and here are the people who
                    did it.
                  </p>
                </div>
              </div>

              {/* Operating facts: dimensioned annotation on a hairline grid */}
              <div className="lg:col-span-4 lg:justify-self-end">
                <dl className="grid grid-cols-2 gap-px border border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] bg-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] lg:max-w-[320px]">
                  {OPERATING_FACTS.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex flex-col gap-[var(--space-xs)] bg-[var(--color-ground)] p-[var(--space-md)]"
                    >
                      <dt className="font-[var(--font-body)] font-[600] text-[0.625rem] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)]">
                        {fact.label}
                      </dt>
                      <dd
                        className="font-[var(--font-mono)] font-[450] text-[1.625rem] leading-none tracking-[-0.02em] text-[var(--color-chalk)]"
                        style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
                      >
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {team.length === 0 ? (
          /* Defensive empty state (should not occur with seeded data) */
          <section className="px-[var(--space-margin)] pb-[var(--space-section)]">
            <div className="mx-auto w-full max-w-[66ch] border-t border-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)] pt-[var(--space-lg)]">
              <h2 className="font-[var(--font-display)] font-[600] text-[var(--text-headline)] leading-[var(--leading-headline)] text-[var(--color-chalk)]">
                The team sheet is not loading right now.
              </h2>
              <p className="mt-[var(--space-md)] font-[var(--font-body)] text-[var(--text-body)] leading-[var(--leading-body)] text-[var(--color-chalk)]">
                Aphelion is four people in Lisbon, Singapore, and Toronto. Reach
                us from the start page while we fix this, and we will tell you
                exactly who would run your launch.
              </p>
              <Link
                href="/start"
                className="btn-secondary mt-[var(--space-lg)] inline-flex no-underline"
              >
                Start a launch
              </Link>
            </div>
          </section>
        ) : (
          <>
            {/* ============================================================
                2. Founders, large alternating plates
                ============================================================ */}
            <section
              aria-labelledby="founders-heading"
              className="px-[var(--space-margin)] pb-[var(--space-section)]"
            >
              <div className="mx-auto w-full max-w-[var(--grid-max-width)]">
                <h2
                  id="founders-heading"
                  className="font-[var(--font-body)] font-[600] text-[0.75rem] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]"
                >
                  Co-founders / Lisbon
                </h2>
                <div className="mt-[var(--space-xl)] flex flex-col gap-[var(--space-section)]">
                  {founders.map((member, i) => (
                    <FounderPlate
                      key={member.id}
                      member={member}
                      index={`${String(i + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`}
                      reverse={i % 2 === 1}
                      priority={i === 0}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* ============================================================
                3. Contractors, tighter two-up band
                ============================================================ */}
            <section
              aria-labelledby="contractors-heading"
              className="px-[var(--space-margin)] pb-[var(--space-section)]"
            >
              <div className="mx-auto w-full max-w-[var(--grid-max-width)]">
                <h2
                  id="contractors-heading"
                  className="font-[var(--font-body)] font-[600] text-[0.75rem] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]"
                >
                  Contractors / Singapore + Toronto
                </h2>
                <p className="mt-[var(--space-sm)] max-w-[58ch] font-[var(--font-body)] text-[0.9375rem] leading-[1.6] text-[var(--color-pale-cyan)]">
                  Two specialists who have each led a launch end to end, not a
                  bench of interchangeable contractors.
                </p>
                <div className="mt-[var(--space-xl)] grid grid-cols-1 gap-[var(--space-xl)] sm:grid-cols-2">
                  {contractors.map((member, i) => (
                    <ContractorCard
                      key={member.id}
                      member={member}
                      index={`${String(founders.length + i + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* ============================================================
                4. Why-us argument + stat bar + close
                ============================================================ */}
            <WhyUs total={total} />
          </>
        )}
      </main>

      <Footer>
        <SiteFooter />
      </Footer>
    </>
  );
}

/** The closing argument: small, expert, accountable. */
function WhyUs({ total }: { total: number }) {
  return (
    <section
      aria-labelledby="whyus-heading"
      className="border-t border-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)] bg-[var(--color-well)] px-[var(--space-margin)] py-[var(--space-section)]"
    >
      <div className="mx-auto w-full max-w-[var(--grid-max-width)]">
        <div className="grid grid-cols-1 gap-[var(--space-xl)] lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2
              id="whyus-heading"
              className="font-[var(--font-display)] font-[600] text-[var(--text-headline)] leading-[var(--leading-headline)] tracking-[var(--tracking-headline)] text-[var(--color-chalk)] text-balance"
            >
              The name on the contract is the name on the call.
            </h2>
            <div className="mt-[var(--space-lg)] flex max-w-[66ch] flex-col gap-[var(--space-md)]">
              <p className="font-[var(--font-body)] text-[var(--text-body)] leading-[var(--leading-body)] text-[var(--color-chalk)]">
                There is no account-manager layer here, and no offshore team you
                never meet. The person who scopes your launch is the person who
                writes your vesting contract, and is the person on the call at
                T-zero when the buy button goes live. When something needs a
                decision at 2am, you are talking to an engineer, not a queue.
              </p>
              <p className="font-[var(--font-body)] text-[var(--text-body)] leading-[var(--leading-body)] text-[var(--color-chalk)]">
                Four people shipped {total === 4 ? "all fourteen-plus" : "all"}{" "}
                of those launches. Accountability here is a name and a face, not
                a support ticket. That is the whole pitch, and it is why we keep
                getting the next one on referral.
              </p>
            </div>

            <div className="mt-[var(--space-xl)] flex flex-wrap items-center gap-[var(--space-md)]">
              <Link href="/start" className="btn-amber no-underline">
                Start a launch
              </Link>
              <Link href="/launches" className="btn-ghost no-underline">
                See the fourteen launches
              </Link>
            </div>
          </div>

          {/* Stat bar: dimensioned annotation, tabular figures */}
          <div className="lg:col-span-5 lg:justify-self-end">
            <dl className="flex flex-col">
              {STAT_BAR.map((stat, i) => (
                <div
                  key={stat.label}
                  className={[
                    "flex items-baseline justify-between gap-[var(--space-md)] py-[var(--space-md)]",
                    i === 0
                      ? ""
                      : "border-t border-[color-mix(in_oklch,var(--color-chalk)_16%,transparent)]",
                  ].join(" ")}
                >
                  <dt className="font-[var(--font-body)] font-[600] text-[0.75rem] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
                    {stat.label}
                  </dt>
                  <dd
                    className="font-[var(--font-mono)] font-[450] text-[1.5rem] leading-none tracking-[-0.02em] text-[var(--color-chalk)]"
                    style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
                  >
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
