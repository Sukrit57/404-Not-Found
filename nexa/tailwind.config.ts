import type { Config } from "tailwindcss";

/**
 * NEXA Design Tokens
 * ------------------
 * Aesthetic: modern dark-mode fintech · glassmorphism · glowing accents.
 * All glow shadows / animations used by UI primitives are registered here
 * so they stay consistent across Phase 1–4 surfaces.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep-space canvas the glass layers sit on.
        base: {
          950: "#04060F",
          900: "#070B18",
          800: "#0B1122",
          700: "#111A33",
        },
        // Signature accent ramp (cyan → violet).
        nexa: {
          cyan: "#22D3EE",
          sky: "#38BDF8",
          violet: "#8B5CF6",
          emerald: "#34D399",
          amber: "#FBBF24",
          rose: "#FB7185",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        mono: ["ui-monospace", "SFMono-Regular", "JetBrains Mono", "Menlo", "monospace"],
      },
      boxShadow: {
        // Ambient glows for buttons, tiles and gauges.
        "glow-cyan": "0 0 24px -4px rgba(34, 211, 238, 0.45), 0 0 64px -12px rgba(34, 211, 238, 0.35)",
        "glow-violet": "0 0 24px -4px rgba(139, 92, 246, 0.45), 0 0 64px -12px rgba(139, 92, 246, 0.35)",
        "glow-emerald": "0 0 24px -4px rgba(52, 211, 153, 0.45), 0 0 64px -12px rgba(52, 211, 153, 0.35)",
        "glow-rose": "0 0 24px -4px rgba(251, 113, 133, 0.45), 0 0 64px -12px rgba(251, 113, 133, 0.35)",
        "glow-amber": "0 0 24px -4px rgba(251, 191, 36, 0.45), 0 0 64px -12px rgba(251, 191, 36, 0.35)",
      },
      backgroundImage: {
        // Primary CTA gradient.
        "nexa-primary": "linear-gradient(135deg, #22D3EE 0%, #38BDF8 50%, #8B5CF6 100%)",
        // Danger CTA gradient.
        "nexa-danger": "linear-gradient(135deg, #FB7185 0%, #F43F5E 100%)",
        // Success CTA gradient.
        "nexa-success": "linear-gradient(135deg, #34D399 0%, #10B981 100%)",
      },
      keyframes: {
        // Breathing halo for primary CTAs.
        "glow-pulse": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.55" },
        },
        // Shimmer sweep for loading states.
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        // Slow ambient drift for background orbs.
        drift: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(0, -14px, 0) scale(1.04)" },
        },
      },
      animation: {
        "glow-pulse": "glow-pulse 2.4s ease-in-out infinite",
        shimmer: "shimmer 1.6s linear infinite",
        drift: "drift 9s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;