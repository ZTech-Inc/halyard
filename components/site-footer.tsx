"use client";

import * as React from "react";
import Link from "next/link";

/**
 * SiteFooter: the footer body content, rendered inside the Footer shell's
 * third column slot. Kept compact and scannable (a link group + the repeating
 * primary CTA + a one-line standfirst). The shell owns the deep-well ground,
 * the top hairline rule, the wordmark, and the bottom legal line.
 *
 * Voice: operational, plainspoken. No AI-slop uplift, no em dashes.
 */

const FOOTER_LINKS: Array<{ href: string; label: string }> = [
  { href: "/launches", label: "Launch manifest" },
  { href: "/framework", label: "The framework" },
  { href: "/framework/console", label: "Launch console" },
  { href: "/tiers", label: "Tiers and pricing" },
  { href: "/operations", label: "Operations runbook" },
  { href: "/team", label: "The team" },
];

export function SiteFooter() {
  return (
    <>
      <p className="max-w-[38ch] font-[var(--font-body)] text-[0.875rem] leading-[1.55] text-[var(--color-pale-cyan)]">
        A four-person studio that runs deadline launches. Fourteen shipped, all
        by referral. Tell us your date and we will tell you the plan.
      </p>

      <nav
        aria-label="Footer links"
        className="grid grid-cols-2 gap-x-[var(--space-lg)] gap-y-[var(--space-sm)]"
      >
        {FOOTER_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="font-[var(--font-body)] text-[0.8125rem] leading-[1.4] text-[var(--color-pale-cyan)] no-underline transition-colors duration-[var(--motion-duration-fast)] ease-[var(--motion-ease-out)] hover:text-[var(--color-amber)]"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <Link href="/start" className="btn-amber no-underline self-start">
        Start a launch
      </Link>
    </>
  );
}
