"use client";

import * as React from "react";
import { ChevronRight, RotateCcw } from "lucide-react";
import {
  STAGE_META,
  nextStage,
  type DemoStage,
} from "@/lib/console/demo-sim";
import { StatusSpine } from "./status-spine";
import { BuyerPanel } from "./buyer-panel";
import { AdminPanel } from "./admin-panel";
import { WalletConnectModal } from "./wallet-connect-modal";
import { NetworkSwitchModal } from "./network-switch-modal";

/**
 * The launch console orchestrator. A client state machine that drives one demo
 * launch through its full lifecycle, deterministic and sandboxed.
 *
 * State:
 *   - stage: the DemoStage lifecycle position (the buyer drives it forward).
 *   - connection: disconnected / connecting (modal) / connected, plus a
 *     wrong-network flag that the visitor can trigger and resolve.
 *   - modal flags for the wallet picker and the network switch.
 *
 * Advancement:
 *   - pre-sale .. cliff-pending advance by the labeled sim time-advance control
 *     (a discrete stepper, one mechanical beat per advance) and, during the open
 *     sale, by contributing.
 *   - claim-open advances by the Claim action; claimed by the Stake action.
 *   - Reset returns the machine to pre-sale.
 *
 * Structural markup contract (spawn spec + motion-plan):
 *   - outer:  data-motion="console-lifecycle" (alias console-root), ref=containerRef
 *   - spine:  data-motion="status-spine", ref=spineRef
 *   - cap fill, live light, vesting path: refs threaded into the buyer panel.
 */

interface LaunchConsoleProps {
  tokenName: string;
  tokenSymbol: string;
  saleOpenIso: string;
  /** Server-computed remaining ms to sale open, so the first paint matches. */
  countdownInitialMs: number;
}

type Connection = "disconnected" | "connected";

export function LaunchConsole({
  tokenName,
  tokenSymbol,
  saleOpenIso,
  countdownInitialMs,
}: LaunchConsoleProps) {
  const [stage, setStage] = React.useState<DemoStage>("pre-sale");
  const [connection, setConnection] = React.useState<Connection>("disconnected");
  const [wrongNetwork, setWrongNetwork] = React.useState(false);
  const [walletOpen, setWalletOpen] = React.useState(false);
  const [networkOpen, setNetworkOpen] = React.useState(false);
  const [showAdmin, setShowAdmin] = React.useState(true);

  // Motion refs (Phase 4.5 resolves these exact ones).
  const containerRef = React.useRef<HTMLElement | null>(null);
  const spineRef = React.useRef<HTMLOListElement | null>(null);
  const capMeterRef = React.useRef<HTMLDivElement | null>(null);
  const liveLightRef = React.useRef<HTMLSpanElement | null>(null);
  const vestingPathRef = React.useRef<SVGPathElement | null>(null);

  const connected = connection === "connected";
  const advanceLabel = STAGE_META[stage].advanceLabel;

  // --- Actions -------------------------------------------------------------

  const requireConnection = React.useCallback(() => {
    setWalletOpen(true);
  }, []);

  const onConnected = React.useCallback(() => {
    setConnection("connected");
  }, []);

  const advance = React.useCallback(() => {
    setStage((s) => nextStage(s) ?? s);
  }, []);

  const onContribute = React.useCallback(() => {
    if (!connected) {
      setWalletOpen(true);
      return;
    }
    if (wrongNetwork) {
      setNetworkOpen(true);
      return;
    }
    // A contribution seats the cap meter forward: live -> soft-cap -> hard-cap.
    setStage((s) => {
      if (s === "live") return "soft-cap";
      if (s === "soft-cap") return "hard-cap";
      return s;
    });
  }, [connected, wrongNetwork]);

  const onClaim = React.useCallback(() => {
    if (!connected) {
      setWalletOpen(true);
      return;
    }
    setStage((s) => (s === "claim-open" ? "claimed" : s));
  }, [connected]);

  const onStake = React.useCallback(() => {
    if (!connected) {
      setWalletOpen(true);
      return;
    }
    setStage((s) => (s === "claimed" ? "staked" : s));
  }, [connected]);

  const onReset = React.useCallback(() => {
    setStage("pre-sale");
    setWrongNetwork(false);
  }, []);

  const onResolveNetwork = React.useCallback(() => {
    setNetworkOpen(true);
  }, []);

  return (
    <section
      ref={containerRef}
      data-motion="console-lifecycle"
      data-motion-alias="console-root"
      aria-label="Sandboxed launch console"
      className="flex flex-col gap-[var(--space-lg)]"
    >
      {/* Sandbox title block: identity + honest label + wallet + reset */}
      <header className="flex flex-col gap-[14px] rounded-none border border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] bg-[var(--color-ground-alt)] p-[16px] md:p-[20px]">
        <div className="flex flex-col gap-[12px] md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col gap-[6px]">
            <div className="flex items-center gap-[10px]">
              <h2 className="font-[var(--font-display)] text-[clamp(1.5rem,3vw,2rem)] font-[600] leading-[1.05] text-[var(--color-chalk)]">
                {tokenName}
              </h2>
              <span className="flex items-center border border-[color-mix(in_oklch,var(--color-chalk)_24%,transparent)] px-[8px] py-[2px] font-[var(--font-mono)] text-[0.75rem] tabular-nums text-[var(--color-pale-cyan)]">
                {tokenSymbol}
              </span>
            </div>
            {/* Honest sandbox annotation, set as a coordinate label, not buried */}
            <p className="flex flex-wrap items-center gap-x-[8px] gap-y-[2px] font-[var(--font-body)] text-[0.6875rem] font-[600] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
              <span className="flex h-[6px] w-[6px] rounded-full bg-[color-mix(in_oklch,var(--color-amber)_70%,transparent)]" aria-hidden="true" />
              Sandbox · Demo wallet · No real chain
            </p>
          </div>

          {/* Reset control (and a Connect entry when disconnected) */}
          <div className="flex flex-wrap items-center gap-[8px]">
            {!connected && (
              <button
                type="button"
                onClick={requireConnection}
                className="btn-secondary press-step"
              >
                Connect demo wallet
              </button>
            )}
            <button
              type="button"
              onClick={onReset}
              data-motion="reset-sim"
              className="btn-ghost press-step gap-[6px]"
            >
              <RotateCcw size={14} strokeWidth={2} aria-hidden="true" />
              Reset simulation
            </button>
          </div>
        </div>

        {/* The lifecycle spine */}
        <div className="border-t border-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)] pt-[14px]">
          <StatusSpine current={stage} spineRef={spineRef} />
        </div>

        {/* Sim time-advance control (one discrete mechanical beat per advance) */}
        <div className="flex flex-col gap-[8px] border-t border-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)] pt-[14px] sm:flex-row sm:items-center sm:justify-between">
          <p className="font-[var(--font-body)] text-[0.8125rem] leading-[1.45] text-[var(--color-pale-cyan)]">
            Drive the clock forward. Each step advances the launch one beat, the
            way it would tick on schedule during a real sale.
          </p>
          {advanceLabel ? (
            <button
              type="button"
              onClick={advance}
              data-motion="sim-advance"
              className="btn-secondary press-step flex-none gap-[8px] self-start sm:self-auto"
            >
              {advanceLabel}
              <ChevronRight size={15} strokeWidth={2} aria-hidden="true" />
            </button>
          ) : (
            <span className="font-[var(--font-mono)] text-[0.75rem] uppercase tracking-[0.1em] text-[color-mix(in_oklch,var(--color-pale-cyan)_70%,transparent)]">
              {stage === "claim-open"
                ? "Use Claim tokens to continue"
                : stage === "claimed"
                  ? "Use Stake tokens to continue"
                  : "Lifecycle complete · Reset to run again"}
            </span>
          )}
        </div>
      </header>

      {/* The two panels: buyer (blue) + admin (plan-paper) */}
      <div className="grid grid-cols-1 gap-[var(--space-lg)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start">
        <BuyerPanel
          stage={stage}
          connected={connected}
          wrongNetwork={wrongNetwork}
          tokenName={tokenName}
          tokenSymbol={tokenSymbol}
          saleOpenIso={saleOpenIso}
          countdownInitialMs={countdownInitialMs}
          capMeterRef={capMeterRef}
          liveLightRef={liveLightRef}
          vestingPathRef={vestingPathRef}
          onConnect={requireConnection}
          onResolveNetwork={onResolveNetwork}
          onContribute={onContribute}
          onClaim={onClaim}
          onStake={onStake}
        />

        <div className="flex flex-col gap-[10px]">
          {/* Admin toggle: marks the deliberate blue -> paper flip */}
          <div className="flex items-center justify-between gap-[12px]">
            <span className="font-[var(--font-body)] text-[0.6875rem] font-[600] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
              Operator preview
            </span>
            <button
              type="button"
              onClick={() => setShowAdmin((v) => !v)}
              aria-expanded={showAdmin}
              className="btn-ghost press-step"
            >
              {showAdmin ? "Hide plan" : "Show plan"}
            </button>
          </div>
          {showAdmin && (
            <AdminPanel
              stage={stage}
              tokenName={tokenName}
              tokenSymbol={tokenSymbol}
            />
          )}
        </div>
      </div>

      {/* Optional wrong-network demo trigger (honest sandbox control) */}
      {connected && !wrongNetwork && (
        <p className="font-[var(--font-body)] text-[0.75rem] leading-[1.45] text-[color-mix(in_oklch,var(--color-pale-cyan)_80%,transparent)]">
          Want to see the wrong-network guardrail?{" "}
          <button
            type="button"
            onClick={() => setWrongNetwork(true)}
            className="underline-draw inline px-0 normal-case tracking-normal text-[var(--color-pale-cyan)]"
            style={{ fontSize: "0.75rem", fontWeight: 400, letterSpacing: 0 }}
          >
            Simulate connecting on Ethereum
          </button>
          .
        </p>
      )}

      {/* Modals */}
      <WalletConnectModal
        open={walletOpen}
        onOpenChange={setWalletOpen}
        onConnected={onConnected}
      />
      <NetworkSwitchModal
        open={networkOpen}
        onOpenChange={setNetworkOpen}
        onSwitched={() => setWrongNetwork(false)}
      />
    </section>
  );
}
