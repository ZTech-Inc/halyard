"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Dialog: restyled to DESIGN.md tokens (Halyard / Aphelion Labs).
 *
 * Blueprint modal aesthetic:
 *   - Centered modal with backdrop dim (semi-transparent cyanotype overlay)
 *   - Focus trap via Radix Dialog primitives
 *   - Escape + click-outside to close (Radix default behavior)
 *   - Full-screen sheet on mobile (<=640px)
 *   - 0px radius (--radius-structural: drafting-sharp)
 *   - Chalk-white 1px hairline border
 *   - No drop shadow (No-Shadow Rule)
 *   - Cyanotype-ground background (--color-ground)
 *
 * Built on top of the native <dialog> element via a controlled pattern
 * so we keep the Radix focus-trap behavior through a lightweight wrapper.
 * Uses the @radix-ui/react-dialog or headless pattern with our own styling.
 *
 * NOTE: This implementation uses a native React portal + dialog element
 * approach compatible with the existing @base-ui/react/dialog import.
 * The Radix-based focus trap, Escape key, and click-outside dismiss are
 * all preserved from the base-ui Dialog primitive.
 */

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { XIcon } from "lucide-react";

/* Root / Trigger / Portal / Close are thin pass-throughs */
function Dialog({ ...props }: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

function DialogTrigger({ ...props }: DialogPrimitive.Trigger.Props) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

function DialogPortal({ ...props }: DialogPrimitive.Portal.Props) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}

function DialogClose({ ...props }: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

/* Backdrop: semi-transparent cyanotype dim, no blur (matte print) */
function DialogOverlay({
  className,
  ...props
}: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      className={cn(
        "fixed inset-0 isolate z-50",
        "bg-[color-mix(in_oklch,var(--color-well-deep)_80%,transparent)]",
        // Fade-in/out via base-ui data attributes
        "duration-[var(--motion-duration-fast)]",
        "data-[open]:opacity-100 data-[closed]:opacity-0",
        "transition-opacity ease-[var(--motion-ease-out)]",
        className
      )}
      {...props}
    />
  );
}

/* Popup: centered modal, 0px radius, chalk hairline, cyanotype bg */
function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: DialogPrimitive.Popup.Props & {
  showCloseButton?: boolean;
}) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Popup
        data-slot="dialog-content"
        className={cn(
          // Positioning: centered on desktop, sheet on mobile
          "fixed z-50 outline-none",
          // Desktop: centered
          "sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2",
          "sm:w-full sm:max-w-lg",
          // Mobile: full-screen sheet sliding up
          "max-sm:bottom-0 max-sm:left-0 max-sm:right-0 max-sm:top-auto max-sm:w-full max-sm:max-w-none",
          // Blueprint surface: ground bg, chalk hairline, 0px radius
          "bg-[var(--color-ground)]",
          "border border-[color-mix(in_oklch,var(--color-chalk)_24%,transparent)]",
          "rounded-none",
          "p-[24px]",
          // Entry animation via base-ui data attributes
          "duration-[var(--motion-duration-base)]",
          "data-[open]:opacity-100 data-[closed]:opacity-0",
          "sm:data-[open]:scale-100 sm:data-[closed]:scale-95",
          "transition-[opacity,transform] ease-[var(--motion-ease-out-strong)]",
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            className={cn(
              "absolute top-[12px] right-[12px]",
              "inline-flex items-center justify-center",
              "w-[32px] h-[32px] min-w-[44px] min-h-[44px]",
              // ghost style: transparent, pale-cyan icon
              "bg-transparent border-none cursor-pointer",
              "text-[var(--color-pale-cyan)]",
              "transition-colors duration-[var(--motion-duration-fast)]",
              "hover:text-[var(--color-chalk)]",
              "focus-visible:outline-2 focus-visible:outline-[var(--color-chalk)] focus-visible:outline-offset-2"
            )}
          >
            <XIcon size={16} />
            <span className="sr-only">Close</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Popup>
    </DialogPortal>
  );
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn(
        "flex flex-col gap-[8px]",
        "pb-[16px] mb-[16px]",
        "border-b border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)]",
        className
      )}
      {...props}
    />
  );
}

function DialogFooter({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "flex flex-col-reverse gap-[8px] sm:flex-row sm:justify-end",
        "pt-[16px] mt-[16px]",
        "border-t border-[color-mix(in_oklch,var(--color-chalk)_18%,transparent)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn(
        "font-[var(--font-display)] font-[600] text-[var(--text-title)]",
        "leading-[var(--leading-title)] tracking-[var(--tracking-headline)]",
        "text-[var(--color-chalk)]",
        className
      )}
      {...props}
    />
  );
}

function DialogDescription({
  className,
  ...props
}: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn(
        "text-[0.875rem] text-[var(--color-pale-cyan)]",
        "leading-[1.55]",
        className
      )}
      {...props}
    />
  );
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
};
