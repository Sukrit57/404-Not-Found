import * as React from "react";

import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* NEXA · GlowButton                                                   */
/* Primary interaction primitive: gradient CTAs with ambient neon      */
/* halos, plus quiet glass/ghost treatments for secondary actions.     */
/* ------------------------------------------------------------------ */

/** Visual treatment of the button. */
export type GlowVariant = "primary" | "secondary" | "ghost" | "danger" | "success";

/** Size scale — `"icon"` renders a square icon-only button. */
export type GlowSize = "sm" | "md" | "lg" | "icon";

const variantClasses: Record<GlowVariant, string> = {
  /** Signature cyan→violet gradient CTA with cyan halo. */
  primary:
    "bg-nexa-primary text-base-950 font-semibold shadow-glow-cyan hover:brightness-110",
  /** Frosted glass — pairs with GlassCard surfaces. */
  secondary:
    "border border-white/10 bg-white/5 text-slate-100 backdrop-blur-md hover:border-white/20 hover:bg-white/10",
  /** Minimal text action. */
  ghost: "text-slate-300 hover:bg-white/5 hover:text-white",
  /** Destructive rose gradient with rose halo. */
  danger:
    "bg-nexa-danger text-white font-semibold shadow-glow-rose hover:brightness-110",
  /** Positive emerald gradient with emerald halo. */
  success:
    "bg-nexa-success text-base-950 font-semibold shadow-glow-emerald hover:brightness-110",
};

/** Halo layer behind gradient variants (bleeds past the button edge). */
const haloClasses: Partial<Record<GlowVariant, string>> = {
  primary: "bg-nexa-primary",
  danger: "bg-nexa-danger",
  success: "bg-nexa-success",
};

const sizeClasses: Record<GlowSize, string> = {
  sm: "h-9 px-4 text-sm [&_svg]:size-4",
  md: "h-11 px-6 text-sm [&_svg]:size-4",
  lg: "h-12 px-8 text-base [&_svg]:size-5",
  icon: "h-10 w-10 p-0 [&_svg]:size-5",
};

/** Inline dependency-free spinner used for the loading state. */
function Spinner({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={cn("animate-spin", className)}
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="3"
      />
      <path
        d="M22 12a10 10 0 0 0-10-10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export interface GlowButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual treatment. @default "primary" */
  variant?: GlowVariant;
  /** Size scale. @default "md" */
  size?: GlowSize;
  /**
   * Shows a spinner, sets `aria-busy`, and blocks further presses while
   * pending (e.g. awaiting a transfer confirmation).
   * @default false
   */
  loading?: boolean;
  /** Breathing neon halo — reserve for the single hero CTA per view. @default false */
  pulse?: boolean;
  /** Stretch to fill the parent width. @default false */
  fullWidth?: boolean;
  /** Element rendered before the label (hidden while loading). */
  leftIcon?: React.ReactNode;
  /** Element rendered after the label (hidden while loading). */
  rightIcon?: React.ReactNode;
}

/**
 * GlowButton — glowing fintech action button.
 *
 * ```tsx
 * <GlowButton variant="primary" pulse onClick={openSendModal}>
 *   Send Money
 * </GlowButton>
 *
 * <GlowButton variant="secondary" leftIcon={<QrIcon />} loading={isScanning}>
 *   Scan QR
 * </GlowButton>
 * ```
 */
export const GlowButton = React.forwardRef<HTMLButtonElement, GlowButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      loading = false,
      pulse = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      type = "button",
      ...props
    },
    ref
  ) => {
    const isPending = loading || disabled;

    return (
      <button
        ref={ref}
        type={type}
        // Block interaction while pending; caller keeps control otherwise.
        disabled={isPending}
        aria-busy={loading || undefined}
        className={cn(
          // Base shell.
          "relative isolate inline-flex select-none items-center justify-center gap-2 rounded-xl font-medium tracking-tight",
          "transition-all duration-200 ease-out",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexa-cyan/60 focus-visible:ring-offset-2 focus-visible:ring-offset-base-950",
          // States.
          variantClasses[variant],
          sizeClasses[size],
          fullWidth && "w-full",
          !isPending && "active:scale-[0.97]",
          isPending && "cursor-not-allowed opacity-50",
          className
        )}
        {...props}
      >
        {/* Neon halo — painted under the label, bleeds past the edges. */}
        {haloClasses[variant] ? (
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 rounded-xl opacity-60 blur-lg transition-opacity duration-300",
              haloClasses[variant],
              pulse && "animate-glow-pulse",
              isPending && "opacity-20"
            )}
          />
        ) : null}

        {/* Label row sits above the halo. */}
        <span className="relative z-10 inline-flex items-center justify-center gap-2 whitespace-nowrap">
          {loading ? (
            <Spinner />
          ) : (
            leftIcon
          )}
          {children}
          {!loading ? rightIcon : null}
        </span>
      </button>
    );
  }
);

GlowButton.displayName = "GlowButton";