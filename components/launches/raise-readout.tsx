import * as React from "react";
import { cn } from "@/lib/utils";
import { formatUsdCompact, raisePct } from "@/lib/launches/format";

/**
 * The raise readout: result against target, in tabular Martian Mono.
 * Honest about the soft-cap-only case (result below target) by showing the
 * percentage; amber is NOT spent here (a raise figure is proof, not a live
 * signal), so the over/under reads in chalk and pale-cyan only.
 */
export function RaiseReadout({
  result,
  target,
  align = "start",
  className,
}: {
  result: number;
  target: number;
  align?: "start" | "end";
  className?: string;
}) {
  const pct = raisePct(result, target);
  return (
    <span
      className={cn(
        "inline-flex flex-col gap-[1px]",
        align === "end" ? "items-end text-right" : "items-start text-left",
        className
      )}
    >
      <span className="font-[var(--font-mono)] text-[0.8125rem] leading-[1.2] text-[var(--color-chalk)] [font-feature-settings:'tnum'_1]">
        {formatUsdCompact(result)}
      </span>
      <span className="font-[var(--font-mono)] text-[0.6875rem] leading-[1.2] text-[var(--color-pale-cyan)] [font-feature-settings:'tnum'_1]">
        {pct}% of {formatUsdCompact(target)}
      </span>
    </span>
  );
}
