/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sentinel: {
          primary: "#0F172A",
          secondary: "#1E293B",
          accent: "#3B82F6",
          success: "#10B981",
          warning: "#F59E0B",
          danger: "#EF4444",
          critical: "#DC2626",
        },
      },
      animation: {
        "scan-pulse": "scan-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "risk-gauge": "risk-gauge 1.5s ease-out",
      },
      keyframes: {
        "scan-pulse": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: ".5" },
        },
        "risk-gauge": {
          "0%": { strokeDashoffset: "565" },
          "100%": { strokeDashoffset: "0" },
        },
      },
    },
  },
  darkMode: "class",
  plugins: [],
}
