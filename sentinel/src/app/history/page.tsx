// Threat History Page
"use client";

import React, { useState, useEffect } from "react";
import { SidebarLayout } from "@/components/layout";
import { Card, Button, Alert } from "@/components/ui";
import { useHistoryStore } from "@/lib/history";
import { ThreatHistoryEntry } from "@/types/sentinel";

export default function HistoryPage() {
  const { history, removeEntry, clearHistory, getHistory } = useHistoryStore();
  const [mounted, setMounted] = useState(false);
  const [filter, setFilter] = useState<"all" | "message" | "url" | "payment">(
    "all"
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const entries = getHistory();
  const filtered =
    filter === "all"
      ? entries
      : entries.filter((e) => e.type === filter);

  const getRiskColor = (score: number) => {
    if (score <= 20) return "text-green-600 dark:text-green-400";
    if (score <= 40) return "text-cyan-600 dark:text-cyan-400";
    if (score <= 60) return "text-yellow-600 dark:text-yellow-400";
    if (score <= 80) return "text-orange-600 dark:text-orange-400";
    return "text-red-600 dark:text-red-400";
  };

  const getThreatIcon = (type: string) => {
    switch (type) {
      case "message":
        return "💬";
      case "url":
        return "🔗";
      case "payment":
        return "💳";
      default:
        return "📊";
    }
  };

  return (
    <SidebarLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900 py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">📜 Threat History</h1>
            <p className="text-gray-600 dark:text-slate-400">
              Review all previous threat analyses and detections.
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2 mb-6">
            {(["all", "message", "url", "payment"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === f
                    ? "bg-blue-600 text-white"
                    : "bg-white dark:bg-slate-800 text-gray-700 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700"
                }`}
              >
                {f === "all"
                  ? "All"
                  : f === "message"
                    ? "Messages"
                    : f === "url"
                      ? "URLs"
                      : "Payments"}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <Card className="p-8 text-center">
              <div className="text-6xl mb-4">📭</div>
              <h3 className="text-xl font-bold mb-2">
                {entries.length === 0
                  ? "No analyses yet"
                  : "No results for this filter"}
              </h3>
              <p className="text-gray-600 dark:text-slate-400 mb-6">
                {entries.length === 0
                  ? "Start analyzing messages to build your history."
                  : "Try a different filter to see previous analyses."}
              </p>
            </Card>
          ) : (
            <>
              {/* History List */}
              <div className="space-y-4 mb-6">
                {filtered.map((entry) => (
                  <Card key={entry.id} className="p-6 hover:shadow-lg transition-shadow">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-2xl">
                            {getThreatIcon(entry.type)}
                          </span>
                          <div className="flex-1 min-w-0">
                            <p className="font-bold capitalize text-gray-900 dark:text-white">
                              {entry.threatCategory.replace("-", " ")}
                            </p>
                            <p className="text-sm text-gray-600 dark:text-slate-400 truncate">
                              {entry.input}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 text-xs">
                          {entry.indicators.slice(0, 3).map((ind, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-1 bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-slate-300 rounded"
                            >
                              {ind}
                            </span>
                          ))}
                          {entry.indicators.length > 3 && (
                            <span className="px-2 py-1 bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-slate-300 rounded">
                              +{entry.indicators.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <p className={`text-2xl font-bold ${getRiskColor(entry.riskScore)}`}>
                            {entry.riskScore}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-slate-400">
                            {entry.date.toLocaleDateString()}{" "}
                            {entry.date.toLocaleTimeString()}
                          </p>
                        </div>
                        <Button
                          onClick={() => removeEntry(entry.id)}
                          variant="secondary"
                          size="small"
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Clear History */}
              {entries.length > 0 && (
                <div className="text-center">
                  <Button
                    onClick={() => {
                      if (
                        window.confirm(
                          "Are you sure you want to delete all history? This cannot be undone."
                        )
                      ) {
                        clearHistory();
                      }
                    }}
                    variant="danger"
                  >
                    🗑️ Clear All History
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </SidebarLayout>
  );
}
