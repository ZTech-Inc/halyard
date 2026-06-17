"use client";

import * as React from "react";
import Image from "next/image";
import { getImage, type ImageSlot } from "@/lib/images";
import { cn } from "@/lib/utils";

/**
 * TeamPortrait: the load-bearing visual of /team.
 *
 * Reads the portrait from the image manifest (lib/images.tsx) by slot key, so
 * no URL is hardcoded; renders it with next/image at the size its tier needs
 * (founders larger than contractors, controlled by the parent's box + the
 * `sizes` prop). The portraits are warm photographs on the cyanotype ground;
 * no themed dark variant applies (imagery-plan.md section 1: warm-on-cool is
 * the intent), so we always resolve the manifest's single source.
 *
 * Image-error contract (briefs/team.md Key States): a portrait that fails to
 * load never shows a broken <img>. It falls back to a ruled monogram tile, the
 * person's initials in the Saira display face on a value-stepped panel with a
 * hairline border, so the roster stays intact and on-brand.
 *
 * The container carries the 4:5 aspect ratio so the grid aligns whether the
 * photo or the monogram is showing, and the photo is `object-cover` so it
 * crops cleanly to the ruled panel.
 */

interface TeamPortraitProps {
  /** Manifest slot key, e.g. "team.portrait.etienne". */
  slot: string;
  /** Person's full name; drives the monogram initials and the fallback label. */
  name: string;
  /** next/image `sizes` for this render tier. */
  sizes: string;
  /** Eager-load the first founder portrait (above the fold). */
  priority?: boolean;
  className?: string;
}

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return (parts[0]![0]! + parts[parts.length - 1]![0]!).toUpperCase();
}

export function TeamPortrait({
  slot,
  name,
  sizes,
  priority = false,
  className,
}: TeamPortraitProps) {
  const [failed, setFailed] = React.useState(false);
  const entry = getImage(slot as ImageSlot);

  return (
    <div
      className={cn(
        // The ruled panel: 4:5 box, value-stepped well, hairline edge, square.
        "relative aspect-[4/5] w-full overflow-hidden",
        "bg-[var(--color-well)]",
        "border border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)]",
        className
      )}
    >
      {failed ? (
        // Monogram fallback: initials in Saira on a value-stepped panel.
        <div
          role="img"
          aria-label={`${name}. Portrait unavailable; initials shown in its place.`}
          className={cn(
            "absolute inset-0 flex items-center justify-center",
            "bg-[var(--color-raised)]"
          )}
        >
          {/* Ruled corner ticks, the drawing's frame furniture */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[var(--space-md)] border border-[color-mix(in_oklch,var(--color-chalk)_14%,transparent)]"
          />
          <span
            aria-hidden="true"
            className="font-[var(--font-display)] font-[600] text-[clamp(2.5rem,7vw,4rem)] leading-none tracking-[-0.01em] text-[color-mix(in_oklch,var(--color-chalk)_72%,transparent)]"
          >
            {initialsOf(name)}
          </span>
        </div>
      ) : (
        <Image
          src={entry.src}
          alt={entry.alt}
          fill
          sizes={sizes}
          priority={priority}
          onError={() => setFailed(true)}
          className="object-cover object-center"
        />
      )}
    </div>
  );
}
