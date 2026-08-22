// Threat Forecast Page
"use client";

import React from "react";
import { SidebarLayout } from "@/components/layout";
import { Card } from "@/components/ui";

export default function ForecastPage() {
  return (
    <SidebarLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900 py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">🔮 Threat Forecast</h1>
            <p className="text-gray-600 dark:text-slate-400">
              Understand potential attack paths and threat timelines based on detected indicators.
            </p>
          </div>

          <Card className="p-6 mb-6">
            <h3 className="text-xl font-bold mb-4">📊 Threat Analysis Patterns</h3>
            <p className="text-gray-600 dark:text-slate-400 mb-6">
              When you analyze a message, Sentinel creates a possible threat timeline showing how an
              attack might unfold.
            </p>

            <div className="space-y-6">
              {/* Pattern 1: Phishing */}
              <div className="border-l-4 border-red-500 pl-6">
                <h4 className="font-bold text-lg mb-2">🎣 Phishing Attack Pattern</h4>
                <div className="space-y-2 text-sm text-gray-600 dark:text-slate-400">
                  <p>→ Suspicious message received with urgent language</p>
                  <p>→ User pressured to click link</p>
                  <p>→ Fake verification website loads</p>
                  <p>→ Credentials requested and entered</p>
                  <p>→ Account compromise possible</p>
                </div>
              </div>

              {/* Pattern 2: Prize Scam */}
              <div className="border-l-4 border-yellow-500 pl-6">
                <h4 className="font-bold text-lg mb-2">🏆 Prize Scam Pattern</h4>
                <div className="space-y-2 text-sm text-gray-600 dark:text-slate-400">
                  <p>→ Notification claiming unexpected prize</p>
                  <p>→ User excitement/curiosity triggered</p>
                  <p>→ Fee required to claim prize</p>
                  <p>→ User sends money</p>
                  <p>→ Prize never arrives, contact lost</p>
                </div>
              </div>

              {/* Pattern 3: Investment Scam */}
              <div className="border-l-4 border-orange-500 pl-6">
                <h4 className="font-bold text-lg mb-2">💰 Investment Scam Pattern</h4>
                <div className="space-y-2 text-sm text-gray-600 dark:text-slate-400">
                  <p>→ Attractive investment opportunity presented</p>
                  <p>→ Unrealistic returns promised</p>
                  <p>→ Pressure to invest immediately</p>
                  <p>→ Initial "returns" shown (false)</p>
                  <p>→ More money requested</p>
                  <p>→ Eventually all contact lost</p>
                </div>
              </div>

              {/* Pattern 4: Social Engineering */}
              <div className="border-l-4 border-blue-500 pl-6">
                <h4 className="font-bold text-lg mb-2">🧠 Social Engineering Pattern</h4>
                <div className="space-y-2 text-sm text-gray-600 dark:text-slate-400">
                  <p>→ Trust built through false claims</p>
                  <p>→ Emotional manipulation applied</p>
                  <p>→ Sense of urgency created</p>
                  <p>→ User compromises security practices</p>
                  <p>→ Information or money obtained</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-xl font-bold mb-4">⚡ Early Warning Signs</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-red-50 dark:bg-red-950/30 rounded-lg">
                <p className="font-bold text-red-700 dark:text-red-300 mb-2">
                  🚨 High Risk Indicators
                </p>
                <ul className="text-sm text-red-600 dark:text-red-400 space-y-1">
                  <li>✕ Urgent action required</li>
                  <li>✕ Password/OTP requested</li>
                  <li>✕ Unsolicited contact</li>
                  <li>✕ Payment pressure</li>
                  <li>✕ Promises unrealistic benefits</li>
                </ul>
              </div>

              <div className="p-4 bg-yellow-50 dark:bg-yellow-950/30 rounded-lg">
                <p className="font-bold text-yellow-700 dark:text-yellow-300 mb-2">
                  ⚠️ Moderate Risk Indicators
                </p>
                <ul className="text-sm text-yellow-600 dark:text-yellow-400 space-y-1">
                  <li>⚠ Unknown sender</li>
                  <li>⚠ Unfamiliar request</li>
                  <li>⚠ Subtle urgency</li>
                  <li>⚠ Missing verification</li>
                  <li>⚠ Unusual links</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </SidebarLayout>
  );
}
