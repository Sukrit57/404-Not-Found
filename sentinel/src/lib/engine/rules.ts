// Threat Detection Engine - Rules Layer
import {
  ThreatIndicator,
  ThreatSignal,
  RiskFactor,
  ThreatCategory,
} from "@/types/sentinel";

// Deterministic patterns that indicate specific threats
export const threatPatterns: Record<string, RegExp[]> = {
  urgency: [
    /immediate|urgent|asap|right now|immediately|hurry|don't delay|act now|today only/i,
    /account will be|suspended|closed|blocked|locked|disabled|verify now/i,
  ],
  financial_request: [
    /send (money|funds|rupees|rs|₹|payment|amount)/i,
    /transfer|payment|wire|deposit|invest|buy (now|immediately)/i,
    /\b(₹|rs\.?|rupees?)\s*[\d,]+/i,
  ],
  credential_request: [
    /password|pin|otp|cvv|ifsc|account number|routing number|swift|username|login|credentials/i,
    /verify.*account|confirm.*identity|update.*information/i,
  ],
  reward_manipulation: [
    /won|prize|claim|congratulations|reward|cash back|refund/i,
    /free.*money|easy money|quick cash|earn.*rupees/i,
  ],
  impersonation: [
    /from your bank|your bank|on behalf of|authorized by/i,
    /confirmed by (rbi|nbc|government)/i,
  ],
  suspicious_link: [/https?:\/\//i],
  investment_promise: [
    /guaranteed.*return|return.*%|profit|yield|investment opportunity/i,
    /high returns?|passive income|wealth creation/i,
  ],
  job_offer: [/job opportunity|hiring|employment|position|vacancy/i],
};

// Signal extraction - identify observable patterns
export function extractSignals(content: string): ThreatSignal[] {
  const signals: ThreatSignal[] = [];

  // Financial signals
  const amountMatches = content.match(/\b(₹|rs\.?|rupees?)\s*[\d,]+/gi) || [];
  if (amountMatches.length > 0) {
    signals.push({
      type: "financial",
      description: `Financial amounts detected: ${amountMatches.join(", ")}`,
      severity: "medium",
      confidence: 0.9,
    });
  }

  // Urgency signals
  if (threatPatterns.urgency.some((pattern) => pattern.test(content))) {
    signals.push({
      type: "urgency",
      description: "Urgent language detected",
      severity: "high",
      confidence: 0.85,
    });
  }

  // Credential request signals
  if (threatPatterns.credential_request.some((pattern) => pattern.test(content))) {
    signals.push({
      type: "credential_request",
      description: "Request for sensitive information detected",
      severity: "high",
      confidence: 0.9,
    });
  }

  // Reward manipulation signals
  if (threatPatterns.reward_manipulation.some((pattern) => pattern.test(content))) {
    signals.push({
      type: "reward_manipulation",
      description: "Reward or prize manipulation detected",
      severity: "high",
      confidence: 0.8,
    });
  }

  // Impersonation signals
  if (threatPatterns.impersonation.some((pattern) => pattern.test(content))) {
    signals.push({
      type: "impersonation",
      description: "Potential impersonation of authority detected",
      severity: "high",
      confidence: 0.75,
    });
  }

  // Suspicious link signals
  if (threatPatterns.suspicious_link.some((pattern) => pattern.test(content))) {
    signals.push({
      type: "suspicious_link",
      description: "External links detected",
      severity: "medium",
      confidence: 0.7,
    });
  }

  // Investment promise signals
  if (threatPatterns.investment_promise.some((pattern) => pattern.test(content))) {
    signals.push({
      type: "investment_promise",
      description: "Investment opportunity or guaranteed returns mentioned",
      severity: "high",
      confidence: 0.85,
    });
  }

  // Job offer signals
  if (threatPatterns.job_offer.some((pattern) => pattern.test(content))) {
    signals.push({
      type: "job_offer",
      description: "Job opportunity mentioned",
      severity: "medium",
      confidence: 0.6,
    });
  }

  return signals;
}

// Rule-based threat detection
export function applyRules(content: string): ThreatCategory[] {
  const detectedThreats: ThreatCategory[] = [];

  // Prize/Reward scam detection
  if (
    threatPatterns.reward_manipulation.some((p) => p.test(content)) &&
    (threatPatterns.financial_request.some((p) => p.test(content)) ||
      threatPatterns.urgency.some((p) => p.test(content)))
  ) {
    detectedThreats.push("prize-scam");
  }

  // Phishing detection
  if (
    threatPatterns.credential_request.some((p) => p.test(content)) &&
    threatPatterns.suspicious_link.some((p) => p.test(content))
  ) {
    detectedThreats.push("phishing");
  }

  // Impersonation detection
  if (threatPatterns.impersonation.some((p) => p.test(content))) {
    detectedThreats.push("impersonation");
  }

  // Investment scam detection
  if (
    threatPatterns.investment_promise.some((p) => p.test(content)) &&
    threatPatterns.financial_request.some((p) => p.test(content))
  ) {
    detectedThreats.push("investment-scam");
  }

  // Advance-fee scam detection
  if (
    threatPatterns.financial_request.some((p) => p.test(content)) &&
    /fee|charge|process|verification|confirmation/i.test(content)
  ) {
    detectedThreats.push("advance-fee-scam");
  }

  // Fake job scam detection
  if (threatPatterns.job_offer.some((p) => p.test(content)) &&
    threatPatterns.financial_request.some((p) => p.test(content))) {
    detectedThreats.push("fake-job-scam");
  }

  return detectedThreats;
}

// Calculate risk factors
export function calculateRiskFactors(
  content: string,
  signals: ThreatSignal[]
): RiskFactor[] {
  const factors: RiskFactor[] = [];

  // Urgency factor
  const hasUrgency = threatPatterns.urgency.some((p) => p.test(content));
  factors.push({
    name: "Urgency",
    description: "Message pressures immediate action",
    present: hasUrgency,
    weight: 0.15,
    contribution: hasUrgency ? 15 : 0,
  });

  // Financial request factor
  const hasFinancialRequest = threatPatterns.financial_request.some((p) =>
    p.test(content)
  );
  factors.push({
    name: "Financial Request",
    description: "Message requests money transfer or payment",
    present: hasFinancialRequest,
    weight: 0.2,
    contribution: hasFinancialRequest ? 20 : 0,
  });

  // Credential request factor
  const hasCredentialRequest = threatPatterns.credential_request.some((p) =>
    p.test(content)
  );
  factors.push({
    name: "Credential Request",
    description: "Message requests sensitive login or account information",
    present: hasCredentialRequest,
    weight: 0.2,
    contribution: hasCredentialRequest ? 20 : 0,
  });

  // Suspicious link factor
  const hasSuspiciousLink = threatPatterns.suspicious_link.some((p) =>
    p.test(content)
  );
  factors.push({
    name: "Suspicious Link",
    description: "Message contains external links",
    present: hasSuspiciousLink,
    weight: 0.15,
    contribution: hasSuspiciousLink ? 15 : 0,
  });

  // Reward manipulation factor
  const hasRewardManipulation = threatPatterns.reward_manipulation.some((p) =>
    p.test(content)
  );
  factors.push({
    name: "Reward Manipulation",
    description: "Message promises unexpected rewards or prizes",
    present: hasRewardManipulation,
    weight: 0.15,
    contribution: hasRewardManipulation ? 15 : 0,
  });

  // Impersonation factor
  const hasImpersonation = threatPatterns.impersonation.some((p) =>
    p.test(content)
  );
  factors.push({
    name: "Impersonation Indicator",
    description: "Message appears to impersonate authority or institution",
    present: hasImpersonation,
    weight: 0.1,
    contribution: hasImpersonation ? 10 : 0,
  });

  // Investment promise factor
  const hasInvestmentPromise = threatPatterns.investment_promise.some((p) =>
    p.test(content)
  );
  factors.push({
    name: "Investment Promise",
    description: "Message promises guaranteed returns or investment opportunity",
    present: hasInvestmentPromise,
    weight: 0.15,
    contribution: hasInvestmentPromise ? 15 : 0,
  });

  return factors;
}

// Calculate confidence based on available evidence
export function calculateConfidence(
  signals: ThreatSignal[],
  factors: RiskFactor[]
): number {
  if (signals.length === 0 && factors.every((f) => !f.present)) {
    return 0.2; // Very low confidence if no signals detected
  }

  const avgSignalConfidence =
    signals.length > 0
      ? signals.reduce((sum, s) => sum + s.confidence, 0) / signals.length
      : 0;

  const detectedFactors = factors.filter((f) => f.present).length;
  const factorConfidence = Math.min((detectedFactors / factors.length) * 1.2, 1);

  return (avgSignalConfidence + factorConfidence) / 2;
}

// Classify threat based on detected patterns
export function classifyThreat(content: string): ThreatCategory {
  const detectedThreats = applyRules(content);

  if (detectedThreats.length === 0) {
    // Check if benign or unknown
    if (content.length < 50) {
      return "benign";
    }
    return "unknown";
  }

  return detectedThreats[0];
}
