"use client";

import { ReactNode } from "react";

interface GlowButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "danger" | "success";
  size?: "sm" | "md" | "lg";
  className?: string;
  disabled?: boolean;
}

const variants = {
  primary: "bg-nexa-indigo hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25",
  secondary: "glass-button text-nexa-text-primary",
  danger: "bg-nexa-crimson/20 hover:bg-nexa-crimson/30 text-nexa-crimson border border-nexa-crimson/30",
  success: "bg-nexa-emerald/20 hover:bg-nexa-emerald/30 text-nexa-emerald border border-nexa-emerald/30",
};

const sizes = {
  sm: "px-3 py-1.5 text-xs rounded-lg",
  md: "px-5 py-2.5 text-sm rounded-xl",
  lg: "px-7 py-3.5 text-base rounded-xl",
};

export function GlowButton({
  children,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  disabled = false,
}: GlowButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        font-medium transition-all duration-300 ease-out
        active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
    >
      {children}
    </button>
  );
}
