"use client";

import * as React from "react";
import { Loader2, Check, ArrowRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { CHAIN_META } from "@/lib/launch-detail";
import { SALE_CHAIN, WRONG_NETWORK_CHAIN } from "@/lib/console/demo-sim";

/**
 * The network-switch modal: the same centered, focus-trapped dialog pattern as
 * the wallet picker. Reached from the wrong-network state. It switches from the
 * wallet's current network (Ethereum, in the demo) to the sale's network (Base)
 * and returns the buyer to where they were, with the cap meter preserved.
 */

interface NetworkSwitchModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Called when the switch resolves; the orchestrator clears the wrong-network. */
  onSwitched: () => void;
}

type Phase = "confirm" | "switching" | "done";

export function NetworkSwitchModal({
  open,
  onOpenChange,
  onSwitched,
}: NetworkSwitchModalProps) {
  const [phase, setPhase] = React.useState<Phase>("confirm");
  const timer = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  // Reset on close (in the close event, not an effect) so a reopen starts clean.
  const handleOpenChange = (next: boolean) => {
    if (!next) {
      if (timer.current) window.clearTimeout(timer.current);
      setPhase("confirm");
    }
    onOpenChange(next);
  };

  const from = CHAIN_META[WRONG_NETWORK_CHAIN];
  const to = CHAIN_META[SALE_CHAIN];

  const doSwitch = () => {
    setPhase("switching");
    timer.current = window.setTimeout(() => {
      setPhase("done");
      timer.current = window.setTimeout(() => {
        onSwitched();
        handleOpenChange(false);
      }, 650);
    }, 850);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[440px]">
        <DialogHeader>
          <DialogTitle>Switch network</DialogTitle>
          <DialogDescription>
            This sale runs on {to.label}. Switch and the cap meter picks up where
            it left off.
          </DialogDescription>
        </DialogHeader>

        {/* The from -> to schematic, drawn as two ruled chain plates */}
        <div className="mb-[16px] flex items-center gap-[12px]">
          <ChainPlate mark={from.mark} label={from.label} muted />
          <ArrowRight
            size={18}
            className="flex-none text-[var(--color-pale-cyan)]"
            aria-hidden="true"
          />
          <ChainPlate mark={to.mark} label={to.label} />
        </div>

        {phase === "confirm" && (
          <div className="flex flex-col gap-[8px] sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => handleOpenChange(false)}
              className="btn-secondary press-step justify-center"
            >
              Stay on {from.label}
            </button>
            <button
              type="button"
              onClick={doSwitch}
              className="btn-amber press-step justify-center"
            >
              Switch to {to.label}
            </button>
          </div>
        )}

        {phase === "switching" && (
          <div
            className="flex flex-col items-center gap-[10px] py-[14px] text-center"
            aria-live="polite"
          >
            <Loader2
              size={26}
              className="animate-spin text-[var(--color-amber)]"
              aria-hidden="true"
            />
            <p className="font-[var(--font-body)] text-[0.875rem] text-[var(--color-pale-cyan)]">
              Switching to {to.label}. Sandboxed; no wallet prompt is shown.
            </p>
          </div>
        )}

        {phase === "done" && (
          <div
            className="flex flex-col items-center gap-[8px] py-[14px] text-center"
            aria-live="polite"
          >
            <span className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[color-mix(in_oklch,var(--color-draft-green)_18%,transparent)] text-[var(--color-draft-green)]">
              <Check size={18} strokeWidth={2.5} aria-hidden="true" />
            </span>
            <p className="font-[var(--font-display)] text-[1rem] font-[500] text-[var(--color-draft-green)]">
              On {to.label}
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function ChainPlate({
  mark,
  label,
  muted = false,
}: {
  mark: string;
  label: string;
  muted?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-1 items-center gap-[8px] border p-[10px]",
        muted
          ? "border-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)] bg-[var(--color-well)] opacity-70"
          : "border-[color-mix(in_oklch,var(--color-amber)_45%,transparent)] bg-[color-mix(in_oklch,var(--color-amber)_8%,transparent)]"
      )}
    >
      <span
        className={cn(
          "flex h-[26px] w-[26px] flex-none items-center justify-center font-[var(--font-mono)] text-[0.6875rem] font-[450]",
          "border",
          muted
            ? "border-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)] text-[var(--color-pale-cyan)]"
            : "border-[var(--color-amber)] text-[var(--color-amber)]"
        )}
        aria-hidden="true"
      >
        {mark}
      </span>
      <span
        className={cn(
          "font-[var(--font-display)] text-[0.9375rem] font-[500]",
          muted ? "text-[var(--color-pale-cyan)]" : "text-[var(--color-chalk)]"
        )}
      >
        {label}
      </span>
    </div>
  );
}
