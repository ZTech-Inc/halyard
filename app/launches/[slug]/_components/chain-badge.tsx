import type { Chain, Network } from "@/lib/data/types";
import { CHAIN_META } from "@/lib/launch-detail";

/**
 * ChainBadge: a square, hairline-ruled chain mark carrying the two-letter mark
 * plus the chain name (never color-alone). Optionally annotates the network
 * (mainnet / testnet) as a small uppercase label, so a testnet demo is labeled
 * honestly. The mark sits in a recessed well; the whole badge is chalk on the
 * blue ground, no chain-brand colors (the One Signal Rule: only amber is warm).
 */
export function ChainBadge({
  chain,
  network,
  size = "default",
}: {
  chain: Chain;
  network?: Network;
  size?: "sm" | "default";
}) {
  const meta = CHAIN_META[chain];
  const isSm = size === "sm";
  return (
    <span
      className="inline-flex items-center border"
      style={{
        gap: isSm ? "6px" : "8px",
        borderColor: "color-mix(in oklch, var(--color-chalk) 18%, transparent)",
        backgroundColor: "var(--color-well)",
        borderRadius: "var(--radius-structural)",
        padding: isSm ? "2px 7px 2px 2px" : "3px 10px 3px 3px",
        color: "var(--color-chalk)",
      }}
    >
      <span
        aria-hidden="true"
        className="inline-flex items-center justify-center"
        style={{
          width: isSm ? "18px" : "22px",
          height: isSm ? "18px" : "22px",
          backgroundColor: "var(--color-ground)",
          color: "var(--color-pale-cyan)",
          fontFamily: "var(--font-mono)",
          fontWeight: 600,
          fontSize: isSm ? "0.5625rem" : "0.625rem",
          letterSpacing: "0",
          border: "1px solid color-mix(in oklch, var(--color-chalk) 14%, transparent)",
        }}
      >
        {meta.mark}
      </span>
      <span
        style={{
          fontFamily: "var(--font-body)",
          fontWeight: 600,
          fontSize: isSm ? "0.6875rem" : "0.75rem",
          letterSpacing: "0.06em",
          textTransform: "uppercase",
        }}
      >
        {meta.label}
      </span>
      {network && (
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 600,
            fontSize: isSm ? "0.5625rem" : "0.625rem",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color:
              network === "testnet"
                ? "var(--color-pale-cyan)"
                : "var(--color-draft-green)",
            paddingLeft: "2px",
          }}
        >
          {network}
        </span>
      )}
    </span>
  );
}
