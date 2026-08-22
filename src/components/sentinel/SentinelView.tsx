"use client";

import { useState } from "react";
import { Shield, AlertTriangle, CheckCircle, ChevronDown, ChevronUp, Search, Lock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface RiskFlag {
  title: string;
  explanation: string;
  severity: "high" | "medium" | "low";
}

function analyzeMessage(text: string): { score: number; flags: RiskFlag[] } {
  const flags: RiskFlag[] = [];
  let score = 0;
  const lower = text.toLowerCase();

  if (lower.match(/urgently|immediately|within \d+ hours|act now|hurry|last chance/)) {
    flags.push({ title: "Urgency Manipulation", explanation: "The message creates false urgency to pressure you into acting without thinking. Legitimate organizations give reasonable timeframes.", severity: "high" });
    score += 25;
  }
  if (lower.match(/won|congratulations|prize|reward| lottery|free gift|selected winner/)) {
    flags.push({ title: "Fake Reward Claim", explanation: "You're being promised a prize or reward you never entered. This is a classic bait tactic to extract personal information.", severity: "high" });
    score += 20;
  }
  if (lower.match(/bank|police|government|official|nrb|rna|authority/)) {
    flags.push({ title: "Authority Impersonation", explanation: "The sender is posing as an official organization. Real authorities never contact you via WhatsApp or SMS for sensitive matters.", severity: "high" });
    score += 20;
  }
  if (lower.match(/click here|verify|link|http|www\.|\.com|\.np|otp|password/)) {
    flags.push({ title: "Suspicious Link Detected", explanation: "The message contains links or asks for credentials. Never click unknown links — they may lead to phishing sites that steal your data.", severity: "high" });
    score += 25;
  }
  if (lower.match(/transfer|send money|pay|rs\.|amount|account number|wallet/)) {
    flags.push({ title: "Financial Request", explanation: "The message is asking for money transfer or financial details. Verify independently through official channels before any transaction.", severity: "medium" });
    score += 15;
  }
  if (lower.match(/keep this secret|don't tell|confidential|between us|private/)) {
    flags.push({ title: "Secrecy Pressure", explanation: "Being told to keep the conversation secret is a manipulation tactic. Legitimate businesses have nothing to hide.", severity: "medium" });
    score += 10;
  }
  if (lower.match(/whatsapp|telegram|facebook|social media/)) {
    flags.push({ title: "Unofficial Channel", explanation: "The message originates from or references social media / messaging platforms. Official communications come through verified channels.", severity: "low" });
    score += 5;
  }

  if (flags.length === 0) {
    return { score: 0, flags: [] };
  }

  return { score: Math.min(score, 100), flags };
}

function RiskGauge({ score }: { score: number }) {
  const getColor = () => {
    if (score >= 70) return { main: "#EF4444", bg: "bg-rose-500/15", text: "text-rose-400", label: "HIGH RISK" };
    if (score >= 40) return { main: "#F59E0B", bg: "bg-amber-500/15", text: "text-amber-400", label: "MEDIUM RISK" };
    return { main: "#10B981", bg: "bg-emerald-500/15", text: "text-emerald-400", label: "LOW RISK" };
  };
  const c = getColor();
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative w-32 h-32">
        <svg width={128} height={128} className="-rotate-90">
          <circle cx={64} cy={64} r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={8} />
          <circle
            cx={64} cy={64} r={radius} fill="none" stroke={c.main} strokeWidth={8}
            strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 1s cubic-bezier(0.4, 0, 0.2, 1)" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-2xl font-bold ${c.text}`}>{score}</span>
          <span className="text-[10px] text-slate-500">/100</span>
        </div>
      </div>
      <span className={`text-xs font-bold uppercase tracking-wider ${c.text}`}>{c.label}</span>
    </div>
  );
}

function FlagAccordion({ flags }: { flags: RiskFlag[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const sevColor = { high: "text-rose-400", medium: "text-amber-400", low: "text-slate-400" };

  return (
    <div className="space-y-2">
      {flags.map((f, i) => (
        <div key={i} className="rounded-xl border border-white/[0.06] bg-white/[0.02] overflow-hidden">
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="w-full flex items-center justify-between p-3 text-left"
          >
            <div className="flex items-center gap-2">
              <AlertTriangle size={14} className={sevColor[f.severity]} />
              <span className="text-sm text-slate-200">{f.title}</span>
              <span className={`text-[10px] uppercase font-bold ${sevColor[f.severity]}`}>{f.severity}</span>
            </div>
            {openIndex === i ? <ChevronUp size={14} className="text-slate-500" /> : <ChevronDown size={14} className="text-slate-500" />}
          </button>
          <AnimatePresence>
            {openIndex === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <p className="px-3 pb-3 text-xs text-slate-400 leading-relaxed">{f.explanation}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export function SentinelView() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<{ score: number; flags: RiskFlag[] } | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  const handleAnalyze = () => {
    if (!input.trim()) return;
    setAnalyzing(true);
    setTimeout(() => {
      setResult(analyzeMessage(input));
      setAnalyzing(false);
    }, 800);
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-1">
          <Shield size={22} className="text-indigo-400" />
          <h1 className="text-2xl font-bold text-white">NEXA Sentinel</h1>
        </div>
        <p className="text-sm text-slate-400">Paste suspicious messages to analyze for scam patterns</p>
      </div>

      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 space-y-4">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste a suspicious WhatsApp message, SMS, or email here..."
          rows={5}
          className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 outline-none focus:border-indigo-500/50 transition-colors resize-none"
        />
        <div className="flex gap-3">
          <button
            onClick={handleAnalyze}
            disabled={!input.trim() || analyzing}
            className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 disabled:opacity-40 disabled:cursor-not-allowed text-white font-medium text-sm transition-all"
          >
            {analyzing ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Search size={16} />
                Analyze Message
              </>
            )}
          </button>
          {result && (
            <button onClick={() => { setResult(null); setInput(""); }} className="px-4 py-3 rounded-xl border border-white/10 text-slate-400 text-sm hover:bg-white/5 transition-colors">
              Clear
            </button>
          )}
        </div>
      </div>

      {result && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 flex flex-col items-center gap-4">
            <RiskGauge score={result.score} />
            {result.flags.length === 0 && (
              <div className="flex items-center gap-2 text-emerald-400">
                <CheckCircle size={16} />
                <span className="text-sm font-medium">No suspicious patterns detected</span>
              </div>
            )}
          </div>
          {result.flags.length > 0 && (
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
              <h3 className="text-sm font-semibold text-slate-200 mb-3">Why is this suspicious?</h3>
              <FlagAccordion flags={result.flags} />
            </div>
          )}
        </motion.div>
      )}

      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
        <div className="flex items-center gap-2 mb-3">
          <Lock size={14} className="text-indigo-400" />
          <h3 className="text-sm font-semibold text-slate-200">Payment Guard</h3>
        </div>
        <p className="text-xs text-slate-500 leading-relaxed">
          Transfers over Rs. 10,000 or to new recipients will automatically trigger a Sentinel security intercept, displaying the recipient&apos;s risk score before you confirm.
        </p>
      </div>
    </div>
  );
}
