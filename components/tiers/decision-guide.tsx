import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * DecisionGuide: "Which tier am I", as an honest decision branch, NOT a quiz.
 *
 * Three plainly-stated branches keyed to the three real variables (chains,
 * date pressure, staking scope), written as a launch director's counsel,
 * including when the cheaper tier is genuinely the right call. Drawn in the
 * blueprint language: ruled panels with a coordinate index and a leader rule,
 * no interactivity, no funnel. (briefs/tiers.md Layout 4, Content.)
 *
 * One amber accent: the named tier each branch lands on is set in chalk with
 * weight; amber is reserved for the page CTA and the schedule's recommended
 * tick, so this guide stays in chalk/pale-cyan linework and does not spend it.
 */

interface Branch {
  index: string;
  variable: string;
  question: string;
  body: React.ReactNode;
  lands: string;
}

const BRANCHES: Branch[] = [
  {
    index: "A",
    variable: "Chains",
    question: "How many chains, and is Solana one of them?",
    body: (
      <>
        One chain, presale only: Starter is enough, do not pay for scope you
        will not run. One chain with vesting or staking: Presale + Vesting +
        Staking. If marketing already promised Solana alongside an EVM chain,
        you are in Full Multichain. Do not let anyone tell you a single-chain
        deploy covers a two-chain promise; the reconcile-at-close work is the
        whole point.
      </>
    ),
    lands: "Starter, or Full Multichain if a second chain is already promised",
  },
  {
    index: "B",
    variable: "Date pressure",
    question: "How much slack is between now and your listing date?",
    body: (
      <>
        Six weeks or more with a clear scope: any tier ships on time at its base
        price. Under six weeks, or a date you cannot move: add the rush
        guarantee, and lean to a tier that includes a support window so someone
        is in the room at T-zero. A hard date with no on-call is the
        configuration that goes wrong at 2am.
      </>
    ),
    lands: "Add the rush guarantee; prefer a tier with a support window",
  },
  {
    index: "C",
    variable: "Staking scope",
    question: "Do your tokenomics have vesting cliffs or a staking program?",
    body: (
      <>
        Vesting cliffs, a claim page, and a staking program with rewards need
        the admin panel an ops lead actually runs, so that is Presale + Vesting +
        Staking at the least. Presale only, no cliffs, no staking yet: Starter
        covers it honestly, and you can add the rest later without a rebuild.
      </>
    ),
    lands: "Presale + Vesting + Staking once cliffs or staking enter the plan",
  },
];

function DecisionGuide() {
  return (
    <div className="flex flex-col gap-0 border-t border-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)]">
      {BRANCHES.map((branch, i) => (
        <div
          key={branch.index}
          className={cn(
            "grid gap-(--space-md) py-(--space-lg)",
            // coordinate index column + content
            "grid-cols-[auto_1fr] sm:grid-cols-[auto_minmax(0,18rem)_1fr]",
            i > 0 &&
              "border-t border-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)]"
          )}
        >
          {/* Coordinate index: title-block furniture */}
          <div className="flex flex-col items-start gap-[4px]">
            <span
              aria-hidden="true"
              className="font-(--font-mono) tabular-nums text-[0.8125rem] text-(color:--color-pale-cyan) opacity-70"
            >
              {branch.index}
            </span>
            <span
              aria-hidden="true"
              className="block w-[18px] h-[2px] bg-[color-mix(in_oklch,var(--color-chalk)_30%,transparent)]"
            />
          </div>

          {/* The variable + the question (left rail on wide) */}
          <div className="flex flex-col gap-[6px] col-span-1 sm:col-auto">
            <span className="font-(--font-body) font-[600] text-[0.625rem] uppercase tracking-[0.12em] text-(color:--color-pale-cyan)">
              {branch.variable}
            </span>
            <h3 className="font-(--font-display) font-[600] text-[1.125rem] leading-[1.15] tracking-(--tracking-headline) text-(color:--color-chalk)">
              {branch.question}
            </h3>
          </div>

          {/* The counsel + where it lands */}
          <div className="flex flex-col gap-(--space-data) col-span-2 sm:col-auto">
            <p className="font-(--font-body) text-(length:--text-body) leading-[1.65] text-(color:--color-chalk) max-w-[68ch]">
              {branch.body}
            </p>
            <p className="flex items-baseline gap-[8px] font-(--font-body) text-[0.8125rem] leading-[1.4] text-(color:--color-pale-cyan)">
              <span
                aria-hidden="true"
                className="font-(--font-mono) text-(color:--color-pale-cyan) opacity-70"
              >
                {"->"}
              </span>
              <span>
                <span className="font-(--font-body) font-[600] text-[0.625rem] uppercase tracking-[0.12em] text-(color:--color-pale-cyan)">
                  Lands on:{" "}
                </span>
                <span className="text-(color:--color-chalk)">{branch.lands}</span>
              </span>
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export { DecisionGuide };
