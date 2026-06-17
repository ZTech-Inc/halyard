import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * The manifest loading state: a ruled skeleton of the table, hairline-divided
 * rows with chalk-dim placeholder blocks at the real column rhythm. No spinner,
 * no shimmer gradient (the reduced-motion floor in globals.css would neutralize
 * a shimmer anyway, and the brand reads as "the drawing is still being inked,"
 * not "loading"). Structure is visible immediately.
 */

function Block({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "block h-[12px] rounded-none",
        "bg-[color-mix(in_oklch,var(--color-chalk)_10%,transparent)]",
        className
      )}
    />
  );
}

export function ManifestSkeleton() {
  const rows = Array.from({ length: 8 });
  return (
    <div
      className="flex flex-col gap-[var(--space-lg)]"
      role="status"
      aria-label="Loading the launch manifest"
    >
      {/* Filter rail placeholder */}
      <div className="flex flex-wrap gap-[var(--space-md)] border-b border-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)] pb-[var(--space-md)]">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-[var(--space-sm)]">
            <Block className="h-[10px] w-[48px]" />
            <div className="flex gap-[var(--space-sm)]">
              <Block className="h-[32px] w-[72px]" />
              <Block className="h-[32px] w-[64px]" />
              <Block className="h-[32px] w-[80px]" />
            </div>
          </div>
        ))}
      </div>

      {/* Table skeleton (wide/mid) */}
      <div className="hidden md:block">
        <div className="border-b border-[color-mix(in_oklch,var(--color-chalk)_30%,transparent)] py-[var(--space-sm)]">
          <Block className="h-[10px] w-[120px]" />
        </div>
        {rows.map((_, i) => (
          <div
            key={i}
            className="grid grid-cols-[2fr_1.4fr_1fr_0.8fr] items-center gap-[var(--space-md)] border-b border-[color-mix(in_oklch,var(--color-chalk)_12%,transparent)] py-[var(--space-data)]"
          >
            <div className="flex flex-col gap-[6px]">
              <Block className="w-[60%]" />
              <Block className="h-[9px] w-[30%]" />
            </div>
            <Block className="h-[20px] w-[72px]" />
            <Block className="w-[64px]" />
            <Block className="h-[10px] w-[80px] justify-self-end" />
          </div>
        ))}
      </div>

      {/* Stacked skeleton (narrow) */}
      <div className="flex flex-col border-t border-[color-mix(in_oklch,var(--color-chalk)_30%,transparent)] md:hidden">
        {rows.slice(0, 5).map((_, i) => (
          <div
            key={i}
            className="flex flex-col gap-[var(--space-sm)] border-b border-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)] px-[var(--space-sm)] py-[var(--space-md)]"
          >
            <Block className="h-[16px] w-[60%]" />
            <Block className="h-[10px] w-[24%]" />
            <Block className="mt-[var(--space-sm)] h-[14px] w-[40%]" />
          </div>
        ))}
      </div>

      <span className="sr-only">Loading the launch manifest</span>
    </div>
  );
}
