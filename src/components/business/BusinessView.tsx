"use client";

import { useState } from "react";
import { Briefcase, TrendingUp, Users, Package, Leaf, Sun, Zap, DollarSign, ArrowRight, Calculator, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

const BIZ_METRICS = [
  { label: "Monthly Revenue", value: "Rs. 3,20,000", icon: TrendingUp, color: "text-emerald-400", bg: "bg-emerald-500/10" },
  { label: "Operational Costs", value: "Rs. 1,85,000", icon: DollarSign, color: "text-rose-400", bg: "bg-rose-500/10" },
  { label: "Net Profit", value: "Rs. 1,35,000", icon: TrendingUp, color: "text-indigo-400", bg: "bg-indigo-500/10" },
  { label: "Inventory Value", value: "Rs. 4,50,000", icon: Package, color: "text-cyan-400", bg: "bg-cyan-500/10" },
];

const CUSTOMERS = [
  { name: "Kathmandu Traders", revenue: 85000, pct: 27 },
  { name: "Pokhara Supplies", revenue: 62000, pct: 19 },
  { name: "Lalitpur Electronics", revenue: 48000, pct: 15 },
  { name: "Chitwan Enterprises", revenue: 35000, pct: 11 },
  { name: "Others", revenue: 90000, pct: 28 },
];

const GREEN_OPTIONS = [
  { id: "solar", name: "Solar Panel Installation", cost: 450000, savingsPerMonth: 18000, paybackMonths: 25, resilienceLift: 12, icon: Sun },
  { id: "led", name: "LED Lighting Retrofit", cost: 85000, savingsPerMonth: 6500, paybackMonths: 13, resilienceLift: 4, icon: Zap },
];

const FINANCING = [
  { name: "GreenBiz Micro Loan", rate: "8.5%", amount: "Up to Rs. 5,00,000", term: "12-36 months", badge: "Eco Rate" },
  { name: "NEXA Business Credit", rate: "11.2%", amount: "Up to Rs. 10,00,000", term: "6-24 months", badge: "Quick Approve" },
  { name: "Solar Finance Plus", rate: "6.9%", amount: "Up to Rs. 8,00,000", term: "24-60 months", badge: "Green subsidized" },
];

function GreenSimulator() {
  const [selected, setSelected] = useState("solar");
  const opt = GREEN_OPTIONS.find((o) => o.id === selected)!;
  return (
    <div className="rounded-2xl border border-emerald-500/10 bg-emerald-500/[0.02] p-5 space-y-4">
      <div className="flex items-center gap-2">
        <Leaf size={14} className="text-emerald-400" />
        <h3 className="text-sm font-semibold text-slate-200">Green Finance Simulator</h3>
      </div>
      <div className="flex gap-2">
        {GREEN_OPTIONS.map((o) => {
          const Icon = o.icon;
          return (
            <button key={o.id} onClick={() => setSelected(o.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-all ${selected === o.id ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "text-slate-400 border border-white/[0.06] hover:bg-white/[0.03]"}`}>
              <Icon size={14} />{o.name}
            </button>
          );
        })}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-xl bg-white/[0.03] p-3">
          <p className="text-[10px] text-slate-500 uppercase">Installation Cost</p>
          <p className="text-sm font-mono font-bold text-white">Rs. {opt.cost.toLocaleString()}</p>
        </div>
        <div className="rounded-xl bg-white/[0.03] p-3">
          <p className="text-[10px] text-slate-500 uppercase">Monthly Savings</p>
          <p className="text-sm font-mono font-bold text-emerald-400">Rs. {opt.savingsPerMonth.toLocaleString()}</p>
        </div>
        <div className="rounded-xl bg-white/[0.03] p-3">
          <p className="text-[10px] text-slate-500 uppercase">Payback Period</p>
          <p className="text-sm font-mono font-bold text-amber-400">{opt.paybackMonths} months</p>
        </div>
        <div className="rounded-xl bg-white/[0.03] p-3">
          <p className="text-[10px] text-slate-500 uppercase">Resilience Lift</p>
          <p className="text-sm font-mono font-bold text-cyan-400">+{opt.resilienceLift} pts</p>
        </div>
      </div>
    </div>
  );
}

export function BusinessView() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-1">
          <Briefcase size={22} className="text-indigo-400" />
          <h1 className="text-2xl font-bold text-white">NEXA Business OS</h1>
        </div>
        <p className="text-sm text-slate-400">Business metrics, risk analysis, and green finance options</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {BIZ_METRICS.map((m, i) => {
          const Icon = m.icon;
          return (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[10px] text-slate-500 uppercase tracking-wider">{m.label}</p>
                <div className={`w-8 h-8 rounded-lg ${m.bg} flex items-center justify-center`}>
                  <Icon size={14} className={m.color} />
                </div>
              </div>
              <p className="text-lg font-bold font-mono text-white">{m.value}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
          <div className="flex items-center gap-2 mb-4">
            <Users size={14} className="text-indigo-400" />
            <h3 className="text-sm font-semibold text-slate-200">BizXRay — Customer Concentration</h3>
          </div>
          <div className="space-y-3">
            {CUSTOMERS.map((c, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-slate-300">{c.name}</span>
                  <span className="text-xs font-mono text-slate-400">{c.pct}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${c.pct}%` }}
                    transition={{ duration: 0.8, delay: i * 0.1 }}
                    className={`h-full rounded-full ${c.pct > 25 ? "bg-amber-500" : "bg-indigo-500"}`} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 rounded-xl bg-amber-500/5 border border-amber-500/10">
            <p className="text-[11px] text-amber-400 flex items-center gap-1.5">
              <AlertTriangle size={12} /> Top customer represents 27% of revenue — consider diversifying
            </p>
          </div>
        </div>

        <GreenSimulator />
      </div>

      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
        <div className="flex items-center gap-2 mb-4">
          <Calculator size={14} className="text-cyan-400" />
          <h3 className="text-sm font-semibold text-slate-200">Financing Marketplace</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {FINANCING.map((f, i) => (
            <div key={i} className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 hover:border-indigo-500/20 transition-all">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-semibold text-slate-200">{f.name}</h4>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 font-medium">{f.badge}</span>
              </div>
              <p className="text-2xl font-bold font-mono text-indigo-400 mb-2">{f.rate}</p>
              <p className="text-xs text-slate-400 mb-1">{f.amount}</p>
              <p className="text-[11px] text-slate-500">{f.term}</p>
              <button className="mt-3 w-full py-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-slate-300 transition-colors flex items-center justify-center gap-1.5">
                Apply <ArrowRight size={12} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
