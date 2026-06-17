"use client";

import * as React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CircleAlert,
  Pencil,
} from "lucide-react";
import type { Chain, TierId, UrgencyLevel } from "@/lib/data/types";
import {
  CHAIN_OPTIONS,
  CONTRACT_STATE_OPTIONS,
  type ContractState,
  RAISE_DEFAULT,
  RAISE_MAX,
  RAISE_MIN,
  RAISE_STEP,
  TIER_META,
  deriveTier,
  previewReason,
  urgencyBand,
  weeksUntil,
} from "@/lib/start/tier-logic";
import {
  submitIntake,
  type IntakeActionResult,
  type IntakeActionSuccess,
} from "@/app/start/actions";

/**
 * StartForm: the /start intake, the conversion surface.
 *
 * A lean, single-column launch-plan sheet on the cyanotype ground. The fields
 * ARE the explanation (client-decisions Q9): no re-pitch, no helper-text wall.
 * Two ruled blocks (Schedule, Scope); derived outputs read as ruled annotations
 * off the inputs, not as separate cards. The amber CTA is the one signal; the
 * armed-field amber underline and the recommended-tier amber tick are the only
 * other amber on the page.
 *
 * States: idle, filling/live-derived, per-field invalid, submitting, success
 * (form replaced in place by the recommendation readout), error (message at the
 * submit zone, entries preserved). Brief: briefs/start.md sections 6, 7, 8.
 *
 * Motion here is the light craft pass: the urgency annotation and tier preview
 * "seat in" via a short CSS transition; the field-arm/.btn-amber/.press-step
 * classes carry hover/press. Phase 4.5 owns any heavier layer.
 */

// ---- Field-local types ----

type YesNo = "yes" | "no";

interface FieldErrors {
  launchDate?: string;
  chains?: string;
  otherChain?: string;
  raiseTarget?: string;
  vesting?: string;
  staking?: string;
  contractState?: string;
}

type Status = "idle" | "submitting" | "error";

// ---- Helpers ----

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

/** A clean default future date: 10 weeks out, so the idle form is plausible. */
function defaultLaunchDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 70);
  return d.toISOString().slice(0, 10);
}

/** Today (local) as yyyy-mm-dd, for the date input's min attribute. */
function todayIso(): string {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
    .toISOString()
    .slice(0, 10);
}

// ============================================================
// Small presentational pieces (kept in-file; one surface)
// ============================================================

/** Uppercase coordinate-style field label. */
function FieldLabel({
  htmlFor,
  children,
  index,
}: {
  htmlFor?: string;
  children: React.ReactNode;
  index: string;
}) {
  return (
    <div className="mb-(--space-sm) flex items-baseline gap-(--space-sm)">
      <span
        aria-hidden="true"
        className="font-(--font-mono) text-[0.6875rem] tracking-[-0.01em] text-[color-mix(in_oklch,var(--color-pale-cyan)_75%,transparent)]"
        style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
      >
        {index}
      </span>
      <label
        htmlFor={htmlFor}
        className="font-(--font-body) font-[600] text-[0.75rem] uppercase tracking-[0.12em] text-(--color-chalk)"
      >
        {children}
      </label>
    </div>
  );
}

/** Inline per-field error: signal-red, paired with a glyph and words. */
function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p
      id={id}
      role="alert"
      className="mt-(--space-sm) flex items-start gap-(--space-xs) font-(--font-body) text-[0.8125rem] leading-[1.4] text-(--color-signal-red)"
    >
      <CircleAlert
        className="mt-[1px] h-[14px] w-[14px] flex-none"
        strokeWidth={2}
        aria-hidden="true"
      />
      <span>{message}</span>
    </p>
  );
}

/** A two-option yes/no radiogroup (vesting, staking). */
function YesNoGroup({
  name,
  legend,
  legendIndex,
  gloss,
  value,
  onChange,
  errorId,
  error,
}: {
  name: string;
  legend: string;
  legendIndex: string;
  gloss?: string;
  value: YesNo | null;
  onChange: (v: YesNo) => void;
  errorId: string;
  error?: string;
}) {
  const options: Array<{ v: YesNo; label: string }> = [
    { v: "yes", label: "Yes" },
    { v: "no", label: "No" },
  ];
  return (
    <fieldset
      className="min-w-0"
      aria-describedby={
        [gloss ? `${name}-gloss` : null, error ? errorId : null]
          .filter(Boolean)
          .join(" ") || undefined
      }
    >
      <legend className="mb-(--space-sm) flex items-baseline gap-(--space-sm)">
        <span
          aria-hidden="true"
          className="font-(--font-mono) text-[0.6875rem] tracking-[-0.01em] text-[color-mix(in_oklch,var(--color-pale-cyan)_75%,transparent)]"
          style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
        >
          {legendIndex}
        </span>
        <span className="font-(--font-body) font-[600] text-[0.75rem] uppercase tracking-[0.12em] text-(--color-chalk)">
          {legend}
        </span>
      </legend>
      {gloss && (
        <p
          id={`${name}-gloss`}
          className="mb-(--space-sm) font-(--font-body) text-[0.8125rem] leading-[1.4] text-(--color-pale-cyan)"
        >
          {gloss}
        </p>
      )}
      <div role="radiogroup" aria-label={legend} className="flex gap-(--space-sm)">
        {options.map((opt) => {
          const selected = value === opt.v;
          return (
            <button
              key={opt.v}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(opt.v)}
              className={[
                "press-step flex-1 min-h-[44px] border px-(--space-md) py-[10px]",
                "font-(--font-body) font-[600] text-[0.8125rem] uppercase tracking-[0.08em]",
                "rounded-(--radius-control) text-center",
                selected
                  ? "border-l-2 border-l-(--color-amber) border-y-[color-mix(in_oklch,var(--color-chalk)_24%,transparent)] border-r-[color-mix(in_oklch,var(--color-chalk)_24%,transparent)] bg-(--color-raised) text-(--color-chalk)"
                  : "border-[color-mix(in_oklch,var(--color-chalk)_16%,transparent)] bg-(--color-well) text-(--color-pale-cyan)",
              ].join(" ")}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
      <FieldError id={errorId} message={error} />
    </fieldset>
  );
}

// ---- Urgency annotation (derived from the launch date) ----

function UrgencyAnnotation({
  weeks,
  level,
}: {
  weeks: number;
  level: UrgencyLevel;
}) {
  // Normal: neutral, no alarm (brief: > 8 weeks shows no indicator). We render a
  // calm confirming line so the derived weeks-out is always legible.
  if (level === "normal") {
    return (
      <p
        className="mt-(--space-data) flex items-center gap-(--space-sm) font-(--font-body) text-[0.8125rem] leading-[1.4] text-(--color-pale-cyan) transition-opacity duration-(--motion-duration-base)"
        aria-live="polite"
      >
        <span
          className="font-(--font-mono) tabular-nums text-(--color-chalk)"
          style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
        >
          {weeks} weeks out.
        </span>
        <span>Comfortable runway, even for a full multichain build.</span>
      </p>
    );
  }

  if (level === "rush") {
    return (
      <p
        className="mt-(--space-data) flex items-start gap-(--space-sm) border-l-2 border-l-(--color-amber) bg-[color-mix(in_oklch,var(--color-amber)_8%,transparent)] px-(--space-md) py-(--space-sm) font-(--font-body) text-[0.8125rem] leading-[1.45] text-(--color-chalk) transition-opacity duration-(--motion-duration-base)"
        aria-live="polite"
      >
        <ArrowRight
          className="mt-[2px] h-[14px] w-[14px] flex-none text-(--color-amber)"
          strokeWidth={2.5}
          aria-hidden="true"
        />
        <span>
          <span
            className="font-(--font-mono) tabular-nums text-(--color-amber)"
            style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
          >
            {weeks} weeks out.
          </span>{" "}
          Rush-eligible delivery. Doable, with a +20 to 30 percent rush premium
          Etienne will confirm.
        </span>
      </p>
    );
  }

  // critical: < 4 weeks
  return (
    <p
      className="mt-(--space-data) flex items-start gap-(--space-sm) border-l-2 border-l-(--color-amber) bg-[color-mix(in_oklch,var(--color-amber)_10%,transparent)] px-(--space-md) py-(--space-sm) font-(--font-body) text-[0.8125rem] leading-[1.45] text-(--color-chalk) transition-opacity duration-(--motion-duration-base)"
      aria-live="polite"
    >
      <AlertTriangle
        className="mt-[2px] h-[14px] w-[14px] flex-none text-(--color-amber)"
        strokeWidth={2.5}
        aria-hidden="true"
      />
      <span>
        <span
          className="font-(--font-mono) tabular-nums text-(--color-amber)"
          style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
        >
          {weeks === 0 ? "Under 1 week" : `${weeks} week${weeks === 1 ? "" : "s"}`} out.
        </span>{" "}
        Rush tier required, a +20 to 30 percent premium. Tell Etienne today; he
        will say honestly if it is doable.
      </span>
    </p>
  );
}

// ---- Live tier preview (seats in as scope changes) ----

function TierPreview({
  tier,
  reason,
}: {
  tier: TierId;
  reason: string;
}) {
  const meta = TIER_META[tier];
  return (
    <div
      className="border border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)] bg-[color-mix(in_oklch,var(--color-well)_55%,transparent)]"
      aria-live="polite"
    >
      <div className="flex items-center justify-between border-b border-[color-mix(in_oklch,var(--color-chalk)_16%,transparent)] px-(--space-md) py-(--space-sm)">
        <span className="font-(--font-body) font-[600] text-[0.6875rem] uppercase tracking-[0.14em] text-(--color-pale-cyan)">
          Indicated tier
        </span>
        <span
          className="font-(--font-mono) text-[0.6875rem] tracking-[-0.01em] text-[color-mix(in_oklch,var(--color-pale-cyan)_80%,transparent)]"
          style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
        >
          DERIVED / LIVE
        </span>
      </div>
      <div className="px-(--space-md) py-(--space-md)">
        <p className="flex items-center gap-(--space-sm) font-(--font-display) font-[600] text-(--text-title) leading-(--leading-title) text-(--color-chalk)">
          <span
            aria-hidden="true"
            className="inline-block h-[10px] w-[10px] flex-none bg-(--color-amber)"
          />
          {meta.name}
        </p>
        <p className="mt-(--space-sm) font-(--font-body) text-[0.8125rem] leading-[1.45] text-(--color-pale-cyan)">
          {reason}
        </p>
      </div>
    </div>
  );
}

// ============================================================
// Success readout (replaces the form in place)
// ============================================================

function SuccessReadout({
  result,
  onAmend,
}: {
  result: IntakeActionSuccess;
  onAmend: () => void;
}) {
  const [lo, hi] = result.rangeUsd;
  return (
    <div
      className="border border-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)] bg-[color-mix(in_oklch,var(--color-well)_50%,transparent)]"
      role="status"
      aria-live="polite"
    >
      {/* Stamped header */}
      <div className="flex items-center justify-between border-b border-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)] px-(--space-lg) py-(--space-md)">
        <span className="flex items-center gap-(--space-sm) font-(--font-body) font-[600] text-[0.75rem] uppercase tracking-[0.12em] text-(--color-draft-green)">
          <span className="flex h-[18px] w-[18px] flex-none items-center justify-center border border-[color-mix(in_oklch,var(--color-draft-green)_55%,transparent)]">
            <Check className="h-[12px] w-[12px]" strokeWidth={2.5} aria-hidden="true" />
          </span>
          Plan filed
        </span>
        <span
          className="font-(--font-mono) text-[0.6875rem] tracking-[-0.01em] text-(--color-pale-cyan)"
          style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
        >
          SHEET 09 / INTAKE
        </span>
      </div>

      <div className="px-(--space-lg) py-(--space-lg)">
        {/* The matched tier, amber-ticked */}
        <p className="font-(--font-body) font-[600] text-[0.75rem] uppercase tracking-[0.12em] text-(--color-pale-cyan)">
          Recommended tier
        </p>
        <p className="mt-(--space-sm) flex items-center gap-(--space-data) font-(--font-display) font-[600] text-(--text-headline) leading-(--leading-headline) text-(--color-chalk)">
          <span
            aria-hidden="true"
            className="inline-block h-[14px] w-[14px] flex-none bg-(--color-amber)"
          />
          {result.tierName}
        </p>

        {/* Honest range */}
        <p
          className="mt-(--space-md) font-(--font-mono) tabular-nums text-(--text-title) text-(--color-chalk)"
          style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
        >
          {usd.format(lo)} to {usd.format(hi)}
          <span className="ml-(--space-sm) font-(--font-body) text-[0.75rem] uppercase tracking-[0.12em] text-(--color-pale-cyan)">
            USD range
          </span>
        </p>

        {/* Why this tier (from the adapter, authoritative) */}
        <p className="mt-(--space-md) max-w-[60ch] font-(--font-body) text-(--text-body) leading-(--leading-body) text-(--color-chalk)">
          {result.reason}
        </p>

        {/* Rush note when the date triggered it */}
        {result.rushRecommended && (
          <p className="mt-(--space-md) flex items-start gap-(--space-sm) border-l-2 border-l-(--color-amber) bg-[color-mix(in_oklch,var(--color-amber)_8%,transparent)] px-(--space-md) py-(--space-sm) font-(--font-body) text-[0.8125rem] leading-[1.45] text-(--color-chalk)">
            <ArrowRight
              className="mt-[2px] h-[14px] w-[14px] flex-none text-(--color-amber)"
              strokeWidth={2.5}
              aria-hidden="true"
            />
            <span>
              Your date at{" "}
              <span
                className="font-(--font-mono) tabular-nums text-(--color-amber)"
                style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
              >
                {result.weeksOut} week{result.weeksOut === 1 ? "" : "s"}
              </span>{" "}
              puts this in the rush tier. The range above carries a +20 to 30
              percent rush premium, which Etienne will confirm.
            </span>
          </p>
        )}

        {/* Follow-up confirmation */}
        <div className="mt-(--space-lg) border-t border-[color-mix(in_oklch,var(--color-chalk)_16%,transparent)] pt-(--space-md)">
          <p className="max-w-[62ch] font-(--font-body) text-[0.9375rem] leading-[1.55] text-(--color-pale-cyan)">
            Etienne has your plan. He reads these himself and replies within a
            business day from{" "}
            <a
              href="mailto:etienne@aphelion.xyz"
              className="underline-draw !inline !p-0 !text-[0.9375rem] !normal-case !tracking-normal text-(--color-chalk)"
            >
              etienne@aphelion.xyz
            </a>
            , with a tier and an honest read on your date. The call starts at
            &ldquo;when can you start.&rdquo;
          </p>
        </div>

        {/* Next steps */}
        <div className="mt-(--space-lg) flex flex-wrap items-center gap-(--space-md)">
          <Link href="/tiers" className="btn-secondary no-underline">
            See what {result.tierName} includes
          </Link>
          <button type="button" onClick={onAmend} className="btn-ghost">
            <Pencil className="h-[13px] w-[13px]" strokeWidth={2} aria-hidden="true" />
            Amend the plan
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// The form
// ============================================================

export function StartForm() {
  // Field state
  const [launchDate, setLaunchDate] = React.useState<string>(defaultLaunchDate);
  const [chains, setChains] = React.useState<Set<Chain | "other">>(new Set());
  const [otherChain, setOtherChain] = React.useState("");
  const [raise, setRaise] = React.useState<number>(RAISE_DEFAULT);
  const [vesting, setVesting] = React.useState<YesNo | null>(null);
  const [staking, setStaking] = React.useState<YesNo | null>(null);
  const [contractState, setContractState] = React.useState<ContractState | "">("");

  // Flow state
  const [status, setStatus] = React.useState<Status>("idle");
  const [errors, setErrors] = React.useState<FieldErrors>({});
  const [formError, setFormError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState<IntakeActionSuccess | null>(null);

  const min = React.useMemo(() => todayIso(), []);

  // ---- Derived (live) ----
  const chainList = React.useMemo(() => Array.from(chains), [chains]);
  const weeks = React.useMemo(() => weeksUntil(launchDate), [launchDate]);
  const dateValid = React.useMemo(() => {
    if (!launchDate) return false;
    const t = new Date(`${launchDate}T00:00:00`);
    return !Number.isNaN(t.getTime()) && t.getTime() > new Date(min).getTime();
  }, [launchDate, min]);
  const level = urgencyBand(weeks);

  const derivation = {
    chains: chainList,
    hasVesting: vesting === "yes",
    hasStaking: staking === "yes",
    contractState: (contractState || "ready") as ContractState,
  };
  const previewTier = deriveTier(derivation);
  const previewWhy = previewReason(derivation);

  // ---- Field handlers (clear the field's error as the user fixes it) ----
  function clearError(key: keyof FieldErrors) {
    setErrors((e) => {
      if (!e[key]) return e;
      const next = { ...e };
      delete next[key];
      return next;
    });
  }

  function toggleChain(id: Chain | "other") {
    setChains((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    clearError("chains");
  }

  // ---- Client-side validation (mirrors the server action) ----
  function validate(): FieldErrors {
    const e: FieldErrors = {};
    if (!dateValid) {
      e.launchDate = !launchDate
        ? "Add your target listing date so we can read your runway."
        : "That date has passed. Pick the date you are actually launching toward.";
    }
    if (chains.size === 0) {
      e.chains =
        "Pick at least one chain. If you are not sure, choose the one your marketing has already promised.";
    }
    if (chains.has("other") && otherChain.trim().length === 0) {
      e.otherChain = "Name the chain so Etienne can check parity.";
    }
    if (raise < RAISE_MIN || raise > RAISE_MAX) {
      e.raiseTarget = "Set a raise target between $80,000 and $4,200,000.";
    }
    if (vesting === null) e.vesting = "Choose yes or no.";
    if (staking === null) e.staking = "Choose yes or no.";
    if (contractState === "") {
      e.contractState = "Tell us where the contracts stand today.";
    }
    return e;
  }

  async function handleSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    setFormError(null);

    const clientErrors = validate();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      // Move focus to the first errored field's region for keyboard users.
      const firstKey = Object.keys(clientErrors)[0];
      const el = document.getElementById(`field-${firstKey}`);
      el?.focus({ preventScroll: false });
      el?.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }

    setErrors({});
    setStatus("submitting");

    const result: IntakeActionResult = await submitIntake({
      launchDate,
      chains: chainList,
      otherChain,
      raiseTarget: raise,
      hasVesting: vesting === "yes",
      hasStaking: staking === "yes",
      contractState: contractState || "",
    });

    if (result.ok) {
      setSuccess(result);
      setStatus("idle");
      // Scroll the stamped readout into view.
      requestAnimationFrame(() => {
        document
          .getElementById("start-result")
          ?.scrollIntoView({ block: "start", behavior: "smooth" });
      });
      return;
    }

    // Server-side failure: surface field errors and/or the form error, preserve entries.
    setStatus("error");
    if (result.fieldErrors) {
      setErrors((prev) => ({ ...prev, ...result.fieldErrors }));
    }
    setFormError(
      result.formError ??
        "We could not file your plan just now. Your entries are still here. Try again, or email us directly at hello@aphelion.xyz."
    );
  }

  function handleAmend() {
    setSuccess(null);
    setStatus("idle");
    requestAnimationFrame(() => {
      document
        .getElementById("start-form")
        ?.scrollIntoView({ block: "start", behavior: "smooth" });
    });
  }

  const submitting = status === "submitting";

  // ---- Success view replaces the form in place ----
  if (success) {
    return (
      <div id="start-result">
        <SuccessReadout result={success} onAmend={handleAmend} />
      </div>
    );
  }

  return (
    <form id="start-form" onSubmit={handleSubmit} noValidate className="min-w-0">
      {/* ============ BLOCK A: SCHEDULE ============ */}
      <fieldset className="min-w-0 border-0 p-0">
        <legend className="mb-(--space-md) flex w-full items-center gap-(--space-md) border-b border-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)] pb-(--space-sm)">
          <span className="font-(--font-body) font-[600] text-[0.75rem] uppercase tracking-[0.14em] text-(--color-chalk)">
            Schedule
          </span>
          <span
            className="font-(--font-mono) text-[0.6875rem] tracking-[-0.01em] text-[color-mix(in_oklch,var(--color-pale-cyan)_70%,transparent)]"
            style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
          >
            A
          </span>
        </legend>

        {/* Launch date */}
        <div className="mb-(--space-xl)">
          <FieldLabel htmlFor="field-launchDate" index="01">
            Target listing date
          </FieldLabel>
          <input
            id="field-launchDate"
            type="date"
            name="launchDate"
            value={launchDate}
            min={min}
            required
            aria-invalid={errors.launchDate ? true : undefined}
            aria-describedby={errors.launchDate ? "err-launchDate" : "weeks-out"}
            onChange={(e) => {
              setLaunchDate(e.target.value);
              clearError("launchDate");
            }}
            className={[
              "field-arm w-full max-w-[280px]",
              errors.launchDate ? "field-error" : "",
            ].join(" ")}
            style={{ colorScheme: "dark" }}
          />
          <FieldError id="err-launchDate" message={errors.launchDate} />
          {/* Derived weeks-out urgency annotation */}
          {dateValid && !errors.launchDate && (
            <div id="weeks-out">
              <UrgencyAnnotation weeks={weeks} level={level} />
            </div>
          )}
        </div>
      </fieldset>

      {/* ============ BLOCK B: SCOPE ============ */}
      <fieldset className="min-w-0 border-0 p-0">
        <legend className="mb-(--space-md) flex w-full items-center gap-(--space-md) border-b border-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)] pb-(--space-sm)">
          <span className="font-(--font-body) font-[600] text-[0.75rem] uppercase tracking-[0.14em] text-(--color-chalk)">
            Scope
          </span>
          <span
            className="font-(--font-mono) text-[0.6875rem] tracking-[-0.01em] text-[color-mix(in_oklch,var(--color-pale-cyan)_70%,transparent)]"
            style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
          >
            B
          </span>
        </legend>

        {/* Chains (multi-select) */}
        <div className="mb-(--space-xl)">
          <div id="field-chains" tabIndex={-1} className="outline-none">
            <FieldLabel index="02">Chains</FieldLabel>
          </div>
          <p className="mb-(--space-sm) font-(--font-body) text-[0.8125rem] leading-[1.4] text-(--color-pale-cyan)">
            Select every chain this launch needs. Two or more moves you to the
            multichain build.
          </p>
          <div
            role="group"
            aria-label="Chains"
            aria-describedby={errors.chains ? "err-chains" : undefined}
            className="grid grid-cols-2 gap-(--space-sm) sm:grid-cols-3"
          >
            {CHAIN_OPTIONS.map((opt) => {
              const on = chains.has(opt.id);
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleChain(opt.id)}
                  className={[
                    "chip-filter !justify-between !rounded-(--radius-control) !px-(--space-md)",
                    on ? "chip-filter-active" : "",
                  ].join(" ")}
                >
                  <span>{opt.label}</span>
                  <span
                    aria-hidden="true"
                    className="ml-(--space-sm) font-(--font-mono) text-[0.625rem] tracking-[0.02em] opacity-70"
                    style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
                  >
                    {opt.mark}
                  </span>
                </button>
              );
            })}
          </div>
          <FieldError id="err-chains" message={errors.chains} />

          {/* "Other" reveals a name field */}
          {chains.has("other") && (
            <div className="mt-(--space-md)">
              <FieldLabel htmlFor="field-otherChain" index="02b">
                Which chain?
              </FieldLabel>
              <input
                id="field-otherChain"
                type="text"
                name="otherChain"
                value={otherChain}
                placeholder="e.g. Avalanche, Sui, Berachain"
                aria-invalid={errors.otherChain ? true : undefined}
                aria-describedby={errors.otherChain ? "err-otherChain" : undefined}
                onChange={(e) => {
                  setOtherChain(e.target.value);
                  clearError("otherChain");
                }}
                className={[
                  "field-arm w-full max-w-[360px]",
                  errors.otherChain ? "field-error" : "",
                ].join(" ")}
              />
              <FieldError id="err-otherChain" message={errors.otherChain} />
            </div>
          )}
        </div>

        {/* Raise target (range) */}
        <div className="mb-(--space-xl)">
          <div className="flex items-baseline justify-between gap-(--space-md)">
            <FieldLabel htmlFor="field-raiseTarget" index="03">
              Raise target
            </FieldLabel>
            <output
              htmlFor="field-raiseTarget"
              className="font-(--font-mono) tabular-nums text-(--text-title) text-(--color-chalk)"
              style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
            >
              {usd.format(raise)}
            </output>
          </div>
          <input
            id="field-raiseTarget"
            type="range"
            name="raiseTarget"
            min={RAISE_MIN}
            max={RAISE_MAX}
            step={RAISE_STEP}
            value={raise}
            aria-describedby="raise-bounds"
            onChange={(e) => {
              setRaise(Number(e.target.value));
              clearError("raiseTarget");
            }}
            className="halyard-range mt-(--space-sm) w-full"
          />
          <div
            id="raise-bounds"
            className="mt-(--space-xs) flex justify-between font-(--font-mono) text-[0.6875rem] tabular-nums text-[color-mix(in_oklch,var(--color-pale-cyan)_75%,transparent)]"
            style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
          >
            <span>{usd.format(RAISE_MIN)}</span>
            <span className="uppercase tracking-[0.1em]">USD-equivalent, estimate</span>
            <span>{usd.format(RAISE_MAX)}</span>
          </div>
          <FieldError id="err-raiseTarget" message={errors.raiseTarget} />
        </div>

        {/* Vesting + Staking, two-up where space allows */}
        <div className="mb-(--space-xl) grid grid-cols-1 gap-(--space-lg) sm:grid-cols-2">
          <YesNoGroup
            name="vesting"
            legend="Vesting"
            legendIndex="04"
            gloss="Will buyers have a vesting cliff before claiming?"
            value={vesting}
            onChange={(v) => {
              setVesting(v);
              clearError("vesting");
            }}
            errorId="err-vesting"
            error={errors.vesting}
          />
          <YesNoGroup
            name="staking"
            legend="Staking"
            legendIndex="05"
            gloss="Will you offer a staking program?"
            value={staking}
            onChange={(v) => {
              setStaking(v);
              clearError("staking");
            }}
            errorId="err-staking"
            error={errors.staking}
          />
        </div>

        {/* Contract state (select) */}
        <div className="mb-(--space-xl)">
          <FieldLabel htmlFor="field-contractState" index="06">
            Contracts today
          </FieldLabel>
          <div className="relative max-w-[420px]">
            <select
              id="field-contractState"
              name="contractState"
              value={contractState}
              required
              aria-invalid={errors.contractState ? true : undefined}
              aria-describedby={errors.contractState ? "err-contractState" : undefined}
              onChange={(e) => {
                setContractState(e.target.value as ContractState | "");
                clearError("contractState");
              }}
              className={[
                "field-arm w-full appearance-none pr-[40px]",
                contractState === "" ? "text-(--color-pale-cyan)" : "",
                errors.contractState ? "field-error" : "",
              ].join(" ")}
            >
              <option value="" disabled>
                Choose one
              </option>
              {CONTRACT_STATE_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-[14px] top-1/2 -translate-y-1/2 font-(--font-mono) text-[0.75rem] text-(--color-pale-cyan)"
            >
              ▾
            </span>
          </div>
          <FieldError id="err-contractState" message={errors.contractState} />
        </div>
      </fieldset>

      {/* ============ LIVE TIER PREVIEW ============ */}
      <div className="mb-(--space-lg)">
        <TierPreview tier={previewTier} reason={previewWhy} />
      </div>

      {/* ============ SUBMIT ZONE ============ */}
      {/* Server/submission error (entries preserved) */}
      {formError && (
        <div
          role="alert"
          className="mb-(--space-md) flex items-start gap-(--space-sm) border border-[color-mix(in_oklch,var(--color-signal-red)_45%,transparent)] bg-[color-mix(in_oklch,var(--color-signal-red)_10%,transparent)] px-(--space-md) py-(--space-sm)"
        >
          <CircleAlert
            className="mt-[2px] h-[15px] w-[15px] flex-none text-(--color-signal-red)"
            strokeWidth={2}
            aria-hidden="true"
          />
          <p className="font-(--font-body) text-[0.875rem] leading-[1.5] text-(--color-chalk)">
            {formError}
          </p>
        </div>
      )}

      <div className="flex flex-col gap-(--space-md) sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={submitting}
          aria-busy={submitting}
          className="btn-amber w-full sm:w-auto"
        >
          {submitting ? "Filing your plan ..." : "Start the conversation"}
        </button>
        <p className="max-w-[46ch] font-(--font-body) text-[0.8125rem] leading-[1.45] text-(--color-pale-cyan)">
          Etienne reads these himself. Expect a reply within a business day, with
          a tier and an honest read on your date.
        </p>
      </div>
    </form>
  );
}
