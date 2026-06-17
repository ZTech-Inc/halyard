import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Container: max-width container with responsive horizontal padding.
 *
 * Halyard blueprint grid:
 *   - Max width: --grid-max-width (1440px)
 *   - Horizontal padding: --space-margin (clamp(20px, 5vw, 72px))
 *   - Centered via auto margins
 *   - Internally structured as a CSS grid when grid prop is true
 *     (12 columns, --grid-gutter gap, blueprint-precise)
 *   - 0px radius, no shadow
 */

interface ContainerProps extends React.ComponentProps<"div"> {
  /** Enable the 12-column CSS grid interior (drafting grid) */
  grid?: boolean;
  /** Remove horizontal padding (flush to viewport edge) */
  flush?: boolean;
}

function Container({
  className,
  grid = false,
  flush = false,
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "w-full mx-auto",
        "max-w-[var(--grid-max-width)]",
        !flush && "px-[var(--space-margin)]",
        grid && [
          "grid",
          "grid-cols-4 sm:grid-cols-8 lg:grid-cols-12",
          "gap-[var(--grid-gutter)]",
        ],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export { Container };
export type { ContainerProps };
