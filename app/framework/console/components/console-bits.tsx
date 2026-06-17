"use client";

import * as React from "react";
import { Check, Circle, Lock, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { truncateAddress } from "@/lib/launch-detail";
import type { StageStatus } from "@/lib/console/demo-sim";

/**
 * Small shared console pieces: the live amber light, the status line (state
 * color always paired with a glyph and a word), and the demo-wallet chip with
 * copy. Kept together so the orchestrator and the buyer panel share one source.
 */

/**
 * The amber "live" light. A small bounded element so its warm halo (the one
 * permitted soft glow) has a small paint area. The craft pass styles the off and
 * on states with a CSS transition; Phase 4.5 applies the halo class at the
 * Pre-sale -> Live beat.
 *
 *   data-motion="live-light" data-live="true|false", ref=liveLightRef
 */
interface LiveLightProps {
  live: boolean;
  liveLightRef?: React.Ref<HTMLSpanElement>;
  className?: string;
}

export function LiveLight({ live, liveLightRef, className }: LiveLightProps) {
  return (
    <span
      ref={liveLightRef}
      data-motion="live-light"
      data-live={live ? "true" : "false"}
      aria-hidden="true"
      className={cn(
        "inline-block h-[12px] w-[12px] flex-none rounded-full",
        "transition-[background-color,box-shadow] duration-[var(--motion-duration-base)] ease-[var(--motion-ease-out)]",
        live
          ? "bg-[var(--color-amber)] shadow-[var(--motion-halo-amber)]"
          : "bg-[color-mix(in_oklch,var(--color-pale-cyan)_30%,transparent)] shadow-none",
        className
      )}
    />
  );
}

/** Maps a status tone to its glyph + color role. Never color-alone. */
function toneVisual(tone: StageStatus["tone"]) {
  switch (tone) {
    case "live":
      return {
        color: "var(--color-amber)",
        Icon: Circle,
        fill: true,
      };
    case "confirmed":
      return { color: "var(--color-draft-green)", Icon: Check, fill: false };
    case "closed":
      return { color: "var(--color-pale-cyan)", Icon: Lock, fill: false };
    case "idle":
    default:
      return { color: "var(--color-pale-cyan)", Icon: Circle, fill: false };
  }
}

interface StatusLineProps {
  status: StageStatus;
  className?: string;
}

/** The in-voice status line: glyph + bold line + supporting detail. */
export function StatusLine({ status, className }: StatusLineProps) {
  const { color, Icon, fill } = toneVisual(status.tone);
  return (
    <div className={cn("flex items-start gap-[10px]", className)}>
      <span
        aria-hidden="true"
        className="mt-[2px] flex h-[18px] w-[18px] flex-none items-center justify-center"
        style={{ color }}
      >
        <Icon size={14} strokeWidth={2.25} fill={fill ? color : "none"} />
      </span>
      <div className="flex flex-col gap-[2px]">
        <p
          className="font-[var(--font-display)] text-[1.05rem] font-[500] leading-[1.15]"
          style={{ color }}
        >
          {status.line}
        </p>
        {status.detail && (
          <p className="font-[var(--font-body)] text-[0.875rem] leading-[1.45] text-[var(--color-pale-cyan)]">
            {status.detail}
          </p>
        )}
      </div>
    </div>
  );
}

/** A small inline error line (what + why + fix), signal-red + glyph + words. */
export function ErrorLine({ message }: { message: string }) {
  return (
    <p
      role="alert"
      className="flex items-start gap-[8px] font-[var(--font-body)] text-[0.8125rem] leading-[1.45] text-[var(--color-signal-red)]"
    >
      <AlertTriangle
        size={14}
        strokeWidth={2.25}
        aria-hidden="true"
        className="mt-[2px] flex-none"
      />
      <span>{message}</span>
    </p>
  );
}

/**
 * The demo-wallet chip: a monospace address that truncates-with-copy, the demo
 * balance, and a copy control with a green-check success state.
 */
interface WalletChipProps {
  address: string;
  balanceLabel: string;
}

export function WalletChip({ address, balanceLabel }: WalletChipProps) {
  const [copied, setCopied] = React.useState(false);

  const onCopy = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard can be unavailable in some sandboxed contexts; fail quietly.
      setCopied(false);
    }
  }, [address]);

  return (
    <div className="flex items-center gap-[10px]">
      <span
        className="flex h-[8px] w-[8px] flex-none rounded-full bg-[var(--color-draft-green)]"
        aria-hidden="true"
      />
      <div className="flex min-w-0 flex-col">
        <span
          className="font-[var(--font-mono)] text-[0.8125rem] tabular-nums text-[var(--color-chalk)]"
          title={address}
        >
          {truncateAddress(address)}
        </span>
        <span className="font-[var(--font-mono)] text-[0.6875rem] tabular-nums text-[var(--color-pale-cyan)]">
          {balanceLabel}
        </span>
      </div>
      <button
        type="button"
        onClick={onCopy}
        aria-label={copied ? "Demo wallet address copied" : "Copy demo wallet address"}
        className={cn("copy-affordance", copied && "copy-affordance-copied")}
      >
        {copied ? (
          <Check size={15} strokeWidth={2.25} aria-hidden="true" />
        ) : (
          <CopyGlyph />
        )}
      </button>
    </div>
  );
}

/** A small ruled copy glyph (two overlapped squares) in the drafting language. */
function CopyGlyph() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="5.5" y="5.5" width="8" height="8" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M10.5 5.5V3.5a1 1 0 0 0-1-1H3.5a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}
