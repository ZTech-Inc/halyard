import { Check, Circle, Dot, Pause } from "lucide-react";
import type { LaunchStatus } from "@/lib/data/types";

/**
 * StatusTag: the launch status, color paired with a glyph and a word (never
 * color-alone). Amber outranks the sub-states: amber means live / claim-open;
 * drafting-green is completed / vesting (a confirmed, on-track state); signal-red
 * is paused. Square, hairline-ruled, uppercase Archivo label.
 */

type StatusMeta = {
  label: string;
  tone: "amber" | "green" | "red" | "neutral";
  Icon: typeof Check;
};

const STATUS_META: Record<LaunchStatus, StatusMeta> = {
  "presale-live": { label: "Presale live", tone: "amber", Icon: Dot },
  "claim-open": { label: "Claim open", tone: "amber", Icon: Dot },
  vesting: { label: "Vesting", tone: "green", Icon: Circle },
  completed: { label: "Completed", tone: "green", Icon: Check },
  paused: { label: "Paused", tone: "red", Icon: Pause },
};

const TONE_COLOR: Record<StatusMeta["tone"], string> = {
  amber: "var(--color-amber)",
  green: "var(--color-draft-green)",
  red: "var(--color-signal-red)",
  neutral: "var(--color-pale-cyan)",
};

export function StatusTag({
  status,
  size = "default",
}: {
  status: LaunchStatus;
  size?: "default" | "lg";
}) {
  const meta = STATUS_META[status];
  const color = TONE_COLOR[meta.tone];
  const live = meta.tone === "amber";
  return (
    <span
      className="inline-flex items-center gap-[6px] border uppercase"
      style={{
        color,
        borderColor: `color-mix(in oklch, ${color} 45%, transparent)`,
        backgroundColor: `color-mix(in oklch, ${color} 10%, transparent)`,
        borderRadius: "var(--radius-control)",
        padding: size === "lg" ? "6px 12px" : "4px 9px",
        fontFamily: "var(--font-body)",
        fontWeight: 600,
        fontSize: size === "lg" ? "0.8125rem" : "0.6875rem",
        letterSpacing: "0.1em",
        // live statuses carry the one permitted warm halo, small + bounded
        boxShadow: live
          ? "0 0 12px -4px color-mix(in oklch, var(--color-amber) 55%, transparent)"
          : "none",
      }}
    >
      <meta.Icon
        aria-hidden="true"
        size={size === "lg" ? 14 : 12}
        strokeWidth={2.5}
        fill={meta.Icon === Dot || meta.Icon === Circle ? color : "none"}
      />
      {meta.label}
    </span>
  );
}
