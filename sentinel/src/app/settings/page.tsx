// Settings Page
"use client";

import React, { useState, useEffect } from "react";
import { SidebarLayout } from "@/components/layout";
import { Card, Button, Toggle, Select, Alert } from "@/components/ui";
import { useSettingsStore } from "@/lib/settings";
import { useHistoryStore } from "@/lib/history";
import { TextSize, Theme, HistoryRetention } from "@/types/sentinel";

export default function SettingsPage() {
  const { settings, updateSettings, resetSettings } = useSettingsStore();
  const clearHistory = useHistoryStore((state) => state.clearHistory);
  const [mounted, setMounted] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <SidebarLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900 py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">⚙️ Settings</h1>
            <p className="text-gray-600 dark:text-slate-400">
              Customize your Sentinel experience and security preferences.
            </p>
          </div>

          {/* Appearance */}
          <Card className="p-6 mb-6">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              🎨 Appearance
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-3">
                  Theme
                </label>
                <div className="flex gap-4">
                  {(["dark", "light", "system"] as const).map((theme) => (
                    <label key={theme} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="theme"
                        value={theme}
                        checked={settings.theme === theme}
                        onChange={(e) =>
                          updateSettings({ theme: e.target.value as Theme })
                        }
                        className="w-4 h-4"
                      />
                      <span className="text-sm font-medium capitalize">
                        {theme === "dark"
                          ? "🌙 Dark"
                          : theme === "light"
                            ? "☀️ Light"
                            : "🖥️ System"}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-3">
                  Text Size
                </label>
                <div className="flex gap-4">
                  {(["small", "medium", "large"] as const).map((size) => (
                    <label key={size} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="textSize"
                        value={size}
                        checked={settings.textSize === size}
                        onChange={(e) =>
                          updateSettings({ textSize: e.target.value as TextSize })
                        }
                        className="w-4 h-4"
                      />
                      <span className="text-sm font-medium capitalize">
                        {size}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          {/* Notifications */}
          <Card className="p-6 mb-6">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              🔔 Notifications
            </h3>
            <div className="space-y-4">
              <Toggle
                checked={settings.threatAlerts}
                onChange={(v) => updateSettings({ threatAlerts: v })}
                label="Threat Alerts"
              />
              <Toggle
                checked={settings.criticalAlerts}
                onChange={(v) => updateSettings({ criticalAlerts: v })}
                label="Critical Threat Alerts"
              />
              <Toggle
                checked={settings.analysisCompleteNotifications}
                onChange={(v) =>
                  updateSettings({ analysisCompleteNotifications: v })
                }
                label="Analysis Complete Notifications"
              />
              <Toggle
                checked={settings.securityInsights}
                onChange={(v) => updateSettings({ securityInsights: v })}
                label="Security Insights"
              />
            </div>
          </Card>

          {/* Privacy */}
          <Card className="p-6 mb-6">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              🔐 Privacy
            </h3>
            <div className="space-y-4">
              <Toggle
                checked={settings.saveHistory}
                onChange={(v) => updateSettings({ saveHistory: v })}
                label="Save Analysis History"
              />

              {settings.saveHistory && (
                <Select
                  value={settings.historyRetention}
                  onChange={(v) =>
                    updateSettings({
                      historyRetention: v as HistoryRetention,
                    })
                  }
                  options={[
                    { label: "Never delete", value: "never" },
                    { label: "Delete after 7 days", value: "7d" },
                    { label: "Delete after 30 days", value: "30d" },
                    { label: "Delete after 90 days", value: "90d" },
                  ]}
                  label="Automatic History Deletion"
                />
              )}

              <Button
                onClick={() => {
                  if (
                    window.confirm(
                      "Delete all analysis history? This cannot be undone."
                    )
                  ) {
                    clearHistory();
                    alert("History cleared");
                  }
                }}
                variant="danger"
                className="w-full mt-4"
              >
                🗑️ Delete All History
              </Button>
            </div>
          </Card>

          {/* Security */}
          <Card className="p-6 mb-6">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              🛡️ Security
            </h3>
            <div className="space-y-4">
              <Toggle
                checked={settings.confirmExternalActions}
                onChange={(v) => updateSettings({ confirmExternalActions: v })}
                label="Confirm Before External Actions"
              />
              <Toggle
                checked={settings.safeLinkHandling}
                onChange={(v) => updateSettings({ safeLinkHandling: v })}
                label="Safe Link Handling (Don't auto-open links)"
              />
              <Toggle
                checked={settings.sensitiveInputWarning}
                onChange={(v) => updateSettings({ sensitiveInputWarning: v })}
                label="Warn on Sensitive Input"
              />
            </div>
            <Alert
              title="Sentinel Never Asks for Secrets"
              description="Sentinel does not need your password, OTP, PIN, or private keys. Never share these with anyone."
              type="info"
            />
          </Card>

          {/* Accessibility */}
          <Card className="p-6 mb-6">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              ♿ Accessibility
            </h3>
            <div className="space-y-4">
              <Toggle
                checked={settings.reduceMotion}
                onChange={(v) => updateSettings({ reduceMotion: v })}
                label="Reduce Motion"
              />
              <Toggle
                checked={settings.highContrast}
                onChange={(v) => updateSettings({ highContrast: v })}
                label="High Contrast Mode"
              />
            </div>
          </Card>

          {/* Analysis Preferences */}
          <Card className="p-6 mb-6">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              🤖 Analysis Preferences
            </h3>
            <div className="space-y-4">
              <Toggle
                checked={settings.detailedExplanations}
                onChange={(v) => updateSettings({ detailedExplanations: v })}
                label="Show Detailed Explanations"
              />
              <Toggle
                checked={settings.threatForecast}
                onChange={(v) => updateSettings({ threatForecast: v })}
                label="Show Threat Forecast"
              />
              <Toggle
                checked={settings.confidenceScore}
                onChange={(v) => updateSettings({ confidenceScore: v })}
                label="Show Confidence Score"
              />
            </div>
          </Card>

          {/* Data & AI Processing */}
          <Card className="p-6 mb-6 bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800">
            <h3 className="text-xl font-bold mb-4">💾 Data & AI Processing</h3>
            <p className="text-sm text-gray-700 dark:text-slate-300 mb-4">
              Sentinel analyzes information you provide to identify potential security risks.
              Avoid entering passwords, OTPs, PINs, private keys, or other highly sensitive
              credentials.
            </p>
            <div className="p-4 bg-white dark:bg-slate-800 rounded-lg text-sm text-gray-600 dark:text-slate-400">
              <p className="font-semibold mb-2">Demo Mode:</p>
              <p>
                AI results are simulated and are not connected to live threat-intelligence
                services. This is a demonstration of how Sentinel would function with real
                integrations.
              </p>
            </div>
          </Card>

          {/* Language */}
          <Card className="p-6 mb-6">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              🌐 Language
            </h3>
            <Select
              value={settings.language}
              options={[{ label: "English", value: "en" }]}
              label="Language (Currently English Only)"
            />
            <p className="text-sm text-gray-600 dark:text-slate-400 mt-3">
              Additional languages coming soon.
            </p>
          </Card>

          {/* About */}
          <Card className="p-6 mb-6 bg-gray-50 dark:bg-slate-800/50">
            <h3 className="text-2xl font-bold mb-4">ℹ️ About Sentinel</h3>
            <div className="space-y-2 text-gray-700 dark:text-slate-300">
              <p>
                <span className="font-semibold">Version:</span> 1.0.0
              </p>
              <p>
                <span className="font-semibold">Purpose:</span> Financial threat detection and
                security intelligence
              </p>
              <p>
                <span className="font-semibold">Status:</span> Demo/Prototype
              </p>
              <p className="text-sm text-gray-600 dark:text-slate-400 mt-4">
                NEXA Sentinel is your intelligent financial safety layer, designed to detect
                and analyze potential threats before they become financial losses.
              </p>
            </div>
          </Card>

          {/* Reset Settings */}
          <Card className="p-6 border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/30">
            <h3 className="text-2xl font-bold mb-4 text-red-700 dark:text-red-300">
              🔄 Reset Settings
            </h3>
            <p className="text-sm text-red-600 dark:text-red-400 mb-4">
              Reset all Sentinel preferences to their default values. This action cannot be
              undone.
            </p>
            {!showResetConfirm ? (
              <Button
                onClick={() => setShowResetConfirm(true)}
                variant="danger"
              >
                Reset All Settings
              </Button>
            ) : (
              <div className="space-y-3">
                <Alert
                  title="Are you sure?"
                  description="All settings will be reset to defaults"
                  type="warning"
                />
                <div className="flex gap-3">
                  <Button
                    onClick={() => {
                      resetSettings();
                      setShowResetConfirm(false);
                      alert("Settings reset to defaults");
                    }}
                    variant="danger"
                    className="flex-1"
                  >
                    Yes, Reset
                  </Button>
                  <Button
                    onClick={() => setShowResetConfirm(false)}
                    variant="secondary"
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </SidebarLayout>
  );
}
