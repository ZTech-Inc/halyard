import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { NavBar } from "@/components/ui/nav-bar";
import { Footer } from "@/components/ui/footer";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { DEMO_LAUNCH, nextRehearsalTzero } from "@/lib/demo-launch";
import { LaunchConsole } from "./components/launch-console";

export const metadata: Metadata = {
  title: "Launch Console | Halyard by Aphelion Labs",
  description:
    "Drive a complete token launch in a sandbox: presale open, contribution, soft and hard cap, sale close, the vesting cliff, claim, and stake, with a read-only operator panel. Demo wallet, no real chain.",
};

export default function ConsolePage() {
  // Compute the sandbox sale-open target server-side so the first client paint
  // matches the server markup (no hydration mismatch). The console state machine
  // starts at pre-sale; this drives the pre-sale countdown.
  const now = new Date();
  const saleOpen = nextRehearsalTzero(now);
  const saleOpenIso = saleOpen.toISOString();
  const countdownInitialMs = saleOpen.getTime() - now.getTime();

  return (
    <>
      <NavBar>
        <SiteNav />
      </NavBar>

      <main id="main" className="flex flex-col">
        {/* Title block + sandbox preamble (composed, breathing register) */}
        <section
          aria-labelledby="console-heading"
          className="px-[var(--space-margin)] pt-[var(--space-xl)] pb-[var(--space-lg)]"
        >
          <div className="mx-auto w-full max-w-[var(--grid-max-width)]">
            {/* Title-block top rule + coordinate furniture */}
            <div className="h-[2px] w-full bg-[var(--color-chalk)]" aria-hidden="true" />
            <div className="mt-[var(--space-sm)] flex items-baseline justify-between gap-[var(--space-md)]">
              <span className="font-[var(--font-body)] text-[0.75rem] font-[600] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
                Framework / Console
              </span>
              <span className="font-[var(--font-mono)] text-[0.75rem] tabular-nums tracking-[-0.01em] text-[var(--color-pale-cyan)]">
                Sheet 05 · Sandbox
              </span>
            </div>

            <div className="mt-[var(--space-lg)] grid grid-cols-1 gap-[var(--space-lg)] lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end">
              <div className="flex flex-col gap-[var(--space-md)]">
                <Link
                  href="/framework"
                  className="inline-flex w-fit items-center gap-[6px] font-[var(--font-body)] text-[0.75rem] font-[600] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)] no-underline transition-colors duration-[var(--motion-duration-fast)] ease-[var(--motion-ease-out)] hover:text-[var(--color-chalk)]"
                >
                  <ArrowLeft size={13} strokeWidth={2} aria-hidden="true" />
                  Back to the framework
                </Link>
                <h1
                  id="console-heading"
                  className="font-[var(--font-display)] text-[var(--text-display)] font-[600] leading-[var(--leading-display)] tracking-[var(--tracking-display)] text-[var(--color-chalk)]"
                >
                  Drive the launch yourself
                </h1>
              </div>

              <p className="font-[var(--font-body)] text-[var(--text-body)] leading-[var(--leading-body)] text-[var(--color-pale-cyan)] lg:pb-[6px]">
                A complete launch lifecycle you can run end to end: open the sale,
                watch the cap fill, close it, pass the cliff, claim, and stake.
                The operator panel beside it is the surface the launch is run
                from. Nothing here touches a chain.
              </p>
            </div>
          </div>
        </section>

        {/* The console itself */}
        <section className="px-[var(--space-margin)] pb-[var(--space-section)]">
          <div className="mx-auto w-full max-w-[var(--grid-max-width)]">
            <LaunchConsole
              tokenName={DEMO_LAUNCH.tokenName}
              tokenSymbol={DEMO_LAUNCH.tokenSymbol}
              saleOpenIso={saleOpenIso}
              countdownInitialMs={countdownInitialMs}
            />
          </div>
        </section>
      </main>

      <Footer>
        <SiteFooter />
      </Footer>
    </>
  );
}
