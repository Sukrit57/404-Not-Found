"use client";

import { useState } from "react";
import { Bot, Shield, Send, Sparkles, CreditCard, TrendingUp, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  role: "user" | "assistant";
  content: string;
  type?: "text" | "card";
  cardData?: Record<string, string>;
}

const QUICK_PROMPTS = [
  { label: "Can I afford a Rs. 100,000 phone?", icon: CreditCard },
  { label: "Analyze my last 3 transactions", icon: TrendingUp },
  { label: "Is this WhatsApp offer safe?", icon: AlertTriangle },
  { label: "How to improve my resilience score?", icon: Shield },
];

function getAIResponse(input: string): Message {
  const lower = input.toLowerCase();

  if (lower.includes("phone") || lower.includes("100,000") || lower.includes("100000")) {
    return {
      role: "assistant",
      content: "Based on your current balance of Rs. 48,520, purchasing a Rs. 100,000 phone would require borrowing Rs. 51,480 or saving for approximately 6 more months at your current savings rate of Rs. 25,000/month. This would drop your resilience score from 78 to approximately 42 and leave only 8 days of emergency buffer. I would not recommend this purchase right now.",
      type: "card",
      cardData: { "Current Balance": "Rs. 48,520", "Shortfall": "Rs. 51,480", "Months to Afford": "~6 months", "Impact on Resilience": "78 → 42", "Emergency Buffer": "8 days" },
    };
  }

  if (lower.includes("transaction") || lower.includes("analyze")) {
    return {
      role: "assistant",
      content: "Your last 3 transactions show: Coffee Shop (Rs. 450, Food), Salary Credit (Rs. 80,000, Income), Electricity Bill (Rs. 2,300, Utilities). Your spending is well within budget. Food expenses are moderate at Rs. 4,650 this period. Keep tracking!",
      type: "card",
      cardData: { "Total Spent": "Rs. 2,750", "Category Breakdown": "Food: 16%, Utilities: 84%", "Budget Status": "On Track", "Risk Flags": "None" },
    };
  }

  if (lower.includes("safe") || lower.includes("offer") || lower.includes("whatsapp") || lower.includes("scam")) {
    return {
      role: "assistant",
      content: "Without seeing the specific message, here are red flags to watch for: urgency pressure, too-good-to-be-true rewards, requests for OTP/password, suspicious links, or authority impersonation. Use the NEXA Sentinel tab to paste and analyze the exact message for a detailed risk assessment.",
      type: "card",
      cardData: { "Recommendation": "Use Sentinel for full analysis", "Quick Check": "Don't click any links", "Don't share": "OTP or passwords", "Verify through": "Official channels only" },
    };
  }

  if (lower.includes("resilience") || lower.includes("improve")) {
    return {
      role: "assistant",
      content: "To improve your resilience score from 78: 1) Build emergency fund to 3+ months of expenses (target Rs. 165,000), 2) Reduce discretionary spending by 10%, 3) Set up automatic savings of Rs. 5,000/month to emergency fund, 4) Clear any outstanding debts. Your current emergency buffer covers ~26 days — aim for 90 days.",
      type: "card",
      cardData: { "Current Score": "78/100", "Emergency Fund": "Rs. 85,000 / Rs. 165,000", "Buffer Days": "26 days → target 90", "Monthly Savings Target": "Rs. 5,000" },
    };
  }

  return {
    role: "assistant",
    content: `I understand your question about "${input}". Based on your financial profile with Rs. 48,520 balance and a resilience score of 78/100, I can help analyze this. Your monthly net inflow is Rs. 25,000 (Rs. 80,000 income - Rs. 55,000 expenses). Would you like me to run a simulation or provide specific recommendations?`,
  };
}

export function CopilotView() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hello! I'm your NEXA AI Copilot. I can help with financial decisions and security analysis. What would you like to know?" },
  ]);
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<"advisor" | "sentinel">("advisor");

  const handleSend = (text?: string) => {
    const msg = text || input;
    if (!msg.trim()) return;
    const userMsg: Message = { role: "user", content: msg };
    const aiMsg = getAIResponse(msg);
    setMessages((prev) => [...prev, userMsg, aiMsg]);
    setInput("");
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-1">
          <Bot size={22} className="text-violet-400" />
          <h1 className="text-2xl font-bold text-white">NEXA AI Copilot</h1>
        </div>
        <p className="text-sm text-slate-400">Financial advisor and security sentinel in one place</p>
      </div>

      <div className="flex gap-2">
        <button onClick={() => setMode("advisor")}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${mode === "advisor" ? "bg-indigo-500/20 text-indigo-400 border border-indigo-500/30" : "text-slate-400 border border-white/[0.06] hover:bg-white/[0.03]"}`}>
          <Sparkles size={14} className="inline mr-1.5" />Financial Advisor
        </button>
        <button onClick={() => setMode("sentinel")}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${mode === "sentinel" ? "bg-rose-500/20 text-rose-400 border border-rose-500/30" : "text-slate-400 border border-white/[0.06] hover:bg-white/[0.03]"}`}>
          <Shield size={14} className="inline mr-1.5" />Security Sentinel
        </button>
      </div>

      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] overflow-hidden">
        <div className="h-[400px] overflow-y-auto p-4 space-y-4">
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  msg.role === "user" ? "bg-indigo-500/20 text-indigo-100" : "bg-white/[0.04] text-slate-300"
                }`}>
                  <p className="text-sm leading-relaxed">{msg.content}</p>
                  {msg.cardData && (
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      {Object.entries(msg.cardData).map(([k, v]) => (
                        <div key={k} className="bg-white/[0.03] rounded-lg p-2">
                          <p className="text-[10px] text-slate-500 uppercase">{k}</p>
                          <p className="text-xs text-slate-200 font-medium">{v}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="border-t border-white/[0.04] p-3">
          <div className="flex gap-2">
            <input value={input} onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder={mode === "advisor" ? "Ask about your finances..." : "Paste a suspicious message..."}
              className="flex-1 bg-white/[0.04] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 outline-none focus:border-indigo-500/50 transition-colors" />
            <button onClick={() => handleSend()}
              className="px-4 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white transition-colors">
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {QUICK_PROMPTS.map((p, i) => {
          const Icon = p.icon;
          return (
            <button key={i} onClick={() => handleSend(p.label)}
              className="text-left p-3 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.05] hover:border-indigo-500/20 transition-all text-[11px] text-slate-400">
              <Icon size={12} className="text-indigo-400 mb-1.5" />
              <p>{p.label}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
