"use client";

interface BadgeProps {
  label: string;
  variant?: "default" | "success" | "danger" | "warning" | "info";
  size?: "sm" | "md";
}

const badgeVariants = {
  default: "bg-white/10 text-nexa-text-secondary",
  success: "bg-nexa-emerald/15 text-nexa-emerald",
  danger: "bg-nexa-crimson/15 text-nexa-crimson",
  warning: "bg-nexa-amber/15 text-nexa-amber",
  info: "bg-nexa-cyan/15 text-nexa-cyan",
};

const badgeSizes = {
  sm: "px-2 py-0.5 text-[10px]",
  md: "px-3 py-1 text-xs",
};

export function Badge({ label, variant = "default", size = "sm" }: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center rounded-full font-medium
        ${badgeVariants[variant]}
        ${badgeSizes[size]}
      `}
    >
      {label}
    </span>
  );
}
