export type ThreatCategory =
  | 'phishing'
  | 'smishing'
  | 'impersonation'
  | 'prize_scam'
  | 'advance_fee_scam'
  | 'investment_scam'
  | 'fake_job_scam'
  | 'fake_support_scam'
  | 'payment_fraud'
  | 'credential_theft'
  | 'account_takeover'
  | 'social_engineering'
  | 'suspicious_transaction'
  | 'unknown'
  | 'benign';

export type Severity = 'VERY_LOW' | 'LOW' | 'MODERATE' | 'HIGH' | 'CRITICAL';
export type Confidence = 'VERY_LOW' | 'LOW' | 'MODERATE' | 'HIGH' | 'VERY_HIGH';
export type EvidenceType = 'FACT' | 'INFERENCE' | 'PREDICTION';
export type MessageSource = 'sms' | 'email' | 'whatsapp' | 'social_media' | 'unknown' | 'other';
export type SenderType = 'bank' | 'friend_family' | 'company' | 'government' | 'investment' | 'delivery' | 'unknown' | 'other';

export interface ExtractedEntity {
  type: 'url' | 'phone' | 'email' | 'amount' | 'date' | 'organization' | 'otp_request' | 'password_request' | 'account_reference';
  value: string;
  startIndex: number;
  endIndex: number;
}

export interface ThreatIndicator {
  id: string;
  name: string;
  score: number;
  weight: number;
  evidence: string;
  type: EvidenceType;
}

export interface RiskBreakdown {
  indicator: string;
  score: number;
  weight: number;
  detected: boolean;
}

export interface AttackPathNode {
  id: string;
  label: string;
  description: string;
  status: 'detected' | 'possible' | 'predicted';
  probability: 'LOW' | 'MEDIUM' | 'HIGH';
  type: 'event' | 'action' | 'impact';
}

export interface ThreatForecast {
  category: ThreatCategory;
  description: string;
  probability: 'LOW' | 'MEDIUM' | 'HIGH' | 'INSUFFICIENT_EVIDENCE';
  potentialImpact: string;
}

export interface AnalysisResult {
  id: string;
  timestamp: string;
  input: string;
  messageType: MessageSource;
  senderType: SenderType;
  riskScore: number;
  severity: Severity;
  confidence: number;
  confidenceLevel: Confidence;
  primaryThreat: ThreatCategory;
  secondaryThreats: ThreatCategory[];
  indicators: ThreatIndicator[];
  riskBreakdown: RiskBreakdown[];
  extractedEntities: ExtractedEntity[];
  explanation: string;
  whyFlagged: Array<{ index: number; title: string; detail: string; type: EvidenceType }>;
  facts: string[];
  inferences: string[];
  predictions: string[];
  attackPath: AttackPathNode[];
  threatForecasts: ThreatForecast[];
  recommendations: string[];
  timeline: Array<{ step: string; label: string; status: 'detected' | 'possible' | 'predicted'; detail: string }>;
  isDemo: boolean;
}

export interface PaymentCheckInput {
  amount: number;
  recipient: string;
  reason: string;
  knownRecipient: boolean;
  unexpectedContact: boolean;
  pressuredToPay: boolean;
  promisedReturn: boolean;
  upfrontFee: boolean;
}

export interface URLAnalysisInput {
  url: string;
}

export interface CopilotMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  context?: string;
}

export interface HistoryEntry {
  id: string;
  timestamp: string;
  inputType: MessageSource | 'url' | 'payment';
  inputPreview: string;
  threatCategory: ThreatCategory;
  riskScore: number;
  severity: Severity;
  confidence: number;
  mainIndicators: string[];
}

export interface ThreatHistory {
  entries: HistoryEntry[];
}
