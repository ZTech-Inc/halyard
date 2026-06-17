import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { NamedLaunchCredit } from "@/lib/data/types";
import { CHAIN_META } from "@/lib/launches/format";

/**
 * CreditLine: a person's one named-launch credit, rendered as a ruled artifact
 * line that links to that launch's detail log (/launches/[slug]).
 *
 * This is the page proving its own claims resolve to artifacts (Design
 * Principle 1). The link text stands alone and is meaningful out of context
 * ("See the <Launch> launch log"), per content-and-copy.md. The token symbol,
 * chain, and concrete outcome read as title-block furniture in the data face.
 */

interface CreditLineProps {
  credit: NamedLaunchCredit;
  /** Tighter type for the contractor tier. */
  compact?: boolean;
}

export function CreditLine({ credit, compact = false }: CreditLineProps) {
  const chainName = CHAIN_META[credit.chain].name;

  return (
    <div className="flex flex-col gap-[var(--space-sm)] border-t border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] pt-[var(--space-md)]">
      {/* Coordinate furniture: which launch, which token, which chain */}
      <div className="flex flex-wrap items-center gap-x-[var(--space-md)] gap-y-[var(--space-xs)]">
        <span className="font-[var(--font-body)] font-[600] text-[0.6875rem] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
          Launch credit
        </span>
        <span
          className="font-[var(--font-mono)] text-[0.75rem] tracking-[-0.01em] text-[var(--color-pale-cyan)]"
          style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
        >
          {credit.tokenSymbol} / {chainName}
        </span>
      </div>

      {/* The outcome: concrete, in-voice, checkable */}
      <p
        className={
          compact
            ? "font-[var(--font-body)] text-[0.8125rem] leading-[1.5] text-[var(--color-chalk)]"
            : "font-[var(--font-body)] text-[0.9375rem] leading-[1.55] text-[var(--color-chalk)]"
        }
      >
        {credit.outcome}
      </p>

      {/* The artifact link: stands alone, verb + object */}
      <Link
        href={`/launches/${credit.launchSlug}`}
        className="underline-draw inline-flex w-fit items-center gap-[var(--space-xs)] !px-0 !py-[var(--space-xs)] text-[var(--color-chalk)]"
      >
        See the {credit.launchName} launch log
        <ArrowUpRight className="h-[14px] w-[14px] flex-none" aria-hidden="true" />
      </Link>
    </div>
  );
}
