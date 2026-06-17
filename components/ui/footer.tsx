import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Footer: shell component (Phase 4 craft fills the content).
 *
 * Halyard blueprint conventions:
 *   - Deep-well bg (--color-well-deep): the deepest panel on the page
 *   - Chalk hairline rule on top (the drawing's bottom edge)
 *   - Basic grid structure (3 columns on wide, stacked on narrow)
 *   - Saira wordmark in the first column
 *   - No shadow (No-Shadow Rule), no radius
 *   - Generous padding (--space-section vertical)
 *
 * This is a shell. Phase 4 craft fills: link groups, CTA, legal, socials.
 * data-motion hooks in place for Phase 4.5.
 */

type FooterProps = React.ComponentProps<"footer">;

function Footer({ className, children, ...props }: FooterProps) {
  return (
    <footer
      aria-label="Site footer"
      className={cn(
        // Deep well: the footer is the deepest panel
        "w-full bg-(--color-well-deep)",
        "border-t border-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)]",
        "px-(--space-margin) py-(--space-section)",
        className
      )}
      data-motion="footer"
      {...props}
    >
      {/* Grid: wordmark column + content region. The content region (children)
          is filled by the page-level SiteFooter; the shell owns the ground,
          rule, wordmark, and the bottom legal line. */}
      <div
        className={cn(
          "w-full mx-auto max-w-(--grid-max-width)",
          "grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]",
          "gap-(--space-xl)"
        )}
      >
        {/* Wordmark + title-block coordinate furniture */}
        <div className="flex flex-col gap-(--space-md)">
          <span
            className={cn(
              "font-(--font-display) font-[600] text-[1.125rem]",
              "tracking-[0.04em] text-(--color-chalk)"
            )}
          >
            HALYARD
          </span>
          <span
            className={cn(
              "font-(--font-body) font-[600] text-[0.6875rem] uppercase",
              "tracking-[0.12em] text-(--color-pale-cyan)"
            )}
          >
            Aphelion Labs / Lisbon
          </span>
        </div>

        {/* Content region: standfirst, nav links, CTA (page fills via children) */}
        <div className="flex flex-col gap-(--space-lg)">{children}</div>
      </div>

      {/* Bottom hairline + legal line (Phase 4 fills) */}
      <div
        className={cn(
          "w-full mx-auto max-w-(--grid-max-width)",
          "mt-(--space-xl) pt-(--space-lg)",
          "border-t border-[color-mix(in_oklch,var(--color-chalk)_12%,transparent)]",
          "flex flex-col sm:flex-row sm:justify-between sm:items-center gap-(--space-sm)"
        )}
      >
        <p
          className={cn(
            "font-(--font-body) font-[600] text-[0.75rem] uppercase",
            "tracking-[0.12em] text-(--color-pale-cyan)"
          )}
        >
          Halyard by Aphelion Labs
        </p>
        <p
          className={cn(
            "font-(--font-mono) text-[0.75rem] text-(--color-pale-cyan)"
          )}
          style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
        >
          {new Date().getFullYear()} / All demos sandboxed
        </p>
      </div>
    </footer>
  );
}

export { Footer };
export type { FooterProps };

