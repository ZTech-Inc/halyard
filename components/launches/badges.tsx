import * as React from "react";
import { cn } from "@/lib/utils";
import type { Chain, LaunchStatus, TierId } from "@/lib/data/types";
import {
  CHAIN_META,
  STATUS_META,
  TIER_SHORT,
  type StatusTone,
} from "@/lib/launches/format";

/**
 * Inline badges for the manifest rows. Square (0px), hairline-ruled, never
 * pill-rounded. Chain badges carry the chain mark plus name (never color-alone).
 * The status badge pairs its state color with a glyph and a word
 * (color-blind safe). Amber appears only on live statuses (claim-open,
 * presale-live), per the One Signal Rule.
 */

// ------------------------------------------------------------
// Chain badge
// ------------------------------------------------------------

export function ChainBadge({ chain }: { chain: Chain }) {
  const meta = CHAIN_META[chain];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-[6px] whitespace-nowrap",
        "border border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)]",
        "rounded-none bg-[var(--color-well)]",
        "px-[6px] py-[3px]"
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "font-[var(--font-mono)] text-[0.625rem] leading-none",
          "tracking-[0.04em] text-[var(--color-pale-cyan)]",
          "border-r border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)]",
          "pr-[6px]"
        )}
      >
        {meta.mark}
      </span>
      <span
        className={cn(
          "font-[var(--font-body)] text-[0.6875rem] leading-none",
          "text-[var(--color-chalk)]"
        )}
      >
        {meta.name}
      </span>
    </span>
  );
}

export function ChainBadgeRow({
  chains,
  className,
}: {
  chains: Chain[];
  className?: string;
}) {
  return (
    <span className={cn("inline-flex flex-wrap items-center gap-[6px]", className)}>
      {chains.map((c) => (
        <ChainBadge key={c} chain={c} />
      ))}
    </span>
  );
}

// ------------------------------------------------------------
// Status badge (glyph + word, color paired with shape)
// ------------------------------------------------------------

const toneText: Record<StatusTone, string> = {
  amber: "text-[var(--color-amber)]",
  green: "text-[var(--color-draft-green)]",
  red: "text-[var(--color-signal-red)]",
  neutral: "text-[var(--color-pale-cyan)]",
};

const toneDot: Record<StatusTone, string> = {
  amber: "bg-[var(--color-amber)]",
  green: "bg-[var(--color-draft-green)]",
  red: "bg-[var(--color-signal-red)]",
  neutral: "bg-[var(--color-pale-cyan)]",
};

/**
 * A small glyph that differs by tone so the status never relies on color alone:
 * a filled ring for live (amber), a check for completed (green), a paused bar
 * for paused (red), an open ring for vesting (neutral).
 */
function StatusGlyph({ tone }: { tone: StatusTone }) {
  if (tone === "green") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 12 12"
        className={cn("h-[10px] w-[10px] flex-none", toneText.green)}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M2.5 6.2 5 8.6 9.5 3.5" strokeLinecap="square" />
      </svg>
    );
  }
  if (tone === "red") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 12 12"
        className={cn("h-[10px] w-[10px] flex-none", toneText.red)}
        fill="currentColor"
      >
        <rect x="3" y="2.5" width="2" height="7" />
        <rect x="7" y="2.5" width="2" height="7" />
      </svg>
    );
  }
  if (tone === "amber") {
    // Filled dot inside a ring: a live signal.
    return (
      <span
        aria-hidden="true"
        className="relative inline-flex h-[10px] w-[10px] flex-none items-center justify-center"
      >
        <span
          className={cn(
            "absolute inset-0 rounded-full border",
            "border-[var(--color-amber)]"
          )}
        />
        <span className={cn("h-[4px] w-[4px] rounded-full", toneDot.amber)} />
      </span>
    );
  }
  // neutral: an open ring (in progress)
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block h-[9px] w-[9px] flex-none rounded-full border-[1.6px]",
        "border-[var(--color-pale-cyan)]"
      )}
    />
  );
}

export function StatusBadge({
  status,
  className,
}: {
  status: LaunchStatus;
  className?: string;
}) {
  const meta = STATUS_META[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-[6px] whitespace-nowrap",
        "font-[var(--font-body)] text-[0.75rem] font-[600] uppercase tracking-[0.08em]",
        toneText[meta.tone],
        className
      )}
    >
      <StatusGlyph tone={meta.tone} />
      {meta.label}
    </span>
  );
}

// ------------------------------------------------------------
// Tier badge
// ------------------------------------------------------------

export function TierBadge({
  tier,
  className,
}: {
  tier: TierId;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap",
        "border border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)]",
        "rounded-none bg-[var(--color-ground)]",
        "px-[8px] py-[3px]",
        "font-[var(--font-body)] text-[0.6875rem] font-[600] uppercase tracking-[0.08em]",
        "text-[var(--color-pale-cyan)]",
        className
      )}
    >
      {TIER_SHORT[tier]}
    </span>
  );
}

// ------------------------------------------------------------
// Testnet tag (honest "this was a rehearsal, not a mainnet raise")
// ------------------------------------------------------------

export function TestnetTag({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap",
        "border border-dashed border-[color-mix(in_oklch,var(--color-pale-cyan)_40%,transparent)]",
        "rounded-none",
        "px-[5px] py-[2px]",
        "font-[var(--font-mono)] text-[0.5625rem] uppercase tracking-[0.06em]",
        "text-[var(--color-pale-cyan)]",
        className
      )}
      title="A testnet rehearsal we ran as a portfolio demo, not a mainnet raise."
    >
      testnet
    </span>
  );
}
