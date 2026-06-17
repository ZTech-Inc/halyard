"use client";

import Image from "next/image";

// Typed image manifest. The single resolver for the site's raster imagery:
// components import from here and never hardcode an image URL, so "prefer
// generated, fall back to stock" is resolved once, here.
//
// This is a committed blueprint-dark site (cyanotype ground on every public
// surface). The drawing is the interface: nearly every structural "image" on
// the site (the module diagrams, the vesting curve, the cap meter, the
// presale-to-claim-to-stake flow, the EVM-and-Solana parity drawing, the
// re-skinning schematic, the launch-sequence timeline, the tier matrix, the
// plan-paper admin preview) is built INLINE by the craft runner in CSS/SVG and
// is NOT a manifest entry. See .portfolio-factory/imagery-plan.md section 2C.
//
// The launch console signature element is an animated SVG owned by the Phase
// 4.5 motion-designer (imagery-plan.md section 2D), also not a manifest entry.
//
// What IS in this manifest:
//   - team.portrait.*  the four team portraits (the one photographic surface;
//                       generated when codex is available, else the verified
//                       Unsplash fallback). Warm working portraits that read on
//                       the cool blue ground as-is; no dark variant.
//   - og.default        the Open Graph / social-card image (Unsplash fallback
//                       by design; not rendered on-page).
//
// Entry shapes:
//   single-source:  { src: string; alt: string; width: number; height: number }
//   themed:         { light: string; dark: string; alt: string; width: number; height: number }
//
// public/generated/<page>/<leaf>.png: custom-generated images placed by
// image-gen agents. Until delivered, portrait slots resolve to their fallback.
// Stock fallbacks are valid Unsplash URLs of the form
//   https://images.unsplash.com/photo-{id}?auto=format&fit=crop&w={width}&q=80
// (every id below was verified to return HTTP 200; never invent a photo id,
// a bad id shows a broken image, which is a bug).

export type SingleSourceEntry = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ThemedEntry = {
  light: string;
  dark: string;
  alt: string;
  width: number;
  height: number;
};

export type ImageEntry = SingleSourceEntry | ThemedEntry;

// The manifest. The four portrait slots have been generated and delivered, so
// they point at /generated/team/<leaf>.png (their verified Unsplash URLs remain
// recorded in imagery-plan.md as the documented fallback). The og slot stays on
// its fallback by design. No slot carries a dark variant:
// the portraits are warm photographs that read correctly on the dark ground,
// and every dark-surface schematic is drawn inline by the craft runner in the
// dark blueprint palette (the one plan-paper inversion is a CSS theme, not a
// paired raster). See imagery-plan.md sections 1 and 2.
export const images = {
  // --- Team portraits (cohesion group: team-portraits) ---------------------
  // where-rendered: /team personnel roster, hairline-bounded ruled panels at
  // full opacity on the cyanotype ground; founders larger than contractors.
  "team.portrait.etienne": {
    src: "/generated/team/etienne.png",
    alt: "Etienne Varga, Aphelion co-founder, photographed plainly against a neutral wall in warm daylight.",
    width: 1024,
    height: 1280,
  },
  "team.portrait.priya": {
    src: "/generated/team/priya.png",
    alt: "Priya Sundaram, Aphelion co-founder, photographed plainly against a neutral wall in warm daylight.",
    width: 1024,
    height: 1280,
  },
  "team.portrait.wei-lin": {
    src: "/generated/team/wei-lin.png",
    alt: "Wei Lin Tan, Aphelion contract engineer in Singapore, a plain working portrait in warm daylight.",
    width: 1024,
    height: 1280,
  },
  "team.portrait.joelle": {
    src: "/generated/team/joelle.png",
    alt: "Joelle Berard, Aphelion frontend and admin-panel engineer in Toronto, a plain working portrait in warm daylight.",
    width: 1024,
    height: 1280,
  },

  // --- Open Graph / social card (fallback-only by design) ------------------
  // where-rendered: app metadata (og:image / twitter:image), 1200x630 social
  // preview card; not rendered on-page. A real-looking technical / drafting
  // workspace, blueprint-adjacent, no crypto imagery.
  "og.default": {
    src: "https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=1200&h=630&q=80",
    alt: "A drafting and engineering workspace with plans and instruments, the launch plan on the table.",
    width: 1200,
    height: 630,
  },
} as const;

export type ImageSlot = keyof typeof images;

export function getImage(
  slot: ImageSlot,
  theme: "light" | "dark" = "dark"
): SingleSourceEntry {
  const entry = images[slot] as ImageEntry;
  if ("src" in entry) {
    return entry;
  }
  return {
    src: theme === "light" ? entry.light : entry.dark,
    alt: entry.alt,
    width: entry.width,
    height: entry.height,
  };
}

interface ThemedImageProps {
  slot: ImageSlot;
  theme?: "light" | "dark";
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export function ThemedImage({
  slot,
  theme = "dark",
  className,
  priority,
  sizes,
}: ThemedImageProps) {
  const entry = getImage(slot, theme);
  return (
    <Image
      src={entry.src}
      alt={entry.alt}
      width={entry.width}
      height={entry.height}
      className={className}
      priority={priority}
      sizes={sizes}
    />
  );
}
