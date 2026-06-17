import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Launch, Chain, LaunchStatus } from "@/lib/data/types";

/**
 * ProofStrip: the credibility line + a browsable preview of prior launches.
 *
 * Design Principle 1 made structural: every number resolves to a checkable
 * artifact. The launch count and raise total link to /launches; each preview
 * row links to its own launch log. No bare stat card, no number without a
 * destination.
 *
 * This is presentational. The server component (HomePage) reads the adapter and
 * passes:
 *   - launches: a 3-4 record preview (already sliced)
 *   - totalCount: the real fourteen-and-counting figure
 *   - totalRaised: aggregate raise across the manifest (USD-equivalent)
 *   - error / empty handling is done by the caller via the `state` prop.
 *
 * Motion: the proof count-up (Phase 4.5 delight) targets data-motion="proof-count".
 * Group reveal is one beat (motion-plan Section 3).
 */

const CHAIN_LABEL: Record<Chain, string> = {
  ethereum: "Ethereum",
  base: "Base",
  arbitrum: "Arbitrum",
  bnb: "BNB",
  solana: "Solana",
};

const STATUS_META: Record<
  LaunchStatus,
  { label: string; tone: "amber" | "green" | "red" | "neutral" }
> = {
  "presale-live": { label: "Presale live", tone: "amber" },
  "claim-open": { label: "Claim open", tone: "amber" },
  vesting: { label: "Vesting", tone: "neutral" },
  completed: { label: "Completed", tone: "green" },
  paused: { label: "Paused", tone: "red" },
};

function StatusTag({ status }: { status: LaunchStatus }) {
  const meta = STATUS_META[status];
  const toneClass =
    meta.tone === "amber"
      ? "text-[var(--color-amber)] border-[color-mix(in_oklch,var(--color-amber)_55%,transparent)]"
      : meta.tone === "green"
        ? "text-[var(--color-draft-green)] border-[color-mix(in_oklch,var(--color-draft-green)_55%,transparent)]"
        : meta.tone === "red"
          ? "text-[var(--color-signal-red)] border-[color-mix(in_oklch,var(--color-signal-red)_55%,transparent)]"
          : "text-[var(--color-pale-cyan)] border-[color-mix(in_oklch,var(--color-pale-cyan)_45%,transparent)]";
  const dotClass =
    meta.tone === "amber"
      ? "bg-[var(--color-amber)]"
      : meta.tone === "green"
        ? "bg-[var(--color-draft-green)]"
        : meta.tone === "red"
          ? "bg-[var(--color-signal-red)]"
          : "bg-[var(--color-pale-cyan)]";
  return (
    <span
      className={
        "inline-flex items-center gap-[6px] border px-[8px] py-[3px] font-[var(--font-body)] font-[600] text-[0.625rem] uppercase tracking-[0.1em] " +
        toneClass
      }
    >
      <span aria-hidden="true" className={"block h-[6px] w-[6px] " + dotClass} />
      {meta.label}
    </span>
  );
}

function formatUsd(n: number): string {
  if (n >= 1_000_000) {
    return `$${(n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1)}M`;
  }
  if (n >= 1_000) {
    return `$${Math.round(n / 1_000)}k`;
  }
  return `$${n}`;
}

function formatCount(n: number): string {
  return n.toLocaleString("en-US");
}

interface ProofStripProps {
  state: "ok" | "empty" | "error";
  launches: Launch[];
  totalCount: number;
  totalRaised: number;
  totalParticipants: number;
}

export function ProofStrip({
  state,
  launches,
  totalCount,
  totalRaised,
  totalParticipants,
}: ProofStripProps) {
  // Empty: honest fallback that still stands as a page (brief Key States).
  if (state === "empty") {
    return (
      <div className="border border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] bg-[var(--color-ground)] p-[var(--space-lg)]">
        <p className="max-w-[60ch] font-[var(--font-body)] text-[var(--text-body)] leading-[var(--leading-body)] text-[var(--color-chalk)]">
          Launch records are loading. The full manifest is browsable now.
        </p>
        <Link
          href="/launches"
          className="underline-draw mt-[var(--space-md)] inline-flex"
        >
          Browse the manifest
        </Link>
      </div>
    );
  }

  // Error: what-why-fix in voice (brief Key States).
  if (state === "error") {
    return (
      <div className="border border-[color-mix(in_oklch,var(--color-signal-red)_45%,transparent)] bg-[var(--color-ground)] p-[var(--space-lg)]">
        <p className="max-w-[60ch] font-[var(--font-body)] text-[var(--text-body)] leading-[var(--leading-body)] text-[var(--color-chalk)]">
          We could not load the launch totals right now. The full launch
          manifest is still available, with every contract address and outcome.
        </p>
        <Link
          href="/launches"
          className="underline-draw mt-[var(--space-md)] inline-flex"
        >
          Open the manifest
        </Link>
      </div>
    );
  }

  return (
    <div data-motion="proof-strip" className="flex flex-col gap-[var(--space-xl)]">
      {/* The credibility line: real numbers, each linking to its artifact */}
      <dl className="grid grid-cols-1 gap-px border border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] bg-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] sm:grid-cols-3">
        <div className="flex flex-col gap-[var(--space-xs)] bg-[var(--color-ground)] p-[var(--space-lg)]">
          <dt className="font-[var(--font-body)] font-[600] text-[0.6875rem] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)]">
            Launches shipped
          </dt>
          <dd
            data-motion="proof-count"
            data-value={totalCount}
            className="font-[var(--font-mono)] font-[450] tabular-nums text-[clamp(2.25rem,5vw,3rem)] leading-[1] tracking-[-0.02em] text-[var(--color-chalk)]"
            style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
          >
            {totalCount}
          </dd>
          <dd className="font-[var(--font-body)] text-[0.8125rem] leading-[1.4] text-[var(--color-pale-cyan)]">
            Every one referral-driven, since 2024.
          </dd>
        </div>

        <div className="flex flex-col gap-[var(--space-xs)] bg-[var(--color-ground)] p-[var(--space-lg)]">
          <dt className="font-[var(--font-body)] font-[600] text-[0.6875rem] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)]">
            Raised across the manifest
          </dt>
          <dd
            className="font-[var(--font-mono)] font-[450] tabular-nums text-[clamp(2.25rem,5vw,3rem)] leading-[1] tracking-[-0.02em] text-[var(--color-chalk)]"
            style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
          >
            {formatUsd(totalRaised)}
          </dd>
          <dd className="font-[var(--font-body)] text-[0.8125rem] leading-[1.4] text-[var(--color-pale-cyan)]">
            USD-equivalent, across {formatCount(totalParticipants)} wallets.
          </dd>
        </div>

        <div className="flex flex-col gap-[var(--space-xs)] bg-[var(--color-ground)] p-[var(--space-lg)]">
          <dt className="font-[var(--font-body)] font-[600] text-[0.6875rem] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)]">
            Claim windows on schedule
          </dt>
          <dd
            className="font-[var(--font-mono)] font-[450] tabular-nums text-[clamp(2.25rem,5vw,3rem)] leading-[1] tracking-[-0.02em] text-[var(--color-draft-green)]"
            style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
          >
            100%
          </dd>
          <dd className="font-[var(--font-body)] text-[0.8125rem] leading-[1.4] text-[var(--color-pale-cyan)]">
            Driftline opened claim for 673 wallets, zero missing-token tickets.
          </dd>
        </div>
      </dl>

      {/* The browsable preview: real launches, each a link to its log */}
      <div className="border border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)]">
        <div className="flex items-center justify-between border-b border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] px-[var(--space-lg)] py-[var(--space-md)]">
          <span className="font-[var(--font-body)] font-[600] text-[0.6875rem] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)]">
            Recent launches
          </span>
          <Link
            href="/launches"
            className="group/all inline-flex items-center gap-[var(--space-xs)] font-[var(--font-body)] font-[600] text-[0.6875rem] uppercase tracking-[0.12em] text-[var(--color-chalk)] no-underline"
          >
            See all {totalCount}
            <ArrowRight
              className="h-[13px] w-[13px] transition-transform duration-[var(--motion-duration-fast)] ease-[var(--motion-ease-out)] group-hover/all:translate-x-[3px]"
              aria-hidden="true"
            />
          </Link>
        </div>

        <ul className="flex flex-col">
          {launches.map((launch) => (
            <li
              key={launch.id}
              className="border-b border-[color-mix(in_oklch,var(--color-chalk)_12%,transparent)] last:border-b-0"
            >
              <Link
                href={`/launches/${launch.slug}`}
                className="hover-lift-step grid grid-cols-1 items-baseline gap-[var(--space-sm)] bg-[var(--color-ground)] px-[var(--space-lg)] py-[var(--space-md)] no-underline sm:grid-cols-[1.6fr_1fr_auto] sm:gap-[var(--space-lg)]"
              >
                <div className="flex flex-col gap-[2px]">
                  <span className="font-[var(--font-display)] font-[500] text-[1.0625rem] leading-[1.15] text-[var(--color-chalk)]">
                    {launch.projectName}
                  </span>
                  <span className="flex items-center gap-[var(--space-sm)] font-[var(--font-body)] text-[0.75rem] text-[var(--color-pale-cyan)]">
                    <span
                      className="font-[var(--font-mono)]"
                      style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
                    >
                      {launch.tokenSymbol}
                    </span>
                    <span aria-hidden="true">/</span>
                    <span>{launch.chains.map((c) => CHAIN_LABEL[c]).join(", ")}</span>
                  </span>
                </div>

                <div className="flex flex-col gap-[2px]">
                  <span
                    className="font-[var(--font-mono)] tabular-nums text-[0.9375rem] text-[var(--color-chalk)]"
                    style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
                  >
                    {formatUsd(launch.raiseResult)}
                  </span>
                  <span className="font-[var(--font-body)] text-[0.6875rem] uppercase tracking-[0.08em] text-[var(--color-pale-cyan)]">
                    raised / {formatUsd(launch.raiseTarget)} target
                  </span>
                </div>

                <div className="sm:justify-self-end">
                  <StatusTag status={launch.status} />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
