// Core types and interfaces for NEXA Sentinel

export type ThreatSeverity = "very-low" | "low" | "moderate" | "high" | "critical";

export type ThreatCategory =
  | "phishing"
  | "smishing"
  | "impersonation"
  | "prize-scam"
  | "advance-fee-scam"
  | "investment-scam"
  | "fake-job-scam"
  | "fake-support-scam"
  | "payment-fraud"
  | "credential-theft"
  | "account-takeover"
  | "social-engineering"
  | "suspicious-transaction"
  | "unknown"
  | "benign";

export type MessageType =
  | "sms"
  | "email"
  | "whatsapp"
  | "social-media"
  | "bank-alert"
  | "unknown"
  | "other";

export type SenderType =
  | "bank"
  | "company"
  | "government"
  | "friend-family"
  | "investment-platform"
  | "delivery-service"
  | "unknown"
  | "other";

export type TextSize = "small" | "medium" | "large";
export type Theme = "dark" | "light" | "system";
export type HistoryRetention = "never" | "7d" | "30d" | "90d";

export interface SentinelSettings {
  theme: Theme;
  threatAlerts: boolean;
  criticalAlerts: boolean;
  analysisCompleteNotifications: boolean;
  securityInsights: boolean;
  saveHistory: boolean;
  historyRetention: HistoryRetention;
  confirmExternalActions: boolean;
  safeLinkHandling: boolean;
  sensitiveInputWarning: boolean;
  reduceMotion: boolean;
  highContrast: boolean;
  textSize: TextSize;
  language: "en";
  detailedExplanations: boolean;
  threatForecast: boolean;
  confidenceScore: boolean;
}

export interface ThreatSignal {
  type: string;
  description: string;
  severity: "low" | "medium" | "high";
  confidence: number;
}

export interface ThreatIndicator {
  name: string;
  description: string;
  detected: boolean;
  evidence?: string;
}

export interface RiskFactor {
  name: string;
  description: string;
  present: boolean;
  weight: number;
  contribution: number;
}

export interface ThreatPrediction {
  stage: string;
  description: string;
  probability: "possible" | "potential" | "predicted";
  evidence: string;
}

export interface ThreatsAnalysisResult {
  riskScore: number;
  confidence: number;
  severity: ThreatSeverity;
  primaryThreat: ThreatCategory;
  secondaryThreats: ThreatCategory[];
  facts: string[];
  indicators: ThreatIndicator[];
  riskFactors: RiskFactor[];
  predictions: ThreatPrediction[];
  explanation: string;
  recommendations: string[];
  detectedSignals: ThreatSignal[];
  timestamp: Date;
  id: string;
}

export interface MessageAnalysisRequest {
  content: string;
  messageType?: MessageType;
  senderType?: SenderType;
}

export interface URLAnalysisResult {
  url: string;
  riskScore: number;
  severity: ThreatSeverity;
  indicators: string[];
  issues: string[];
  safeToOpen: boolean;
  explanation: string;
  recommendations: string[];
}

export interface PaymentAnalysisRequest {
  amount: number;
  recipient: string;
  reason: string;
  knowRecipient: boolean;
  unexpectedContact: boolean;
  pressureToPayQuickly: boolean;
  promisedSomethingInReturn: boolean;
  askedToPayFeeFirst: boolean;
}

export interface PaymentAnalysisResult {
  riskScore: number;
  confidence: number;
  severity: ThreatSeverity;
  detectedPatterns: string[];
  recommendations: string[];
  safeToTransact: boolean;
}

export interface ThreatHistoryEntry {
  id: string;
  date: Date;
  type: "message" | "url" | "payment";
  input: string;
  threatCategory: ThreatCategory;
  riskScore: number;
  confidence: number;
  indicators: string[];
  recommendation: string;
}

export interface SecurityInsights {
  totalAnalyses: number;
  threatsDetected: number;
  highRiskThreats: number;
  suspiciousLinks: number;
  paymentWarnings: number;
  mostCommonThreat: ThreatCategory | null;
  mostCommonRiskIndicator: string | null;
  analysisFrequency: {
    message: number;
    url: number;
    payment: number;
  };
}

export interface AttackPathNode {
  id: string;
  stage: string;
  description: string;
  type: "detected" | "predicted" | "potential";
  riskLevel: "low" | "medium" | "high" | "critical";
  evidence?: string;
}

export interface CopilotMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface CopilotContext {
  lastAnalysisResult?: ThreatsAnalysisResult;
  recentHistory?: ThreatHistoryEntry[];
  currentThreatCategory?: ThreatCategory;
}
