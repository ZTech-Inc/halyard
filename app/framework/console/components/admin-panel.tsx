"use client";

import * as React from "react";
import { Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  fmtDateTime,
  fmtDate,
  fmtUsdFull,
  fmtInt,
} from "@/lib/launch-detail";
import {
  DEMO_PRESALE,
  DEMO_VESTING,
  DEMO_STAKING,
  STAGE_META,
  type DemoStage,
} from "@/lib/console/demo-sim";

/**
 * The read-only admin-panel preview, the one functional inversion on the site:
 * it flips to plan-paper (warm near-white, Prussian/chalk-blue linework) to mark
 * "now you are seeing the operator's printed plan, before it goes to the
 * blueprint press." It is NOT a generic white SaaS dashboard.
 *
 * Every control is read-only: it shows what the operator configures (presale
 * params, vesting schedule, claim window, pause) and a clearly-labeled preview
 * affordance, but it does not mutate a backend. Controls are visibly,
 * genuinely inert (muted, lower-contrast, cursor: not-allowed), never a
 * washed-out amber that still looks clickable.
 *
 * Wrapped in .theme-paper so all --color-* tokens resolve to the paper palette
 * with re-checked contrast.
 */

interface AdminPanelProps {
  /** The current buyer-flow stage, so the phase readout matches the console. */
  stage: DemoStage;
  tokenName: string;
  tokenSymbol: string;
}

export function AdminPanel({ stage, tokenName, tokenSymbol }: AdminPanelProps) {
  // Map the buyer stage to the operator's phase wording.
  const claimOpen =
    stage === "claim-open" || stage === "claimed" || stage === "staked";
  const saleClosed =
    stage === "hard-cap" ||
    stage === "closed" ||
    stage === "cliff-pending" ||
    claimOpen;

  return (
    <section
      data-theme="paper"
      className={cn(
        "theme-paper",
        "flex flex-col rounded-none border border-[color-mix(in_oklch,var(--color-pale-cyan)_55%,transparent)]",
        "bg-[var(--color-ground)] text-[var(--color-chalk)]"
      )}
      aria-label="Operator admin panel preview, read only"
    >
      {/* Title block */}
      <header className="flex flex-col gap-[6px] border-b border-[color-mix(in_oklch,var(--color-pale-cyan)_45%,transparent)] bg-[color-mix(in_oklch,var(--color-pale-cyan)_8%,transparent)] p-[16px]">
        <div className="flex items-center justify-between gap-[12px]">
          <h3 className="font-[var(--font-display)] text-[1.125rem] font-[600] text-[var(--color-chalk)]">
            Admin Panel Preview
          </h3>
          <span className="flex items-center gap-[5px] border border-[color-mix(in_oklch,var(--color-pale-cyan)_50%,transparent)] px-[8px] py-[3px] font-[var(--font-body)] text-[0.625rem] font-[600] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
            <Lock size={11} strokeWidth={2.25} aria-hidden="true" />
            Read only
          </span>
        </div>
        <p className="font-[var(--font-body)] text-[0.8125rem] leading-[1.45] text-[var(--color-pale-cyan)]">
          The operator surface Renske runs, shown as the printed plan. This is a
          preview of the panel, not wired to a backend here.
        </p>
      </header>

      <div className="flex flex-col gap-[18px] p-[16px]">
        {/* Presale configuration */}
        <AdminGroup title="Presale configuration" coord="CFG-01">
          <FieldRow label="Token" value={`${tokenName} (${tokenSymbol})`} />
          <FieldRow
            label="Sale opens"
            value={fmtDateTime(DEMO_PRESALE.openAt)}
            mono
          />
          <FieldRow
            label="Sale closes"
            value={fmtDateTime(DEMO_PRESALE.closeAt)}
            mono
          />
          <FieldRow
            label="Soft cap"
            value={`${fmtUsdFull(DEMO_PRESALE.softCap)} ${DEMO_PRESALE.acceptedAsset}`}
            mono
          />
          <FieldRow
            label="Hard cap"
            value={`${fmtUsdFull(DEMO_PRESALE.hardCap)} ${DEMO_PRESALE.acceptedAsset}`}
            mono
          />
          <FieldRow
            label="Token price"
            value={`${DEMO_PRESALE.price} ${DEMO_PRESALE.acceptedAsset} / ${tokenSymbol}`}
            mono
          />
          <FieldRow
            label="Per wallet"
            value={`${fmtInt(DEMO_PRESALE.perWalletMin)} – ${fmtInt(DEMO_PRESALE.perWalletMax)} ${DEMO_PRESALE.acceptedAsset}`}
            mono
          />
        </AdminGroup>

        {/* Vesting schedule */}
        <AdminGroup title="Vesting schedule" coord="CFG-02">
          <FieldRow
            label="TGE unlock"
            value={`${DEMO_VESTING.tgeUnlockPct}%`}
            mono
          />
          <FieldRow
            label="Cliff"
            value={`${DEMO_VESTING.cliffMonths} months`}
            mono
          />
          <FieldRow
            label="Linear release"
            value={`${DEMO_VESTING.linearMonths} months`}
            mono
          />
          <FieldRow
            label="Claim opens"
            value={DEMO_VESTING.cliffEndDate ? fmtDate(DEMO_VESTING.cliffEndDate) : "At TGE"}
            mono
          />
          <FieldRow
            label="Fully vested"
            value={fmtDate(DEMO_VESTING.fullVestDate)}
            mono
          />
        </AdminGroup>

        {/* Staking terms */}
        <AdminGroup title="Staking terms" coord="CFG-03">
          <FieldRow
            label="Lock periods"
            value={DEMO_STAKING.lockPeriods.map((d) => `${d}d`).join(" / ")}
            mono
          />
          <FieldRow
            label="APR range"
            value={`${DEMO_STAKING.aprLow}% – ${DEMO_STAKING.aprHigh}%`}
            mono
          />
          <FieldRow label="Reward token" value={DEMO_STAKING.rewardToken} mono />
        </AdminGroup>

        {/* Phase override controls (grayed, read-only) */}
        <AdminGroup title="Phase controls" coord="CFG-04">
          <p className="mb-[4px] font-[var(--font-body)] text-[0.75rem] leading-[1.4] text-[var(--color-pale-cyan)]">
            Current phase: <PhaseTag label={STAGE_META[stage].label} />
          </p>
          <ReadOnlyToggle
            label="Sale open"
            on={!saleClosed && stage !== "pre-sale"}
          />
          <ReadOnlyToggle label="Open claim window" on={claimOpen} />
          <ReadOnlyToggle label="Pause sale" on={false} accent />
          <p className="mt-[4px] font-[var(--font-body)] text-[0.75rem] leading-[1.45] text-[var(--color-pale-cyan)]">
            In the live panel these advance the launch. Here they show the
            operator&rsquo;s controls without driving the sandbox.
          </p>
        </AdminGroup>
      </div>
    </section>
  );
}

function AdminGroup({
  title,
  coord,
  children,
}: {
  title: string;
  coord: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-[6px]">
      <div className="flex items-baseline justify-between gap-[8px] border-b border-[color-mix(in_oklch,var(--color-pale-cyan)_30%,transparent)] pb-[4px]">
        <h4 className="font-[var(--font-body)] text-[0.6875rem] font-[600] uppercase tracking-[0.12em] text-[var(--color-chalk)]">
          {title}
        </h4>
        <span className="font-[var(--font-mono)] text-[0.625rem] tabular-nums text-[var(--color-pale-cyan)]">
          {coord}
        </span>
      </div>
      <dl className="flex flex-col">{children}</dl>
    </div>
  );
}

function FieldRow({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-[12px] border-b border-[color-mix(in_oklch,var(--color-pale-cyan)_16%,transparent)] py-[5px] last:border-b-0">
      <dt className="font-[var(--font-body)] text-[0.8125rem] text-[var(--color-pale-cyan)]">
        {label}
      </dt>
      <dd
        className={cn(
          "text-right text-[0.8125rem] text-[var(--color-chalk)]",
          mono ? "font-[var(--font-mono)] tabular-nums" : "font-[var(--font-body)] font-[500]"
        )}
      >
        {value}
      </dd>
    </div>
  );
}

/** A visibly-disabled toggle: the operator's control, shown inert. */
function ReadOnlyToggle({
  label,
  on,
  accent = false,
}: {
  label: string;
  on: boolean;
  accent?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-[12px] py-[5px]">
      <span className="font-[var(--font-body)] text-[0.8125rem] text-[var(--color-pale-cyan)]">
        {label}
      </span>
      <span
        role="switch"
        aria-checked={on}
        aria-disabled="true"
        title="Read-only preview"
        className={cn(
          "relative flex h-[20px] w-[36px] flex-none items-center rounded-none border opacity-60",
          "cursor-not-allowed",
          on
            ? accent
              ? "border-[var(--color-signal-red)] bg-[color-mix(in_oklch,var(--color-signal-red)_22%,transparent)]"
              : "border-[var(--color-chalk)] bg-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)]"
            : "border-[color-mix(in_oklch,var(--color-pale-cyan)_45%,transparent)] bg-[color-mix(in_oklch,var(--color-pale-cyan)_8%,transparent)]"
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "absolute top-[2px] h-[14px] w-[14px] rounded-none transition-transform",
            on
              ? accent
                ? "left-[2px] translate-x-[16px] bg-[var(--color-signal-red)]"
                : "left-[2px] translate-x-[16px] bg-[var(--color-chalk)]"
              : "left-[2px] translate-x-0 bg-[color-mix(in_oklch,var(--color-pale-cyan)_60%,transparent)]"
          )}
        />
      </span>
    </div>
  );
}

function PhaseTag({ label }: { label: string }) {
  return (
    <span className="ml-[2px] inline-flex items-center border border-[color-mix(in_oklch,var(--color-pale-cyan)_45%,transparent)] bg-[color-mix(in_oklch,var(--color-pale-cyan)_8%,transparent)] px-[6px] py-[1px] font-[var(--font-mono)] text-[0.6875rem] font-[450] text-[var(--color-chalk)]">
      {label}
    </span>
  );
}
