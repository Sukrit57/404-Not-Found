// URL Sentinel Page
"use client";

import React, { useState } from "react";
import { SidebarLayout } from "@/components/layout";
import { Card, Button, Input, Alert } from "@/components/ui";
import { useHistoryStore } from "@/lib/history";
import { ThreatSeverity, URLAnalysisResult } from "@/types/sentinel";
import { getSeverityBgColor, getSeverityLabel } from "@/lib/engine/scoring";

function analyzeURL(url: string): URLAnalysisResult {
  const id = `url-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  let riskScore = 10;
  const indicators: string[] = [];
  const issues: string[] = [];

  try {
    const urlObj = new URL(url);
    const domain = urlObj.hostname;
    const protocol = urlObj.protocol;

    // Check protocol
    if (protocol !== "https:") {
      riskScore += 20;
      issues.push("Not using HTTPS - connection not encrypted");
    }

    // Check for suspicious patterns
    if (domain.includes(".tk") || domain.includes(".ml") || domain.includes(".ga")) {
      riskScore += 25;
      issues.push("Using free domain extensions commonly associated with phishing");
    }

    if (domain.includes("bit.ly") || domain.includes("tinyurl") || domain.includes("short")) {
      riskScore += 20;
      issues.push("URL shortening service - destination unclear");
    }

    if (domain.length > 50) {
      riskScore += 15;
      issues.push("Unusually long domain name");
    }

    // Check for lookalike domains
    if (
      domain.includes("paypa1") ||
      domain.includes("amaz0n") ||
      domain.includes("goog1e")
    ) {
      riskScore += 35;
      issues.push("Domain resembles legitimate service (lookalike domain)");
    }

    // Check for suspicious subdomains
    const subdomainCount = domain.split(".").length - 1;
    if (subdomainCount > 2) {
      riskScore += 10;
      issues.push("Multiple subdomain levels - possible impersonation");
    }

    // Check for IP address
    if (/^\d+\.\d+\.\d+\.\d+$/.test(domain)) {
      riskScore += 30;
      issues.push("URL uses IP address instead of domain name");
    }

    // Check URL parameters
    if (url.includes("admin") || url.includes("login") || url.includes("verify")) {
      riskScore += 15;
      indicators.push("URL contains authentication keywords");
    }

    // Cap score
    riskScore = Math.min(riskScore, 100);
  } catch {
    return {
      url,
      riskScore: 50,
      severity: "moderate",
      indicators: ["Invalid or malformed URL"],
      issues: ["The URL provided could not be properly analyzed"],
      safeToOpen: false,
      explanation:
        "The URL provided is not in a valid format. This could indicate intentional obfuscation.",
      recommendations: [
        "Do not click this URL",
        "Report the message containing the URL",
      ],
    };
  }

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
    url,
    riskScore,
    severity,
    indicators,
    issues,
    safeToOpen: riskScore < 40,
    explanation:
      riskScore < 40
        ? "This URL appears to be legitimate based on structural analysis."
        : "This URL contains characteristics commonly found in phishing or malicious URLs.",
    recommendations:
      riskScore < 40
        ? [
            "This URL appears relatively safe based on structural analysis",
            "Still exercise caution and verify the source",
            "Never enter passwords or sensitive information",
          ]
        : [
            "Do not click this URL",
            "Do not enter any personal or financial information",
            "Close the message and contact the organization directly",
            "Report the URL to your email provider or platform",
          ],
  };
}

export default function URLSentinelPage() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState<URLAnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const addEntry = useHistoryStore((state) => state.addEntry);

  const handleAnalyze = async () => {
    if (!url.trim()) {
      alert("Please enter a URL to analyze");
      return;
    }

    setLoading(true);
    setAnalyzed(true);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const analysisResult = analyzeURL(url);
    setResult(analysisResult);
    setLoading(false);

    // Add to history
    addEntry({
      id: `url-${Date.now()}`,
      date: new Date(),
      type: "url",
      input: url,
      threatCategory: analysisResult.riskScore > 60 ? "suspicious-transaction" : "benign",
      riskScore: analysisResult.riskScore,
      confidence: 75,
      indicators: analysisResult.issues,
      recommendation: analysisResult.recommendations[0] || "",
    });
  };

  const handleReset = () => {
    setUrl("");
    setResult(null);
    setAnalyzed(false);
  };

  return (
    <SidebarLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900 py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">🔗 URL Sentinel</h1>
            <p className="text-gray-600 dark:text-slate-400">
              Check if a URL is safe before clicking. Analyze domain structure, security features, and
              common phishing indicators.
            </p>
          </div>

          {!analyzed || !result ? (
            <>
              <Card className="p-6 mb-6">
                <Input
                  value={url}
                  onChange={setUrl}
                  placeholder="Enter URL to check (e.g., https://example.com)"
                  label="URL"
                  type="url"
                  className="text-base"
                />

                <Button
                  onClick={handleAnalyze}
                  disabled={!url.trim() || loading}
                  size="large"
                  className="w-full mt-6"
                >
                  {loading ? "🔄 Analyzing URL..." : "🔍 Analyze URL"}
                </Button>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-bold mb-4">📋 What URL Sentinel Checks</h3>
                <ul className="space-y-3">
                  <li className="flex gap-3">
                    <span>🔒</span>
                    <div>
                      <p className="font-semibold">HTTPS Usage</p>
                      <p className="text-sm text-gray-600 dark:text-slate-400">
                        Verifies secure connection encryption
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span>🎯</span>
                    <div>
                      <p className="font-semibold">Domain Structure</p>
                      <p className="text-sm text-gray-600 dark:text-slate-400">
                        Analyzes domain legitimacy and complexity
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span>🪞</span>
                    <div>
                      <p className="font-semibold">Lookalike Domains</p>
                      <p className="text-sm text-gray-600 dark:text-slate-400">
                        Detects URLs mimicking legitimate services
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span>⏹️</span>
                    <div>
                      <p className="font-semibold">URL Shorteners</p>
                      <p className="text-sm text-gray-600 dark:text-slate-400">
                        Identifies obfuscated redirect URLs
                      </p>
                    </div>
                  </li>
                </ul>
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
                    {result.safeToOpen ? "✅ APPEARS SAFE" : "🚨 CAUTION ADVISED"}
                  </h2>

                  <div className="text-5xl font-bold text-gradient mb-4">
                    {result.riskScore}/100
                  </div>

                  <p className="text-lg mb-6">
                    {getSeverityLabel(result.severity)} RISK LEVEL
                  </p>

                  <div className="bg-white/20 dark:bg-white/10 rounded-lg p-4 text-left">
                    <p className="font-mono text-sm break-all">{result.url}</p>
                  </div>
                </div>
              </Card>

              {/* Issues */}
              {result.issues.length > 0 && (
                <Card className="p-6 mb-6">
                  <h3 className="text-lg font-bold mb-4">⚠️ Issues Detected</h3>
                  <ul className="space-y-2">
                    {result.issues.map((issue, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span className="text-red-500 font-bold">✕</span>
                        <span className="text-gray-700 dark:text-slate-300">
                          {issue}
                        </span>
                      </li>
                    ))}
                  </ul>
                </Card>
              )}

              {/* Explanation */}
              <Alert
                title={result.safeToOpen ? "URL Analysis" : "URL Security Alert"}
                description={result.explanation}
                type={result.safeToOpen ? "info" : "warning"}
              />

              {/* Recommendations */}
              <Card className="p-6 mt-6 bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800">
                <h3 className="text-lg font-bold mb-4">🛡️ Recommendations</h3>
                <ul className="space-y-2">
                  {result.recommendations.map((rec, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="text-green-600 dark:text-green-400 font-bold">
                        ✓
                      </span>
                      <span className="text-gray-700 dark:text-slate-300">
                        {rec}
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-6">
                <Button
                  onClick={handleReset}
                  variant="secondary"
                  size="large"
                  className="flex-1"
                >
                  Check Another URL
                </Button>
                <Button
                  onClick={() => {
                    const text = `URL ANALYSIS\n\nURL: ${result.url}\nRisk Score: ${result.riskScore}/100\nSeverity: ${result.severity}\nSafe to Open: ${result.safeToOpen}`;
                    navigator.clipboard.writeText(text);
                    alert("URL analysis copied to clipboard");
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
