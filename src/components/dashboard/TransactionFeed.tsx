"use client";

import { useState } from "react";
import { useData } from "@/lib/data-context";
import { Badge } from "@/components/ui/Badge";

type Filter = "all" | "income" | "expense" | "flagged";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "income", label: "Income" },
  { id: "expense", label: "Expense" },
  { id: "flagged", label: "Flagged" },
];

export function TransactionFeed() {
  const { state } = useData();
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = state.transactions.filter((tx) => {
    if (filter === "income") return tx.type === "income";
    if (filter === "expense") return tx.type === "expense";
    if (filter === "flagged") return tx.flagged;
    return true;
  });

  const getCategoryColor = (cat: string) => {
    const map: Record<string, string> = {
      Income: "text-emerald-400 bg-emerald-500/10",
      Housing: "text-rose-400 bg-rose-500/10",
      Food: "text-orange-400 bg-orange-500/10",
      Utilities: "text-amber-400 bg-amber-500/10",
      Entertainment: "text-violet-400 bg-violet-500/10",
      Transport: "text-cyan-400 bg-cyan-500/10",
      Shopping: "text-pink-400 bg-pink-500/10",
      Miscellaneous: "text-slate-400 bg-slate-500/10",
      Security: "text-rose-400 bg-rose-500/10",
    };
    return map[cat] || "text-slate-400 bg-slate-500/10";
  };

  return (
    <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-slate-200">Transactions</h3>
        <div className="flex gap-1">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-3 py-1 rounded-lg text-[11px] font-medium transition-all ${
                filter === f.id
                  ? "bg-indigo-500/20 text-indigo-400"
                  : "text-slate-500 hover:text-slate-300 hover:bg-white/5"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-1">
        {filtered.map((tx) => (
          <div
            key={tx.id}
            className={`flex items-center justify-between py-3 px-3 rounded-xl hover:bg-white/[0.02] transition-colors ${
              tx.flagged ? "border border-rose-500/20" : ""
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-lg w-8 text-center">{tx.icon}</span>
              <div>
                <p className="text-sm text-slate-200">{tx.label}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${getCategoryColor(tx.category)}`}>
                    {tx.category}
                  </span>
                  <span className="text-[11px] text-slate-600">{tx.date}</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className={`text-sm font-mono font-medium ${tx.type === "income" ? "text-emerald-400" : "text-slate-300"}`}>
                {tx.type === "income" ? "+" : "-"}Rs. {tx.amount.toLocaleString()}
              </p>
              {tx.flagged && <Badge label="Suspicious" variant="danger" size="sm" />}
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="text-center text-slate-600 text-sm py-8">No transactions found</p>
        )}
      </div>
    </div>
  );
}
