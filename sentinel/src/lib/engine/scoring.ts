// Risk Scoring Engine
import {
  ThreatSeverity,
  ThreatCategory,
  RiskFactor,
} from "@/types/sentinel";

// Map threat categories to base risk scores
const threatCategoryScores: Record<ThreatCategory, number> = {
  "phishing": 85,
  "smishing": 80,
  "impersonation": 75,
  "prize-scam": 90,
  "advance-fee-scam": 88,
  "investment-scam": 86,
  "fake-job-scam": 75,
  "fake-support-scam": 70,
  "payment-fraud": 80,
  "credential-theft": 85,
  "account-takeover": 90,
  "social-engineering": 70,
  "suspicious-transaction": 60,
  "unknown": 40,
  "benign": 10,
};

export function calculateRiskScore(
  threatCategory: ThreatCategory,
  factors: RiskFactor[],
  signalCount: number
): number {
  // Base score from threat category
  let score = threatCategoryScores[threatCategory] || 40;

  // Adjust based on risk factors
  const presentFactorsWeight = factors
    .filter((f) => f.present)
    .reduce((sum, f) => sum + f.weight, 0);

  score = Math.min(score + presentFactorsWeight * 20, 100);

  // Bonus for multiple signals (compound evidence)
  if (signalCount >= 3) {
    score = Math.min(score + 10, 100);
  }

  // For benign messages, ensure low score
  if (threatCategory === "benign") {
    score = Math.max(Math.min(score, 20), 5);
  }

  return Math.round(score);
}

export function getSeverity(score: number): ThreatSeverity {
  if (score <= 20) return "very-low";
  if (score <= 40) return "low";
  if (score <= 60) return "moderate";
  if (score <= 80) return "high";
  return "critical";
}

export function getSeverityColor(
  severity: ThreatSeverity
): string {
  switch (severity) {
    case "very-low":
      return "text-green-500";
    case "low":
      return "text-emerald-500";
    case "moderate":
      return "text-yellow-500";
    case "high":
      return "text-orange-500";
    case "critical":
      return "text-red-600";
  }
}

export function getSeverityBgColor(severity: ThreatSeverity): string {
  switch (severity) {
    case "very-low":
      return "bg-green-500/10 border-green-200 dark:border-green-800";
    case "low":
      return "bg-emerald-500/10 border-emerald-200 dark:border-emerald-800";
    case "moderate":
      return "bg-yellow-500/10 border-yellow-200 dark:border-yellow-800";
    case "high":
      return "bg-orange-500/10 border-orange-200 dark:border-orange-800";
    case "critical":
      return "bg-red-500/10 border-red-200 dark:border-red-800";
  }
}

export function getSeverityLabel(severity: ThreatSeverity): string {
  switch (severity) {
    case "very-low":
      return "VERY LOW";
    case "low":
      return "LOW";
    case "moderate":
      return "MODERATE";
    case "high":
      return "HIGH";
    case "critical":
      return "CRITICAL";
  }
}
