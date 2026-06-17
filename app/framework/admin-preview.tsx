import * as React from "react";
import { ADMIN_CONTROLS, ADMIN_PREVIEW_NOTE, type AdminControl } from "./content";
import { DEMO_LAUNCH } from "@/lib/demo-launch";

/**
 * The admin-panel preview: a read-only, sandboxed render of the operator
 * surface, on plan-paper (the one sanctioned inversion in the product). It
 * marks "now you are seeing the operator's printed plan".
 *
 * build-as-css-svg slot (imagery-plan.md: console.admin.plan-paper), here as a
 * themed CSS inversion (NOT a paired raster). The wrapper carries
 * `data-theme="paper"` (and the `.theme-paper` class) so the standard semantic
 * tokens remap to the plan-paper palette:
 *   --color-ground    -> warm near-white paper
 *   --color-raised    -> a slightly stepped paper tone
 *   --color-well      -> a deeper paper tone
 *   --color-chalk     -> Prussian paper text (AAA on paper)
 *   --color-pale-cyan -> paper linework
 *   --color-amber     -> warning-grade amber (~#A45E00, clears AA on paper)
 *   --color-draft-green / --color-signal-red -> deepened for their roles
 * So the SAME blueprint markup inverts: I write the page in the standard tokens
 * and the theme block does the inversion (and Tailwind generates the utilities,
 * because these are registered color tokens; the raw --color-paper* tokens are
 * not, which is why we use the semantic ones here).
 *
 * Read-only contract: every operator control is rendered but inert and
 * visibly non-interactive (muted, lower-contrast, cursor-not-allowed, no
 * focusable controls), with an explicit "Preview, read-only, sandboxed" label
 * so it is never mistaken for a live tool (PRODUCT.md accessibility: a disabled
 * control reads as genuinely inert, never a washed-out amber that still looks
 * clickable). This is an inline ruled panel (briefs/framework.md Open Question:
 * inline plan-paper section is the cleanest read and avoids modal-as-first-
 * thought), not an overlay.
 */
export function AdminPreview() {
  return (
    <div
      data-theme="paper"
      className="theme-paper relative w-full border border-[color-mix(in_oklch,var(--color-pale-cyan)_55%,transparent)] bg-[var(--color-ground)] text-[var(--color-chalk)]"
      data-motion="admin-preview"
      aria-label="Admin panel preview, read only and sandboxed"
      role="group"
    >
      {/* Plan-paper title block */}
      <div className="flex flex-col gap-[var(--space-sm)] border-b border-[color-mix(in_oklch,var(--color-pale-cyan)_55%,transparent)] px-[var(--space-lg)] py-[var(--space-md)] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-[2px]">
          <span className="font-[var(--font-mono)] text-[0.6875rem] tracking-[0.04em] text-[var(--color-pale-cyan)]">
            HALYARD / ADMIN
          </span>
          <span className="font-[var(--font-display)] font-[600] text-[1.125rem] leading-[1.1] text-[var(--color-chalk)]">
            Operator console
          </span>
        </div>
        {/* The read-only badge */}
        <span className="self-start sm:self-auto inline-flex items-center gap-[6px] border border-[color-mix(in_oklch,var(--color-pale-cyan)_55%,transparent)] bg-[var(--color-raised)] px-[var(--space-sm)] py-[5px] font-[var(--font-body)] font-[600] text-[0.625rem] uppercase tracking-[0.12em] text-[var(--color-pale-cyan)]">
          <span aria-hidden className="block w-[7px] h-[7px] border border-[var(--color-pale-cyan)]" />
          Preview, read only, sandboxed
        </span>
      </div>

      {/* The demo launch header line, so the operator surface has a subject */}
      <div className="flex flex-wrap items-baseline gap-x-[var(--space-lg)] gap-y-[var(--space-xs)] border-b border-[color-mix(in_oklch,var(--color-pale-cyan)_35%,transparent)] px-[var(--space-lg)] py-[var(--space-sm)]">
        <span className="font-[var(--font-display)] font-[600] text-[0.9375rem] text-[var(--color-chalk)]">
          {DEMO_LAUNCH.tokenName}
        </span>
        <span className="font-[var(--font-mono)] text-[0.75rem] text-[var(--color-pale-cyan)]">
          {DEMO_LAUNCH.tokenSymbol}
        </span>
        <span className="font-[var(--font-body)] text-[0.6875rem] uppercase tracking-[0.1em] text-[var(--color-pale-cyan)]">
          {DEMO_LAUNCH.chain} &middot; {DEMO_LAUNCH.network}
        </span>
      </div>

      {/* The operator controls, as a ruled register */}
      <ul className="list-none m-0 p-0">
        {ADMIN_CONTROLS.map((control) => (
          <AdminControlRow key={control.id} control={control} />
        ))}
      </ul>

      {/* The footnote on what this preview is */}
      <p className="m-0 border-t border-[color-mix(in_oklch,var(--color-pale-cyan)_35%,transparent)] px-[var(--space-lg)] py-[var(--space-md)] max-w-[68ch] font-[var(--font-body)] text-[0.8125rem] leading-[1.55] text-[var(--color-pale-cyan)]">
        {ADMIN_PREVIEW_NOTE}
      </p>
    </div>
  );
}

/**
 * One operator control row, rendered read-only. The control affordance is
 * drawn (a labeled inert chip) but is genuinely non-interactive: aria-disabled,
 * no tabindex, cursor-not-allowed, muted. The state glyph and word pair so
 * nothing relies on color alone.
 */
function AdminControlRow({ control }: { control: AdminControl }) {
  return (
    <li className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-[var(--space-sm)] sm:items-center border-t border-[color-mix(in_oklch,var(--color-pale-cyan)_28%,transparent)] px-[var(--space-lg)] py-[var(--space-md)] first:border-t-0">
      {/* Left: control label + state tag + description + current value */}
      <div className="flex flex-col gap-[3px] min-w-0">
        <div className="flex items-center gap-[var(--space-sm)]">
          <h3 className="font-[var(--font-display)] font-[600] text-[1rem] leading-[1.15] text-[var(--color-chalk)] m-0">
            {control.label}
          </h3>
          <StateTag state={control.state} />
        </div>
        <p className="font-[var(--font-body)] text-[0.8125rem] leading-[1.45] text-[var(--color-pale-cyan)] m-0">
          {control.description}
        </p>
        <p className="font-[var(--font-mono)] text-[0.75rem] text-[var(--color-chalk)] m-0">
          {control.value}
        </p>
      </div>

      {/* Right: the inert control affordance (visibly disabled) */}
      <div className="flex sm:justify-end">
        <span
          aria-disabled="true"
          className={[
            "inline-flex items-center justify-center select-none",
            "min-h-[40px] px-[var(--space-md)] py-[8px]",
            "rounded-[var(--radius-control)] cursor-not-allowed",
            "border border-[color-mix(in_oklch,var(--color-pale-cyan)_35%,transparent)]",
            "bg-[color-mix(in_oklch,var(--color-pale-cyan)_10%,transparent)]",
            "font-[var(--font-body)] font-[600] text-[0.625rem] uppercase tracking-[0.12em]",
            "text-[color-mix(in_oklch,var(--color-chalk)_72%,transparent)]",
          ].join(" ")}
          title="Read-only preview: controls are inert"
        >
          {control.label}
        </span>
      </div>
    </li>
  );
}

/**
 * A state tag pairing a deepened paper state color with a glyph and a word so
 * color is never the sole differentiator. Inside .theme-paper, --color-amber /
 * --color-draft-green / --color-signal-red are the deepened paper variants
 * (re-checked for AA in their roles); --color-pale-cyan is paper linework.
 */
function StateTag({ state }: { state: AdminControl["state"] }) {
  const map = {
    config: {
      colorVar: "var(--color-pale-cyan)",
      word: "Config",
      glyph: "□", // □
    },
    live: {
      colorVar: "var(--color-amber)", // deepened to ~#A45E00 on paper
      word: "Armed",
      glyph: "◆", // ◆
    },
    guarded: {
      colorVar: "var(--color-draft-green)", // deepened to ~#2E7D54 on paper
      word: "Running",
      glyph: "●", // ●
    },
  } as const;
  const m = map[state];
  return (
    <span
      className="inline-flex items-center gap-[5px] font-[var(--font-body)] font-[600] text-[0.5625rem] uppercase tracking-[0.12em]"
      style={{ color: m.colorVar }}
    >
      <span aria-hidden style={{ lineHeight: 1 }}>
        {m.glyph}
      </span>
      {m.word}
    </span>
  );
}
