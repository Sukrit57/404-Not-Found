"use client";

import { useState, useMemo } from "react";
import { Target, AlertTriangle, ArrowRight, Clock, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine, CartesianGrid } from "recharts";

interface Simulation {
  purchaseCost: number;
  expenseIncrease: number;
  monthlySavings: number;
}

function useSimulation(s: Simulation) {
  return useMemo(() => {
    const baseBalance = 48520;
    const baseIncome = 80000;
    const baseExpense = 55000;
    const newExpense = baseExpense + s.expenseIncrease;
    const netMonthly = baseIncome - newExpense + s.monthlySavings;
    const afterPurchase = baseBalance - s.purchaseCost;
    const emergencyDays = Math.max(0, Math.floor(afterPurchase / (newExpense / 30)));
    const projected3m = afterPurchase + netMonthly * 3;
    const projected6m = afterPurchase + netMonthly * 6;
    const projected12m = afterPurchase + netMonthly * 12;
    const newResilience = Math.max(0, Math.min(100, Math.round(78 - (s.purchaseCost / 1000) + (s.monthlySavings / 500) - (s.expenseIncrease / 300))));
    const laptopGoalDelay = s.purchaseCost > 30000 ? Math.ceil(s.purchaseCost / Math.max(netMonthly, 1) * 30) : 0;
    return { afterPurchase, emergencyDays, netMonthly, projected3m, projected6m, projected12m, newResilience, laptopGoalDelay };
  }, [s]);
}

function useChartData(s: Simulation) {
  return useMemo(() => {
    const baseBalance = 48520;
    const baseIncome = 80000;
    const baseExpense = 55000;
    const newExpense = baseExpense + s.expenseIncrease;
    const netMonthly = baseIncome - newExpense + s.monthlySavings;
    const afterPurchase = baseBalance - s.purchaseCost;
    const data = [];
    for (let m = 0; m <= 12; m++) {
      data.push({
        month: `M${m}`,
        withSimulation: Math.round(afterPurchase + netMonthly * m),
        baseline: Math.round(baseBalance + (baseIncome - baseExpense) * m),
      });
    }
    return data;
  }, [s]);
}

export function TwinView() {
  const [sim, setSim] = useState<Simulation>({ purchaseCost: 35000, expenseIncrease: 0, monthlySavings: 0 });
  const r = useSimulation(sim);
  const chartData = useChartData(sim);

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-1">
          <Target size={22} className="text-cyan-400" />
          <h1 className="text-2xl font-bold text-white">Financial Digital Twin</h1>
        </div>
        <p className="text-sm text-slate-400">Simulate decisions and see cascading impact on your finances</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 space-y-5">
          <h3 className="text-sm font-semibold text-slate-200">What-If Simulator</h3>
          <div>
            <div className="flex justify-between text-xs mb-2">
              <span className="text-slate-400">Purchase Cost</span>
              <span className="text-white font-mono">Rs. {sim.purchaseCost.toLocaleString()}</span>
            </div>
            <input type="range" min={0} max={150000} step={1000} value={sim.purchaseCost}
              onChange={(e) => setSim({ ...sim, purchaseCost: Number(e.target.value) })}
              className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer accent-indigo-500" />
          </div>
          <div>
            <div className="flex justify-between text-xs mb-2">
              <span className="text-slate-400">Monthly Expense Increase</span>
              <span className="text-white font-mono">Rs. {sim.expenseIncrease.toLocaleString()}</span>
            </div>
            <input type="range" min={0} max={20000} step={500} value={sim.expenseIncrease}
              onChange={(e) => setSim({ ...sim, expenseIncrease: Number(e.target.value) })}
              className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer accent-amber-500" />
          </div>
          <div>
            <div className="flex justify-between text-xs mb-2">
              <span className="text-slate-400">Monthly Savings Added</span>
              <span className="text-white font-mono">Rs. {sim.monthlySavings.toLocaleString()}</span>
            </div>
            <input type="range" min={0} max={30000} step={500} value={sim.monthlySavings}
              onChange={(e) => setSim({ ...sim, monthlySavings: Number(e.target.value) })}
              className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer accent-emerald-500" />
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
              <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">After Purchase</p>
              <p className={`text-xl font-bold font-mono ${r.afterPurchase >= 0 ? "text-white" : "text-rose-400"}`}>Rs. {r.afterPurchase.toLocaleString()}</p>
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
              <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Emergency Buffer</p>
              <p className="text-xl font-bold font-mono text-white">{r.emergencyDays} <span className="text-xs text-slate-500">days</span></p>
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
              <div className="flex items-center gap-1 mb-1">
                <ShieldCheck size={12} className="text-cyan-400" />
                <p className="text-[10px] text-slate-500 uppercase tracking-wider">Resilience</p>
              </div>
              <p className={`text-xl font-bold font-mono ${r.newResilience >= 70 ? "text-emerald-400" : r.newResilience >= 40 ? "text-amber-400" : "text-rose-400"}`}>{r.newResilience}<span className="text-xs text-slate-500">/100</span></p>
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
              <div className="flex items-center gap-1 mb-1">
                <Clock size={12} className="text-amber-400" />
                <p className="text-[10px] text-slate-500 uppercase tracking-wider">Goal Delay</p>
              </div>
              <p className="text-xl font-bold font-mono text-white">{r.laptopGoalDelay > 0 ? `+${r.laptopGoalDelay}d` : "None"}</p>
            </div>
          </div>
        </div>
      </div>

      {sim.purchaseCost > 10000 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5">
          <h3 className="text-sm font-semibold text-amber-400 mb-3 flex items-center gap-2">
            <AlertTriangle size={14} /> Money Domino Chain Reaction
          </h3>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="px-3 py-1.5 rounded-lg bg-white/5 text-slate-300">Purchase Rs. {sim.purchaseCost.toLocaleString()}</span>
            <ArrowRight size={14} className="text-slate-600" />
            <span className="px-3 py-1.5 rounded-lg bg-rose-500/10 text-rose-400">Cash drops to Rs. {r.afterPurchase.toLocaleString()}</span>
            <ArrowRight size={14} className="text-slate-600" />
            <span className="px-3 py-1.5 rounded-lg bg-amber-500/10 text-amber-400">Resilience: 78 → {r.newResilience}</span>
            {r.laptopGoalDelay > 0 && (
              <>
                <ArrowRight size={14} className="text-slate-600" />
                <span className="px-3 py-1.5 rounded-lg bg-indigo-500/10 text-indigo-400">Laptop goal delayed +{r.laptopGoalDelay} days</span>
              </>
            )}
          </div>
        </motion.div>
      )}

      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
        <h3 className="text-sm font-semibold text-slate-200 mb-4">12-Month Projection</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v/1000).toFixed(0)}k`} />
              <Tooltip contentStyle={{ backgroundColor: "rgba(15,23,42,0.9)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, fontSize: 12 }} />
              <ReferenceLine y={0} stroke="rgba(239,68,68,0.3)" strokeDasharray="3 3" />
              <Line type="monotone" dataKey="baseline" stroke="#64748B" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Baseline" />
              <Line type="monotone" dataKey="withSimulation" stroke="#6366F1" strokeWidth={2} dot={false} name="With Simulation" />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center gap-6 mt-3 justify-center">
          <div className="flex items-center gap-2"><div className="w-4 h-0.5 bg-slate-500 rounded" /><span className="text-[11px] text-slate-500">Baseline</span></div>
          <div className="flex items-center gap-2"><div className="w-4 h-0.5 bg-indigo-500 rounded" /><span className="text-[11px] text-slate-400">Simulation</span></div>
        </div>
      </div>
    </div>
  );
}
