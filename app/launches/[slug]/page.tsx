import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleDot,
  Quote,
} from "lucide-react";

import { NavBar } from "@/components/ui/nav-bar";
import { Footer } from "@/components/ui/footer";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { getAdapter } from "@/lib/data";
import type { Launch, TimelineKind } from "@/lib/data/types";
import {
  CHAIN_META,
  ROLE_ORDER,
  fmtDate,
  fmtDateTime,
  fmtInt,
  fmtUsd,
  fmtUsdFull,
  pctOfTarget,
} from "@/lib/launch-detail";

import { ChainBadge } from "./_components/chain-badge";
import { ContractRow } from "./_components/copy-address";
import { StatusTag } from "./_components/status-tag";
import { VestingCurve } from "./_components/vesting-curve";

// ============================================================
// Metadata + static params
// ============================================================

const TIER_LABEL: Record<Launch["tier"], string> = {
  starter: "Starter Presale",
  "full-dapp": "Presale + Vesting + Staking",
  multichain: "Full Multichain Launchpad",
};

const TODAY_ISO = "2026-06-14T21:00:00Z"; // the launch-log "now" (matches seeded data)

export async function generateStaticParams() {
  const launches = await getAdapter().listLaunches();
  return launches.map((l) => ({ slug: l.slug }));
}

interface LaunchDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: LaunchDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const launch = await getAdapter().getLaunch(slug);
  if (!launch) {
    return { title: "Launch not found | Halyard by Aphelion Labs" };
  }
  return {
    title: `${launch.projectName} launch log | Halyard by Aphelion Labs`,
    description:
      launch.oneLineSummary ??
      `The launch log for ${launch.projectName}: configuration, contract addresses, timeline, and outcome.`,
  };
}

// ============================================================
// Small presentational helpers (local to this surface)
// ============================================================

/** A keyed parameter line: uppercase label -> mono value, hairline-divided. */
function DataLine({
  label,
  value,
  mono = true,
  emphasis = false,
}: {
  label: string;
  value: React.ReactNode;
  mono?: boolean;
  emphasis?: boolean;
}) {
  return (
    <div
      className="flex items-baseline justify-between gap-[var(--space-md)] border-b border-[color-mix(in_oklch,var(--color-chalk)_12%,transparent)] py-[7px] last:border-b-0"
    >
      <span className="font-[var(--font-body)] text-[0.6875rem] font-[600] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
        {label}
      </span>
      <span
        className={
          mono
            ? "text-right font-mono text-[var(--text-data)] tabular-nums"
            : "text-right font-[var(--font-body)] text-[0.8125rem]"
        }
        style={{
          color: emphasis ? "var(--color-amber)" : "var(--color-chalk)",
          fontWeight: emphasis ? 600 : undefined,
        }}
      >
        {value}
      </span>
    </div>
  );
}

/** A titled data well (a sub-block of the configuration sheet). */
function FieldGroup({
  title,
  coordinate,
  children,
}: {
  title: string;
  coordinate: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col border border-[color-mix(in_oklch,var(--color-chalk)_16%,transparent)] bg-[var(--color-well)]">
      <div className="flex items-baseline justify-between gap-[var(--space-sm)] border-b border-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)] bg-[var(--color-ground)] px-[var(--space-md)] py-[var(--space-sm)]">
        <h3 className="font-[var(--font-display)] text-[1rem] font-[600] leading-[1.1] text-[var(--color-chalk)]">
          {title}
        </h3>
        <span className="font-mono text-[0.6875rem] tabular-nums text-[var(--color-pale-cyan)]">
          {coordinate}
        </span>
      </div>
      <div className="px-[var(--space-md)] py-[var(--space-sm)]">{children}</div>
    </div>
  );
}

/** A section header: ruled top, coordinate index, Saira head. */
function SectionHead({
  index,
  title,
  id,
}: {
  index: string;
  title: string;
  id?: string;
}) {
  return (
    <div className="mb-[var(--space-lg)]">
      <div
        className="h-[1px] w-full bg-[color-mix(in_oklch,var(--color-chalk)_26%,transparent)]"
        aria-hidden="true"
      />
      <div className="mt-[var(--space-sm)] flex items-baseline justify-between gap-[var(--space-md)]">
        <span className="font-mono text-[0.6875rem] tabular-nums text-[var(--color-pale-cyan)]">
          {index}
        </span>
      </div>
      <h2
        id={id}
        className="mt-[var(--space-xs)] font-[var(--font-display)] text-[var(--text-headline)] font-[600] leading-[var(--leading-headline)] tracking-[var(--tracking-headline)] text-[var(--color-chalk)]"
      >
        {title}
      </h2>
    </div>
  );
}

// Timeline glyph tone: the claim-open step is the amber "live/landed" beat.
const AMBER_KINDS: TimelineKind[] = ["claim-open", "presale-open"];

// ============================================================
// Page
// ============================================================

export default async function LaunchDetailPage({
  params,
}: LaunchDetailPageProps) {
  const { slug } = await params;
  const adapter = getAdapter();
  const launch = await adapter.getLaunch(slug);

  if (!launch) {
    notFound();
  }

  // Prev / next traversal by launch date (chronological log feel).
  const all = await adapter.listLaunches();
  const ordered = [...all].sort(
    (a, b) => new Date(a.launchDate).getTime() - new Date(b.launchDate).getTime()
  );
  const idx = ordered.findIndex((l) => l.slug === launch.slug);
  const prev = idx > 0 ? ordered[idx - 1] : null;
  const next = idx >= 0 && idx < ordered.length - 1 ? ordered[idx + 1] : null;

  const {
    projectName,
    tokenSymbol,
    chains,
    tier,
    status,
    launchDate,
    oneLineSummary,
    needed,
    presale,
    vesting,
    staking,
    chainDeployments,
    timeline,
    outcome,
    client,
    runbookRef,
  } = launch;

  const isMultichain = chainDeployments.length > 1;
  const isTestnetDemo =
    chainDeployments.length > 0 &&
    chainDeployments.every((d) => d.network === "testnet");
  const liveStatus = status === "claim-open" || status === "presale-live" || status === "vesting";
  const raisePct = outcome ? pctOfTarget(outcome.raiseResult, outcome.raiseTarget) : null;

  return (
    <>
      <NavBar>
        <SiteNav />
      </NavBar>

      <main id="main" className="flex flex-col">
        {/* ============================================================
            1. Title block (the drawing's header)
            ============================================================ */}
        <section className="px-[var(--space-margin)] pt-[var(--space-xl)] pb-[var(--space-section)]">
          <div className="mx-auto w-full max-w-[var(--grid-max-width)]">
            {/* Back-reference + breadcrumb furniture */}
            <div className="mb-[var(--space-md)] flex items-center justify-between gap-[var(--space-md)]">
              <Link
                href="/launches"
                className="press-step inline-flex items-center gap-[6px] font-[var(--font-body)] text-[0.6875rem] font-[600] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)] no-underline transition-colors duration-[var(--motion-duration-fast)] hover:text-[var(--color-chalk)]"
              >
                <ArrowLeft aria-hidden="true" size={13} strokeWidth={2} />
                Launch manifest
              </Link>
              <span className="font-mono text-[0.6875rem] tabular-nums text-[var(--color-pale-cyan)]">
                LOG / {tokenSymbol}
              </span>
            </div>

            {/* Title-block panel */}
            <div className="border border-[color-mix(in_oklch,var(--color-chalk)_20%,transparent)] bg-[var(--color-raised)]">
              {/* Top rule bar */}
              <div
                className="h-[2px] w-full bg-[var(--color-amber)]"
                style={{ opacity: liveStatus ? 1 : 0.0 }}
                aria-hidden="true"
              />
              <div
                className="h-[2px] w-full bg-[var(--color-chalk)]"
                style={{ display: liveStatus ? "none" : "block" }}
                aria-hidden="true"
              />
              <div className="px-[var(--space-lg)] py-[var(--space-lg)]">
                <div className="flex flex-col gap-[var(--space-md)] lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0">
                    <h1 className="font-[var(--font-display)] text-[var(--text-display)] font-[600] leading-[var(--leading-display)] tracking-[var(--tracking-display)] text-[var(--color-chalk)]">
                      {projectName}
                    </h1>
                    <p className="mt-[var(--space-xs)] font-mono text-[var(--text-data)] tabular-nums text-[var(--color-pale-cyan)]">
                      {tokenSymbol}
                    </p>
                  </div>
                  <div className="flex-none">
                    <StatusTag status={status} size="lg" />
                  </div>
                </div>

                {/* Dimensioned index row of defining facts */}
                <dl className="mt-[var(--space-lg)] grid grid-cols-2 gap-[var(--space-md)] border-t border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] pt-[var(--space-md)] sm:grid-cols-3 lg:grid-cols-5">
                  <TitleBlockField label="Chains">
                    <div className="flex flex-wrap gap-[6px]">
                      {chains.map((c) => (
                        <ChainBadge key={c} chain={c} size="sm" />
                      ))}
                    </div>
                  </TitleBlockField>
                  <TitleBlockField label="Tier">
                    <span className="font-[var(--font-body)] text-[0.8125rem] text-[var(--color-chalk)]">
                      {TIER_LABEL[tier]}
                    </span>
                  </TitleBlockField>
                  <TitleBlockField label="Launch date">
                    <span className="font-mono text-[var(--text-data)] tabular-nums text-[var(--color-chalk)]">
                      {fmtDate(launchDate)}
                    </span>
                  </TitleBlockField>
                  <TitleBlockField label="Raise">
                    {outcome ? (
                      <span className="font-mono text-[var(--text-data)] tabular-nums text-[var(--color-chalk)]">
                        {fmtUsd(outcome.raiseResult)}
                        <span className="text-[var(--color-pale-cyan)]">
                          {" / "}
                          {fmtUsd(outcome.raiseTarget)}
                        </span>
                      </span>
                    ) : (
                      <span className="font-mono text-[var(--text-data)] text-[var(--color-pale-cyan)]">
                        n/a
                      </span>
                    )}
                  </TitleBlockField>
                  <TitleBlockField label="Participants">
                    <span className="font-mono text-[var(--text-data)] tabular-nums text-[var(--color-chalk)]">
                      {outcome ? fmtInt(outcome.participantCount) : "n/a"}
                      <span className="text-[var(--color-pale-cyan)]"> wallets</span>
                    </span>
                  </TitleBlockField>
                </dl>
              </div>
            </div>

            {/* Standfirst (not stuffed into the title block) */}
            {oneLineSummary && (
              <p className="mt-[var(--space-lg)] max-w-[68ch] font-[var(--font-body)] text-[var(--text-body)] leading-[var(--leading-body)] text-[var(--color-chalk)]">
                {oneLineSummary}
              </p>
            )}
            {isTestnetDemo && (
              <p className="mt-[var(--space-sm)] inline-flex items-center gap-[8px] font-[var(--font-body)] text-[0.8125rem] text-[var(--color-pale-cyan)]">
                <CircleDot aria-hidden="true" size={13} strokeWidth={2} />
                All contracts on this log are testnet demo deployments, verifiable on
                the explorer, with no mainnet funds at risk.
              </p>
            )}
          </div>
        </section>

        {/* ============================================================
            2. What the team needed (prose, full measure)
            ============================================================ */}
        {needed && (
          <section className="px-[var(--space-margin)] pb-[var(--space-section)]">
            <div className="mx-auto w-full max-w-[var(--grid-max-width)]">
              <SectionHead index="01 / Brief" title="What the team needed" />
              <p className="max-w-[68ch] font-[var(--font-body)] text-[var(--text-body)] leading-[var(--leading-body)] text-[var(--color-chalk)]">
                {needed}
              </p>
            </div>
          </section>
        )}

        {/* ============================================================
            3. The configuration we ran (dimensioned data sheet)
            ============================================================ */}
        <section className="px-[var(--space-margin)] pb-[var(--space-section)]">
          <div className="mx-auto w-full max-w-[var(--grid-max-width)]">
            <SectionHead index="02 / Configuration" title="The configuration we ran" />

            <div className="grid grid-cols-1 gap-[var(--space-md)] lg:grid-cols-2">
              {/* Presale parameters */}
              {presale && (
                <FieldGroup title="Presale parameters" coordinate="CFG-01">
                  <DataLine label="Mode" value={presale.mode === "fair-launch" ? "Fair launch" : "Whitelist"} mono={false} />
                  <DataLine label="Soft cap" value={fmtUsdFull(presale.softCap)} />
                  <DataLine label="Hard cap" value={fmtUsdFull(presale.hardCap)} />
                  <DataLine label="Token price" value={`$${presale.price.toFixed(3)}`} />
                  <DataLine
                    label="Per wallet"
                    value={`${fmtUsdFull(presale.perWalletMin)} to ${fmtUsdFull(presale.perWalletMax)}`}
                  />
                  <DataLine label="Accepted" value={presale.acceptedAsset} />
                  <DataLine label="Opens" value={fmtDateTime(presale.openAt)} />
                  <DataLine label="Closes" value={fmtDateTime(presale.closeAt)} />
                </FieldGroup>
              )}

              {/* Vesting schedule */}
              {vesting ? (
                <FieldGroup title="Vesting schedule" coordinate="CFG-02">
                  <DataLine label="TGE unlock" value={`${vesting.tgeUnlockPct}%`} />
                  <DataLine
                    label="Cliff"
                    value={vesting.cliffMonths > 0 ? `${vesting.cliffMonths} months` : "None"}
                  />
                  <DataLine label="Linear release" value={`${vesting.linearMonths} months`} />
                  <DataLine label="Total vested" value={`${fmtInt(vesting.totalTokens)} ${tokenSymbol}`} />
                  <DataLine label="TGE date" value={fmtDate(vesting.tgeDate)} />
                  {vesting.cliffEndDate && (
                    <DataLine label="Cliff ends" value={fmtDate(vesting.cliffEndDate)} />
                  )}
                  <DataLine label="Full vest" value={fmtDate(vesting.fullVestDate)} />
                </FieldGroup>
              ) : (
                <FieldGroup title="Vesting schedule" coordinate="CFG-02">
                  <p className="py-[var(--space-sm)] font-[var(--font-body)] text-[0.8125rem] leading-[1.5] text-[var(--color-pale-cyan)]">
                    {presale?.mode === "fair-launch" ? "Fair-launch presale" : "Whitelist presale"},
                    no vesting schedule on this engagement. Tokens were claimable
                    in full when the claim window opened.
                  </p>
                </FieldGroup>
              )}
            </div>

            {/* The vesting curve visual (spans full width below the params) */}
            {vesting && (
              <div className="mt-[var(--space-md)] border border-[color-mix(in_oklch,var(--color-chalk)_16%,transparent)] bg-[var(--color-well)]">
                <div className="flex items-baseline justify-between gap-[var(--space-sm)] border-b border-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)] bg-[var(--color-ground)] px-[var(--space-md)] py-[var(--space-sm)]">
                  <h3 className="font-[var(--font-display)] text-[1rem] font-[600] leading-[1.1] text-[var(--color-chalk)]">
                    Release curve
                  </h3>
                  <span className="font-mono text-[0.6875rem] tabular-nums text-[var(--color-pale-cyan)]">
                    CFG-03
                  </span>
                </div>
                <div className="px-[var(--space-md)] py-[var(--space-md)]">
                  <VestingCurve
                    vesting={vesting}
                    isLive={liveStatus}
                    todayIso={TODAY_ISO}
                  />
                  <p className="mt-[var(--space-sm)] font-[var(--font-body)] text-[0.75rem] leading-[1.5] text-[var(--color-pale-cyan)]">
                    {vesting.cliffMonths > 0
                      ? `Flat across a ${vesting.cliffMonths}-month cliff, then linear to 100%.`
                      : "No cliff: linear release from TGE."}{" "}
                    Hover or focus a marker for the unlocked percentage at that
                    date.
                  </p>
                </div>
              </div>
            )}

            {/* Staking terms (only where staking was in scope) */}
            {staking && (
              <div className="mt-[var(--space-md)] lg:max-w-[calc(50%-var(--space-md)/2)]">
                <FieldGroup title="Staking terms" coordinate="CFG-04">
                  <DataLine
                    label="Lock periods"
                    value={staking.lockPeriods.map((d) => `${d}d`).join(" / ")}
                  />
                  <DataLine
                    label="APR range"
                    value={`${staking.aprLow}% to ${staking.aprHigh}%`}
                  />
                  <DataLine label="Reward token" value={staking.rewardToken} />
                  <DataLine label="Total staked" value={fmtUsdFull(staking.totalStaked)} />
                </FieldGroup>
              </div>
            )}
          </div>
        </section>

        {/* ============================================================
            4. Contracts on chain (the Sofia-convincer)
            ============================================================ */}
        {chainDeployments.length > 0 && (
          <section className="px-[var(--space-margin)] pb-[var(--space-section)]">
            <div className="mx-auto w-full max-w-[var(--grid-max-width)]">
              <SectionHead index="03 / Deployments" title="Contracts on chain" />

              {isMultichain && (
                <p className="mb-[var(--space-md)] max-w-[68ch] font-[var(--font-body)] text-[0.875rem] leading-[1.55] text-[var(--color-pale-cyan)]">
                  One launch, reconciled across {chainDeployments.length} chains:
                  the same presale, vesting, and claim on each, with allocations
                  singular across them so no holder can claim twice.
                </p>
              )}

              <div className="grid grid-cols-1 gap-[var(--space-md)] lg:grid-cols-2">
                {chainDeployments.map((deployment) => {
                  const sorted = [...deployment.contracts].sort(
                    (a, b) => ROLE_ORDER.indexOf(a.role) - ROLE_ORDER.indexOf(b.role)
                  );
                  return (
                    <div
                      key={deployment.chain}
                      className="flex flex-col border border-[color-mix(in_oklch,var(--color-chalk)_16%,transparent)] bg-[var(--color-well)]"
                    >
                      <div className="flex items-center justify-between gap-[var(--space-sm)] border-b border-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)] bg-[var(--color-ground)] px-[var(--space-md)] py-[var(--space-sm)]">
                        <ChainBadge
                          chain={deployment.chain}
                          network={deployment.network}
                        />
                        <span className="font-mono text-[0.6875rem] tabular-nums text-[var(--color-pale-cyan)]">
                          id {CHAIN_META[deployment.chain].idLabel}
                        </span>
                      </div>
                      <div className="px-[var(--space-md)]">
                        {sorted.map((c) => (
                          <ContractRow
                            key={c.role}
                            role={c.role}
                            address={c.address}
                            chain={deployment.chain}
                            network={deployment.network}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* ============================================================
            5. Launch sequence (kickoff to claim-open timeline)
            ============================================================ */}
        {timeline.length > 0 && (
          <section className="px-[var(--space-margin)] pb-[var(--space-section)]">
            <div className="mx-auto w-full max-w-[var(--grid-max-width)]">
              <SectionHead index="04 / Sequence" title="Launch sequence" />

              <ol
                className="relative flex flex-col"
                data-motion="launch-timeline"
              >
                {/* the spine rule */}
                <div
                  className="absolute bottom-[14px] left-[7px] top-[14px] w-[1px] bg-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)]"
                  aria-hidden="true"
                />
                {timeline.map((step, i) => {
                  const amber = AMBER_KINDS.includes(step.kind) && step.landedOnSchedule;
                  const landed = step.landedOnSchedule;
                  return (
                    <li
                      key={`${step.kind}-${i}`}
                      className="hover-lift-step relative flex items-start gap-[var(--space-md)] border border-transparent py-[var(--space-sm)] pl-[var(--space-xs)] pr-[var(--space-sm)]"
                    >
                      {/* node */}
                      <span
                        className="relative z-10 mt-[3px] flex-none"
                        aria-hidden="true"
                        style={{ width: "16px", height: "16px" }}
                      >
                        <span
                          className="flex h-[16px] w-[16px] items-center justify-center border"
                          style={{
                            borderColor: amber
                              ? "var(--color-amber)"
                              : landed
                                ? "var(--color-draft-green)"
                                : "color-mix(in oklch, var(--color-chalk) 35%, transparent)",
                            backgroundColor: amber
                              ? "var(--color-amber)"
                              : "var(--color-ground)",
                            borderRadius: "var(--radius-control)",
                          }}
                        >
                          {landed && !amber && (
                            <Check
                              size={11}
                              strokeWidth={3}
                              color="var(--color-draft-green)"
                            />
                          )}
                          {amber && (
                            <Check
                              size={11}
                              strokeWidth={3}
                              color="var(--color-well-deep)"
                            />
                          )}
                        </span>
                      </span>

                      {/* label + date */}
                      <div className="flex min-w-0 flex-1 flex-col gap-[2px] sm:flex-row sm:items-baseline sm:justify-between sm:gap-[var(--space-md)]">
                        <span
                          className="font-[var(--font-body)] text-[0.9375rem] leading-[1.4]"
                          style={{
                            color: amber ? "var(--color-amber)" : "var(--color-chalk)",
                            fontWeight: amber ? 600 : 400,
                          }}
                        >
                          {step.label}
                          {!landed && (
                            <span className="ml-[8px] font-[var(--font-body)] text-[0.6875rem] uppercase tracking-[0.1em] text-[var(--color-pale-cyan)]">
                              scheduled
                            </span>
                          )}
                        </span>
                        <span className="font-mono text-[0.75rem] tabular-nums text-[var(--color-pale-cyan)]">
                          {fmtDate(step.date)}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </section>
        )}

        {/* ============================================================
            6. Outcome (logged, not bragged)
            ============================================================ */}
        {outcome && (
          <section className="px-[var(--space-margin)] pb-[var(--space-section)]">
            <div className="mx-auto w-full max-w-[var(--grid-max-width)]">
              <SectionHead index="05 / Outcome" title="Outcome" />

              <div className="grid grid-cols-2 gap-px overflow-hidden border border-[color-mix(in_oklch,var(--color-chalk)_16%,transparent)] bg-[color-mix(in_oklch,var(--color-chalk)_12%,transparent)] sm:grid-cols-4">
                <OutcomeCell
                  label="Raise result"
                  value={fmtUsd(outcome.raiseResult)}
                  sub={raisePct !== null ? `${raisePct}% of target` : undefined}
                  emphasis={raisePct !== null && raisePct >= 100}
                />
                <OutcomeCell
                  label="Participants"
                  value={fmtInt(outcome.participantCount)}
                  sub="wallets"
                />
                <OutcomeCell
                  label="Claim window"
                  value={
                    outcome.claimOpenedOnTime
                      ? "On schedule"
                      : status === "paused"
                        ? "Held (paused)"
                        : "Pending"
                  }
                  sub={
                    outcome.claimOpenDate
                      ? fmtDate(outcome.claimOpenDate)
                      : "see note below"
                  }
                  tone={outcome.claimOpenedOnTime ? "green" : "neutral"}
                />
                <OutcomeCell
                  label="Missing-token tickets"
                  value={fmtInt(outcome.missingTokenTickets)}
                  sub={outcome.missingTokenTickets === 0 ? "zero" : "resolved"}
                  tone={outcome.missingTokenTickets === 0 ? "green" : "neutral"}
                />
              </div>

              {outcome.incidentNote && (
                <div className="mt-[var(--space-md)] border-l-0 border border-[color-mix(in_oklch,var(--color-chalk)_16%,transparent)] bg-[var(--color-ground)] p-[var(--space-md)]">
                  <p className="mb-[var(--space-xs)] font-[var(--font-body)] text-[0.6875rem] font-[600] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
                    {status === "paused" ? "Pause and recovery" : "Incident and recovery"}
                  </p>
                  <p className="max-w-[68ch] font-[var(--font-body)] text-[0.9375rem] leading-[1.6] text-[var(--color-chalk)]">
                    {outcome.incidentNote}
                  </p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* ============================================================
            7. Cross-links (runbook) + named client reference
            ============================================================ */}
        <section className="px-[var(--space-margin)] pb-[var(--space-section)]">
          <div className="mx-auto w-full max-w-[var(--grid-max-width)]">
            <SectionHead index="06 / Reference" title="On the record" />

            <div className="grid grid-cols-1 gap-[var(--space-md)] lg:grid-cols-5">
              {/* Named client reference + quote */}
              {client && (
                <figure className="lg:col-span-3 m-0 flex flex-col border border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] bg-[var(--color-raised)] p-[var(--space-lg)]">
                  <Quote
                    aria-hidden="true"
                    size={20}
                    strokeWidth={2}
                    color="var(--color-pale-cyan)"
                  />
                  <blockquote className="mt-[var(--space-sm)] font-[var(--font-body)] text-[1.0625rem] leading-[1.6] text-[var(--color-chalk)]">
                    {client.quote}
                  </blockquote>
                  <figcaption className="mt-[var(--space-md)] border-t border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] pt-[var(--space-md)]">
                    <span className="block font-[var(--font-body)] text-[0.9375rem] font-[600] text-[var(--color-chalk)]">
                      {client.name}
                    </span>
                    <span className="block font-[var(--font-body)] text-[0.8125rem] text-[var(--color-pale-cyan)]">
                      {client.role}, {client.org}
                    </span>
                    <span className="mt-[var(--space-sm)] block font-[var(--font-body)] text-[0.75rem] uppercase tracking-[0.08em] text-[var(--color-pale-cyan)]">
                      Would take your call
                    </span>
                  </figcaption>
                </figure>
              )}

              {/* Runbook cross-link for Marcus */}
              <div className="lg:col-span-2 flex flex-col gap-[var(--space-md)]">
                <div className="flex h-full flex-col justify-between border border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] bg-[var(--color-ground)] p-[var(--space-lg)]">
                  <div>
                    <p className="font-[var(--font-body)] text-[0.6875rem] font-[600] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
                      Launch-day procedure
                    </p>
                    <p className="mt-[var(--space-sm)] font-[var(--font-body)] text-[0.9375rem] leading-[1.55] text-[var(--color-chalk)]">
                      Every launch runs the same sequenced runbook: a pre-sale
                      GO checklist, admin guardrails on what the panel will not
                      let you do, and a failure-and-recovery playbook.
                    </p>
                  </div>
                  <Link
                    href={runbookRef ?? "/operations"}
                    className="underline-draw mt-[var(--space-lg)] inline-flex w-fit items-center gap-[6px] text-[var(--color-chalk)] no-underline"
                  >
                    Read the runbook
                    <ArrowUpRight aria-hidden="true" size={14} strokeWidth={2} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            8. Footer nav within the collection (prev / next)
            ============================================================ */}
        <section className="px-[var(--space-margin)] pb-[var(--space-section)]">
          <div className="mx-auto w-full max-w-[var(--grid-max-width)]">
            <div
              className="h-[1px] w-full bg-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)]"
              aria-hidden="true"
            />
            <nav
              aria-label="Browse launches"
              className="mt-[var(--space-md)] grid grid-cols-1 gap-[var(--space-md)] sm:grid-cols-2"
            >
              {prev ? (
                <Link
                  href={`/launches/${prev.slug}`}
                  className="hover-lift-step group flex flex-col gap-[4px] border border-[color-mix(in_oklch,var(--color-chalk)_16%,transparent)] bg-[var(--color-ground)] p-[var(--space-md)] no-underline"
                >
                  <span className="inline-flex items-center gap-[6px] font-[var(--font-body)] text-[0.6875rem] font-[600] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
                    <ArrowLeft aria-hidden="true" size={13} strokeWidth={2} />
                    Earlier launch
                  </span>
                  <span className="font-[var(--font-display)] text-[1.125rem] font-[600] text-[var(--color-chalk)]">
                    {prev.projectName}
                  </span>
                </Link>
              ) : (
                <span aria-hidden="true" />
              )}
              {next ? (
                <Link
                  href={`/launches/${next.slug}`}
                  className="hover-lift-step group flex flex-col items-end gap-[4px] border border-[color-mix(in_oklch,var(--color-chalk)_16%,transparent)] bg-[var(--color-ground)] p-[var(--space-md)] text-right no-underline"
                >
                  <span className="inline-flex items-center gap-[6px] font-[var(--font-body)] text-[0.6875rem] font-[600] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
                    Later launch
                    <ArrowRight aria-hidden="true" size={13} strokeWidth={2} />
                  </span>
                  <span className="font-[var(--font-display)] text-[1.125rem] font-[600] text-[var(--color-chalk)]">
                    {next.projectName}
                  </span>
                </Link>
              ) : (
                <span aria-hidden="true" />
              )}
            </nav>
          </div>
        </section>
      </main>

      <Footer>
        <SiteFooter />
      </Footer>
    </>
  );
}

// ============================================================
// More local presentational helpers
// ============================================================

function TitleBlockField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-[6px]">
      <dt className="font-[var(--font-body)] text-[0.625rem] font-[600] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
        {label}
      </dt>
      <dd className="m-0">{children}</dd>
    </div>
  );
}

function OutcomeCell({
  label,
  value,
  sub,
  tone = "neutral",
  emphasis = false,
}: {
  label: string;
  value: string;
  sub?: string;
  tone?: "neutral" | "green";
  emphasis?: boolean;
}) {
  const valueColor = emphasis
    ? "var(--color-amber)"
    : tone === "green"
      ? "var(--color-draft-green)"
      : "var(--color-chalk)";
  return (
    <div className="flex flex-col gap-[6px] bg-[var(--color-ground)] p-[var(--space-md)]">
      <span className="font-[var(--font-body)] text-[0.625rem] font-[600] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
        {label}
      </span>
      <span
        className="font-mono text-[1.375rem] leading-[1.05] tabular-nums"
        style={{ color: valueColor }}
      >
        {value}
      </span>
      {sub && (
        <span className="font-[var(--font-body)] text-[0.75rem] text-[var(--color-pale-cyan)]">
          {sub}
        </span>
      )}
    </div>
  );
}
