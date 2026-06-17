import * as React from "react";
import {
  PARITY_LAYERS,
  PARITY_CLAIM,
  EVM_CHAINS,
  SOLANA_CHAIN,
} from "./content";

/**
 * The EVM + Solana parity drawing: the same system installed on two chains,
 * shown as a deployment sheet. One EVM column, one Solana column, a ruled
 * centerline showing what is shared (launch config, schedule, frontend) versus
 * what is chain-specific (contract language, wallet adapters).
 *
 * build-as-css-svg slot (imagery-plan.md: framework.parity.drawing). The
 * drawing IS the parity claim: identical structure, two installations,
 * reconciled down the middle. Drawn in chalk and pale-cyan linework, square
 * corners, dimensioned.
 *
 * Responsive: on wide and mid it is two columns with a shared spine; on narrow
 * (~375px) it stacks to two stacked chain panels with the shared layers marked,
 * so the parity reads without horizontal scroll.
 *
 * No amber here: parity is structure, not a "live" signal. Amber stays rationed
 * for the console CTA on this page.
 */
export function ParityDrawing() {
  return (
    <figure className="m-0 w-full" data-motion="parity-drawing">
      {/* Column headers: the two chains */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-px items-stretch border border-[color-mix(in_oklch,var(--color-chalk)_24%,transparent)] bg-[color-mix(in_oklch,var(--color-chalk)_24%,transparent)]">
        <ChainHeader
          name="EVM"
          sub="Solidity"
          chips={[...EVM_CHAINS]}
        />
        {/* Centerline spacer header (the shared spine label) */}
        <div className="hidden md:flex items-center justify-center bg-[var(--color-well)] px-[var(--space-md)]">
          <span className="font-[var(--font-body)] font-[600] text-[0.5625rem] uppercase tracking-[0.16em] text-[var(--color-pale-cyan)] [writing-mode:vertical-rl] rotate-180">
            Shared spine
          </span>
        </div>
        <ChainHeader
          name="Solana"
          sub="Anchor / Rust"
          chips={[SOLANA_CHAIN]}
          alignEnd
        />
      </div>

      {/* Parity layers, one ruled row each */}
      <div className="flex flex-col">
        {PARITY_LAYERS.map((layer) => (
          <ParityRow key={layer.label} layer={layer} />
        ))}
      </div>

      <figcaption className="mt-[var(--space-lg)] max-w-[68ch] font-[var(--font-body)] text-[0.9375rem] leading-[var(--leading-body)] text-[var(--color-pale-cyan)]">
        {PARITY_CLAIM}
      </figcaption>
    </figure>
  );
}

function ChainHeader({
  name,
  sub,
  chips,
  alignEnd = false,
}: {
  name: string;
  sub: string;
  chips: string[];
  alignEnd?: boolean;
}) {
  return (
    <div
      className={[
        "bg-[var(--color-ground-alt)] px-[var(--space-md)] py-[var(--space-md)] flex flex-col gap-[var(--space-sm)]",
        alignEnd ? "md:items-end md:text-right" : "",
      ].join(" ")}
    >
      <div
        className={[
          "flex items-baseline gap-[var(--space-sm)]",
          alignEnd ? "md:flex-row-reverse" : "",
        ].join(" ")}
      >
        <h3 className="font-[var(--font-display)] font-[600] text-[1.5rem] leading-[1] tracking-[var(--tracking-headline)] text-[var(--color-chalk)] m-0">
          {name}
        </h3>
        <span className="font-[var(--font-mono)] text-[0.6875rem] text-[var(--color-pale-cyan)]">
          {sub}
        </span>
      </div>
      <ul
        className={[
          "list-none m-0 p-0 flex flex-wrap gap-[var(--space-xs)]",
          alignEnd ? "md:justify-end" : "",
        ].join(" ")}
      >
        {chips.map((c) => (
          <li
            key={c}
            className="font-[var(--font-body)] font-[600] text-[0.625rem] uppercase tracking-[0.1em] text-[var(--color-pale-cyan)] border border-[color-mix(in_oklch,var(--color-chalk)_16%,transparent)] px-[6px] py-[2px] bg-[var(--color-well)]"
          >
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ParityRow({ layer }: { layer: (typeof PARITY_LAYERS)[number] }) {
  return (
    <div className="border-t border-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)] grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-px bg-[color-mix(in_oklch,var(--color-chalk)_8%,transparent)]">
      {/* EVM cell */}
      <ParityCell
        label={layer.label}
        value={layer.evm}
        shared={layer.shared}
      />

      {/* Centerline node: a ruled connector marking shared vs chain-specific */}
      <div className="hidden md:flex flex-col items-center justify-center bg-[var(--color-ground)] px-[var(--space-md)] w-[120px]">
        {layer.shared ? (
          <span
            className="font-[var(--font-body)] font-[600] text-[0.5625rem] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)] flex items-center gap-[6px]"
            title="The same on both chains"
          >
            <span aria-hidden className="block w-[8px] h-[8px] border border-[var(--color-pale-cyan)] bg-[color-mix(in_oklch,var(--color-pale-cyan)_30%,transparent)]" />
            Shared
          </span>
        ) : (
          <span
            className="font-[var(--font-body)] font-[600] text-[0.5625rem] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)] opacity-70"
            title="Different per chain"
          >
            Per chain
          </span>
        )}
      </div>

      {/* Solana cell */}
      <ParityCell
        label={layer.label}
        value={layer.solana}
        shared={layer.shared}
        alignEnd
      />
    </div>
  );
}

function ParityCell({
  label,
  value,
  shared,
  alignEnd = false,
}: {
  label: string;
  value: string;
  shared: boolean;
  alignEnd?: boolean;
}) {
  return (
    <div
      className={[
        "bg-[var(--color-ground)] px-[var(--space-md)] py-[var(--space-data)] flex flex-col gap-[2px]",
        alignEnd ? "md:items-end md:text-right" : "",
      ].join(" ")}
    >
      {/* On narrow, the label repeats so each stacked cell is self-describing.
          On md+ the centerline carries the relationship, so the label is muted
          here to avoid repeating it twice across the row. */}
      <span
        className={[
          "font-[var(--font-body)] font-[600] text-[0.625rem] uppercase tracking-[0.1em]",
          "md:hidden",
          shared ? "text-[var(--color-pale-cyan)]" : "text-[var(--color-pale-cyan)]",
        ].join(" ")}
      >
        {label}
        {shared ? " (shared)" : ""}
      </span>
      <span className="font-[var(--font-body)] text-[0.875rem] leading-[1.45] text-[var(--color-chalk)]">
        {value}
      </span>
    </div>
  );
}
