"use client";

import * as React from "react";
import { Check, Copy, ArrowUpRight } from "lucide-react";
import type { Chain, ContractRole, Network } from "@/lib/data/types";
import { ROLE_LABEL, explorerFor } from "@/lib/launch-detail";

/**
 * ContractRow: one deployed contract as a ruled line of
 * label -> monospace address -> copy control -> explorer link.
 *
 * The copy control writes the FULL address to the clipboard and confirms
 * in-voice (a drafting-green check + "Copied" for ~1.5s, never color-alone),
 * via the .copy-affordance / .copy-affordance-copied classes. The explorer link
 * opens the correct explorer in a new tab (rel="noopener noreferrer") and uses
 * the .press-step affordance. The address itself wraps (break-all) on narrow so
 * it never shrinks below legibility and never overflows its cell.
 */
export function ContractRow({
  role,
  address,
  chain,
  network,
}: {
  role: ContractRole;
  address: string;
  chain: Chain;
  network: Network;
}) {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const explorer = explorerFor(chain, network, address);
  const roleLabel = ROLE_LABEL[role];

  React.useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(address);
    } catch {
      // Clipboard API unavailable (insecure context); fall back to a hidden
      // textarea + execCommand so the affordance still works.
      const ta = document.createElement("textarea");
      ta.value = address;
      ta.setAttribute("readonly", "");
      ta.style.position = "absolute";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
        // give up silently; nothing destructive happened
      }
      document.body.removeChild(ta);
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div
      className="grid items-center gap-x-[12px] gap-y-[4px] py-[10px] border-b last:border-b-0"
      style={{
        borderColor: "color-mix(in oklch, var(--color-chalk) 12%, transparent)",
        gridTemplateColumns: "minmax(0, 1fr) auto auto",
      }}
    >
      {/* Role label + address stack (label sits above the address) */}
      <div className="min-w-0 flex flex-col gap-[3px]">
        <span
          className="uppercase"
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 600,
            fontSize: "0.6875rem",
            letterSpacing: "0.12em",
            color: "var(--color-pale-cyan)",
          }}
        >
          {roleLabel}
        </span>
        <code
          className="font-mono"
          style={{
            fontSize: "var(--text-data)",
            lineHeight: 1.45,
            color: "var(--color-chalk)",
            wordBreak: "break-all",
            overflowWrap: "anywhere",
          }}
        >
          {address}
        </code>
      </div>

      {/* Copy control */}
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy ${roleLabel} contract address`}
        className={`copy-affordance${copied ? " copy-affordance-copied" : ""}`}
        style={{ alignSelf: "start" }}
      >
        {copied ? (
          <span className="inline-flex items-center gap-[4px]">
            <Check aria-hidden="true" size={15} strokeWidth={2.5} />
            <span
              className="uppercase"
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 600,
                fontSize: "0.625rem",
                letterSpacing: "0.1em",
              }}
            >
              Copied
            </span>
          </span>
        ) : (
          <Copy aria-hidden="true" size={15} strokeWidth={2} />
        )}
      </button>

      {/* Explorer link */}
      <a
        href={explorer.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${roleLabel} contract on ${explorer.name}`}
        className="press-step inline-flex items-center justify-center"
        style={{
          alignSelf: "start",
          minHeight: "44px",
          minWidth: "44px",
          color: "var(--color-pale-cyan)",
          borderRadius: "var(--radius-control)",
        }}
        title={`Open on ${explorer.name}`}
      >
        <ArrowUpRight aria-hidden="true" size={16} strokeWidth={2} />
      </a>
    </div>
  );
}
