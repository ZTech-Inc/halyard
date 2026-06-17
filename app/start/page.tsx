import type { Metadata } from "next";
import { NavBar } from "@/components/ui/nav-bar";
import { Footer } from "@/components/ui/footer";
import { StartForm } from "@/components/start/start-form";

export const metadata: Metadata = {
  title: "Start a launch | Halyard by Aphelion Labs",
  description:
    "File your launch plan: target date, chains, raise target, vesting and staking scope, contract state. A few exact fields, and a tier Etienne can hit.",
};

/**
 * /start: the intake form, the conversion surface.
 *
 * Lean, single-column launch-plan sheet on the cyanotype ground, framed as a
 * title block. The page is a server component; the interactive form is the
 * <StartForm> client component, which submits through the server action in
 * ./actions.ts (getAdapter().submitIntake()). The fields are the explanation;
 * the page does not re-pitch Aphelion (client-decisions Q9; briefs/start.md).
 *
 * Layout: the form column is capped at a narrow measure (~640px) so labels,
 * controls, and helper text never sprawl; surplus width on wide viewports
 * becomes ruled margin / title-block furniture, not a second column of inputs.
 */
export default function StartPage() {
  return (
    <>
      <NavBar>
        {NAV_LINKS.map((l) => (
          <a key={l.href} href={l.href} className="nav-link" role="listitem">
            {l.label}
          </a>
        ))}
      </NavBar>

      <main id="main-content" className="flex-1">
        <div className="px-(--space-margin) pb-(--space-section) pt-(--space-xl)">
          <div className="mx-auto w-full max-w-(--grid-max-width)">
            {/* The drafting grid: title block + form sit left; wide margin is furniture. */}
            <div className="grid grid-cols-1 gap-(--space-xl) lg:grid-cols-12">
              {/* ===== Title block (the only prose; does not re-pitch) ===== */}
              <header className="lg:col-span-12">
                <div
                  aria-hidden="true"
                  className="h-[2px] w-full bg-(--color-chalk)"
                />
                <div className="mt-(--space-sm) flex flex-wrap items-baseline justify-between gap-(--space-md)">
                  <span className="font-(--font-body) font-[600] text-[0.75rem] uppercase tracking-[0.12em] text-(--color-pale-cyan)">
                    Intake / Launch plan
                  </span>
                  <span
                    className="font-(--font-mono) text-[0.75rem] tracking-[-0.01em] text-(--color-pale-cyan)"
                    style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
                  >
                    SHEET 09 / START
                  </span>
                </div>
              </header>

              {/* ===== The form column, capped measure ===== */}
              <div className="lg:col-span-8 xl:col-span-7">
                <h1 className="mt-(--space-lg) max-w-[16ch] font-(--font-display) font-[600] text-(--text-headline) leading-(--leading-headline) tracking-(--tracking-headline) text-(--color-chalk) text-balance">
                  File your launch plan.
                </h1>
                <p className="mt-(--space-md) max-w-[58ch] font-(--font-body) text-(--text-body) leading-(--leading-body) text-(--color-pale-cyan)">
                  A few exact fields. Etienne reads every one and replies with a
                  tier and a date he can actually hit.
                </p>

                <div className="mt-(--space-xl) max-w-[640px]">
                  <StartForm />
                </div>
              </div>

              {/* ===== Wide-viewport margin furniture (a dimension note) ===== */}
              <aside
                aria-hidden="true"
                className="hidden lg:col-span-4 lg:block xl:col-span-5"
              >
                <div className="sticky top-[88px] border-l border-[color-mix(in_oklch,var(--color-chalk)_16%,transparent)] pl-(--space-lg)">
                  <p className="font-(--font-body) font-[600] text-[0.6875rem] uppercase tracking-[0.14em] text-(--color-pale-cyan)">
                    How this reads
                  </p>
                  <ul className="mt-(--space-md) flex flex-col gap-(--space-md)">
                    {MARGIN_NOTES.map((note) => (
                      <li
                        key={note.k}
                        className="border-t border-[color-mix(in_oklch,var(--color-chalk)_12%,transparent)] pt-(--space-sm)"
                      >
                        <p
                          className="font-(--font-mono) text-[0.6875rem] tracking-[-0.01em] text-[color-mix(in_oklch,var(--color-pale-cyan)_80%,transparent)]"
                          style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
                        >
                          {note.k}
                        </p>
                        <p className="mt-[2px] font-(--font-body) text-[0.8125rem] leading-[1.45] text-(--color-pale-cyan)">
                          {note.v}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </main>

      <Footer>
        <p className="max-w-[52ch] font-(--font-body) text-[0.9375rem] leading-[1.55] text-(--color-pale-cyan)">
          The deadline-launch studio. From a fixed listing date to a live
          presale, vesting, claim, and staking flow, on one chain or across two.
        </p>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-(--space-lg) gap-y-(--space-sm)">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="underline-draw !p-0">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="/start" className="btn-amber no-underline self-start">
          Start a launch
        </a>
      </Footer>
    </>
  );
}

const NAV_LINKS: Array<{ href: string; label: string }> = [
  { href: "/launches", label: "Launches" },
  { href: "/framework", label: "Framework" },
  { href: "/tiers", label: "Tiers" },
  { href: "/operations", label: "Operations" },
  { href: "/team", label: "Team" },
];

const MARGIN_NOTES: Array<{ k: string; v: string }> = [
  {
    k: "01 / DATE",
    v: "We read your runway in whole weeks. Under eight weeks is rush-eligible; under four needs the rush tier.",
  },
  {
    k: "02 / SCOPE",
    v: "Chains, vesting, and staking set the tier. The indicated tier seats in as you fill this out, so it is never a surprise.",
  },
  {
    k: "03 / AFTER",
    v: "Submitting files the plan with Etienne. No account, no sales sequence. A real human replies.",
  },
];
