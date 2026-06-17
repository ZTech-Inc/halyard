"use client";

import * as React from "react";
import { MODULES, FLOW_EDGES, type ModuleSpec } from "./content";

/**
 * The system diagram: the four Halyard modules drawn as a real block/system
 * schematic, wired with ruled connectors carrying signal-flow direction.
 *
 * This is a build-as-css-svg slot (imagery-plan.md: framework.system.diagram)
 * and the page centerpiece. Drawn in chalk and pale-cyan linework on the
 * cyanotype ground, with dimension marks and coordinate labels; amber marks
 * only the currently-active module (the one signal). Square corners, 0px.
 *
 * Build: the blocks are HTML/CSS (so the in-voice copy and the dimensioned-fact
 * tables wrap and reflow perfectly at every width, including 375px), and the
 * signal-flow connectors between them are an inline SVG drawn in the vertical
 * gaps. This keeps the schematic genuinely responsive (no fixed-pixel SVG text
 * to overflow) while preserving the named connector paths the motion designer
 * needs.
 *
 * Motion contract (Phase 4.5):
 *   - wrapper carries data-motion="framework-schematic"
 *   - each connector <path> has a named id (flow-presale-vesting, etc.) for the
 *     stroke-dashoffset self-stroke reveal
 *   - each module block carries data-motion="schematic-block" + data-module
 *
 * Interactivity: hovering or focusing a block marks it the active module
 * (amber) and the connector leaving it lights. Fully legible static; the
 * .hover-lift-step utility provides the non-amber hover; keyboard navigable.
 */

const CONNECTOR_GAP = 56; // px height of the connector run between blocks

export function ModuleDiagram() {
  const [active, setActive] = React.useState<ModuleSpec["id"] | null>(null);

  return (
    <figure className="m-0 w-full" data-motion="framework-schematic">
      <ol className="list-none m-0 p-0 flex flex-col">
        {MODULES.map((mod, i) => {
          const isLast = i === MODULES.length - 1;
          const edge = FLOW_EDGES.find((e) => e.from === mod.id);
          const edgeOn = active === mod.id || (edge && active === edge.to);
          return (
            <li key={mod.id} className="flex flex-col">
              <ModuleBlock
                mod={mod}
                active={active === mod.id}
                onActivate={() => setActive(mod.id)}
                onDeactivate={() =>
                  setActive((cur) => (cur === mod.id ? null : cur))
                }
              />
              {!isLast && edge && (
                <Connector edge={edge} on={Boolean(edgeOn)} />
              )}
            </li>
          );
        })}
      </ol>
    </figure>
  );
}

function ModuleBlock({
  mod,
  active,
  onActivate,
  onDeactivate,
}: {
  mod: ModuleSpec;
  active: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
}) {
  return (
    <div
      data-motion="schematic-block"
      data-module={mod.id}
      role="button"
      tabIndex={0}
      aria-pressed={active}
      aria-label={`${mod.name}. ${mod.summary}`}
      onMouseEnter={onActivate}
      onMouseLeave={onDeactivate}
      onFocus={onActivate}
      onBlur={onDeactivate}
      className={[
        "hover-lift-step press-step relative cursor-pointer",
        "border bg-[var(--color-ground-alt)]",
        "rounded-none",
        "transition-colors duration-[var(--motion-duration-fast)] ease-[var(--motion-ease-out)]",
        active
          ? "border-[var(--color-amber)] bg-[var(--color-raised)]"
          : "border-[color-mix(in_oklch,var(--color-chalk)_30%,transparent)]",
      ].join(" ")}
      style={
        active
          ? { boxShadow: "inset 3px 0 0 0 var(--color-amber)" }
          : undefined
      }
    >
      {/* Title-block header strip: coordinate index + active marker */}
      <div className="flex items-center justify-between gap-[var(--space-sm)] px-[var(--space-md)] py-[var(--space-sm)] border-b border-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)]">
        <span className="font-[var(--font-mono)] text-[0.6875rem] tracking-[0.04em] text-[var(--color-pale-cyan)]">
          {mod.index}
        </span>
        <span
          className={[
            "font-[var(--font-body)] font-[600] text-[0.625rem] uppercase tracking-[0.14em]",
            "transition-opacity duration-[var(--motion-duration-fast)]",
            active ? "text-[var(--color-amber)] opacity-100" : "opacity-0",
          ].join(" ")}
          aria-hidden={!active}
        >
          {active ? "Active" : ""}
        </span>
      </div>

      {/* Body: name + summary on the left, dimensioned facts on the right */}
      <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-[var(--space-md)] p-[var(--space-md)]">
        <div className="flex flex-col gap-[var(--space-xs)] min-w-0">
          <h3 className="font-[var(--font-display)] font-[600] text-[1.375rem] leading-[1.05] tracking-[var(--tracking-headline)] text-[var(--color-chalk)] m-0">
            {mod.name}
          </h3>
          <p className="font-[var(--font-body)] text-[0.875rem] leading-[1.5] text-[var(--color-pale-cyan)] m-0">
            {mod.summary}
          </p>
        </div>

        {/* Dimensioned-fact table: label left, mono value right, hairline rows */}
        <dl className="m-0 flex flex-col self-start md:border-l md:border-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)] md:pl-[var(--space-md)]">
          {mod.facts.map((f, fi) => (
            <div
              key={f.label}
              className={[
                "flex items-baseline justify-between gap-[var(--space-data)] py-[3px]",
                fi > 0
                  ? "border-t border-[color-mix(in_oklch,var(--color-chalk)_10%,transparent)]"
                  : "",
              ].join(" ")}
            >
              <dt className="font-[var(--font-body)] font-[600] text-[0.625rem] uppercase tracking-[0.1em] text-[var(--color-pale-cyan)]">
                {f.label}
              </dt>
              <dd className="m-0 font-[var(--font-mono)] text-[0.75rem] text-[var(--color-chalk)] text-right tabular-nums">
                {f.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

/**
 * The ruled signal-flow connector drawn between two blocks: a vertical line
 * with a direction arrowhead and the flow label on a short leader. The path
 * carries the named id from FLOW_EDGES so the motion designer can self-stroke
 * it. Amber when its path is active, pale-cyan otherwise.
 */
function Connector({
  edge,
  on,
}: {
  edge: (typeof FLOW_EDGES)[number];
  on: boolean;
}) {
  const stroke = on ? "var(--color-amber)" : "var(--color-pale-cyan)";
  return (
    <div
      className="relative w-full"
      style={{ height: CONNECTOR_GAP }}
      aria-hidden="true"
      data-flow-edge={edge.id}
    >
      <svg
        viewBox={`0 0 200 ${CONNECTOR_GAP}`}
        width="100%"
        height={CONNECTOR_GAP}
        preserveAspectRatio="xMinYMid meet"
        className="overflow-visible block"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <marker
            id={`arrow-${edge.id}`}
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path
              d="M0,0 L9,5 L0,10"
              fill="none"
              stroke={stroke}
              strokeWidth="1.6"
            />
          </marker>
        </defs>
        {/* The named connector path: a straight vertical run down the left spine */}
        <path
          id={edge.id}
          d={`M 28 0 L 28 ${CONNECTOR_GAP - 6}`}
          fill="none"
          stroke={stroke}
          strokeWidth={on ? 2 : 1.5}
          markerEnd={`url(#arrow-${edge.id})`}
          style={{
            transition:
              "stroke var(--motion-duration-fast) var(--motion-ease-out), stroke-width var(--motion-duration-fast) var(--motion-ease-out)",
          }}
        />
        {/* Short leader to the flow label */}
        <line
          x1="28"
          y1={CONNECTOR_GAP / 2}
          x2="44"
          y2={CONNECTOR_GAP / 2}
          stroke={
            on
              ? "var(--color-amber)"
              : "color-mix(in oklch, var(--color-pale-cyan) 55%, transparent)"
          }
          strokeWidth="1"
        />
        <text
          x="50"
          y={CONNECTOR_GAP / 2 + 3.5}
          fill={on ? "var(--color-amber)" : "var(--color-pale-cyan)"}
          fontFamily="var(--font-body)"
          fontSize="10"
          fontWeight={600}
          letterSpacing="1.4"
          style={{ textTransform: "uppercase" }}
        >
          {edge.label.toUpperCase()}
        </text>
      </svg>
    </div>
  );
}
