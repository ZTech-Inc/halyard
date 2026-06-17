import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Card: restyled to DESIGN.md tokens (Halyard / Aphelion Labs).
 *
 * Blueprint aesthetic:
 *   - Ground Raised bg (--color-raised)
 *   - Chalk-white 1px hairline border at low alpha
 *   - 0px radius (drafting-sharp; structure is knife-edged)
 *   - No drop-shadow (The No-Shadow Rule: depth is value + hairline, never blur)
 *   - Dense padding (12px data, 16px default)
 *
 * Hover: border brightens toward full chalk (hover-lift-step style).
 * No floating, no glassmorphism, no glow.
 */

function Card({
  className,
  dense = false,
  ...props
}: React.ComponentProps<"div"> & { dense?: boolean }) {
  return (
    <div
      data-slot="card"
      className={cn(
        // Blueprint card: raised bg, chalk hairline, square, no shadow
        "group/card flex flex-col overflow-hidden",
        "bg-[var(--color-raised)]",
        "border border-[color-mix(in_oklch,var(--color-chalk)_16%,transparent)]",
        "rounded-none",
        dense ? "gap-[12px] p-[12px]" : "gap-[16px] p-[16px]",
        // Hover: hairline brightens (hover-lift-step philosophy, no shadow)
        "transition-[border-color] duration-[var(--motion-duration-fast)] ease-[var(--motion-ease-out)]",
        "hover:border-[color-mix(in_oklch,var(--color-chalk)_36%,transparent)]",
        className
      )}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        // Title-block header strip: chalk hairline rule at bottom
        "flex flex-col gap-[8px]",
        "border-b border-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)]",
        "pb-[8px]",
        className
      )}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        // Saira display for card titles (title weight)
        "font-[var(--font-display)] font-[500] text-[var(--text-title)]",
        "leading-[var(--leading-title)] tracking-[var(--tracking-headline)]",
        "text-[var(--color-chalk)]",
        className
      )}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn(
        "font-[var(--font-body)] text-[0.875rem] text-[var(--color-pale-cyan)]",
        "leading-[1.5]",
        className
      )}
      {...props}
    />
  );
}

function CardLabel({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="card-label"
      className={cn(
        // Blueprint coordinate label / title-block furniture
        "font-[var(--font-body)] font-[600] text-[0.75rem] uppercase",
        "tracking-[0.12em] text-[var(--color-pale-cyan)]",
        className
      )}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("flex flex-col gap-[8px]", className)}
      {...props}
    />
  );
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center gap-[12px]",
        "border-t border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)]",
        "pt-[12px]",
        className
      )}
      {...props}
    />
  );
}

export {
  Card,
  CardHeader,
  CardTitle,
  CardLabel,
  CardDescription,
  CardContent,
  CardFooter,
};
