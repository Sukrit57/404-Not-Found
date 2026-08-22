// Settings and preferences storage using Zustand
import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  SentinelSettings,
  Theme,
  TextSize,
  HistoryRetention,
} from "@/types/sentinel";

const defaultSettings: SentinelSettings = {
  theme: "system",
  threatAlerts: true,
  criticalAlerts: true,
  analysisCompleteNotifications: true,
  securityInsights: true,
  saveHistory: true,
  historyRetention: "never",
  confirmExternalActions: true,
  safeLinkHandling: true,
  sensitiveInputWarning: true,
  reduceMotion: false,
  highContrast: false,
  textSize: "medium",
  language: "en",
  detailedExplanations: true,
  threatForecast: true,
  confidenceScore: true,
};

interface SettingsStore {
  settings: SentinelSettings;
  updateSetting: <K extends keyof SentinelSettings>(
    key: K,
    value: SentinelSettings[K]
  ) => void;
  updateSettings: (partial: Partial<SentinelSettings>) => void;
  resetSettings: () => void;
  getSetting: <K extends keyof SentinelSettings>(key: K) => SentinelSettings[K];
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set, get) => ({
      settings: defaultSettings,
      updateSetting: (key, value) =>
        set((state) => ({
          settings: { ...state.settings, [key]: value },
        })),
      updateSettings: (partial) =>
        set((state) => ({
          settings: { ...state.settings, ...partial },
        })),
      resetSettings: () => set({ settings: defaultSettings }),
      getSetting: (key) => get().settings[key],
    }),
    {
      name: "sentinel-settings",
      version: 1,
    }
  )
);

// Get effective theme considering system preference
export function getEffectiveTheme(theme: Theme): "dark" | "light" {
  if (theme === "system") {
    if (typeof window !== "undefined") {
      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }
    return "dark";
  }
  return theme;
}

// Apply theme to document
export function applyTheme(theme: Theme) {
  const effectiveTheme = getEffectiveTheme(theme);
  if (typeof document !== "undefined") {
    if (effectiveTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }
}

// Get text size CSS variable value
export function getTextSizeMultiplier(size: TextSize): number {
  switch (size) {
    case "small":
      return 0.875;
    case "medium":
      return 1;
    case "large":
      return 1.125;
  }
}
