// Dashboard Page
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { SidebarLayout } from "@/components/layout";
import { Card, Button, RiskScore } from "@/components/ui";
import { useHistoryStore } from "@/lib/history";
import { MessageCircle, Link2, CreditCard, TrendingUp } from "lucide-react";

export default function Dashboard() {
  const insights = useHistoryStore((state) => state.getInsights());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <SidebarLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Hero Section */}
          <div className="mb-12">
            <div className="text-center mb-8">
              <h1 className="text-4xl sm:text-5xl font-bold text-gradient mb-4">
                NEXA SENTINEL
              </h1>
              <p className="text-lg text-gray-600 dark:text-slate-300 max-w-2xl mx-auto">
                Your intelligent financial safety layer. Detect scams, analyze threats, and
                protect your finances before they become losses.
              </p>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="p-6 bg-white/50 dark:bg-slate-800/50 backdrop-blur">
                <div className="text-sm text-gray-600 dark:text-slate-400 mb-2">
                  THREATS ANALYZED
                </div>
                <div className="text-3xl font-bold text-gradient">
                  {insights.totalAnalyses}
                </div>
              </Card>

              <Card className="p-6 bg-white/50 dark:bg-slate-800/50 backdrop-blur">
                <div className="text-sm text-gray-600 dark:text-slate-400 mb-2">
                  HIGH-RISK DETECTIONS
                </div>
                <div className="text-3xl font-bold text-red-600 dark:text-red-400">
                  {insights.highRiskThreats}
                </div>
              </Card>

              <Card className="p-6 bg-white/50 dark:bg-slate-800/50 backdrop-blur">
                <div className="text-sm text-gray-600 dark:text-slate-400 mb-2">
                  SUSPICIOUS LINKS
                </div>
                <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">
                  {insights.suspiciousLinks}
                </div>
              </Card>

              <Card className="p-6 bg-white/50 dark:bg-slate-800/50 backdrop-blur">
                <div className="text-sm text-gray-600 dark:text-slate-400 mb-2">
                  PROTECTION STATUS
                </div>
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                  🟢 ACTIVE
                </div>
              </Card>
            </div>
          </div>

          {/* Main CTA Section */}
          <div className="mb-12">
            <Card className="p-8 bg-gradient-to-br from-blue-600 to-blue-800 dark:from-blue-900 dark:to-blue-950 border-0">
              <div className="text-center text-white mb-8">
                <h2 className="text-3xl font-bold mb-3">
                  Something look suspicious?
                </h2>
                <p className="text-lg opacity-90">
                  Analyze a message, payment request, or link before you act.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Link href="/analyze" className="block">
                  <div className="h-full bg-white/10 hover:bg-white/20 backdrop-blur rounded-lg p-6 transition-all cursor-pointer">
                    <MessageCircle className="w-8 h-8 mb-3 text-white mx-auto" />
                    <h3 className="font-bold text-white text-center mb-2">
                      Analyze Message
                    </h3>
                    <p className="text-sm text-white/80 text-center">
                      SMS, Email, WhatsApp, or any message
                    </p>
                  </div>
                </Link>

                <Link href="/payment" className="block">
                  <div className="h-full bg-white/10 hover:bg-white/20 backdrop-blur rounded-lg p-6 transition-all cursor-pointer">
                    <CreditCard className="w-8 h-8 mb-3 text-white mx-auto" />
                    <h3 className="font-bold text-white text-center mb-2">
                      Check Payment
                    </h3>
                    <p className="text-sm text-white/80 text-center">
                      Evaluate payment safety
                    </p>
                  </div>
                </Link>

                <Link href="/url" className="block">
                  <div className="h-full bg-white/10 hover:bg-white/20 backdrop-blur rounded-lg p-6 transition-all cursor-pointer">
                    <Link2 className="w-8 h-8 mb-3 text-white mx-auto" />
                    <h3 className="font-bold text-white text-center mb-2">
                      Scan Link
                    </h3>
                    <p className="text-sm text-white/80 text-center">
                      Check URL safety
                    </p>
                  </div>
                </Link>
              </div>
            </Card>
          </div>

          {/* Quick Stats */}
          {insights.totalAnalyses > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Analysis Frequency */}
              <Card className="p-6">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Analysis Frequency
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-slate-400">
                      Messages
                    </span>
                    <span className="font-bold text-blue-600 dark:text-blue-400">
                      {insights.analysisFrequency.message}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-slate-400">
                      Links
                    </span>
                    <span className="font-bold text-orange-600 dark:text-orange-400">
                      {insights.analysisFrequency.url}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-slate-400">
                      Payments
                    </span>
                    <span className="font-bold text-red-600 dark:text-red-400">
                      {insights.analysisFrequency.payment}
                    </span>
                  </div>
                </div>
              </Card>

              {/* Common Threats */}
              <Card className="p-6">
                <h3 className="text-lg font-bold mb-4">Most Common Threats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-slate-400">
                      Primary Threat
                    </span>
                    <span className="font-bold capitalize text-blue-600 dark:text-blue-400">
                      {insights.mostCommonThreat || "None"}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-slate-400">
                      Risk Indicator
                    </span>
                    <span className="font-bold capitalize text-orange-600 dark:text-orange-400">
                      {insights.mostCommonRiskIndicator || "None"}
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* Empty State */}
          {insights.totalAnalyses === 0 && (
            <Card className="p-8 text-center">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-bold mb-2">Start Protecting Yourself</h3>
              <p className="text-gray-600 dark:text-slate-400 mb-6">
                No analyses yet. Begin by checking a suspicious message, link, or payment.
              </p>
              <Link href="/analyze">
                <Button>Analyze Your First Message</Button>
              </Link>
            </Card>
          )}
        </div>
      </div>
    </SidebarLayout>
  );
}
