import type {
  AnalysisResult, MessageSource, SenderType, ThreatCategory,
  Severity, Confidence, AttackPathNode, ThreatIndicator, RiskBreakdown, ExtractedEntity,
} from './types';
import { analyzeRules, getUrls } from './rules';

let analysisCounter = 0;

function generateId(): string {
  analysisCounter++;
  return `sentinel-${Date.now()}-${analysisCounter}`;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function getSeverity(score: number): Severity {
  if (score >= 81) return 'CRITICAL';
  if (score >= 61) return 'HIGH';
  if (score >= 41) return 'MODERATE';
  if (score >= 21) return 'LOW';
  return 'VERY_LOW';
}

function getConfidenceLevel(confidence: number): Confidence {
  if (confidence >= 0.85) return 'VERY_HIGH';
  if (confidence >= 0.7) return 'HIGH';
  if (confidence >= 0.5) return 'MODERATE';
  if (confidence >= 0.3) return 'LOW';
  return 'VERY_LOW';
}

function classifyThreat(text: string, indicators: ThreatIndicator[]): { primary: ThreatCategory; secondary: ThreatCategory[] } {
  const lower = text.toLowerCase();
  const ids = indicators.map(i => i.id);
  const categories: ThreatCategory[] = [];

  if (ids.includes('reward_manipulation') && ids.includes('financial_request')) {
    categories.push('prize_scam', 'advance_fee_scam');
  }
  if (ids.includes('impersonation') && ids.includes('credential_request')) {
    categories.push('phishing', 'account_takeover');
  }
  if (ids.includes('impersonation') && ids.includes('threat_language')) {
    categories.push('phishing', 'impersonation');
  }
  if (ids.includes('credential_request') && ids.includes('suspicious_link')) {
    categories.push('phishing', 'credential_theft');
  }
  if (ids.includes('investment_scam')) {
    categories.push('investment_scam');
  }
  if (ids.includes('threat_language') && ids.includes('social_engineering')) {
    categories.push('social_engineering', 'impersonation');
  }
  if (ids.includes('financial_request') && ids.includes('social_engineering')) {
    categories.push('social_engineering', 'payment_fraud');
  }
  if (ids.includes('reward_manipulation')) {
    categories.push('prize_scam');
  }
  if (ids.includes('impersonation')) {
    categories.push('impersonation');
  }
  if (ids.includes('credential_request')) {
    categories.push('phishing');
  }
  if (ids.includes('suspicious_link')) {
    categories.push('phishing');
  }
  if (ids.includes('financial_request')) {
    categories.push('payment_fraud');
  }

  // Check for benign
  if (categories.length === 0) {
    return { primary: 'benign', secondary: [] };
  }

  // Deduplicate
  const unique = [...new Set(categories)];
  return {
    primary: unique[0],
    secondary: unique.slice(1),
  };
}

function extractEntities(text: string): ExtractedEntity[] {
  const entities: ExtractedEntity[] = [];
  const urlPattern = /https?:\/\/[^\s]+/gi;
  const phonePattern = /(\+?\d{1,3}[-.\s]?)?\(?\d{3,5}\)?[-.\s]?\d{3,5}[-.\s]?\d{3,5}/g;
  const emailPattern = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
  const amountPattern = /(?:rs\.?|inr|npr|usd|\$|₹)\s*[\d,]+(?:\.\d{2})?/gi;
  const otpPattern = /(?:otp|one.?time.?password|verification.?code|security.?code|pin)/gi;
  const passwordPattern = /(?:password|passwd|pwd|secret.?key|credentials?)/gi;

  let m;
  while ((m = urlPattern.exec(text)) !== null) {
    entities.push({ type: 'url', value: m[0], startIndex: m.index, endIndex: m.index + m[0].length });
  }
  while ((m = phonePattern.exec(text)) !== null) {
    entities.push({ type: 'phone', value: m[0], startIndex: m.index, endIndex: m.index + m[0].length });
  }
  while ((m = emailPattern.exec(text)) !== null) {
    entities.push({ type: 'email', value: m[0], startIndex: m.index, endIndex: m.index + m[0].length });
  }
  while ((m = amountPattern.exec(text)) !== null) {
    entities.push({ type: 'amount', value: m[0], startIndex: m.index, endIndex: m.index + m[0].length });
  }
  while ((m = otpPattern.exec(text)) !== null) {
    entities.push({ type: 'otp_request', value: m[0], startIndex: m.index, endIndex: m.index + m[0].length });
  }
  while ((m = passwordPattern.exec(text)) !== null) {
    entities.push({ type: 'password_request', value: m[0], startIndex: m.index, endIndex: m.index + m[0].length });
  }

  return entities;
}

function buildAttackPath(text: string, indicators: ThreatIndicator[], severity: Severity): AttackPathNode[] {
  const ids = indicators.map(i => i.id);
  const path: AttackPathNode[] = [];

  path.push({
    id: 'msg',
    label: 'Suspicious Message',
    description: 'Initial suspicious communication received',
    status: 'detected',
    probability: 'HIGH',
    type: 'event',
  });

  if (ids.includes('urgency') || ids.includes('threat_language')) {
    path.push({
      id: 'urgency',
      label: 'Urgency Pressure',
      description: 'User is pressured to act immediately without thinking',
      status: 'detected',
      probability: 'HIGH',
      type: 'action',
    });
  }

  if (ids.includes('suspicious_link')) {
    path.push({
      id: 'link',
      label: 'External Link Click',
      description: 'User directed to click an external link',
      status: 'possible',
      probability: severity === 'CRITICAL' ? 'HIGH' : 'MEDIUM',
      type: 'action',
    });
    path.push({
      id: 'fake_page',
      label: 'Fake Verification Page',
      description: 'Link may lead to a fraudulent page mimicking a legitimate service',
      status: 'predicted',
      probability: severity === 'CRITICAL' ? 'HIGH' : 'MEDIUM',
      type: 'event',
    });
  }

  if (ids.includes('credential_request')) {
    path.push({
      id: 'credential',
      label: 'Credentials Requested',
      description: 'User is asked to provide login credentials or OTP',
      status: 'possible',
      probability: 'HIGH',
      type: 'action',
    });
    path.push({
      id: 'account_risk',
      label: 'Account Compromise Risk',
      description: 'Captured credentials could be used for unauthorized account access',
      status: 'predicted',
      probability: severity === 'CRITICAL' ? 'HIGH' : 'MEDIUM',
      type: 'impact',
    });
  }

  if (ids.includes('financial_request') || ids.includes('reward_manipulation')) {
    path.push({
      id: 'payment',
      label: 'Payment Requested',
      description: 'User is asked to send money or make a payment',
      status: 'possible',
      probability: 'HIGH',
      type: 'action',
    });
    path.push({
      id: 'financial_risk',
      label: 'Financial Loss Risk',
      description: 'Payment may result in direct financial loss',
      status: 'predicted',
      probability: severity === 'CRITICAL' || severity === 'HIGH' ? 'HIGH' : 'MEDIUM',
      type: 'impact',
    });
  }

  if (ids.includes('impersonation')) {
    path.push({
      id: 'identity_theft',
      label: 'Identity Theft Risk',
      description: 'Personal information may be collected for identity theft',
      status: 'predicted',
      probability: 'MEDIUM',
      type: 'impact',
    });
  }

  return path;
}

function buildTimeline(text: string, indicators: ThreatIndicator[], attackPath: AttackPathNode[]): AnalysisResult['timeline'] {
  const timeline: AnalysisResult['timeline'] = [];
  const ids = indicators.map(i => i.id);

  timeline.push({
    step: 'NOW',
    label: 'Message Received',
    status: 'detected',
    detail: 'Suspicious communication detected in your inbox',
  });

  if (ids.includes('urgency')) {
    timeline.push({
      step: 'NEXT',
      label: 'Urgency Applied',
      status: 'detected',
      detail: 'Message pressures you to act immediately',
    });
  }

  if (ids.includes('suspicious_link')) {
    timeline.push({
      step: 'POSSIBLE',
      label: 'Link Clicked',
      status: 'possible',
      detail: 'User directed to click an external suspicious link',
    });
  }

  if (ids.includes('credential_request')) {
    timeline.push({
      step: 'POSSIBLE',
      label: 'Credentials Harvested',
      status: 'predicted',
      detail: 'Fake page may capture login credentials or OTP',
    });
  }

  if (ids.includes('financial_request')) {
    timeline.push({
      step: 'POSSIBLE',
      label: 'Payment Initiated',
      status: 'possible',
      detail: 'User may be persuaded to send money',
    });
  }

  const impacts = attackPath.filter(n => n.type === 'impact');
  if (impacts.length > 0) {
    timeline.push({
      step: 'IMPACT',
      label: 'Potential Impact',
      status: 'predicted',
      detail: impacts.map(i => i.description).join('; '),
    });
  }

  return timeline;
}

function generateExplanation(text: string, indicators: ThreatIndicator[], severity: Severity): string {
  if (indicators.length === 0) {
    return 'No significant threat indicators were detected in this message. The content appears to be benign based on available analysis.';
  }
  const count = indicators.length;
  const names = indicators.map(i => i.name);
  const severityDesc = {
    VERY_LOW: 'very low risk',
    LOW: 'low risk',
    MODERATE: 'moderate risk',
    HIGH: 'high risk',
    CRITICAL: 'critical risk',
  };
  return `Sentinel detected ${count} threat indicator${count > 1 ? 's' : ''}: ${names.join(', ')}. Based on these patterns, this message has been classified as ${severityDesc[severity]}. The combination of detected signals suggests this communication may be designed to manipulate or deceive.`;
}

function computeConfidence(indicators: ThreatIndicator[], textLength: number): number {
  let confidence = 0.3;
  if (indicators.length >= 3) confidence += 0.3;
  else if (indicators.length >= 2) confidence += 0.2;
  else if (indicators.length >= 1) confidence += 0.1;
  if (textLength > 50) confidence += 0.1;
  if (textLength > 150) confidence += 0.1;
  return clamp(confidence, 0, 1);
}

function generateForecasts(text: string, indicators: ThreatIndicator[], severity: Severity): AnalysisResult['threatForecasts'] {
  const ids = indicators.map(i => i.id);
  const forecasts: AnalysisResult['threatForecasts'] = [];

  if (ids.includes('credential_request') || ids.includes('suspicious_link')) {
    forecasts.push({
      category: 'credential_theft',
      description: 'If the link leads to a fake page, login credentials may be captured.',
      probability: severity === 'CRITICAL' ? 'HIGH' : 'MEDIUM',
      potentialImpact: 'Unauthorized access to bank accounts, email, or social media.',
    });
  }

  if (ids.includes('impersonation')) {
    forecasts.push({
      category: 'account_takeover',
      description: 'Compromised credentials could be used to access and control the user\'s account.',
      probability: severity === 'CRITICAL' ? 'HIGH' : 'MEDIUM',
      potentialImpact: 'Loss of account access, unauthorized transactions, data theft.',
    });
  }

  if (ids.includes('financial_request') || ids.includes('reward_manipulation')) {
    forecasts.push({
      category: 'payment_fraud',
      description: 'The user may be persuaded to send money that cannot be recovered.',
      probability: 'HIGH',
      potentialImpact: 'Direct financial loss ranging from the requested amount to total savings.',
    });
  }

  if (ids.includes('impersonation') && ids.includes('social_engineering')) {
    forecasts.push({
      category: 'social_engineering',
      description: 'Emotional manipulation may lead to decisions made under pressure.',
      probability: 'HIGH',
      potentialImpact: 'Compromised judgment leading to financial or personal data exposure.',
    });
  }

  if (ids.includes('investment_scam')) {
    forecasts.push({
      category: 'investment_scam',
      description: 'Promised returns may be fabricated. Initial investment may be followed by escalating demands.',
      probability: 'HIGH',
      potentialImpact: 'Progressive financial losses as scam escalates.',
    });
  }

  return forecasts;
}

function generateRecommendations(primaryThreat: ThreatCategory, indicators: ThreatIndicator[]): string[] {
  const recs: string[] = [];
  const ids = indicators.map(i => i.id);

  if (ids.includes('suspicious_link')) {
    recs.push('Do not click any links in this message.');
    recs.push('Verify the sender through official channels independently.');
  }
  if (ids.includes('credential_request')) {
    recs.push('Never share OTP, PIN, or passwords with anyone.');
    recs.push('Contact your bank or service provider directly if concerned.');
  }
  if (ids.includes('financial_request')) {
    recs.push('Do not send money based on this message alone.');
    recs.push('Verify the recipient and purpose independently before any payment.');
  }
  if (ids.includes('urgency')) {
    recs.push('Take time to think. Legitimate organizations give reasonable timeframes.');
  }
  if (ids.includes('impersonation')) {
    recs.push('Do not trust the sender based on claimed identity alone.');
    recs.push('Contact the organization using official phone numbers or websites.');
  }
  if (ids.includes('reward_manipulation')) {
    recs.push('Be skeptical of unexpected prizes or rewards.');
    recs.push('Legitimate organizations do not require upfront fees to claim prizes.');
  }
  if (ids.includes('investment_scam')) {
    recs.push('Be skeptical of guaranteed or high returns with no risk.');
    recs.push('Verify the investment platform with financial regulators.');
  }
  if (recs.length === 0) {
    recs.push('Exercise normal caution when responding to this message.');
    recs.push('Do not share personal or financial information unless verified.');
  }
  return recs;
}

export function analyzeMessage(
  input: string,
  messageType: MessageSource = 'unknown',
  senderType: SenderType = 'unknown'
): AnalysisResult {
  const { indicators, breakdown, totalScore } = analyzeRules(input);
  const severity = getSeverity(totalScore);
  const entities = extractEntities(input);
  const urls = getUrls(input);
  const { primary, secondary } = classifyThreat(input, indicators);
  const confidence = computeConfidence(indicators, input.length);
  const attackPath = buildAttackPath(input, indicators, severity);
  const timeline = buildTimeline(input, indicators, attackPath);
  const explanation = generateExplanation(input, indicators, severity);
  const forecasts = generateForecasts(input, indicators, severity);
  const recommendations = generateRecommendations(primary, indicators);

  const whyFlagged = indicators.map((ind, idx) => ({
    index: idx + 1,
    title: ind.name,
    detail: ind.evidence,
    type: ind.type as 'FACT' | 'INFERENCE' | 'PREDICTION',
  }));

  const facts = indicators
    .filter(i => i.type === 'FACT')
    .map(i => `Directly detected: ${i.name}`);

  const inferences = indicators
    .filter(i => i.type === 'INFERENCE' || i.type === 'FACT')
    .map(i => `Pattern analysis: ${i.name} suggests potential threat behavior`);

  const predictions = forecasts.map(f => f.description);

  return {
    id: generateId(),
    timestamp: new Date().toISOString(),
    input,
    messageType,
    senderType,
    riskScore: totalScore,
    severity,
    confidence,
    confidenceLevel: getConfidenceLevel(confidence),
    primaryThreat: primary,
    secondaryThreats: secondary,
    indicators,
    riskBreakdown: breakdown,
    extractedEntities: entities,
    explanation,
    whyFlagged,
    facts,
    inferences,
    predictions,
    attackPath,
    threatForecasts: forecasts,
    recommendations,
    timeline,
    isDemo: false,
  };
}
