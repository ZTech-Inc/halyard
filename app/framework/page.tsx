import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { rehearsalCountdownSnapshot } from "@/lib/demo-launch";
import { ModuleDiagram } from "./module-diagram";
import { ParityDrawing } from "./parity-drawing";
import { ReskinDrawing } from "./reskin-drawing";
import { AdminPreview } from "./admin-preview";
import { ConsoleTeaser } from "./console-teaser";
import { MODULES } from "./content";

export const metadata: Metadata = {
  title: "The Framework | Halyard by Aphelion Labs",
  description:
    "What Halyard is and how it deploys: the presale, vesting, claim, and staking modules drawn as one system; EVM and Solana parity from a single configuration; the re-skinning model. Drive it in the launch console.",
};

/**
 * /framework: the technical documentation sheet for Halyard.
 *
 * Per briefs/framework.md and client-decisions.md section 9, this page is
 * decisively a technical-schematic feel, not a product pitch. It reads top to
 * bottom as a documentation sheet with title-block authority on the strict
 * drafting grid:
 *
 *   SHT-01  Title block
 *   SHT-02  System diagram (the centerpiece)
 *   SHT-03  EVM + Solana parity drawing
 *   SHT-04  Re-skinning model
 *   SHT-05  Admin panel preview (the one plan-paper inversion on this page)
 *   SHT-06  Console CTA (the one amber "go" moment)
 *
 * Framework content is static (from the brief), so it does not go through the
 * adapter. The dimensioned numbers come from DEMO_LAUNCH so the diagram, the
 * console teaser, and the console never disagree.
 */
export default function FrameworkPage() {
  return (
    <main className="w-full">
      {/* ===== SHT-01: Title block ===== */}
      <TitleBlock />

      {/* ===== SHT-02: The system diagram (centerpiece) ===== */}
      <SheetSection
        sheet="SHT-02"
        eyebrow="System diagram"
        title="Four modules, one system"
        intro="A contribution flows into the presale. Vesting holds the allocation and governs the cliff. Claim opens at the cliff, not before. Staking lets the claimed token earn. The same wiring runs every launch; only the numbers on the blocks change."
        dataMotion="scroll-reveal"
      >
        <ModuleDiagram />
        <p className="mt-[var(--space-lg)] max-w-[68ch] font-[var(--font-body)] text-[0.9375rem] leading-[var(--leading-body)] text-[var(--color-pale-cyan)]">
          Hover or focus any block to mark it the active module. There is no
          fifth box and no loose script holding it together: the four contracts
          are one audited codebase, and the connectors are the actual signal
          flow, not a marketing arrow.
        </p>
      </SheetSection>

      {/* ===== SHT-03: EVM + Solana parity ===== */}
      <SheetSection
        sheet="SHT-03"
        eyebrow="Chain parity"
        title="The same launch, on two chains"
        intro="One configuration deploys to an EVM chain and to Solana. The contract language differs; the launch does not. What is shared runs down the centerline; what is chain-specific sits in its own column."
        ruled
        dataMotion="scroll-reveal"
      >
        <ParityDrawing />
      </SheetSection>

      {/* ===== SHT-04: Re-skinning model ===== */}
      <SheetSection
        sheet="SHT-04"
        eyebrow="Re-skinning model"
        title="One audited core, dressed per client"
        intro="You are not paying us to write new contracts under deadline. The core is proven once and reused; the surface is dressed for your launch."
        ruled
        dataMotion="scroll-reveal"
      >
        <ReskinDrawing />
      </SheetSection>

      {/* ===== SHT-05: Admin panel preview (plan-paper inversion) ===== */}
      <SheetSection
        sheet="SHT-05"
        eyebrow="Operator surface"
        title="The admin panel, on the operator's printed plan"
        intro="The panel your ops lead runs during the sale: configure the presale, set vesting, open claim at the cliff, pause if you have to. This is the one surface that flips to plan-paper, because here you are reading the operator's plan rather than the blueprint."
        ruled
        dataMotion="scroll-reveal"
      >
        <AdminPreview />
      </SheetSection>

      {/* ===== SHT-06: Console CTA (the amber "go" moment) =====
          T-zero is computed server-side from the canonical rolling rehearsal
          window (the same record and function the Home hero uses). Both the
          target instant and the initial remaining-ms are computed once here so
          SSR and the first client render of the countdown agree purely from
          props, and the numbers never disagree across surfaces. */}
      <ConsoleCtaSection />
    </main>
  );
}

/**
 * Computes the rehearsal countdown snapshot once on the server (the clock read
 * is encapsulated in rehearsalCountdownSnapshot, not in this render body) and
 * renders the console teaser. The countdown's initial value is then a pure
 * function of props.
 */
function ConsoleCtaSection() {
  const { targetIso, remainingMs } = rehearsalCountdownSnapshot();
  return (
    <ConsoleTeaser
      modules={MODULES.map((m) => m.name)}
      targetIso={targetIso}
      initialRemainingMs={remainingMs}
    />
  );
}

/**
 * The title-block header: a ruled header bar in the blueprint, reading as a
 * drawing's title block rather than a landing hero. No big-gradient-stat hero.
 */
function TitleBlock() {
  return (
    <header
      className="relative w-full border-b border-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)] px-[var(--space-margin)] pt-[var(--space-xl)] pb-[var(--space-lg)]"
      data-motion="scroll-reveal"
    >
      <Container flush>
        {/* Top furniture row: sheet id + classification */}
        <div className="flex items-center justify-between gap-[var(--space-md)] border-b border-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)] pb-[var(--space-sm)]">
          <span className="font-[var(--font-mono)] text-[0.6875rem] tracking-[0.04em] text-[var(--color-pale-cyan)]">
            SHT-01 / FRAMEWORK
          </span>
          <span className="font-[var(--font-body)] font-[600] text-[0.625rem] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)]">
            Halyard launch framework
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-[var(--space-lg)] pt-[var(--space-lg)]">
          <div className="flex flex-col gap-[var(--space-md)] min-w-0">
            <h1 className="font-[var(--font-display)] font-[600] text-[var(--text-display)] leading-[var(--leading-display)] tracking-[var(--tracking-display)] text-[var(--color-chalk)] m-0">
              The Halyard framework
            </h1>
            <p className="max-w-[64ch] font-[var(--font-body)] text-[var(--text-body)] leading-[var(--leading-body)] text-[var(--color-chalk)] m-0">
              An audited-pattern launch system: presale, vesting, claim, and
              staking contracts that deploy the same way on EVM and Solana, and
              re-skin per client. This is the documentation sheet. The pitch is
              that it is precise.
            </p>
          </div>

          {/* Dimensioned descriptor block: the spec at a glance */}
          <dl className="m-0 grid grid-cols-2 gap-px self-start border border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] bg-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)]">
            {[
              { k: "Modules", v: "4" },
              { k: "Chains", v: "EVM + SOL" },
              { k: "Contracts", v: "Audited" },
              { k: "Frontend", v: "Re-skinnable" },
            ].map((cell) => (
              <div
                key={cell.k}
                className="flex flex-col gap-[2px] bg-[var(--color-ground)] px-[var(--space-md)] py-[var(--space-sm)]"
              >
                <dt className="font-[var(--font-body)] font-[600] text-[0.625rem] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
                  {cell.k}
                </dt>
                <dd className="m-0 font-[var(--font-mono)] text-[0.8125rem] text-[var(--color-chalk)]">
                  {cell.v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </header>
  );
}

/**
 * A documentation-sheet section: a sheet-id + eyebrow + title-block heading,
 * an in-voice intro at proper measure (not stuffed in a card), then the figure.
 * Wrapped for the Phase 4.5 scroll-reveal.
 */
function SheetSection({
  sheet,
  eyebrow,
  title,
  intro,
  children,
  ruled = false,
  dataMotion,
}: {
  sheet: string;
  eyebrow: string;
  title: string;
  intro: string;
  children: React.ReactNode;
  ruled?: boolean;
  dataMotion?: string;
}) {
  return (
    <section
      className={[
        "w-full px-[var(--space-margin)] py-[var(--space-section)]",
        ruled
          ? "border-t border-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)]"
          : "",
      ].join(" ")}
      data-motion={dataMotion}
    >
      <Container flush>
        {/* Title-block furniture row */}
        <div className="flex items-baseline justify-between gap-[var(--space-md)] mb-[var(--space-md)]">
          <p className="font-[var(--font-body)] font-[600] text-[0.75rem] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)] m-0">
            {eyebrow}
          </p>
          <span className="font-[var(--font-mono)] text-[0.6875rem] tracking-[0.04em] text-[var(--color-pale-cyan)]">
            {sheet}
          </span>
        </div>
        <h2 className="font-[var(--font-display)] font-[600] text-[var(--text-headline)] leading-[var(--leading-headline)] tracking-[var(--tracking-headline)] text-[var(--color-chalk)] m-0">
          {title}
        </h2>
        <p className="mt-[var(--space-md)] mb-[var(--space-xl)] max-w-[68ch] font-[var(--font-body)] text-[var(--text-body)] leading-[var(--leading-body)] text-[var(--color-chalk)]">
          {intro}
        </p>
        {children}
      </Container>
    </section>
  );
}
