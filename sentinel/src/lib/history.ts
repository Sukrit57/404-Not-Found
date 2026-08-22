// History management store
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ThreatHistoryEntry, SecurityInsights } from "@/types/sentinel";

interface HistoryStore {
  history: ThreatHistoryEntry[];
  addEntry: (entry: ThreatHistoryEntry) => void;
  removeEntry: (id: string) => void;
  clearHistory: () => void;
  getHistory: () => ThreatHistoryEntry[];
  getInsights: () => SecurityInsights;
}

export const useHistoryStore = create<HistoryStore>()(
  persist(
    (set, get) => ({
      history: [],
      addEntry: (entry) =>
        set((state) => ({
          history: [entry, ...state.history].slice(0, 1000), // Keep last 1000
        })),
      removeEntry: (id) =>
        set((state) => ({
          history: state.history.filter((entry) => entry.id !== id),
        })),
      clearHistory: () => set({ history: [] }),
      getHistory: () => get().history,
      getInsights: () => {
        const history = get().history;
        if (history.length === 0) {
          return {
            totalAnalyses: 0,
            threatsDetected: 0,
            highRiskThreats: 0,
            suspiciousLinks: 0,
            paymentWarnings: 0,
            mostCommonThreat: null,
            mostCommonRiskIndicator: null,
            analysisFrequency: { message: 0, url: 0, payment: 0 },
          };
        }

        const threats = history.filter((h) => h.riskScore >= 61);
        const highRisks = history.filter((h) => h.riskScore >= 81);
        const links = history.filter((h) => h.type === "url");
        const payments = history.filter((h) => h.type === "payment");
        const messages = history.filter((h) => h.type === "message");

        // Most common threat category
        const threatCounts: Record<string, number> = {};
        history.forEach((h) => {
          threatCounts[h.threatCategory] =
            (threatCounts[h.threatCategory] || 0) + 1;
        });
        const mostCommonThreat = Object.entries(threatCounts).sort(
          ([, a], [, b]) => b - a
        )[0]?.[0] as any || null;

        // Most common risk indicator
        const indicatorCounts: Record<string, number> = {};
        history.forEach((h) => {
          h.indicators.forEach((ind) => {
            indicatorCounts[ind] = (indicatorCounts[ind] || 0) + 1;
          });
        });
        const mostCommonIndicator = Object.entries(indicatorCounts).sort(
          ([, a], [, b]) => b - a
        )[0]?.[0] || null;

        return {
          totalAnalyses: history.length,
          threatsDetected: threats.length,
          highRiskThreats: highRisks.length,
          suspiciousLinks: links.length,
          paymentWarnings: payments.length,
          mostCommonThreat,
          mostCommonRiskIndicator: mostCommonIndicator,
          analysisFrequency: {
            message: messages.length,
            url: links.length,
            payment: payments.length,
          },
        };
      },
    }),
    {
      name: "sentinel-history",
      version: 1,
    }
  )
);
