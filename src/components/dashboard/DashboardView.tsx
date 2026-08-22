"use client";

import { Wallet, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownLeft, Clock } from "lucide-react";
import { useData } from "@/lib/data-context";
import { ResilienceGauge } from "@/components/ui/ResilienceGauge";
import { QuickActions } from "./QuickActions";
import { TransactionFeed } from "./TransactionFeed";

export function DashboardView() {
  const { state } = useData();
  const net = state.monthlyIncome - state.monthlyExpense;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Good evening, Sukrit</h1>
        <p className="text-sm text-slate-500 mt-1">Here&apos;s your financial overview for August 2026</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">Total Balance</p>
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                  <Wallet size={14} className="text-indigo-400" />
                </div>
              </div>
              <p className="text-2xl font-bold font-mono text-white">Rs. {state.balance.toLocaleString()}</p>
              <div className="flex items-center gap-1.5 mt-2">
                <ArrowUpRight size={12} className="text-emerald-400" />
                <span className="text-[11px] text-emerald-400 font-medium">+12.4%</span>
                <span className="text-[11px] text-slate-600">vs last month</span>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">Monthly Income</p>
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                  <TrendingUp size={14} className="text-emerald-400" />
                </div>
              </div>
              <p className="text-2xl font-bold font-mono text-white">Rs. {state.monthlyIncome.toLocaleString()}</p>
              <div className="flex items-center gap-1.5 mt-2">
                <ArrowUpRight size={12} className="text-emerald-400" />
                <span className="text-[11px] text-emerald-400 font-medium">+5.2%</span>
                <span className="text-[11px] text-slate-600">vs last month</span>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">Monthly Expense</p>
                <div className="w-8 h-8 rounded-lg bg-rose-500/10 flex items-center justify-center">
                  <TrendingDown size={14} className="text-rose-400" />
                </div>
              </div>
              <p className="text-2xl font-bold font-mono text-white">Rs. {state.monthlyExpense.toLocaleString()}</p>
              <div className="flex items-center gap-1.5 mt-2">
                <ArrowDownLeft size={12} className="text-rose-400" />
                <span className="text-[11px] text-rose-400 font-medium">+8.1%</span>
                <span className="text-[11px] text-slate-600">vs last month</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
            <div className="flex items-center gap-2 mb-3">
              <Clock size={14} className="text-cyan-400" />
              <h3 className="text-sm font-semibold text-slate-200">Monthly Summary</h3>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-slate-400">Income</span>
                  <span className="font-mono text-emerald-400">Rs. {state.monthlyIncome.toLocaleString()}</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: "100%" }} />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-slate-400">Expenses</span>
                  <span className="font-mono text-rose-400">Rs. {state.monthlyExpense.toLocaleString()}</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full rounded-full bg-rose-500" style={{ width: `${(state.monthlyExpense / state.monthlyIncome * 100)}%` }} />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-slate-400">Net Savings</span>
                  <span className="font-mono text-indigo-400">Rs. {net.toLocaleString()}</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full rounded-full bg-indigo-500" style={{ width: `${(net / state.monthlyIncome * 100)}%` }} />
                </div>
              </div>
            </div>
          </div>

          <QuickActions />
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 flex flex-col items-center">
            <h3 className="text-sm font-semibold text-slate-200 mb-4">Financial Resilience</h3>
            <ResilienceGauge score={state.resilienceScore} size={170} />
            <div className="grid grid-cols-2 gap-4 mt-4 w-full">
              <div className="text-center p-3 rounded-xl bg-white/[0.02]">
                <p className="text-[10px] text-slate-500 uppercase">Emergency Days</p>
                <p className="text-lg font-bold font-mono text-white">26</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-white/[0.02]">
                <p className="text-[10px] text-slate-500 uppercase">Debt Ratio</p>
                <p className="text-lg font-bold font-mono text-emerald-400">0%</p>
              </div>
            </div>
          </div>

          <TransactionFeed />
        </div>
      </div>
    </div>
  );
}
