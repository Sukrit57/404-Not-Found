"use client";

import { ReactNode } from "react";
import { LucideIcon } from "lucide-react";

interface StatsTileProps {
  label: string;
  value: string;
  icon?: LucideIcon;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  className?: string;
  children?: ReactNode;
}

export function StatsTile({
  label,
  value,
  icon: Icon,
  trend,
  trendValue,
  className = "",
  children,
}: StatsTileProps) {
  return (
    <div
      className={`
        glass-panel-static rounded-2xl p-5 relative overflow-hidden
        transition-all duration-300 ease-out
        hover:border-nexa-border-hover
        ${className}
      `}
    >
      <div className="flex items-start justify-between mb-3">
        <p className="text-nexa-text-muted text-xs font-medium uppercase tracking-wider">
          {label}
        </p>
        {Icon && (
          <div className="p-2 rounded-lg bg-nexa-indigo/10">
            <Icon size={16} className="text-nexa-indigo" />
          </div>
        )}
      </div>
      <p className="text-2xl font-bold text-nexa-text-primary tracking-tight">{value}</p>
      {trend && trendValue && (
        <div className="flex items-center gap-1 mt-2">
          <span
            className={
              trend === "up"
                ? "text-nexa-emerald"
                : trend === "down"
                  ? "text-nexa-crimson"
                  : "text-nexa-text-muted"
            }
          >
            {trend === "up" ? "↑" : trend === "down" ? "↓" : "→"} {trendValue}
          </span>
          <span className="text-nexa-text-muted text-xs">vs last month</span>
        </div>
      )}
      {children}
    </div>
  );
}
