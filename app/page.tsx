import type { Metadata } from "next";
import Link from "next/link";
import { NavBar } from "@/components/ui/nav-bar";
import { Footer } from "@/components/ui/footer";
import { Container } from "@/components/ui/container";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/home/hero";
import { FlowSchematic } from "@/components/home/flow-schematic";
import { AudienceRoutes } from "@/components/home/audience-routes";
import { ProofStrip } from "@/components/home/proof-strip";
import { rehearsalCountdownSnapshot } from "@/lib/demo-launch";
import { getAdapter } from "@/lib/data";
import type { Launch } from "@/lib/data/types";

export const metadata: Metadata = {
  title: "Halyard | Aphelion Labs",
  description:
    "Aphelion gets you from a launch date to a live, multi-chain presale-to-claim-to-stake flow, with the admin and the discipline the cheap tools skip.",
};

// The fourteen-and-counting figure: the manifest seeds a representative subset;
// the real engagement count Aphelion cites is locked at 14 (client-decisions).
const SHIPPED_LAUNCHES = 14;

interface ProofData {
  state: "ok" | "empty" | "error";
  preview: Launch[];
  totalCount: number;
  totalRaised: number;
  totalParticipants: number;
}

async function loadProof(): Promise<ProofData> {
  try {
    const launches = await getAdapter().listLaunches();
    if (!launches || launches.length === 0) {
      return {
        state: "empty",
        preview: [],
        totalCount: SHIPPED_LAUNCHES,
        totalRaised: 0,
        totalParticipants: 0,
      };
    }
    // Aggregate across the seeded manifest, then preview the most recent few.
    const totalRaised = launches.reduce((sum, l) => sum + l.raiseResult, 0);
    const totalParticipants = launches.reduce((sum, l) => sum + l.participants, 0);
    const preview = [...launches]
      .sort((a, b) => b.launchDate.localeCompare(a.launchDate))
      .slice(0, 3);
    return {
      state: "ok",
      preview,
      totalCount: SHIPPED_LAUNCHES,
      totalRaised,
      totalParticipants,
    };
  } catch {
    return {
      state: "error",
      preview: [],
      totalCount: SHIPPED_LAUNCHES,
      totalRaised: 0,
      totalParticipants: 0,
    };
  }
}

export default async function HomePage() {
  const { targetIso, remainingMs } = rehearsalCountdownSnapshot();
  const proof = await loadProof();

  return (
    <>
      <NavBar>
        <SiteNav />
      </NavBar>

      <main id="main" className="flex flex-col">
        {/* Hero: the title-block composition (owns the page-load orchestration) */}
        <Hero tzeroIso={targetIso} remainingMs={remainingMs} />

        {/* The proposition, stated once, at real measure (not in a card) */}
        <section
          data-motion="scroll-reveal"
          className="border-t border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] px-[var(--space-margin)] py-[var(--space-section)]"
        >
          <Container>
            <div className="grid grid-cols-1 gap-[var(--space-lg)] lg:grid-cols-12">
              <p className="font-[var(--font-body)] font-[600] text-[0.6875rem] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)] lg:col-span-3">
                What Aphelion does
              </p>
              <div className="lg:col-span-9">
                <p className="max-w-[68ch] font-[var(--font-display)] font-[500] text-[clamp(1.5rem,2.6vw,2.125rem)] leading-[1.2] tracking-[-0.005em] text-[var(--color-chalk)] text-balance">
                  We are the launch crew, not a button you press. We take your
                  contracts, your schedule, and your date, and we run the
                  sequence with you until the claim window opens on time.
                </p>
                <p className="mt-[var(--space-lg)] max-w-[68ch] font-[var(--font-body)] text-[var(--text-body)] leading-[var(--leading-body)] text-[var(--color-pale-cyan)]">
                  Halyard is our re-skinnable launchpad: audited-pattern presale,
                  linear-and-cliff vesting, claim, and staking contracts on EVM,
                  with Anchor and Rust parity on Solana, behind a buyer frontend
                  and an admin panel built for the person running the sale. The
                  same launch on two chains, reconciled at close, is a deliberate
                  capability, not a slide. What follows is that lifecycle, drawn
                  the way we draw it before T-zero.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* The presale-to-claim-to-stake flow, drawn as a blueprint schematic */}
        <section
          data-motion="scroll-reveal"
          className="border-t border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] px-[var(--space-margin)] py-[var(--space-section)]"
        >
          <Container>
            <div className="mb-[var(--space-xl)] flex flex-col gap-[var(--space-sm)] sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-[var(--font-body)] font-[600] text-[0.6875rem] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)]">
                  The lifecycle / SHEET 02
                </p>
                <h2 className="mt-[var(--space-xs)] font-[var(--font-display)] font-[600] text-[var(--text-headline)] leading-[1.05] tracking-[-0.005em] text-[var(--color-chalk)]">
                  Presale to claim to stake.
                </h2>
              </div>
              <Link href="/framework/console" className="underline-draw self-start sm:self-auto">
                Drive it in the console
              </Link>
            </div>
            <FlowSchematic />
          </Container>
        </section>

        {/* The three audience routes (distinct ruled callouts) */}
        <section
          data-motion="scroll-reveal"
          className="border-t border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] px-[var(--space-margin)] py-[var(--space-section)]"
        >
          <Container>
            <div className="mb-[var(--space-xl)]">
              <p className="font-[var(--font-body)] font-[600] text-[0.6875rem] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)]">
                Find your door / SHEET 03
              </p>
              <h2 className="mt-[var(--space-xs)] max-w-[24ch] font-[var(--font-display)] font-[600] text-[var(--text-headline)] leading-[1.05] tracking-[-0.005em] text-[var(--color-chalk)]">
                Three readers arrive with one question each.
              </h2>
            </div>
            <AudienceRoutes />
          </Container>
        </section>

        {/* The proof strip: real launch numbers, every figure linking to its log */}
        <section
          data-motion="scroll-reveal"
          className="border-t border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] px-[var(--space-margin)] py-[var(--space-section)]"
        >
          <Container>
            <div className="mb-[var(--space-xl)]">
              <p className="font-[var(--font-body)] font-[600] text-[0.6875rem] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)]">
                The proof / SHEET 04
              </p>
              <h2 className="mt-[var(--space-xs)] max-w-[28ch] font-[var(--font-display)] font-[600] text-[var(--text-headline)] leading-[1.05] tracking-[-0.005em] text-[var(--color-chalk)]">
                Numbers that open on a block explorer.
              </h2>
            </div>
            <ProofStrip
              state={proof.state}
              launches={proof.preview}
              totalCount={proof.totalCount}
              totalRaised={proof.totalRaised}
              totalParticipants={proof.totalParticipants}
            />
          </Container>
        </section>

        {/* Closing CTA band */}
        <section
          data-motion="scroll-reveal"
          className="border-t border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] bg-[var(--color-well)] px-[var(--space-margin)] py-[var(--space-section)]"
        >
          <Container>
            <div className="flex flex-col gap-[var(--space-lg)] lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h2 className="max-w-[18ch] font-[var(--font-display)] font-[600] text-[var(--text-display)] leading-[var(--leading-display)] tracking-[var(--tracking-display)] text-[var(--color-chalk)] text-balance">
                  Tell us your date.
                </h2>
                <p className="mt-[var(--space-md)] max-w-[52ch] font-[var(--font-body)] text-[var(--text-body)] leading-[var(--leading-body)] text-[var(--color-pale-cyan)]">
                  Filing a plan takes five fields. We answer with a recommended
                  tier and a sober read on how many weeks out you really are.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-[var(--space-md)] lg:flex-none">
                <Link href="/start" className="btn-amber no-underline">
                  Start a launch
                </Link>
                <Link href="/framework/console" className="btn-secondary no-underline">
                  Open the launch console
                </Link>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer>
        <SiteFooter />
      </Footer>
    </>
  );
}
