import * as React from "react";
import { RESKIN_CORE, RESKIN_SKINS, RESKIN_CLAIM } from "./content";

/**
 * The re-skinning model, drawn: one audited core held constant, with the
 * client-facing skin as a swappable layer ruled around it.
 *
 * build-as-css-svg slot (imagery-plan.md: framework.reskin.diagram). It makes
 * the actual business model legible: Aphelion ships the same proven core,
 * re-skinned per launch. Not a feature blurb, not "fully customizable".
 *
 * Layout: a fixed core panel on the left wired by ruled connectors to three
 * swappable skin layers on the right, plus a small "same module, two brands"
 * proof strip below so the abstraction lands concretely. Stacks on narrow.
 *
 * No amber: this is structure, not a live signal.
 */
export function ReskinDrawing() {
  return (
    <figure className="m-0 w-full" data-motion="reskin-drawing">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.1fr)] gap-[var(--space-md)] lg:gap-0 items-stretch">
        {/* The constant core */}
        <div className="relative border-2 border-[color-mix(in_oklch,var(--color-chalk)_38%,transparent)] bg-[var(--color-raised)] p-[var(--space-md)] flex flex-col gap-[var(--space-sm)]">
          <div className="flex items-center justify-between gap-[var(--space-sm)] border-b border-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)] pb-[var(--space-sm)]">
            <span className="font-[var(--font-mono)] text-[0.6875rem] text-[var(--color-pale-cyan)]">
              CORE
            </span>
            <span className="font-[var(--font-body)] font-[600] text-[0.5625rem] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)]">
              Held constant
            </span>
          </div>
          <h3 className="font-[var(--font-display)] font-[600] text-[1.25rem] leading-[1.1] tracking-[var(--tracking-headline)] text-[var(--color-chalk)] m-0">
            {RESKIN_CORE.label}
          </h3>
          <p className="font-[var(--font-body)] text-[0.8125rem] leading-[1.5] text-[var(--color-pale-cyan)] m-0">
            {RESKIN_CORE.detail}
          </p>
          {/* The four module names as ruled chips inside the core */}
          <ul className="list-none m-0 mt-[var(--space-xs)] p-0 grid grid-cols-2 gap-px bg-[color-mix(in_oklch,var(--color-chalk)_16%,transparent)] border border-[color-mix(in_oklch,var(--color-chalk)_16%,transparent)]">
            {["Presale", "Vesting", "Claim", "Staking"].map((m) => (
              <li
                key={m}
                className="bg-[var(--color-well)] px-[var(--space-sm)] py-[6px] font-[var(--font-body)] font-[600] text-[0.625rem] uppercase tracking-[0.1em] text-[var(--color-chalk)] text-center"
              >
                {m}
              </li>
            ))}
          </ul>
        </div>

        {/* Connector node: one core, many skins (ruled bracket) */}
        <div className="hidden lg:flex items-center justify-center px-[var(--space-md)]" aria-hidden="true">
          <svg viewBox="0 0 80 220" width="80" height="220" className="overflow-visible">
            {/* A bracket fanning from the core out to three skin layers */}
            <line x1="0" y1="110" x2="28" y2="110" stroke="var(--color-pale-cyan)" strokeWidth="1.5" />
            <line x1="28" y1="36" x2="28" y2="184" stroke="var(--color-pale-cyan)" strokeWidth="1.5" />
            <line x1="28" y1="36" x2="80" y2="36" stroke="var(--color-pale-cyan)" strokeWidth="1.5" markerEnd="url(#reskin-arrow)" />
            <line x1="28" y1="110" x2="80" y2="110" stroke="var(--color-pale-cyan)" strokeWidth="1.5" markerEnd="url(#reskin-arrow)" />
            <line x1="28" y1="184" x2="80" y2="184" stroke="var(--color-pale-cyan)" strokeWidth="1.5" markerEnd="url(#reskin-arrow)" />
            <defs>
              <marker id="reskin-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0,0 L9,5 L0,10" fill="none" stroke="var(--color-pale-cyan)" strokeWidth="1.6" />
              </marker>
            </defs>
          </svg>
        </div>

        {/* The swappable skins */}
        <ul className="list-none m-0 p-0 flex flex-col gap-[var(--space-sm)]">
          {RESKIN_SKINS.map((skin) => (
            <li
              key={skin.label}
              className="border border-dashed border-[color-mix(in_oklch,var(--color-chalk)_28%,transparent)] bg-[var(--color-ground-alt)] p-[var(--space-md)] flex flex-col gap-[2px]"
            >
              <div className="flex items-center justify-between gap-[var(--space-sm)]">
                <span className="font-[var(--font-display)] font-[600] text-[1rem] leading-[1.1] text-[var(--color-chalk)]">
                  {skin.label}
                </span>
                <span className="font-[var(--font-body)] font-[600] text-[0.5625rem] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)]">
                  Swappable
                </span>
              </div>
              <p className="font-[var(--font-body)] text-[0.8125rem] leading-[1.45] text-[var(--color-pale-cyan)] m-0">
                {skin.detail}
              </p>
            </li>
          ))}
        </ul>
      </div>

      {/* Proof strip: the same claim module under two client brands */}
      <div className="mt-[var(--space-xl)] border-t border-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)] pt-[var(--space-lg)]">
        <p className="font-[var(--font-body)] font-[600] text-[0.625rem] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)] mb-[var(--space-sm)]">
          Same claim contract, two skins
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[var(--space-md)]">
          <SkinSample
            brand="Halcyon Reserve"
            symbol="HCYN"
            line="Claim your unlocked HCYN"
          />
          <SkinSample
            brand="Vantage Fields"
            symbol="VNTG"
            line="Claim your unlocked VNTG"
          />
        </div>
        <p className="mt-[var(--space-lg)] max-w-[68ch] font-[var(--font-body)] text-[0.9375rem] leading-[var(--leading-body)] text-[var(--color-pale-cyan)]">
          {RESKIN_CLAIM}
        </p>
      </div>
    </figure>
  );
}

/**
 * A small mock of the branded claim surface: same structure, two brand skins,
 * to show that only the surface changes. Drawn, not a screenshot.
 */
function SkinSample({
  brand,
  symbol,
  line,
}: {
  brand: string;
  symbol: string;
  line: string;
}) {
  return (
    <div className="border border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] bg-[var(--color-well)] p-[var(--space-md)] flex flex-col gap-[var(--space-sm)]">
      {/* Faux browser/title row */}
      <div className="flex items-center gap-[var(--space-sm)] border-b border-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)] pb-[var(--space-sm)]">
        <span aria-hidden className="block w-[6px] h-[6px] bg-[var(--color-pale-cyan)]" />
        <span className="font-[var(--font-display)] font-[600] text-[0.9375rem] text-[var(--color-chalk)]">
          {brand}
        </span>
        <span className="font-[var(--font-mono)] text-[0.625rem] text-[var(--color-pale-cyan)] ml-auto">
          {symbol}
        </span>
      </div>
      <p className="font-[var(--font-body)] text-[0.8125rem] text-[var(--color-chalk)] m-0">
        {line}
      </p>
      {/* A drawn claim control: dashed = inert sample, not a live amber CTA */}
      <span className="self-start border border-dashed border-[color-mix(in_oklch,var(--color-chalk)_30%,transparent)] px-[var(--space-md)] py-[6px] font-[var(--font-body)] font-[600] text-[0.625rem] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
        Claim {symbol}
      </span>
    </div>
  );
}
