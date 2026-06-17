import * as React from "react";
import Link from "next/link";
import { NavBar } from "@/components/ui/nav-bar";
import { Footer } from "@/components/ui/footer";

/**
 * Local page chrome for /tiers.
 *
 * The global NavBar/Footer are pre-emitted shells in components/ui/ but are not
 * yet mounted in app/layout.tsx (the home craft runner owns wiring the global
 * shell). So /tiers fills the shells itself with the route's nav links and
 * footer content, so the page is fully reviewable standalone. If the global
 * shell later moves into layout.tsx, this wrapper is removed and the page
 * renders only its <main>; nothing else changes.
 */

const NAV_LINKS: { href: string; label: string }[] = [
  { href: "/launches", label: "Launches" },
  { href: "/framework", label: "Framework" },
  { href: "/tiers", label: "Tiers" },
  { href: "/operations", label: "Operations" },
  { href: "/team", label: "Team" },
];

function TiersNav() {
  return (
    <NavBar>
      {NAV_LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          role="listitem"
          className="nav-link"
          aria-current={link.href === "/tiers" ? "page" : undefined}
        >
          {link.label}
        </Link>
      ))}
      <Link href="/start" className="btn-amber no-underline !py-[10px] !px-[18px]">
        Start a launch
      </Link>
    </NavBar>
  );
}

function TiersFooter() {
  return (
    <Footer>
      <p className="font-(--font-body) text-(length:--text-body) leading-[1.6] text-(color:--color-pale-cyan) max-w-[52ch]">
        Three ways to reach your date. Honest ranges, the real scope of each, and
        a plain guide for telling which one is yours.
      </p>
      <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-(--space-lg) gap-y-(--space-sm)">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="font-(--font-body) font-[600] text-[0.75rem] uppercase tracking-[0.12em] text-(color:--color-pale-cyan) hover:text-(color:--color-chalk) no-underline transition-colors duration-(--motion-duration-fast)"
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <Link href="/start" className="btn-amber no-underline self-start">
        Start your launch plan
      </Link>
    </Footer>
  );
}

export { TiersNav, TiersFooter };
