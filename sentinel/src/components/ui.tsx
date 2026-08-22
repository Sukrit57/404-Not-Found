// Reusable UI Components

import React from "react";
import { ThreatSeverity } from "@/types/sentinel";
import { getSeverityColor, getSeverityLabel } from "@/lib/engine/scoring";

// Threat Badge Component
export function ThreatBadge({
  severity,
  className = "",
}: {
  severity: ThreatSeverity;
  className?: string;
}) {
  return (
    <span
      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getSeverityColor(severity)} ${className}`}
    >
      {getSeverityLabel(severity)}
    </span>
  );
}

// Risk Score Component
export function RiskScore({
  score,
  size = "medium",
}: {
  score: number;
  size?: "small" | "medium" | "large";
}) {
  const getColor = (s: number) => {
    if (s <= 20) return "#10B981"; // green
    if (s <= 40) return "#06B6D4"; // cyan
    if (s <= 60) return "#F59E0B"; // amber
    if (s <= 80) return "#F97316"; // orange
    return "#EF4444"; // red
  };

  const sizeClasses = {
    small: "w-16 h-16",
    medium: "w-24 h-24",
    large: "w-32 h-32",
  };

  const textClasses = {
    small: "text-xl",
    medium: "text-3xl",
    large: "text-5xl",
  };

  const strokeWidth = {
    small: 2,
    medium: 3,
    large: 4,
  };

  const radius = size === "small" ? 28 : size === "medium" ? 40 : 56;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className={`relative ${sizeClasses[size]} mx-auto`}>
      <svg
        className="w-full h-full transform -rotate-90"
        viewBox="0 0 100 100"
      >
        {/* Background circle */}
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth[size]}
          className="text-gray-200 dark:text-slate-700"
        />
        {/* Progress circle */}
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={getColor(score)}
          strokeWidth={strokeWidth[size]}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className={`${textClasses[size]} font-bold`}>
            {score}
          </div>
          <div className="text-xs text-gray-500 dark:text-slate-400">/ 100</div>
        </div>
      </div>
    </div>
  );
}

// Card Component
export function Card({
  children,
  className = "",
  hoverable = false,
}: {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
}) {
  return (
    <div
      className={`
        bg-white dark:bg-slate-800 
        border border-gray-200 dark:border-slate-700
        rounded-lg shadow-sm
        ${hoverable ? "hover:shadow-md dark:hover:shadow-lg transition-shadow" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}

// Button Component
export function Button({
  children,
  onClick,
  variant = "primary",
  size = "medium",
  disabled = false,
  className = "",
  type = "button",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "danger" | "success";
  size?: "small" | "medium" | "large";
  disabled?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
}) {
  const baseClasses =
    "font-medium rounded-lg transition-colors focus-ring disabled:opacity-50 disabled:cursor-not-allowed";

  const sizeClasses = {
    small: "px-3 py-1.5 text-sm",
    medium: "px-4 py-2 text-base",
    large: "px-6 py-3 text-lg",
  };

  const variantClasses = {
    primary:
      "bg-blue-600 dark:bg-blue-700 text-white hover:bg-blue-700 dark:hover:bg-blue-600",
    secondary:
      "bg-gray-200 dark:bg-slate-700 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-slate-600",
    danger:
      "bg-red-600 dark:bg-red-700 text-white hover:bg-red-700 dark:hover:bg-red-600",
    success:
      "bg-green-600 dark:bg-green-700 text-white hover:bg-green-700 dark:hover:bg-green-600",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

// Input Component
export function Input({
  value,
  onChange,
  placeholder = "",
  type = "text",
  className = "",
  label,
  error,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  className?: string;
  label?: string;
  error?: string;
}) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
          {label}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`
          w-full px-3 py-2 
          border border-gray-300 dark:border-slate-600
          rounded-lg 
          bg-white dark:bg-slate-800
          text-slate-900 dark:text-white
          placeholder-gray-500 dark:placeholder-slate-400
          focus-ring
          transition-colors
          ${error ? "border-red-500 dark:border-red-400" : ""}
          ${className}
        `}
      />
      {error && (
        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>
      )}
    </div>
  );
}

// Textarea Component
export function Textarea({
  value,
  onChange,
  placeholder = "",
  className = "",
  label,
  error,
  rows = 4,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  label?: string;
  error?: string;
  rows?: number;
}) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
          {label}
        </label>
      )}
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className={`
          w-full px-3 py-2 
          border border-gray-300 dark:border-slate-600
          rounded-lg 
          bg-white dark:bg-slate-800
          text-slate-900 dark:text-white
          placeholder-gray-500 dark:placeholder-slate-400
          focus-ring
          transition-colors
          resize-none
          ${error ? "border-red-500 dark:border-red-400" : ""}
          ${className}
        `}
      />
      {error && (
        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>
      )}
    </div>
  );
}

// Select Component
export function Select({
  value,
  onChange,
  options,
  label,
}: {
  value: string;
  onChange: (value: string) => void;
  options: { label: string; value: string }[];
  label?: string;
}) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
          {label}
        </label>
      )}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="
          w-full px-3 py-2 
          border border-gray-300 dark:border-slate-600
          rounded-lg 
          bg-white dark:bg-slate-800
          text-slate-900 dark:text-white
          focus-ring
          transition-colors
        "
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

// Toggle Component
export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
}) {
  return (
    <label className="flex items-center gap-3 cursor-pointer">
      <div className="relative">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only"
        />
        <div
          className={`
            w-11 h-6 rounded-full transition-colors
            ${
              checked
                ? "bg-blue-600 dark:bg-blue-700"
                : "bg-gray-300 dark:bg-slate-600"
            }
          `}
        />
        <div
          className={`
            absolute top-0.5 left-0.5 
            w-5 h-5 bg-white rounded-full
            transition-transform
            ${checked ? "translate-x-5" : ""}
          `}
        />
      </div>
      {label && (
        <span className="text-sm font-medium text-gray-700 dark:text-slate-300">
          {label}
        </span>
      )}
    </label>
  );
}

// Loading Skeleton
export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`
        bg-gray-200 dark:bg-slate-700
        animate-pulse rounded
        ${className}
      `}
    />
  );
}

// Alert Component
export function Alert({
  title,
  description,
  type = "info",
}: {
  title: string;
  description?: string;
  type?: "info" | "warning" | "error" | "success";
}) {
  const colors = {
    info: "bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800 text-blue-900 dark:text-blue-50",
    warning:
      "bg-yellow-50 dark:bg-yellow-950 border-yellow-200 dark:border-yellow-800 text-yellow-900 dark:text-yellow-50",
    error:
      "bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800 text-red-900 dark:text-red-50",
    success:
      "bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800 text-green-900 dark:text-green-50",
  };

  return (
    <div
      className={`p-4 rounded-lg border ${colors[type]}`}
      role="alert"
      aria-live="polite"
    >
      <h3 className="font-semibold mb-1">{title}</h3>
      {description && <p className="text-sm opacity-90">{description}</p>}
    </div>
  );
}
