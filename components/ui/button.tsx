"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Button: restyled to DESIGN.md tokens (Halyard / Aphelion Labs).
 * Stock shadcn look is replaced entirely.
 *
 * Variants:
 *   primary   -- Sodium Amber fill, deep-well dark text, 14px 28px pad.
 *                The "go" control. Used sparingly so amber stays the one signal.
 *   secondary -- Ground fill, chalk hairline border, chalk text. Lifts on hover.
 *   ghost     -- Transparent, chalk text, drawn underline on hover.
 *
 * All: border-radius var(--radius-control) = 2px. Square 0px on structural.
 * Focus: 2px chalk-white ruled outline at 2px offset. Never removed.
 * Active: 1px translateY press. No bounce, no spring.
 * Disabled: muted Ground Raised fill, pale-cyan text. Never washed-out amber.
 */

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "default" | "sm" | "lg" | "icon";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  asChild?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: "btn-amber",
  secondary: "btn-secondary",
  ghost: "btn-ghost",
};

const sizeClasses: Record<ButtonSize, string> = {
  default: "",
  sm: "!py-[8px] !px-[16px] !text-[0.6875rem]",
  lg: "!py-[16px] !px-[36px]",
  icon: "!p-[10px] !min-w-[44px] !min-h-[44px]",
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "default",
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        data-slot="button"
        disabled={disabled}
        className={cn(
          // base: inline-flex, center content, min touch target
          "inline-flex items-center justify-center gap-2 select-none whitespace-nowrap min-h-[44px]",
          variantClasses[variant],
          sizeClasses[size],
          disabled && variant === "primary" && "!bg-[var(--color-raised)] !text-[var(--color-pale-cyan)] cursor-not-allowed",
          disabled && variant === "secondary" && "opacity-50 cursor-not-allowed",
          disabled && variant === "ghost" && "opacity-40 cursor-not-allowed",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button };
