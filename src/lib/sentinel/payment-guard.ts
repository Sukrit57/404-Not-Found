import type { PaymentCheckInput, AnalysisResult, ThreatIndicator, RiskBreakdown } from './types';

export function analyzePayment(input: PaymentCheckInput): AnalysisResult {
  const indicators: ThreatIndicator[] = [];
  const breakdown: RiskBreakdown[] = [];
  let totalScore = 0;

  const checks = [
    { name: 'Unexpected Contact', detected: input.unexpectedContact, score: 20, weight: 0.85 },
    { name: 'Upfront Fee Required', detected: input.upfrontFee, score: 25, weight: 0.9 },
    { name: 'Financial Reward Promised', detected: input.promisedReturn, score: 20, weight: 0.8 },
    { name: 'Urgency Pressure', detected: input.pressuredToPay, score: 20, weight: 0.85 },
    { name: 'Unknown Recipient', detected: !input.knownRecipient, score: 15, weight: 0.7 },
    { name: 'High Amount Transfer', detected: input.amount > 50000, score: 10, weight: 0.5 },
  ];

  for (const check of checks) {
    breakdown.push({
      indicator: check.name,
      score: check.detected ? check.score : 0,
      weight: check.weight,
      detected: check.detected,
    });
    if (check.detected) {
      indicators.push({
        id: check.name.toLowerCase().replace(/\s/g, '_'),
        name: check.name,
        score: check.score,
        weight: check.weight,
        evidence: `${check.name} detected in payment situation`,
        type: 'FACT',
      });
      totalScore += check.score * check.weight;
    }
  }

  const finalScore = Math.min(100, Math.round(totalScore));
  const severity = finalScore >= 80 ? 'CRITICAL' : finalScore >= 60 ? 'HIGH' : finalScore >= 40 ? 'MODERATE' : 'LOW';

  const recommendations: string[] = [];
  if (input.unexpectedContact) recommendations.push('Verify the recipient through independent channels.');
  if (input.upfrontFee) recommendations.push('Do not pay upfront fees — legitimate services deduct fees after delivery.');
  if (input.promisedReturn) recommendations.push('Be skeptical of promised returns — verify the offer independently.');
  if (input.pressuredToPay) recommendations.push('Take time to think. Urgency is a common manipulation tactic.');
  if (!input.knownRecipient) recommendations.push('Confirm the recipient\'s identity before sending money.');
  if (recommendations.length === 0) {
    recommendations.push('This payment appears to carry lower risk, but always verify before sending money.');
  }

  const explanation = indicators.length === 0
    ? 'No significant risk factors detected in this payment situation. Exercise normal caution.'
    : `Sentinel detected ${indicators.length} risk factor${indicators.length > 1 ? 's' : ''} in this payment situation: ${indicators.map(i => i.name).join(', ')}. This suggests a potentially risky transaction.`;

  return {
    id: `payment-${Date.now()}`,
    timestamp: new Date().toISOString(),
    input: `Payment: Rs. ${input.amount.toLocaleString()} to ${input.recipient || 'Unknown'} — ${input.reason || 'No reason provided'}`,
    messageType: 'unknown',
    senderType: 'unknown',
    riskScore: finalScore,
    severity: severity as 'CRITICAL' | 'HIGH' | 'MODERATE' | 'LOW',
    confidence: 0.6,
    confidenceLevel: 'MODERATE',
    primaryThreat: indicators.length >= 3 ? 'payment_fraud' : indicators.length >= 1 ? 'suspicious_transaction' : 'benign',
    secondaryThreats: [],
    indicators,
    riskBreakdown: breakdown,
    extractedEntities: [{ type: 'amount', value: `Rs. ${input.amount}`, startIndex: 0, endIndex: 10 }],
    explanation,
    whyFlagged: indicators.map((ind, idx) => ({ index: idx + 1, title: ind.name, detail: ind.evidence, type: 'FACT' as const })),
    facts: indicators.map(i => i.evidence),
    inferences: [],
    predictions: finalScore > 60 ? ['If this payment is fraudulent, funds may not be recoverable'] : [],
    attackPath: [],
    threatForecasts: [],
    recommendations,
    timeline: [{ step: 'NOW', label: 'Payment Evaluated', status: 'detected', detail: 'Payment risk assessment completed' }],
    isDemo: false,
  };
}
