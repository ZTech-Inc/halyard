"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * SectionIndex: the title-block table of contents for the operations document
 * (briefs/operations.md OPS-00). It doubles as in-page navigation: clicking a
 * region smooth-scrolls to it (respecting prefers-reduced-motion with an
 * instant jump), and the index marks the current region as you scroll
 * (scroll-spy via IntersectionObserver).
 *
 * Sticky on wide so the operator can jump between Runbook / Guardrails /
 * Failure playbook / References while reading a long document. On narrow it
 * sits inline at the top as a horizontal ruled strip.
 *
 * Each entry carries a mono coordinate index so it reads as drawing furniture,
 * not a marketing nav. The active item carries the only amber in this control
 * (a left tick), used to mark "you are here", consistent with the chrome's
 * single-amber discipline.
 */

interface IndexEntry {
  id: string;
  index: string;
  label: string;
}

interface SectionIndexProps {
  entries: IndexEntry[];
}

export function SectionIndex({ entries }: SectionIndexProps) {
  const [activeId, setActiveId] = React.useState<string>(entries[0]?.id ?? "");

  React.useEffect(() => {
    const sections = entries
      .map((e) => document.getElementById(e.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (observed) => {
        // Choose the entry nearest the top that is intersecting.
        const visible = observed
          .filter((o) => o.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        // Bias the active band toward the upper third of the viewport.
        rootMargin: "-20% 0px -55% 0px",
        threshold: 0,
      }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [entries]);

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    target.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
    // Move focus to the region for keyboard users without scrolling again.
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
    setActiveId(id);
  };

  return (
    <nav aria-label="Document sections" className="w-full">
      <p className="mb-[var(--space-sm)] font-[var(--font-body)] text-[0.625rem] font-[600] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)]">
        Contents
      </p>
      <ul
        className={cn(
          "flex gap-[var(--space-xs)]",
          // Horizontal scrollable strip on narrow; vertical list on wide.
          "flex-row overflow-x-auto lg:flex-col lg:overflow-visible"
        )}
      >
        {entries.map((entry) => {
          const active = entry.id === activeId;
          return (
            <li key={entry.id} className="flex-none lg:flex-auto">
              <a
                href={`#${entry.id}`}
                onClick={(e) => handleClick(e, entry.id)}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "press-step group/idx flex items-center gap-[var(--space-sm)] whitespace-nowrap no-underline",
                  "border-l-2 py-[var(--space-xs)] pl-[var(--space-sm)] pr-[var(--space-md)]",
                  "min-h-[44px]",
                  "transition-colors duration-[var(--motion-duration-fast)] ease-[var(--motion-ease-out)]",
                  active
                    ? "border-[var(--color-amber)] bg-[color-mix(in_oklch,var(--color-raised)_70%,transparent)]"
                    : "border-[color-mix(in_oklch,var(--color-chalk)_16%,transparent)] hover:border-[color-mix(in_oklch,var(--color-chalk)_36%,transparent)]"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "font-[var(--font-mono)] text-[0.625rem] tabular-nums",
                    active ? "text-[var(--color-amber)]" : "text-[var(--color-pale-cyan)]"
                  )}
                  style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
                >
                  {entry.index}
                </span>
                <span
                  className={cn(
                    "font-[var(--font-body)] text-[0.75rem] font-[600] uppercase tracking-[0.1em]",
                    active
                      ? "text-[var(--color-chalk)]"
                      : "text-[var(--color-pale-cyan)] group-hover/idx:text-[var(--color-chalk)]"
                  )}
                >
                  {entry.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
