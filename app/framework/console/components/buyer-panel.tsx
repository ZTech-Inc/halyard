"use client";

import * as React from "react";
import { Wallet, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { fmtInt, fmtDate } from "@/lib/launch-detail";
import {
  DEMO_PRESALE,
  DEMO_VESTING,
  DEMO_WALLET,
  DEMO_ALLOCATION_TOKENS,
  DEMO_CLAIMABLE_TOKENS,
  DEMO_CLAIM_RECORD,
  DEMO_STAKE_RECORD,
  raisedAtStage,
  participantsAtStage,
  hasContributed,
  isContributionOpen,
  hasClaimed,
  hasStaked,
  stageStatus,
  primaryActionForStage,
  type DemoStage,
} from "@/lib/console/demo-sim";
import { Countdown } from "./countdown";
import { CapMeter } from "./cap-meter";
import { VestingCurve } from "./vesting-curve";
import { LiveLight, StatusLine, ErrorLine, WalletChip } from "./console-bits";

/**
 * The buyer panel: the dense operator working area, on the cyanotype ground (it
 * does not invert). Launch status header, wallet area, countdown / live light,
 * cap meter, contribution input, token allocation, vesting curve, and the one
 * primary action that changes per stage.
 *
 * Presentational: the orchestrator owns the state machine and passes the stage,
 * connection flags, and callbacks. This component renders honest states only.
 */

export interface BuyerPanelProps {
  stage: DemoStage;
  connected: boolean;
  wrongNetwork: boolean;
  tokenName: string;
  tokenSymbol: string;
  saleOpenIso: string;
  countdownInitialMs: number;
  /** Refs for the Phase 4.5 motion layer. */
  capMeterRef?: React.Ref<HTMLDivElement>;
  liveLightRef?: React.Ref<HTMLSpanElement>;
  vestingPathRef?: React.Ref<SVGPathElement>;
  // Actions
  onConnect: () => void;
  onResolveNetwork: () => void;
  onContribute: () => void;
  onClaim: () => void;
  onStake: () => void;
}

export function BuyerPanel(props: BuyerPanelProps) {
  const {
    stage,
    connected,
    wrongNetwork,
    tokenName,
    tokenSymbol,
    saleOpenIso,
    countdownInitialMs,
    capMeterRef,
    liveLightRef,
    vestingPathRef,
    onConnect,
    onResolveNetwork,
    onContribute,
    onClaim,
    onStake,
  } = props;

  const status = stageStatus(stage);
  const isLive = stage === "live" || stage === "soft-cap";
  const raised = raisedAtStage(stage);
  const participants = participantsAtStage(stage);
  const showCountdown = stage === "pre-sale";
  const showContribution = isContributionOpen(stage);
  const showVesting =
    stage === "cliff-pending" ||
    stage === "claim-open" ||
    stage === "claimed" ||
    stage === "staked";
  const todayPct =
    stage === "claim-open" || stage === "claimed" || stage === "staked"
      ? DEMO_VESTING.tgeUnlockPct
      : null;

  return (
    <section
      aria-label="Buyer flow console"
      className="flex flex-col rounded-none border border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] bg-[var(--color-ground)]"
    >
      {/* Panel title block */}
      <header className="flex items-center justify-between gap-[12px] border-b border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] bg-[color-mix(in_oklch,var(--color-chalk)_4%,transparent)] px-[16px] py-[12px]">
        <div className="flex items-center gap-[10px]">
          <LiveLight live={isLive} liveLightRef={liveLightRef} />
          <h2 className="font-[var(--font-display)] text-[1.125rem] font-[600] text-[var(--color-chalk)]">
            Launch Status
          </h2>
        </div>
        <span className="font-[var(--font-mono)] text-[0.6875rem] tabular-nums text-[var(--color-pale-cyan)]">
          {tokenSymbol}
        </span>
      </header>

      <div className="flex flex-col gap-[18px] p-[16px]">
        {/* Status line (honest, in-voice, glyph + word) */}
        <StatusLine status={status} />

        {/* Wrong-network banner (signal-red + glyph + words, never red alone) */}
        {connected && wrongNetwork && (
          <div className="flex flex-col gap-[8px] border border-[color-mix(in_oklch,var(--color-signal-red)_45%,transparent)] bg-[color-mix(in_oklch,var(--color-signal-red)_8%,transparent)] p-[12px]">
            <p className="flex items-start gap-[8px] font-[var(--font-body)] text-[0.875rem] leading-[1.45] text-[var(--color-signal-red)]">
              <AlertTriangle
                size={15}
                strokeWidth={2.25}
                aria-hidden="true"
                className="mt-[2px] flex-none"
              />
              <span>
                <span className="font-[600]">Wrong network.</span> You are on
                Ethereum; this sale runs on Base. Switch and the cap meter picks
                up where it left off.
              </span>
            </p>
            <button
              type="button"
              onClick={onResolveNetwork}
              className="btn-secondary press-step self-start"
            >
              Switch network
            </button>
          </div>
        )}

        {/* Wallet area */}
        <WalletArea
          connected={connected}
          onConnect={onConnect}
        />

        {/* Countdown (pre-sale) or live indicator */}
        {showCountdown ? (
          <div className="flex flex-col gap-[8px] border-t border-[color-mix(in_oklch,var(--color-chalk)_12%,transparent)] pt-[14px]">
            <span className="font-[var(--font-body)] text-[0.6875rem] font-[600] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
              Sale opens in
            </span>
            <Countdown
              targetIso={saleOpenIso}
              initialRemainingMs={countdownInitialMs}
            />
          </div>
        ) : null}

        {/* Cap meter (from live onward) */}
        {stage !== "pre-sale" && (
          <div className="border-t border-[color-mix(in_oklch,var(--color-chalk)_12%,transparent)] pt-[14px]">
            <CapMeter
              raised={raised}
              softCap={DEMO_PRESALE.softCap}
              hardCap={DEMO_PRESALE.hardCap}
              participants={participants}
              asset={DEMO_PRESALE.acceptedAsset}
              capMeterRef={capMeterRef}
            />
          </div>
        )}

        {/* Contribution input (live / soft-cap) */}
        {showContribution && connected && !wrongNetwork && (
          <ContributionInput
            asset={DEMO_PRESALE.acceptedAsset}
            tokenSymbol={tokenSymbol}
            price={DEMO_PRESALE.price}
            remaining={DEMO_PRESALE.hardCap - raised}
            perWalletMax={DEMO_PRESALE.perWalletMax}
            onContribute={onContribute}
          />
        )}

        {/* Token allocation */}
        {connected && hasContributed(stage) && (
          <Allocation
            stage={stage}
            tokenSymbol={tokenSymbol}
          />
        )}

        {/* Vesting curve (post-sale cliff/claim onward) */}
        {showVesting && (
          <div className="border-t border-[color-mix(in_oklch,var(--color-chalk)_12%,transparent)] pt-[14px]">
            <VestingCurve
              vesting={DEMO_VESTING}
              tokenSymbol={tokenSymbol}
              todayPercent={todayPct}
              vestingPathRef={vestingPathRef}
            />
          </div>
        )}

        {/* Primary action */}
        <PrimaryAction
          stage={stage}
          connected={connected}
          wrongNetwork={wrongNetwork}
          onConnect={onConnect}
          onClaim={onClaim}
          onStake={onStake}
        />

        {/* Honest sandbox footnote inside the panel */}
        <p className="font-[var(--font-body)] text-[0.75rem] leading-[1.45] text-[color-mix(in_oklch,var(--color-pale-cyan)_85%,transparent)]">
          {tokenName} is a sandbox rehearsal on Base Sepolia. Balances and
          amounts are seeded; nothing here signs a transaction or moves funds.
        </p>
      </div>
    </section>
  );
}

/* ---- Wallet area ---------------------------------------------------------- */

function WalletArea({
  connected,
  onConnect,
}: {
  connected: boolean;
  onConnect: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-[12px] rounded-none border border-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)] bg-[var(--color-well)] p-[12px]">
      {connected ? (
        <WalletChip
          address={DEMO_WALLET.address}
          balanceLabel={`${DEMO_WALLET.balanceEth} ETH · ${fmtInt(DEMO_WALLET.balanceUsdc)} USDC`}
        />
      ) : (
        <>
          <div className="flex items-center gap-[10px]">
            <span
              className="flex h-[8px] w-[8px] flex-none rounded-full bg-[color-mix(in_oklch,var(--color-pale-cyan)_45%,transparent)]"
              aria-hidden="true"
            />
            <div className="flex flex-col">
              <span className="font-[var(--font-display)] text-[0.9375rem] font-[500] text-[var(--color-chalk)]">
                Not connected
              </span>
              <span className="font-[var(--font-body)] text-[0.75rem] text-[var(--color-pale-cyan)]">
                Connect a demo wallet to drive the sale
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onConnect}
            className="btn-secondary press-step flex-none gap-[8px]"
          >
            <Wallet size={15} strokeWidth={2} aria-hidden="true" />
            Connect
          </button>
        </>
      )}
    </div>
  );
}

/* ---- Contribution input --------------------------------------------------- */

function ContributionInput({
  asset,
  tokenSymbol,
  price,
  remaining,
  perWalletMax,
  onContribute,
}: {
  asset: string;
  tokenSymbol: string;
  price: number;
  remaining: number;
  perWalletMax: number;
  onContribute: () => void;
}) {
  const [value, setValue] = React.useState("2000");
  const [error, setError] = React.useState<string | null>(null);

  const parsed = Number(value);
  const tokens =
    Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed / price) : 0;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setError(`We could not read that amount. Enter a number of ${asset}, for example 2000.`);
      return;
    }
    if (parsed > perWalletMax) {
      setError(
        `That is above the per-wallet maximum of ${fmtInt(perWalletMax)} ${asset}. Try a smaller amount.`
      );
      return;
    }
    if (parsed > remaining) {
      setError(
        `That contribution would exceed the remaining cap of ${fmtInt(remaining)} ${asset}. Try a smaller amount.`
      );
      return;
    }
    setError(null);
    onContribute();
  };

  return (
    <form
      onSubmit={submit}
      className="flex flex-col gap-[8px] border-t border-[color-mix(in_oklch,var(--color-chalk)_12%,transparent)] pt-[14px]"
      noValidate
    >
      <label
        htmlFor="contribution-amount"
        className="font-[var(--font-body)] text-[0.6875rem] font-[600] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]"
      >
        Contribution amount
      </label>
      <div className="flex flex-col gap-[8px] sm:flex-row">
        <div className="relative flex-1">
          <input
            id="contribution-amount"
            inputMode="decimal"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              if (error) setError(null);
            }}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "contribution-error" : "contribution-hint"}
            className={cn(
              "field-arm w-full font-[var(--font-mono)] tabular-nums",
              "pr-[60px]",
              error && "field-error"
            )}
          />
          <span
            className="pointer-events-none absolute right-[12px] top-1/2 -translate-y-1/2 font-[var(--font-mono)] text-[0.8125rem] text-[var(--color-pale-cyan)]"
            aria-hidden="true"
          >
            {asset}
          </span>
        </div>
        <button type="submit" className="btn-amber press-step flex-none justify-center">
          Contribute {asset}
        </button>
      </div>
      {error ? (
        <span id="contribution-error">
          <ErrorLine message={error} />
        </span>
      ) : (
        <p
          id="contribution-hint"
          className="font-[var(--font-mono)] text-[0.75rem] tabular-nums text-[var(--color-pale-cyan)]"
        >
          ≈ {fmtInt(tokens)} {tokenSymbol} at {price} {asset} each
        </p>
      )}
    </form>
  );
}

/* ---- Token allocation ----------------------------------------------------- */

function Allocation({
  stage,
  tokenSymbol,
}: {
  stage: DemoStage;
  tokenSymbol: string;
}) {
  const claimed = hasClaimed(stage);
  const staked = hasStaked(stage);

  return (
    <div className="flex flex-col gap-[8px] border-t border-[color-mix(in_oklch,var(--color-chalk)_12%,transparent)] pt-[14px]">
      <span className="font-[var(--font-body)] text-[0.6875rem] font-[600] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
        Your allocation
      </span>
      <dl className="grid grid-cols-2 gap-x-[16px] gap-y-[8px]">
        <AllocCell
          label="Total allocation"
          value={`${fmtInt(DEMO_ALLOCATION_TOKENS)} ${tokenSymbol}`}
        />
        <AllocCell
          label={claimed ? "Claimed" : "Claimable at cliff"}
          value={`${fmtInt(DEMO_CLAIMABLE_TOKENS)} ${tokenSymbol}`}
          tone={claimed ? "green" : undefined}
        />
        {claimed && (
          <AllocCell
            label="Claimed on"
            value={fmtDate(DEMO_CLAIM_RECORD.at)}
            mono
          />
        )}
        {staked && (
          <AllocCell
            label="Staked"
            value={`${fmtInt(DEMO_STAKE_RECORD.amount)} ${tokenSymbol} · ${DEMO_STAKE_RECORD.lockDays}d @ ${DEMO_STAKE_RECORD.apr}%`}
            tone="green"
          />
        )}
      </dl>
    </div>
  );
}

function AllocCell({
  label,
  value,
  tone,
  mono = true,
}: {
  label: string;
  value: string;
  tone?: "green";
  mono?: boolean;
}) {
  return (
    <div className="flex flex-col gap-[2px]">
      <dt className="font-[var(--font-body)] text-[0.6875rem] text-[var(--color-pale-cyan)]">
        {label}
      </dt>
      <dd
        className={cn(
          "text-[0.9375rem]",
          mono ? "font-[var(--font-mono)] tabular-nums" : "font-[var(--font-body)] font-[500]",
          tone === "green" ? "text-[var(--color-draft-green)]" : "text-[var(--color-chalk)]"
        )}
      >
        {value}
      </dd>
    </div>
  );
}

/* ---- Primary action (the one button that changes per stage) ---------------- */

function PrimaryAction({
  stage,
  connected,
  wrongNetwork,
  onConnect,
  onClaim,
  onStake,
}: {
  stage: DemoStage;
  connected: boolean;
  wrongNetwork: boolean;
  onConnect: () => void;
  onClaim: () => void;
  onStake: () => void;
}) {
  // Disconnected: the action is always "Connect demo wallet".
  if (!connected) {
    return (
      <button
        type="button"
        onClick={onConnect}
        data-motion="primary-action"
        className="btn-amber press-step w-full justify-center"
      >
        Connect demo wallet
      </button>
    );
  }

  const action = primaryActionForStage(stage);

  // While the sale is open, the contribution form carries the contribute action;
  // show a quieter helper here rather than a duplicate amber button.
  if (action.kind === "contribute") {
    return (
      <p className="font-[var(--font-body)] text-[0.8125rem] leading-[1.45] text-[var(--color-pale-cyan)]">
        Enter an amount above and contribute. Each contribution seats the cap
        meter forward.
      </p>
    );
  }

  const handler =
    action.kind === "claim"
      ? onClaim
      : action.kind === "stake"
        ? onStake
        : undefined;

  const wrong = wrongNetwork && action.enabled;

  return (
    <button
      type="button"
      onClick={action.enabled && !wrong ? handler : undefined}
      disabled={!action.enabled || wrong}
      data-motion={
        action.kind === "claim"
          ? "claim-action"
          : action.kind === "stake"
            ? "stake-action"
            : "primary-action"
      }
      className="btn-amber press-step w-full justify-center"
    >
      {wrong ? "Switch network to continue" : action.label}
    </button>
  );
}
