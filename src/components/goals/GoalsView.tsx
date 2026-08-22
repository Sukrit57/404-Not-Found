"use client";

import { Target, MapPin, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useData } from "@/lib/data-context";

const CATEGORIES = [
  { name: "Needs", pct: 50, color: "#6366F1", items: ["Rent", "Groceries", "Utilities", "Transport"] },
  { name: "Goals", pct: 30, color: "#10B981", items: ["Laptop Fund", "Emergency Fund", "Travel"] },
  { name: "Discretionary", pct: 20, color: "#F59E0B", items: ["Entertainment", "Shopping", "Dining"] },
];

function GoalCard({ goal, index }: { goal: { id: string; name: string; target: number; current: number; deadline: string; icon: string; color: string }; index: number }) {
  const pct = Math.round((goal.current / goal.target) * 100);
  const remaining = goal.target - goal.current;
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 hover:border-white/[0.1] transition-all"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg" style={{ backgroundColor: `${goal.color}20` }}>
            {goal.icon}
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-200">{goal.name}</h4>
            <p className="text-[11px] text-slate-500">Target: Rs. {goal.target.toLocaleString()}</p>
          </div>
        </div>
        <span className="text-lg font-bold font-mono" style={{ color: goal.color }}>{pct}%</span>
      </div>
      <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden mb-3">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, ease: "easeOut", delay: index * 0.1 }}
          className="h-full rounded-full"
          style={{ backgroundColor: goal.color }}
        />
      </div>
      <div className="flex items-center justify-between text-[11px]">
        <span className="text-slate-500">Rs. {goal.current.toLocaleString()} saved</span>
        <span className="text-slate-500">{remaining > 0 ? `Rs. ${remaining.toLocaleString()} left` : "Complete!"}</span>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-[10px] text-slate-600">Due: {goal.deadline}</span>
        <button className="text-[11px] text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors">
          Add funds <ChevronRight size={12} />
        </button>
      </div>
    </motion.div>
  );
}

function MoneyMap() {
  const total = 80000;
  return (
    <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
      <div className="flex items-center gap-2 mb-4">
        <MapPin size={14} className="text-cyan-400" />
        <h3 className="text-sm font-semibold text-slate-200">Money Map</h3>
      </div>
      <div className="flex h-4 rounded-full overflow-hidden mb-4">
        {CATEGORIES.map((cat, i) => (
          <motion.div
            key={cat.name}
            initial={{ width: 0 }}
            animate={{ width: `${cat.pct}%` }}
            transition={{ duration: 0.8, delay: i * 0.15 }}
            className="h-full"
            style={{ backgroundColor: cat.color }}
          />
        ))}
      </div>
      <div className="space-y-3">
        {CATEGORIES.map((cat) => (
          <div key={cat.name}>
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                <span className="text-xs text-slate-300 font-medium">{cat.name}</span>
                <span className="text-[10px] text-slate-500">{cat.pct}%</span>
              </div>
              <span className="text-xs font-mono text-slate-400">Rs. {Math.round(total * cat.pct / 100).toLocaleString()}</span>
            </div>
            <div className="flex flex-wrap gap-1.5 ml-5">
              {cat.items.map((item) => (
                <span key={item} className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-slate-500">{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function GoalsView() {
  const { state } = useData();
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-1">
          <Target size={22} className="text-emerald-400" />
          <h1 className="text-2xl font-bold text-white">Goal Wallets & Money Map</h1>
        </div>
        <p className="text-sm text-slate-400">Track financial goals and visualize money distribution</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {state.goals.map((goal, i) => <GoalCard key={goal.id} goal={goal} index={i} />)}
      </div>
      <MoneyMap />
    </div>
  );
}
