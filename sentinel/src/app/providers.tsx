"use client";

import React, { useEffect } from "react";
import { useSettingsStore, applyTheme } from "@/lib/settings";

export function Providers({ children }: { children: React.ReactNode }) {
  const { settings } = useSettingsStore();

  useEffect(() => {
    applyTheme(settings.theme);
    // Apply dark class to html element
    if (settings.theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    // Set language
    document.documentElement.lang = settings.language;
  }, [settings.theme, settings.language]);

  useEffect(() => {
    if (settings.textSize === "small") {
      document.documentElement.style.fontSize = "14px";
    } else if (settings.textSize === "large") {
      document.documentElement.style.fontSize = "18px";
    } else {
      document.documentElement.style.fontSize = "16px";
    }
  }, [settings.textSize]);

  useEffect(() => {
    if (settings.reduceMotion) {
      document.documentElement.style.setProperty(
        "--animation-duration",
        "0.01ms"
      );
    } else {
      document.documentElement.style.setProperty("--animation-duration", "");
    }
  }, [settings.reduceMotion]);

  useEffect(() => {
    if (settings.highContrast) {
      document.documentElement.classList.add("high-contrast-mode");
    } else {
      document.documentElement.classList.remove("high-contrast-mode");
    }
  }, [settings.highContrast]);

  return <>{children}</>;
}
