// Payment Guard Page
"use client";

import React, { useState, useMemo } from "react";
import { SidebarLayout } from "@/components/layout";
import { Card, Button, Input, Toggle, Alert } from "@/components/ui";
import { useHistoryStore } from "@/lib/history";
import { ThreatSeverity, PaymentAnalysisResult } from "@/types/sentinel";
import { getSeverityBgColor, getSeverityLabel } from "@/lib/engine/scoring";

function analyzePayment(request: {
  amount: number;
  recipient: string;
  reason: string;
  knowRecipient: boolean;
  unexpectedContact: boolean;
  pressureToPayQuickly: boolean;
  promisedSomethingInReturn: boolean;
  askedToPayFeeFirst: boolean;
}): PaymentAnalysisResult {
  let riskScore = 20;
  const patterns: string[] = [];

  // Unexpected contact is high risk
  if (request.unexpectedContact) {
    riskScore += 20;
    patterns.push("Unexpected contact");
  }

  // Pressure to pay quickly
  if (request.pressureToPayQuickly) {
    riskScore += 25;
    patterns.push("Urgency/pressure to pay");
  }

  // Don't know recipient
  if (!request.knowRecipient) {
    riskScore += 20;
    patterns.push("Recipient unknown or new");
  }

  // Promised something in return
  if (request.promisedSomethingInReturn) {
    riskScore += 25;
    patterns.push("Promise of benefit or return");
  }

  // Asked to pay fee first
  if (request.askedToPayFeeFirst) {
    riskScore += 30;
    patterns.push("Upfront fee request (advance-fee scam indicator)");
  }

  // Unusual amount (very low or suspiciously round)
  if (request.amount > 100000) {
    riskScore += 15;
    patterns.push("Unusually large amount");
  }

  // Cap score
  riskScore = Math.min(riskScore, 100);

  const severityMap: Record<number, ThreatSeverity> = {
    0: "very-low",
    1: "low",
    2: "moderate",
    3: "high",
    4: "critical",
  };
  const severityIndex = Math.floor(riskScore / 20);
  const severity = severityMap[Math.min(severityIndex, 4)];

  return {
    riskScore,
    confidence: 70 + (patterns.length * 5),
    severity,
    detectedPatterns: patterns,
    recommendations:
      riskScore < 40
        ? [
            "This payment appears relatively low-risk",
            "Still verify the recipient and purpose independently",
            "Use secure payment methods",
            "Keep a record of the transaction",
          ]
        : riskScore < 70
          ? [
              "Pause the payment and verify independently",
              "Contact the recipient through a known, trusted channel",
              "Confirm the purpose and amount",
              "Ask yourself if this request seems unusual",
            ]
          : [
              "⚠️ DO NOT MAKE THIS PAYMENT",
              "This transaction shows multiple red flags",
              "Contact the organization directly using verified contact information",
              "Report the request to relevant authorities",
            ],
    safeToTransact: riskScore < 40,
  };
}

export default function PaymentGuardPage() {
  const [amount, setAmount] = useState("");
  const [recipient, setRecipient] = useState("");
  const [reason, setReason] = useState("");
  const [knowRecipient, setKnowRecipient] = useState(true);
  const [unexpectedContact, setUnexpectedContact] = useState(false);
  const [pressureToPayQuickly, setPressureToPayQuickly] = useState(false);
  const [promisedSomethingInReturn, setPromisedSomethingInReturn] =
    useState(false);
  const [askedToPayFeeFirst, setAskedToPayFeeFirst] = useState(false);
  const [result, setResult] = useState<PaymentAnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const addEntry = useHistoryStore((state) => state.addEntry);

  const canAnalyze = useMemo(
    () => amount && recipient && reason,
    [amount, recipient, reason]
  );

  const handleAnalyze = async () => {
    if (!canAnalyze) {
      alert("Please fill in all payment details");
      return;
    }

    setLoading(true);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const analysisResult = analyzePayment({
      amount: parseFloat(amount),
      recipient,
      reason,
      knowRecipient,
      unexpectedContact,
      pressureToPayQuickly,
      promisedSomethingInReturn,
      askedToPayFeeFirst,
    });

    setResult(analysisResult);
    setLoading(false);

    // Add to history
    addEntry({
      id: `payment-${Date.now()}`,
      date: new Date(),
      type: "payment",
      input: `Rs. ${amount} to ${recipient}`,
      threatCategory: "suspicious-transaction",
      riskScore: analysisResult.riskScore,
      confidence: analysisResult.confidence,
      indicators: analysisResult.detectedPatterns,
      recommendation: analysisResult.recommendations[0] || "",
    });
  };

  return (
    <SidebarLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900 py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">💳 Payment Guard</h1>
            <p className="text-gray-600 dark:text-slate-400">
              Evaluate the safety of a payment before sending money. Answer a few questions about
              the transaction to identify potential risks.
            </p>
          </div>

          {!result ? (
            <>
              <Card className="p-6 mb-6">
                <h3 className="text-xl font-bold mb-6">Payment Details</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <Input
                    value={amount}
                    onChange={setAmount}
                    placeholder="0"
                    type="number"
                    label="Amount (Rs.)"
                  />
                  <Input
                    value={recipient}
                    onChange={setRecipient}
                    placeholder="Bank account, UPI ID, name, etc."
                    label="Recipient"
                  />
                </div>

                <Input
                  value={reason}
                  onChange={setReason}
                  placeholder="Payment for what?"
                  label="Reason for Payment"
                  className="mb-6"
                />

                <h3 className="text-lg font-bold mb-4 mt-8">Payment Context</h3>

                <div className="space-y-4">
                  <Toggle
                    checked={knowRecipient}
                    onChange={setKnowRecipient}
                    label="Do you know and trust this recipient?"
                  />
                  <Toggle
                    checked={unexpectedContact}
                    onChange={setUnexpectedContact}
                    label="Were you contacted unexpectedly about this payment?"
                  />
                  <Toggle
                    checked={pressureToPayQuickly}
                    onChange={setPressureToPayQuickly}
                    label="Are you being pressured to pay quickly?"
                  />
                  <Toggle
                    checked={promisedSomethingInReturn}
                    onChange={setPromisedSomethingInReturn}
                    label="Were you promised something in return?"
                  />
                  <Toggle
                    checked={askedToPayFeeFirst}
                    onChange={setAskedToPayFeeFirst}
                    label="Were you asked to pay a fee upfront?"
                  />
                </div>

                <Button
                  onClick={handleAnalyze}
                  disabled={!canAnalyze || loading}
                  size="large"
                  className="w-full mt-8"
                >
                  {loading ? "🔄 Analyzing Payment..." : "🛡️ Analyze Payment Safety"}
                </Button>
              </Card>
            </>
          ) : (
            <>
              <Card
                className={`p-8 border-2 mb-6 ${getSeverityBgColor(
                  result.severity
                )}`}
              >
                <div className="text-center">
                  <h2 className="text-3xl font-bold mb-4">
                    {result.safeToTransact ? "✅ LIKELY SAFE" : "⚠️ HIGH CAUTION"}
                  </h2>

                  <div className="text-5xl font-bold text-gradient mb-4">
                    {result.riskScore}/100
                  </div>

                  <p className="text-lg mb-6">
                    {getSeverityLabel(result.severity)} RISK LEVEL
                  </p>

                  <div className="bg-white/20 dark:bg-white/10 rounded-lg p-4">
                    <p className="text-sm">
                      <span className="font-bold">Amount:</span> Rs. {amount} |
                      <span className="font-bold ml-2">Recipient:</span> {recipient}
                    </p>
                    <p className="text-sm mt-2">
                      <span className="font-bold">Confidence:</span>{" "}
                      {result.confidence}%
                    </p>
                  </div>
                </div>
              </Card>

              {/* Detected Patterns */}
              {result.detectedPatterns.length > 0 && (
                <Card className="p-6 mb-6">
                  <h3 className="text-lg font-bold mb-4">⚠️ Detected Risk Patterns</h3>
                  <ul className="space-y-2">
                    {result.detectedPatterns.map((pattern, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span className="text-orange-500 font-bold">⚠️</span>
                        <span className="text-gray-700 dark:text-slate-300">
                          {pattern}
                        </span>
                      </li>
                    ))}
                  </ul>
                </Card>
              )}

              {/* Recommendations */}
              <Card className={`p-6 mb-6 ${
                result.safeToTransact
                  ? "bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800"
                  : "bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800"
              }`}>
                <h3 className="text-lg font-bold mb-4">
                  {result.safeToTransact ? "✅" : "🛑"} Recommendations
                </h3>
                <ul className="space-y-2">
                  {result.recommendations.map((rec, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className={
                        result.safeToTransact
                          ? "text-green-600 dark:text-green-400 font-bold"
                          : "text-red-600 dark:text-red-400 font-bold"
                      }>
                        {result.safeToTransact ? "✓" : "✕"}
                      </span>
                      <span className="text-gray-700 dark:text-slate-300">
                        {rec}
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Additional Tips */}
              <Alert
                title="Payment Safety Tips"
                description="Always verify payment requests through official channels. Never send money based solely on unsolicited messages or pressure."
                type="info"
              />

              {/* Action Buttons */}
              <div className="flex gap-3 mt-6">
                <Button
                  onClick={() => setResult(null)}
                  variant="secondary"
                  size="large"
                  className="flex-1"
                >
                  Evaluate Another Payment
                </Button>
                <Button
                  onClick={() => {
                    const text = `PAYMENT ANALYSIS\n\nAmount: Rs. ${amount}\nRecipient: ${recipient}\nReason: ${reason}\nRisk Score: ${result.riskScore}/100\nSafe to Transact: ${result.safeToTransact}`;
                    navigator.clipboard.writeText(text);
                    alert("Payment analysis copied to clipboard");
                  }}
                  variant="secondary"
                  size="large"
                >
                  📋 Copy Result
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </SidebarLayout>
  );
}
