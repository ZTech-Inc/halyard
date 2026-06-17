import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * PriceRange: a tabular Martian Mono price figure for a tier or add-on.
 *
 * Halyard rules:
 *   - On-chain / pricing figures are mono + tabular (the Data-Only Mono Rule
 *     extends to all the site's load-bearing numbers per DESIGN.md typography).
 *   - Every range is shown as a real range ("$400 to $800"), never a single
 *     teaser price and never "from". Honesty of the ranges is the brand
 *     (briefs/tiers.md content requirements).
 *   - No em dash: the span uses the word "to", not a dash.
 */

function formatUSD(n: number): string {
  return `$${n.toLocaleString("en-US")}`;
}

interface PriceRangeProps {
  min: number;
  max: number;
  className?: string;
  /** Visual scale: "tier" for the big column figure, "addon" for the strip. */
  scale?: "tier" | "addon";
}

function PriceRange({ min, max, className, scale = "tier" }: PriceRangeProps) {
  const label = `${formatUSD(min)} to ${formatUSD(max)}`;
  return (
    <span
      className={cn(
        "font-(--font-mono) text-(color:--color-chalk) tabular-nums whitespace-nowrap",
        scale === "tier"
          ? "text-[1.0625rem] tracking-[-0.01em]"
          : "text-[0.875rem] tracking-[-0.01em]",
        className
      )}
      aria-label={`${formatUSD(min)} to ${formatUSD(max)}`}
    >
      {label}
    </span>
  );
}

export { PriceRange, formatUSD };
