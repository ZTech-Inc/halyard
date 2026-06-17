import type { TeamMember } from "@/lib/data/types";
import { TeamPortrait } from "./team-portrait";
import { CreditLine } from "./credit-line";

/**
 * The personnel roster, two registers of one sheet (briefs/team.md Layout
 * Strategy):
 *   - FounderPlate: the two co-founders at the larger scale, as full-width
 *     alternating plates (portrait left / text right, then text left / portrait
 *     right). Bigger portrait, fuller bio.
 *   - ContractorCard: the two contractors at a tighter scale, sat in a denser
 *     two-up band beneath. Same fields, smaller portrait.
 *
 * The scale difference (founders larger, contractors tighter) is what breaks
 * the identical-card-grid anti-pattern while staying one coherent roster. Each
 * entry is a hairline-bounded ruled panel (square, 0px, no shadow), never a
 * soft floating card. Portrait containers carry .hover-lift-step; the whole
 * entry carries data-motion="scroll-reveal" for the Phase 4.5 motion pass.
 */

// ------------------------------------------------------------
// Shared title-block strip: name (display), role + location (coordinate)
// ------------------------------------------------------------

function TitleBlock({
  member,
  index,
  large,
}: {
  member: TeamMember;
  index: string;
  large: boolean;
}) {
  return (
    <div className="flex flex-col gap-[var(--space-xs)]">
      <div className="flex items-baseline justify-between gap-[var(--space-md)]">
        <span className="font-[var(--font-body)] font-[600] text-[0.6875rem] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)]">
          {member.role}
        </span>
        <span
          className="font-[var(--font-mono)] text-[0.6875rem] tracking-[-0.01em] text-[color-mix(in_oklch,var(--color-pale-cyan)_85%,transparent)]"
          style={{ fontFeatureSettings: '"tnum" 1, "liga" 0' }}
          aria-hidden="true"
        >
          {index}
        </span>
      </div>
      <h3
        className={
          large
            ? "font-[var(--font-display)] font-[600] text-[var(--text-headline)] leading-[var(--leading-headline)] tracking-[var(--tracking-headline)] text-[var(--color-chalk)]"
            : "font-[var(--font-display)] font-[600] text-[var(--text-title)] leading-[var(--leading-title)] tracking-[var(--tracking-headline)] text-[var(--color-chalk)]"
        }
      >
        {member.name}
      </h3>
      <span className="font-[var(--font-body)] font-[600] text-[0.6875rem] uppercase tracking-[0.14em] text-[var(--color-pale-cyan)]">
        {member.location}
      </span>
    </div>
  );
}

// ------------------------------------------------------------
// FounderPlate: large alternating portrait / text band
// ------------------------------------------------------------

interface FounderPlateProps {
  member: TeamMember;
  /** Sheet coordinate index, e.g. "01 / 04". */
  index: string;
  /** When true, the portrait sits on the right (text left). */
  reverse?: boolean;
  /** Eager-load the first founder's portrait (above the fold). */
  priority?: boolean;
}

export function FounderPlate({
  member,
  index,
  reverse = false,
  priority = false,
}: FounderPlateProps) {
  return (
    <article
      data-motion="scroll-reveal"
      className="grid grid-cols-1 items-stretch gap-[var(--space-lg)] border-t-2 border-[color-mix(in_oklch,var(--color-chalk)_30%,transparent)] pt-[var(--space-lg)] md:grid-cols-12 md:gap-[var(--space-xl)]"
    >
      {/* Portrait: the load-bearing visual, large tier. */}
      <div
        className={[
          "hover-lift-step",
          "md:col-span-5",
          reverse ? "md:order-2" : "md:order-1",
        ].join(" ")}
      >
        <TeamPortrait
          slot={member.portraitSlot}
          name={member.name}
          priority={priority}
          sizes="(max-width: 768px) 100vw, 40vw"
        />
      </div>

      {/* Text column: title-block, bio at measure, credit line. */}
      <div
        className={[
          "flex flex-col gap-[var(--space-md)]",
          "md:col-span-7 md:justify-center",
          reverse ? "md:order-1" : "md:order-2",
        ].join(" ")}
      >
        <TitleBlock member={member} index={index} large />
        <p className="max-w-[60ch] font-[var(--font-body)] text-[var(--text-body)] leading-[var(--leading-body)] text-[var(--color-chalk)]">
          {member.bio}
        </p>
        <CreditLine credit={member.launchCredit} />
      </div>
    </article>
  );
}

// ------------------------------------------------------------
// ContractorCard: tighter portrait-led entry for the two-up band
// ------------------------------------------------------------

interface ContractorCardProps {
  member: TeamMember;
  index: string;
}

export function ContractorCard({ member, index }: ContractorCardProps) {
  return (
    <article
      data-motion="scroll-reveal"
      className="flex flex-col gap-[var(--space-md)] border-t border-[color-mix(in_oklch,var(--color-chalk)_22%,transparent)] pt-[var(--space-md)]"
    >
      {/* Portrait: smaller tier than founders. */}
      <div className="hover-lift-step max-w-[280px]">
        <TeamPortrait
          slot={member.portraitSlot}
          name={member.name}
          sizes="(max-width: 768px) 70vw, 22vw"
        />
      </div>

      <TitleBlock member={member} index={index} large={false} />
      <p className="max-w-[58ch] font-[var(--font-body)] text-[0.9375rem] leading-[1.6] text-[var(--color-chalk)]">
        {member.bio}
      </p>
      <CreditLine credit={member.launchCredit} compact />
    </article>
  );
}
