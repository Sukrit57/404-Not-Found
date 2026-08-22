// Analysis Result Components
"use client";

import React from "react";
import { ThreatsAnalysisResult, ThreatIndicator } from "@/types/sentinel";
import { Card, RiskScore, ThreatBadge } from "@/components/ui";
import { getSeverityBgColor } from "@/lib/engine/scoring";

export function RiskResultCard({
  result,
}: {
  result: ThreatsAnalysisResult;
}) {
  return (
    <Card className={`p-8 border-2 ${getSeverityBgColor(result.severity)}`}>
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold mb-4 capitalize">
          {result.severity === "very-low" || result.severity === "low"
            ? "✅ SAFE"
            : result.severity === "moderate"
              ? "⚠️ MODERATE RISK"
              : "🚨 HIGH RISK"}
        </h2>
        <div className="flex justify-center mb-6">
          <RiskScore score={result.riskScore} size="large" />
        </div>
        <p className="text-sm text-gray-600 dark:text-slate-400">
          Confidence Level: {result.confidence}%
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 text-center">
        <div>
          <p className="text-sm text-gray-600 dark:text-slate-400 mb-1">
            Threat Type
          </p>
          <p className="font-bold capitalize text-lg">
            {result.primaryThreat.replace("-", " ")}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-600 dark:text-slate-400 mb-1">
            Status
          </p>
          <p className="font-bold text-lg">
            {result.riskScore >= 61
              ? "Potential Threat"
              : "No Significant Risk"}
          </p>
        </div>
      </div>
    </Card>
  );
}

export function DetectedSignalsCard({
  indicators,
}: {
  indicators: ThreatIndicator[];
}) {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-bold mb-4">🔍 Detected Signals</h3>
      <div className="space-y-3">
        {indicators.length === 0 ? (
          <p className="text-gray-600 dark:text-slate-400">
            No suspicious signals detected.
          </p>
        ) : (
          indicators.map((indicator, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-slate-800 rounded-lg"
            >
              <span className="text-green-600 dark:text-green-400 font-bold mt-1">
                ✓
              </span>
              <div className="flex-1">
                <p className="font-semibold text-sm">{indicator.name}</p>
                <p className="text-sm text-gray-600 dark:text-slate-400 mt-1">
                  {indicator.description}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}

export function ExplanationCard({
  explanation,
}: {
  explanation: string;
}) {
  return (
    <Card className="p-6 bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800">
      <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
        <span>💡</span>
        Why Sentinel Flagged This
      </h3>
      <p className="text-gray-700 dark:text-slate-300 leading-relaxed">
        {explanation}
      </p>
    </Card>
  );
}

export function RecommendationsCard({
  recommendations,
}: {
  recommendations: string[];
}) {
  return (
    <Card className="p-6 bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800">
      <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
        <span>🛡️</span>
        Safe Recommendations
      </h3>
      <ul className="space-y-2">
        {recommendations.map((rec, idx) => (
          <li key={idx} className="flex gap-3">
            <span className="text-green-600 dark:text-green-400 font-bold flex-shrink-0">
              ✓
            </span>
            <span className="text-gray-700 dark:text-slate-300">{rec}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

export function ThreatForecastCard({
  predictions,
}: {
  predictions: Array<{
    stage: string;
    description: string;
    probability: string;
  }>;
}) {
  if (predictions.length === 0) {
    return null;
  }

  return (
    <Card className="p-6">
      <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
        <span>🔮</span>
        Possible Attack Path
      </h3>
      <div className="space-y-2">
        {predictions.map((pred, idx) => (
          <div key={idx}>
            <div className="flex items-start gap-3">
              <div className="flex flex-col items-center">
                <div className={`w-3 h-3 rounded-full ${
                  pred.probability === "DETECTED"
                    ? "bg-red-500"
                    : pred.probability === "LIKELY"
                      ? "bg-orange-500"
                      : pred.probability === "POSSIBLE"
                        ? "bg-yellow-500"
                        : "bg-gray-400"
                }`} />
                {idx < predictions.length - 1 && (
                  <div className="w-0.5 h-8 bg-gray-300 dark:bg-slate-700" />
                )}
              </div>
              <div className="flex-1 pb-4">
                <p className="font-semibold text-sm">{pred.stage}</p>
                <p className="text-sm text-gray-600 dark:text-slate-400 mt-1">
                  {pred.description}
                </p>
                <p className="text-xs font-bold mt-2">
                  <span className={`inline-block px-2 py-1 rounded ${
                    pred.probability === "DETECTED"
                      ? "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300"
                      : pred.probability === "LIKELY"
                        ? "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300"
                        : pred.probability === "POSSIBLE"
                          ? "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300"
                          : "bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-300"
                  }`}>
                    {pred.probability}
                  </span>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

export function FactsInferencesCard({
  facts,
  indicators,
}: {
  facts: string[];
  indicators: ThreatIndicator[];
}) {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-bold mb-4">📋 Facts vs Inferences</h3>
      
      <div className="mb-6">
        <h4 className="font-semibold text-sm text-gray-700 dark:text-slate-300 mb-3">
          ✓ FACTS (Directly Observed)
        </h4>
        <div className="space-y-2">
          {facts.slice(0, 3).map((fact, idx) => (
            <p key={idx} className="text-sm text-gray-600 dark:text-slate-400">
              • {fact}
            </p>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-semibold text-sm text-gray-700 dark:text-slate-300 mb-3">
          🔍 INFERENCES (Pattern-Based)
        </h4>
        <div className="space-y-2">
          {indicators.slice(0, 3).map((indicator, idx) => (
            <p key={idx} className="text-sm text-gray-600 dark:text-slate-400">
              • {indicator.description}
            </p>
          ))}
        </div>
      </div>
    </Card>
  );
}
