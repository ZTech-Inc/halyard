import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Section: semantic wrapper with consistent vertical padding.
 *
 * Halyard blueprint conventions:
 *   - Fluid clamp() vertical padding from --space-section
 *   - Optional eyebrow/label text in pale-cyan Archivo uppercase
 *   - Optional chalk hairline rule above (the drawing's dimension line)
 *   - 0px radius, no shadow (structural element)
 *   - Horizontal padding from --space-margin (clamp, scales with viewport)
 */

interface SectionProps extends React.ComponentProps<"section"> {
  /** Uppercase label / coordinate eyebrow above the section heading */
  label?: string;
  /** Draw a chalk hairline rule above the section */
  ruled?: boolean;
  /** Use the dense register (--space-data gap) instead of generous */
  dense?: boolean;
}

function Section({
  className,
  label,
  ruled = false,
  dense = false,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "relative w-full",
        dense
          ? "py-[var(--space-lg)] px-[var(--space-margin)]"
          : "py-[var(--space-section)] px-[var(--space-margin)]",
        ruled &&
          "border-t border-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)]",
        className
      )}
      {...props}
    >
      {label && (
        <p
          className={cn(
            "font-[var(--font-body)] font-[600] text-[0.75rem] uppercase",
            "tracking-[0.12em] text-[var(--color-pale-cyan)]",
            "mb-[var(--space-sm)]"
          )}
          aria-label={label}
        >
          {label}
        </p>
      )}
      {children}
    </section>
  );
}

export { Section };
export type { SectionProps };
