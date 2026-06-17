import type { Metadata } from "next";
import Link from "next/link";
import { Check, ShieldCheck, ArrowUpRight } from "lucide-react";
import { NavBar } from "@/components/ui/nav-bar";
import { Footer } from "@/components/ui/footer";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { TitleBlock } from "@/components/operations/title-block";
import { SectionIndex } from "@/components/operations/section-index";
import { RunbookStep } from "@/components/operations/runbook-step";
import { FailureScenario } from "@/components/operations/failure-scenario";
import { getAdapter } from "@/lib/data";

export const metadata: Metadata = {
  title: "Operations | Halyard by Aphelion Labs",
  description:
    "The launch-day runbook, the admin guardrails, and the failure-and-recovery playbook. The procedure Aphelion hands you before the sale.",
};

const SECTION_ENTRIES = [
  { id: "ops-runbook", index: "OPS-01", label: "Runbook" },
  { id: "ops-guardrails", index: "OPS-02", label: "Guardrails" },
  { id: "ops-playbook", index: "OPS-03", label: "Failure playbook" },
  { id: "ops-references", index: "OPS-04", label: "Operators" },
];

export default async function OperationsPage() {
  const ops = await getAdapter().getOperations();

  return (
    <>
      <NavBar>
        <SiteNav />
      </NavBar>

      <main id="main" className="flex flex-col">
        {/* ============================================================
            OPS-00 / Document masthead + section index
            ============================================================ */}
        <section
          data-motion="scroll-reveal"
          aria-labelledby="ops-masthead-title"
          className="px-[var(--space-margin)] pb-[var(--space-xl)] pt-[var(--space-xl)]"
        >
          <div className="mx-auto w-full max-w-[var(--grid-max-width)]">
            {/* Masthead title block */}
            <div className="h-[2px] w-full bg-[var(--color-chalk)]" aria-hidden="true" />
            <div className="mt-[var(--space-sm)] flex flex-wrap items-baseline justify-between gap-x-[var(--space-md)] gap-y-[var(--space-xs)]">
              <span
                className="font-[var(--font-mono)] text-[0.6875rem] tabular-nums tracking-[0.04em] text-[var(--color-pale-cyan)]"
                style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
              >
                OPS-00 / LAUNCH OPERATIONS
              </span>
              <span className="flex flex-wrap items-baseline gap-x-[var(--space-md)] gap-y-[2px]">
                <span className="font-[var(--font-body)] text-[0.625rem] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
                  Document owner {ops.owner}
                </span>
                <span className="font-[var(--font-body)] text-[0.625rem] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
                  Controlled procedure
                </span>
              </span>
            </div>

            <div className="mt-[var(--space-lg)] grid grid-cols-1 gap-[var(--space-xl)] lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h1
                  id="ops-masthead-title"
                  className="font-[var(--font-display)] font-[600] text-[var(--text-display)] leading-[var(--leading-display)] tracking-[var(--tracking-display)] text-balance text-[var(--color-chalk)]"
                >
                  The procedure we hand you before the sale.
                </h1>
                <p className="mt-[var(--space-lg)] max-w-[64ch] font-[var(--font-body)] text-[var(--text-body)] leading-[var(--leading-body)] text-[var(--color-chalk)]">
                  What Aphelion guarantees operationally is simple to state and
                  hard to do: the contracts are deployed and verified, the
                  vesting cliff math is right, the claim window opens on the hour
                  it was promised, and when something goes wrong on sale day
                  there is already a written procedure for it. This is that
                  document.
                </p>

                {/* Credibility line tied to a checkable artifact */}
                <div className="mt-[var(--space-xl)] flex flex-wrap items-stretch gap-[var(--space-md)]">
                  <div className="flex flex-col gap-[2px] border border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] bg-[color-mix(in_oklch,var(--color-well)_60%,transparent)] px-[var(--space-md)] py-[var(--space-data)]">
                    <span
                      className="font-[var(--font-mono)] text-[1.5rem] tabular-nums leading-none text-[var(--color-chalk)]"
                      style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
                    >
                      {ops.launchesRunOn}
                    </span>
                    <span className="font-[var(--font-body)] text-[0.6875rem] uppercase tracking-[0.1em] text-[var(--color-pale-cyan)]">
                      Launches run on this runbook
                    </span>
                  </div>
                  <div className="flex flex-col gap-[2px] border border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] bg-[color-mix(in_oklch,var(--color-well)_60%,transparent)] px-[var(--space-md)] py-[var(--space-data)]">
                    <span className="flex items-baseline gap-[var(--space-xs)]">
                      <span
                        className="font-[var(--font-mono)] text-[1.5rem] tabular-nums leading-none text-[var(--color-chalk)]"
                        style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
                      >
                        0
                      </span>
                      <span className="font-[var(--font-body)] text-[0.75rem] text-[var(--color-pale-cyan)]">
                        claim windows opened late
                      </span>
                    </span>
                    <Link
                      href="/launches"
                      className="underline-draw self-start !p-0 !text-[0.6875rem] !text-[var(--color-pale-cyan)]"
                    >
                      See the launch manifest
                    </Link>
                  </div>
                </div>
              </div>

              {/* Section index / TOC: sticky on wide */}
              <div className="lg:col-span-4">
                <div className="border border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] bg-[color-mix(in_oklch,var(--color-well)_50%,transparent)] p-[var(--space-md)] lg:sticky lg:top-[80px]">
                  <SectionIndex entries={SECTION_ENTRIES} />
                  <p className="mt-[var(--space-md)] border-t border-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)] pt-[var(--space-md)] font-[var(--font-body)] text-[0.75rem] leading-[1.5] text-[var(--color-pale-cyan)]">
                    Read top to bottom, or jump to the failure playbook. Every
                    outcome named here resolves to a launch log.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            OPS-01 / The runbook (three timed phases)
            ============================================================ */}
        <section
          data-motion="scroll-reveal"
          aria-labelledby="ops-runbook"
          className="px-[var(--space-margin)] py-[var(--space-section)]"
        >
          <div className="mx-auto w-full max-w-[var(--grid-max-width)] flex flex-col gap-[var(--space-xl)]">
            <TitleBlock
              id="ops-runbook"
              index="OPS-01 / LAUNCH-DAY RUNBOOK"
              title="The runbook, T-minus to claim."
              summary="One timed procedure in three phases. Each step is collapsed to a checklist line; open any step for the verification and the reason it is on the list. The owner is named on every line."
              revisedAt={ops.revisedAt}
              owner={ops.owner}
            />

            <div className="flex flex-col gap-[var(--space-xl)]">
              {ops.runbook.map((phase) => (
                <div key={phase.id} className="flex flex-col gap-[var(--space-md)]">
                  {/* Phase sub-header: ruled, dense */}
                  <div className="flex flex-col gap-[var(--space-xs)] border-b border-[color-mix(in_oklch,var(--color-chalk)_28%,transparent)] pb-[var(--space-sm)]">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-[var(--space-md)] gap-y-[2px]">
                      <h3 className="font-[var(--font-display)] font-[600] text-[var(--text-title)] leading-[var(--leading-title)] text-[var(--color-chalk)]">
                        {phase.title}
                      </h3>
                      <span
                        className="font-[var(--font-mono)] text-[0.625rem] tabular-nums tracking-[0.04em] text-[var(--color-pale-cyan)]"
                        style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
                      >
                        {phase.index}
                      </span>
                    </div>
                    <p className="max-w-[72ch] font-[var(--font-body)] text-[0.875rem] leading-[1.55] text-[var(--color-pale-cyan)]">
                      {phase.summary}
                    </p>
                  </div>

                  {/* The dense ruled checklist of steps */}
                  <ul className="border-t border-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)]">
                    {phase.steps.map((step, i) => (
                      <RunbookStep key={step.id} step={step} ordinal={i + 1} />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            OPS-02 / Admin guardrails (what the panel prevents)
            ============================================================ */}
        <section
          data-motion="scroll-reveal"
          aria-labelledby="ops-guardrails"
          className="border-t border-[color-mix(in_oklch,var(--color-chalk)_12%,transparent)] bg-[var(--color-ground-alt)] px-[var(--space-margin)] py-[var(--space-section)]"
        >
          <div className="mx-auto w-full max-w-[var(--grid-max-width)] flex flex-col gap-[var(--space-xl)]">
            <TitleBlock
              id="ops-guardrails"
              index="OPS-02 / ADMIN GUARDRAILS"
              title="What the panel will not let you do."
              summary="The operator surface is built to refuse the disasters, not just warn about them. Each constraint is engineered in; the disaster it averts is named beside it."
              revisedAt={ops.revisedAt}
              owner="Joelle Berard"
            />

            {/* Ruled register: dangerous action -> what the panel does. A
                two-column table on wide, stacked rows on narrow. Not cards. */}
            <div className="border border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)]">
              {/* Column header row (wide only) */}
              <div className="hidden grid-cols-[1fr_1.4fr] border-b border-[color-mix(in_oklch,var(--color-chalk)_28%,transparent)] bg-[color-mix(in_oklch,var(--color-well)_50%,transparent)] sm:grid">
                <span className="border-r border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] px-[var(--space-md)] py-[var(--space-sm)] font-[var(--font-body)] text-[0.625rem] font-[600] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)]">
                  The action
                </span>
                <span className="px-[var(--space-md)] py-[var(--space-sm)] font-[var(--font-body)] text-[0.625rem] font-[600] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)]">
                  What the panel does instead
                </span>
              </div>

              <ul>
                {ops.guardrails.map((g) => (
                  <li
                    key={g.id}
                    className="grid grid-cols-1 border-b border-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)] last:border-b-0 sm:grid-cols-[1fr_1.4fr]"
                  >
                    {/* The dangerous action */}
                    <div className="flex items-start gap-[var(--space-sm)] px-[var(--space-md)] py-[var(--space-md)] sm:border-r sm:border-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)]">
                      <span
                        aria-hidden="true"
                        className="mt-[6px] h-[6px] w-[6px] flex-none bg-[var(--color-pale-cyan)]"
                      />
                      <span className="font-[var(--font-body)] text-[0.9375rem] font-[600] leading-[1.4] text-[var(--color-chalk)]">
                        {g.dangerousAction}
                      </span>
                    </div>
                    {/* What the panel does + the disaster averted */}
                    <div className="flex flex-col gap-[var(--space-sm)] px-[var(--space-md)] py-[var(--space-md)]">
                      <div className="flex items-start gap-[var(--space-sm)]">
                        <ShieldCheck
                          aria-hidden="true"
                          className="mt-[1px] h-[16px] w-[16px] flex-none text-[var(--color-draft-green)]"
                          strokeWidth={2}
                        />
                        <span className="font-[var(--font-body)] text-[0.875rem] leading-[1.55] text-[var(--color-chalk)]">
                          <span className="font-[600] uppercase tracking-[0.06em] text-[var(--color-draft-green)]">
                            Held.{" "}
                          </span>
                          {g.prevents}
                        </span>
                      </div>
                      <p className="pl-[calc(16px+var(--space-sm))] font-[var(--font-body)] text-[0.8125rem] leading-[1.5] text-[var(--color-pale-cyan)]">
                        Averts: {g.disasterAverted}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ============================================================
            OPS-03 / Failure-and-recovery playbook (the selling point)
            ============================================================ */}
        <section
          data-motion="scroll-reveal"
          aria-labelledby="ops-playbook"
          className="px-[var(--space-margin)] py-[var(--space-section)]"
        >
          <div className="mx-auto w-full max-w-[var(--grid-max-width)] flex flex-col gap-[var(--space-xl)]">
            <TitleBlock
              id="ops-playbook"
              index="OPS-03 / FAILURE-AND-RECOVERY PLAYBOOK"
              title="When something goes wrong, here is the procedure."
              summary="Things go wrong on sale day. This is the quick-reference handbook for each one, written before yours starts. It is here because it is proof of competence, not a disclaimer."
              revisedAt={ops.revisedAt}
              owner="Priya Sundaram"
            />

            <div className="flex max-w-[var(--grid-max-width)] flex-col gap-[var(--space-md)]">
              {ops.failurePlaybook.map((scenario) => (
                <FailureScenario key={scenario.id} scenario={scenario} />
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            OPS-04 / Operators who ran this + the single CTA
            ============================================================ */}
        <section
          data-motion="scroll-reveal"
          aria-labelledby="ops-references"
          className="border-t border-[color-mix(in_oklch,var(--color-chalk)_12%,transparent)] bg-[var(--color-ground-alt)] px-[var(--space-margin)] py-[var(--space-section)]"
        >
          <div className="mx-auto w-full max-w-[var(--grid-max-width)] flex flex-col gap-[var(--space-xl)]">
            <TitleBlock
              id="ops-references"
              index="OPS-04 / OPERATORS WHO RAN THIS"
              title="Operators who ran a sale on this runbook."
              summary="Each ran their sale from the admin panel and would take your call. Every outcome here opens to its launch log."
            />

            {ops.operators.length > 0 ? (
              <ul className="flex flex-col">
                {ops.operators.map((op) => (
                  <li
                    key={op.id}
                    className="border-t border-[color-mix(in_oklch,var(--color-chalk)_16%,transparent)] last:border-b last:border-b-[color-mix(in_oklch,var(--color-chalk)_16%,transparent)]"
                  >
                    <Link
                      href={`/launches/${op.launchSlug}`}
                      className="hover-lift-step group/op grid grid-cols-1 items-start gap-[var(--space-sm)] px-[var(--space-sm)] py-[var(--space-md)] no-underline sm:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)_auto] sm:items-center sm:gap-[var(--space-lg)]"
                    >
                      {/* Name + role + org */}
                      <div className="flex flex-col gap-[2px]">
                        <span className="font-[var(--font-display)] font-[600] text-[var(--text-title)] leading-[var(--leading-title)] text-[var(--color-chalk)]">
                          {op.name}
                        </span>
                        <span className="font-[var(--font-body)] text-[0.8125rem] leading-[1.4] text-[var(--color-pale-cyan)]">
                          {op.role}, {op.org}
                        </span>
                      </div>
                      {/* Outcome line */}
                      <p className="max-w-[60ch] font-[var(--font-body)] text-[0.875rem] leading-[1.55] text-[var(--color-chalk)]">
                        {op.outcome}
                      </p>
                      {/* Resolve-to-artifact affordance */}
                      <span className="flex items-center gap-[var(--space-xs)] font-[var(--font-body)] text-[0.6875rem] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)] transition-colors duration-[var(--motion-duration-fast)] ease-[var(--motion-ease-out)] group-hover/op:text-[var(--color-chalk)]">
                        Read the launch log
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-[14px] w-[14px]"
                          strokeWidth={2}
                        />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              /* Empty state: acknowledge + value + action (in voice) */
              <div className="border border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] bg-[color-mix(in_oklch,var(--color-well)_50%,transparent)] px-[var(--space-lg)] py-[var(--space-lg)]">
                <p className="max-w-[60ch] font-[var(--font-body)] text-[var(--text-body)] leading-[1.6] text-[var(--color-chalk)]">
                  Operator references load from the launch records. Browse all{" "}
                  {ops.launchesRunOn} launches for the named outcomes.
                </p>
                <Link
                  href="/launches"
                  className="underline-draw mt-[var(--space-sm)] inline-flex !p-0 !text-[var(--color-pale-cyan)]"
                >
                  Browse the launch manifest
                </Link>
              </div>
            )}

            {/* Closing CTA band: the single primary action on the page */}
            <div className="mt-[var(--space-lg)] flex flex-col gap-[var(--space-lg)] border-t-2 border-[var(--color-chalk)] pt-[var(--space-xl)] sm:flex-row sm:items-end sm:justify-between">
              <div className="flex max-w-[52ch] flex-col gap-[var(--space-sm)]">
                <h2 className="font-[var(--font-display)] font-[600] text-[var(--text-headline)] leading-[var(--leading-headline)] tracking-[var(--tracking-headline)] text-[var(--color-chalk)]">
                  Tell us your date.
                </h2>
                <p className="font-[var(--font-body)] text-[var(--text-body)] leading-[1.6] text-[var(--color-pale-cyan)]">
                  We will tell you the plan: the tier, the runbook, and the
                  weeks you actually have. The intake is a few exact fields, not
                  a wall of questions.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-[var(--space-md)]">
                <Link href="/start" className="btn-amber no-underline">
                  Start a launch
                </Link>
                <Link href="/launches" className="btn-secondary no-underline">
                  Read a launch log
                </Link>
              </div>
            </div>

            {/* In-voice closing line, with the green confirm glyph */}
            <p className="flex items-center gap-[var(--space-sm)] font-[var(--font-body)] text-[0.8125rem] text-[var(--color-pale-cyan)]">
              <Check
                aria-hidden="true"
                className="h-[14px] w-[14px] flex-none text-[var(--color-draft-green)]"
                strokeWidth={2.5}
              />
              Claim opens at the cliff, not before, and you will see it open.
            </p>
          </div>
        </section>
      </main>

      <Footer>
        <SiteFooter />
      </Footer>
    </>
  );
}
