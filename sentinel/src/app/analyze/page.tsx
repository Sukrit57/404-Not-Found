// Message Analyzer Page
"use client";

import React, { useState } from "react";
import { SidebarLayout } from "@/components/layout";
import { Card, Button, Textarea, Select, Alert } from "@/components/ui";
import { useHistoryStore } from "@/lib/history";
import {
  RiskResultCard,
  DetectedSignalsCard,
  ExplanationCard,
  RecommendationsCard,
  ThreatForecastCard,
  FactsInferencesCard,
} from "@/components/analysis-results";
import { analyzeMessage } from "@/lib/engine/analyzer";
import { ThreatsAnalysisResult } from "@/types/sentinel";

const DEMO_MESSAGES = [
  {
    name: "Prize Scam",
    content:
      "Congratulations! You have won Rs. 100,000 in our lucky draw. Send Rs. 5,000 immediately to claim your prize. Act fast before the offer expires. Click here: http://claim-prize.ru",
  },
  {
    name: "Fake Bank Alert",
    content:
      "Your account will be suspended today. Verify your information immediately using the link below before it's too late. Your username and password will be needed. https://verify-bank.net",
  },
  {
    name: "Investment Scam",
    content:
      "Guaranteed 30% return every week on your investment. This is your chance to make easy money. Invest today before the opportunity closes. WhatsApp me: +919876543210",
  },
  {
    name: "Normal Notification",
    content:
      "Your payment of Rs. 2000 has been received successfully. Thank you for shopping with us. Your order will be delivered within 2-3 business days. Order ID: 123456",
  },
  {
    name: "Ambiguous Message",
    content:
      "Hi there! We have a special offer for you. Click the link to learn more about our new products. Valid for limited time.",
  },
];

export default function AnalyzePage() {
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("unknown");
  const [senderType, setSenderType] = useState("unknown");
  const [result, setResult] = useState<ThreatsAnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const addEntry = useHistoryStore((state) => state.addEntry);

  const handleAnalyze = async () => {
    if (!message.trim()) {
      alert("Please enter a message to analyze");
      return;
    }

    setLoading(true);
    setAnalyzed(true);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const analysisResult = analyzeMessage({
      content: message,
      messageType,
      senderType,
    });

    setResult(analysisResult);
    setLoading(false);

    // Add to history
    addEntry({
      id: analysisResult.id,
      date: analysisResult.timestamp,
      type: "message",
      input: message.substring(0, 100),
      threatCategory: analysisResult.primaryThreat,
      riskScore: analysisResult.riskScore,
      confidence: analysisResult.confidence,
      indicators: analysisResult.indicators.map((i) => i.name),
      recommendation: analysisResult.recommendations[0] || "",
    });
  };

  const loadExample = (example: typeof DEMO_MESSAGES[0]) => {
    setMessage(example.content);
    setResult(null);
    setAnalyzed(false);
  };

  return (
    <SidebarLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900 py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">🔍 Analyze Message</h1>
            <p className="text-gray-600 dark:text-slate-400">
              Paste a suspicious message, email, or payment request to detect potential threats.
            </p>
          </div>

          {!analyzed || !result ? (
            <>
              {/* Input Section */}
              <Card className="p-6 mb-6">
                <Textarea
                  value={message}
                  onChange={setMessage}
                  placeholder="Paste a suspicious message here... (SMS, Email, WhatsApp, Social Media, etc.)"
                  rows={6}
                  className="text-base"
                />

                {/* Context Options */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 mb-6">
                  <Select
                    value={messageType}
                    onChange={setMessageType}
                    options={[
                      { label: "Unknown", value: "unknown" },
                      { label: "SMS", value: "sms" },
                      { label: "Email", value: "email" },
                      { label: "WhatsApp", value: "whatsapp" },
                      { label: "Social Media", value: "social-media" },
                      { label: "Bank Alert", value: "bank-alert" },
                      { label: "Other", value: "other" },
                    ]}
                    label="Message Type"
                  />
                  <Select
                    value={senderType}
                    onChange={setSenderType}
                    options={[
                      { label: "Unknown", value: "unknown" },
                      { label: "Bank", value: "bank" },
                      { label: "Company", value: "company" },
                      { label: "Government", value: "government" },
                      { label: "Friend/Family", value: "friend-family" },
                      { label: "Investment Platform", value: "investment-platform" },
                      { label: "Delivery Service", value: "delivery-service" },
                      { label: "Other", value: "other" },
                    ]}
                    label="Sender Type"
                  />
                </div>

                <Button
                  onClick={handleAnalyze}
                  disabled={!message.trim() || loading}
                  size="large"
                  className="w-full"
                >
                  {loading ? "🔄 Analyzing..." : "🛡️ Analyze with Sentinel"}
                </Button>
              </Card>

              {/* Try An Example Section */}
              <Card className="p-6">
                <h3 className="text-lg font-bold mb-4">💡 Try An Example</h3>
                <p className="text-sm text-gray-600 dark:text-slate-400 mb-4">
                  Click on an example to load it and see how Sentinel analyzes different scams:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {DEMO_MESSAGES.map((example) => (
                    <button
                      key={example.name}
                      onClick={() => loadExample(example)}
                      className="p-4 text-left bg-gray-50 dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg border border-gray-200 dark:border-slate-700 transition-colors text-sm"
                    >
                      <p className="font-semibold mb-1">{example.name}</p>
                      <p className="text-gray-600 dark:text-slate-400 line-clamp-2 text-xs">
                        {example.content}
                      </p>
                    </button>
                  ))}
                </div>
              </Card>
            </>
          ) : (
            <>
              {/* Results Section */}
              <div className="space-y-6">
                {/* Risk Result */}
                <RiskResultCard result={result} />

                {/* Detected Signals */}
                {result.indicators.length > 0 && (
                  <DetectedSignalsCard indicators={result.indicators} />
                )}

                {/* Explanation */}
                <ExplanationCard explanation={result.explanation} />

                {/* Threat Forecast */}
                {result.predictions.length > 0 && (
                  <ThreatForecastCard predictions={result.predictions} />
                )}

                {/* Recommendations */}
                {result.recommendations.length > 0 && (
                  <RecommendationsCard
                    recommendations={result.recommendations}
                  />
                )}

                {/* Facts vs Inferences */}
                <FactsInferencesCard
                  facts={result.facts}
                  indicators={result.indicators}
                />

                {/* Analysis Metadata */}
                <Card className="p-6 bg-gray-50 dark:bg-slate-800/50 text-sm text-gray-600 dark:text-slate-400">
                  <p>
                    Analysis ID: {result.id} | Timestamp:{" "}
                    {result.timestamp.toLocaleString()}
                  </p>
                  <p className="mt-2">
                    This is a demo analysis. Results are based on pattern matching
                    and simulated AI analysis.
                  </p>
                </Card>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button
                    onClick={() => {
                      setMessage("");
                      setResult(null);
                      setAnalyzed(false);
                    }}
                    variant="secondary"
                    size="large"
                    className="flex-1"
                  >
                    Analyze Another Message
                  </Button>
                  <Button
                    onClick={() => {
                      const text = `SENTINEL ANALYSIS\n\nRisk Score: ${result.riskScore}/100\nThreat: ${result.primaryThreat}\nConfidence: ${result.confidence}%\n\nMessage: ${message}`;
                      navigator.clipboard.writeText(text);
                      alert("Analysis copied to clipboard");
                    }}
                    variant="secondary"
                    size="large"
                  >
                    📋 Copy Result
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </SidebarLayout>
  );
}
