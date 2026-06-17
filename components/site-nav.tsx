"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

/**
 * SiteNav: the primary navigation link set, rendered inside the NavBar shell.
 *
 * The NavBar shell renders its children twice (once in the desktop link row,
 * once in the mobile sheet), so this component must read well in both: a row of
 * .nav-link affordances. The active route carries the amber tick via
 * aria-current="page" (the only amber in the chrome, per DESIGN.md Navigation).
 *
 * The single primary CTA ("Start a launch") stays visible at all widths, per
 * the mobile spec in DESIGN.md (the bar collapses to wordmark + menu, the CTA
 * stays visible).
 */

const LINKS: Array<{ href: string; label: string }> = [
  { href: "/launches", label: "Launches" },
  { href: "/framework", label: "Framework" },
  { href: "/tiers", label: "Tiers" },
  { href: "/operations", label: "Operations" },
  { href: "/team", label: "Team" },
];

export function SiteNav() {
  const pathname = usePathname();

  return (
    <>
      {LINKS.map((link) => {
        const active =
          pathname === link.href || pathname.startsWith(`${link.href}/`);
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn("nav-link", "max-sm:w-full max-sm:py-[var(--space-sm)]")}
            aria-current={active ? "page" : undefined}
          >
            {link.label}
          </Link>
        );
      })}
      <Link
        href="/start"
        className={cn(
          "btn-amber no-underline",
          "max-sm:mt-[var(--space-md)] max-sm:w-full max-sm:justify-center"
        )}
      >
        Start a launch
      </Link>
    </>
  );
}
