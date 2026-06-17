"use client";

import * as React from "react";
import Link from "next/link";
import { Loader2, Check } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { truncateAddress } from "@/lib/launch-detail";
import { DEMO_WALLET } from "@/lib/console/demo-sim";

/**
 * The wallet-connect modal: a centered, focus-trapped dialog (backdrop dim,
 * Escape and click-outside to close, full-screen sheet on mobile, all from the
 * Dialog primitive). The picker offers MetaMask and WalletConnect/Reown for EVM
 * and Phantom for Solana, presented as one connect surface.
 *
 * This is a sandbox: each connector resolves deterministically to the demo
 * wallet, but the interaction (pick, connect, connected) is real. Phantom shows
 * the honest redirect line (this demo launch runs on Base; the Solana parity
 * flow is on /launches), keeping one deterministic happy path.
 */

type Connector = "metamask" | "walletconnect" | "phantom";

interface ConnectorMeta {
  id: Connector;
  name: string;
  network: string;
  /** A small drawn glyph in the drafting language (no brand logos in the print). */
  glyph: React.ReactNode;
}

const CONNECTORS: ConnectorMeta[] = [
  {
    id: "metamask",
    name: "MetaMask",
    network: "EVM, this sale runs on Base",
    glyph: <FoxGlyph />,
  },
  {
    id: "walletconnect",
    name: "WalletConnect / Reown",
    network: "EVM, scan from a mobile wallet",
    glyph: <LinkGlyph />,
  },
  {
    id: "phantom",
    name: "Phantom",
    network: "Solana",
    glyph: <GhostGlyph />,
  },
];

interface WalletConnectModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Called when a demo connection resolves; the orchestrator marks connected. */
  onConnected: () => void;
}

type Phase =
  | { kind: "idle" }
  | { kind: "connecting"; connector: Connector }
  | { kind: "connected" }
  | { kind: "phantom-note" };

export function WalletConnectModal({
  open,
  onOpenChange,
  onConnected,
}: WalletConnectModalProps) {
  const [phase, setPhase] = React.useState<Phase>({ kind: "idle" });
  const timer = React.useRef<number | null>(null);

  // Clear any pending connect timer on unmount.
  React.useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  // Reset to idle on close (handled in the close event, not an effect) so a
  // reopen always starts clean.
  const handleOpenChange = (next: boolean) => {
    if (!next) {
      if (timer.current) window.clearTimeout(timer.current);
      setPhase({ kind: "idle" });
    }
    onOpenChange(next);
  };

  const pick = (connector: Connector) => {
    if (connector === "phantom") {
      setPhase({ kind: "phantom-note" });
      return;
    }
    setPhase({ kind: "connecting", connector });
    timer.current = window.setTimeout(() => {
      setPhase({ kind: "connected" });
      timer.current = window.setTimeout(() => {
        onConnected();
        handleOpenChange(false);
      }, 650);
    }, 900);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[440px]">
        <DialogHeader>
          <DialogTitle>Connect Wallet</DialogTitle>
          <DialogDescription>
            Pick a wallet to drive the sandbox. No real wallet is needed.
          </DialogDescription>
        </DialogHeader>

        {/* Demo-mode note: honest, not buried fine print */}
        <div className="mb-[16px] flex items-start gap-[8px] border border-[color-mix(in_oklch,var(--color-amber)_40%,transparent)] bg-[color-mix(in_oklch,var(--color-amber)_8%,transparent)] p-[10px]">
          <span
            className="mt-[1px] flex h-[7px] w-[7px] flex-none rounded-full bg-[var(--color-amber)]"
            aria-hidden="true"
          />
          <p className="font-[var(--font-body)] text-[0.8125rem] leading-[1.45] text-[var(--color-chalk)]">
            <span className="font-[600]">Using demo mode.</span> Every connector
            here resolves to a seeded demo wallet. Nothing signs a transaction or
            touches a chain.
          </p>
        </div>

        {/* Body switches by phase */}
        {phase.kind === "connecting" && (
          <ConnectingState
            name={
              CONNECTORS.find((c) => c.id === phase.connector)?.name ?? "wallet"
            }
          />
        )}

        {phase.kind === "connected" && <ConnectedState />}

        {phase.kind === "phantom-note" && (
          <PhantomNote onBack={() => setPhase({ kind: "idle" })} />
        )}

        {phase.kind === "idle" && (
          <ul className="flex flex-col gap-[8px]">
            {CONNECTORS.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => pick(c.id)}
                  className={cn(
                    "press-step flex w-full items-center gap-[12px] rounded-none p-[12px] text-left",
                    "border border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] bg-[var(--color-well)]",
                    "min-h-[56px]",
                    "transition-[background-color,border-color] duration-[var(--motion-duration-fast)] ease-[var(--motion-ease-out)]",
                    "hover:border-[color-mix(in_oklch,var(--color-chalk)_36%,transparent)] hover:bg-[var(--color-raised)]"
                  )}
                >
                  <span
                    className="flex h-[34px] w-[34px] flex-none items-center justify-center border border-[color-mix(in_oklch,var(--color-chalk)_20%,transparent)] bg-[var(--color-ground)] text-[var(--color-pale-cyan)]"
                    aria-hidden="true"
                  >
                    {c.glyph}
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="font-[var(--font-display)] text-[1rem] font-[500] text-[var(--color-chalk)]">
                      {c.name}
                    </span>
                    <span className="font-[var(--font-body)] text-[0.75rem] text-[var(--color-pale-cyan)]">
                      {c.network}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </DialogContent>
    </Dialog>
  );
}

function ConnectingState({ name }: { name: string }) {
  return (
    <div
      className="flex flex-col items-center gap-[12px] py-[20px] text-center"
      aria-live="polite"
    >
      <Loader2
        size={28}
        className="animate-spin text-[var(--color-amber)]"
        aria-hidden="true"
      />
      <p className="font-[var(--font-display)] text-[1.05rem] font-[500] text-[var(--color-chalk)]">
        Connecting to {name}
      </p>
      <p className="font-[var(--font-body)] text-[0.8125rem] text-[var(--color-pale-cyan)]">
        Approving the demo session. This is sandboxed; no signature is requested.
      </p>
    </div>
  );
}

function ConnectedState() {
  return (
    <div
      className="flex flex-col items-center gap-[10px] py-[20px] text-center"
      aria-live="polite"
    >
      <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[color-mix(in_oklch,var(--color-draft-green)_18%,transparent)] text-[var(--color-draft-green)]">
        <Check size={20} strokeWidth={2.5} aria-hidden="true" />
      </span>
      <p className="font-[var(--font-display)] text-[1.05rem] font-[500] text-[var(--color-draft-green)]">
        Demo wallet connected
      </p>
      <p className="font-[var(--font-mono)] text-[0.8125rem] tabular-nums text-[var(--color-chalk)]">
        {truncateAddress(DEMO_WALLET.address)} · {DEMO_WALLET.balanceEth} ETH
      </p>
    </div>
  );
}

function PhantomNote({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-col gap-[14px] py-[6px]">
      <p className="font-[var(--font-body)] text-[0.875rem] leading-[1.5] text-[var(--color-chalk)]">
        This demo launch runs on Base, so the buyer flow here uses an EVM wallet.
        Halyard ships the same launch on Solana with an Anchor/Rust parity build;
        the Solana parity flow is shown on the launches index.
      </p>
      <div className="flex flex-col gap-[8px] sm:flex-row">
        <button
          type="button"
          onClick={onBack}
          className="btn-secondary press-step justify-center"
        >
          Back to wallets
        </button>
        <Link
          href="/launches"
          className="btn-ghost press-step justify-center text-center no-underline"
        >
          See the Solana launches
        </Link>
      </div>
    </div>
  );
}

/* ---- Drawn glyphs (the print has no brand logos; these are drafting marks) -- */

function FoxGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d="M2 3l4 3 3-1 3 1 4-3-1.5 6L16 13l-3 2-4-1-4 1-3-2 1.5-4L2 3z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LinkGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d="M3 9a4 4 0 0 1 4-4h1M15 9a4 4 0 0 1-4 4h-1M6.5 9h5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GhostGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d="M3 14V8a6 6 0 0 1 12 0v6l-2-1.2L11 14l-2-1.2L7 14l-2-1.2L3 14z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <circle cx="7" cy="8" r="1" fill="currentColor" />
      <circle cx="11" cy="8" r="1" fill="currentColor" />
    </svg>
  );
}
