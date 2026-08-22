import * as React from "react";

import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* NEXA · GlassCard                                                    */
/* Frosted-glass surface primitive. Foundation for every panel in the  */
/* app: overview tiles, feeds, modals, dashboards.                     */
/* ------------------------------------------------------------------ */

/** Accent colors available for the ambient inner glow. */
export type GlowColor = "cyan" | "violet" | "emerald" | "rose" | "amber";

/** Visual intensity of the frosted surface. */
export type GlassVariant = "default" | "elevated" | "subtle" | "outline";

/** Built-in horizontal padding scale (`"none"` for full-bleed media). */
export type GlassPadding = "none" | "sm" | "md" | "lg";

const variantClasses: Record<GlassVariant, string> = {
  /** Standard frosted panel. */
  default: "border-white/10 bg-white/[0.04]",
  /** Raised panel — brighter fill + depth shadow (hero tiles, modals). */
  elevated: "border-white/15 bg-white/[0.07] shadow-xl shadow-black/40",
  /** Quiet panel — recedes behind primary content (feeds, lists). */
  subtle: "border-white/5 bg-white/[0.02]",
  /** Transparent outline-only surface (nested sections). */
  outline: "border-white/10 bg-transparent",
};

const paddingClasses: Record<GlassPadding, string> = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

/** Inner light-source tint per accent color (clipped by the card). */
const glowTintClasses: Record<GlowColor, string> = {
  cyan: "bg-nexa-cyan/25",
  violet: "bg-nexa-violet/25",
  emerald: "bg-nexa-emerald/25",
  rose: "bg-nexa-rose/25",
  amber: "bg-nexa-amber/25",
};

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Surface intensity. @default "default" */
  variant?: GlassVariant;
  /**
   * Ambient accent glow rendered as a soft light source behind the
   * frosted layer. Pass `null` explicitly to disable. @default undefined (off)
   */
  glow?: GlowColor;
  /** Adds hover lift + border brighten for interactive cards. @default false */
  hoverable?: boolean;
  /** Gradient hairline along the top edge. @default false */
  topAccent?: boolean;
  /** Horizontal padding preset. @default "md" */
  padding?: GlassPadding;
}

/**
 * GlassCard — glassmorphism container.
 *
 * ```tsx
 * <GlassCard glow="cyan" topAccent hoverable className="max-w-sm">
 *   <h3>Total balance</h3>
 * </GlassCard>
 * ```
 */
export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  (
    {
      className,
      variant = "default",
      glow,
      hoverable = false,
      topAccent = false,
      padding = "md",
      children,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          // Base glass treatment.
          "relative isolate overflow-hidden rounded-2xl border backdrop-blur-xl",
          // State layers.
          variantClasses[variant],
          paddingClasses[padding],
          hoverable &&
            "transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexa-cyan/50",
          className
        )}
        {...props}
      >
        {/* Ambient inner glow — sits behind content via z-index isolation. */}
        {glow ? (
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute -top-16 left-1/2 -z-10 h-32 w-[130%] -translate-x-1/2 rounded-full blur-3xl",
              glowTintClasses[glow]
            )}
          />
        ) : null}

        {/* Top gradient hairline. */}
        {topAccent ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-nexa-cyan/70 to-transparent"
          />
        ) : null}

        {children}
      </div>
    );
  }
);

GlassCard.displayName = "GlassCard";