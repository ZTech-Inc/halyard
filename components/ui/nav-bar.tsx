"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * NavBar: shell component (no content yet; Phase 4 craft fills the links).
 *
 * Halyard blueprint conventions:
 *   - Fixed top, cyanotype bg (--color-ground)
 *   - Chalk hairline border-bottom (the drawing's ruled frame edge)
 *   - Saira wordmark at left
 *   - Uppercase Archivo nav links at right
 *   - Active route: amber tick beneath (the only amber in the chrome)
 *   - Mobile: hamburger trigger reveals a full ruled sheet panel
 *   - Height: 60px (fluid min touch targets)
 *   - No shadow (No-Shadow Rule)
 *   - 0px radius
 *
 * This is a shell. Craft runners fill NavLink items and the mobile menu.
 * data-motion hooks are in place for Phase 4.5 motion attachment.
 */

type NavBarProps = React.ComponentProps<"nav">;

function NavBar({ className, children, ...props }: NavBarProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <>
      <nav
        aria-label="Primary navigation"
        className={cn(
          "fixed top-0 left-0 right-0 z-50",
          "bg-[color-mix(in_oklch,var(--color-ground)_90%,transparent)]",
          "backdrop-blur-sm",
          "border-b border-[color-mix(in_oklch,var(--color-amber)_20%,transparent)]",
          "h-[60px] px-(--space-margin)",
          "flex items-center justify-between gap-[24px]",
          className
        )}
        data-motion="nav-bar"
        {...props}
      >
        {/* Wordmark: Saira, title-block lettering */}
        <Link
          href="/"
          className={cn(
            "font-(--font-display) font-[600] text-[1.125rem]",
            "tracking-[0.04em]",
            "no-underline flex-none text-gradient",
            "focus-visible:outline-2 focus-visible:outline-[var(--color-amber)] focus-visible:outline-offset-2"
          )}
          aria-label="Halyard by Aphelion Labs, home"
        >
          HALYARD
        </Link>

        {/* Desktop nav links region (Phase 4 fills with NavLink items) */}
        <div
          className="hidden sm:flex items-center gap-[20px]"
          role="list"
          data-motion="nav-links"
        >
          {children}
        </div>

        {/* Mobile hamburger trigger */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="nav-mobile-menu"
          onClick={() => setMobileOpen((v) => !v)}
          className={cn(
            "sm:hidden",
            "inline-flex flex-col justify-center items-center gap-[5px]",
            "w-[44px] h-[44px] p-[10px]",
            "bg-transparent border-none cursor-pointer",
            "text-(--color-chalk)",
            "focus-visible:outline-2 focus-visible:outline-(--color-chalk) focus-visible:outline-offset-2"
          )}
          data-motion="nav-hamburger"
        >
          {/* Three ruled hairlines as the hamburger icon */}
          <span
            className={cn(
              "block w-full h-[1px] bg-(--color-chalk)",
              "transition-transform duration-(--motion-duration-fast)",
              mobileOpen && "translate-y-[6px] rotate-45"
            )}
          />
          <span
            className={cn(
              "block w-full h-[1px] bg-(--color-chalk)",
              "transition-opacity duration-(--motion-duration-fast)",
              mobileOpen && "opacity-0"
            )}
          />
          <span
            className={cn(
              "block w-full h-[1px] bg-(--color-chalk)",
              "transition-transform duration-(--motion-duration-fast)",
              mobileOpen && "-translate-y-[6px] -rotate-45"
            )}
          />
        </button>
      </nav>

      {/* Mobile menu panel: a full ruled sheet of the plan */}
      {mobileOpen && (
        <div
          id="nav-mobile-menu"
          role="dialog"
          aria-label="Navigation menu"
          className={cn(
            "sm:hidden fixed inset-0 z-40 pt-[60px]",
            "bg-(--color-ground)",
            "border-b border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)]",
            "flex flex-col gap-[0]",
            "px-(--space-margin) py-(--space-lg)"
          )}
          data-motion="nav-mobile-panel"
        >
          {/* Phase 4 craft fills mobile nav items here */}
          {children}
        </div>
      )}

      {/* Spacer to push content below the fixed nav */}
      <div className="h-[60px] flex-none" aria-hidden="true" />
    </>
  );
}

export { NavBar };
export type { NavBarProps };
