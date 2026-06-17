import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * TitleBlock: the ruled region header that makes each operations section read
 * as a controlled engineering document, not a marketing page (briefs/
 * operations.md Section 5; Design Direction reference 3, "an engineering
 * drawing's title block and revision table").
 *
 * It carries a coordinate index (e.g. OPS-01), the region title in the Saira
 * display face, a one-line summary, and a ruled meta-row (revised date + owner)
 * set in the dense mono/label register. A heavy chalk rule sits along the top
 * as the title-block's header bar.
 *
 * Server component: pure presentation, no client state.
 */

interface TitleBlockProps {
  /** Coordinate index, e.g. "OPS-01". Set in mono. */
  index: string;
  /** The region heading, in the display face. */
  title: string;
  /** One-line framing of the region. */
  summary: string;
  /** The id the section-index TOC scrolls to and scroll-spies on. */
  id?: string;
  /** Revision date, ISO 8601; rendered as a readable date. */
  revisedAt?: string;
  /** Document/section owner. */
  owner?: string;
  /** Heading level for the title (defaults to h2). */
  as?: "h1" | "h2";
  className?: string;
}

function formatRevised(iso: string): string {
  // Deterministic, locale-stable formatting so server and client agree.
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  return `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export function TitleBlock({
  index,
  title,
  summary,
  id,
  revisedAt,
  owner,
  as = "h2",
  className,
}: TitleBlockProps) {
  const Heading = as;
  return (
    <div id={id} className={cn("scroll-mt-[80px]", className)}>
      {/* Heavy top rule: the title-block header bar */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-[var(--color-chalk)]"
      />
      <div className="flex flex-col gap-[var(--space-sm)] pt-[var(--space-sm)]">
        {/* Meta-row: coordinate index left, revision + owner right */}
        <div className="flex flex-wrap items-baseline justify-between gap-x-[var(--space-md)] gap-y-[var(--space-xs)]">
          <span
            className="font-[var(--font-mono)] text-[0.6875rem] tabular-nums tracking-[0.04em] text-[var(--color-pale-cyan)]"
            style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
          >
            {index}
          </span>
          {(revisedAt || owner) && (
            <span className="flex flex-wrap items-baseline gap-x-[var(--space-md)] gap-y-[2px]">
              {revisedAt && (
                <span className="font-[var(--font-body)] text-[0.625rem] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
                  Revised{" "}
                  <span
                    className="font-[var(--font-mono)] normal-case tracking-[0] text-[var(--color-pale-cyan)]"
                    style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
                  >
                    {formatRevised(revisedAt)}
                  </span>
                </span>
              )}
              {owner && (
                <span className="font-[var(--font-body)] text-[0.625rem] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
                  Owner {owner}
                </span>
              )}
            </span>
          )}
        </div>

        <Heading
          className={cn(
            "font-[var(--font-display)] font-[600] tracking-[var(--tracking-headline)] text-[var(--color-chalk)]",
            as === "h1"
              ? "text-[var(--text-display)] leading-[var(--leading-display)] tracking-[var(--tracking-display)]"
              : "text-[var(--text-headline)] leading-[var(--leading-headline)]"
          )}
        >
          {title}
        </Heading>

        <p className="max-w-[68ch] font-[var(--font-body)] text-[var(--text-body)] leading-[1.6] text-[var(--color-pale-cyan)]">
          {summary}
        </p>
      </div>
    </div>
  );
}
