"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export interface Transaction {
  id: string;
  label: string;
  category: string;
  amount: number;
  type: "income" | "expense";
  date: string;
  icon: string;
  flagged?: boolean;
}

export interface Goal {
  id: string;
  name: string;
  target: number;
  current: number;
  deadline: string;
  icon: string;
  color: string;
}

interface AppState {
  balance: number;
  monthlyIncome: number;
  monthlyExpense: number;
  resilienceScore: number;
  transactions: Transaction[];
  goals: Goal[];
  mode: "personal" | "business";
}

const defaultTransactions: Transaction[] = [
  { id: "1", label: "Salary Credit", category: "Income", amount: 80000, type: "income", date: "2026-08-01", icon: "💰" },
  { id: "2", label: "Rent Payment", category: "Housing", amount: 15000, type: "expense", date: "2026-08-02", icon: "🏠" },
  { id: "3", label: "Grocery Store", category: "Food", amount: 4200, type: "expense", date: "2026-08-03", icon: "🛒" },
  { id: "4", label: "Electricity Bill", category: "Utilities", amount: 2300, type: "expense", date: "2026-08-04", icon: "⚡" },
  { id: "5", label: "Freelance Payment", category: "Income", amount: 12000, type: "income", date: "2026-08-05", icon: "💻" },
  { id: "6", label: "Coffee Shop", category: "Food", amount: 450, type: "expense", date: "2026-08-06", icon: "☕" },
  { id: "7", label: "Netflix Subscription", category: "Entertainment", amount: 800, type: "expense", date: "2026-08-07", icon: "🎬" },
  { id: "8", label: "Petty Cash", category: "Miscellaneous", amount: 1500, type: "expense", date: "2026-08-08", icon: "💵" },
  { id: "9", label: "Transfer from Mom", category: "Income", amount: 5000, type: "income", date: "2026-08-09", icon: "🎁" },
  { id: "10", label: "Uber Ride", category: "Transport", amount: 680, type: "expense", date: "2026-08-10", icon: "🚗" },
  { id: "11", label: "Amazon Order", category: "Shopping", amount: 3500, type: "expense", date: "2026-08-11", icon: "📦" },
  { id: "12", label: "Internet Bill", category: "Utilities", amount: 1200, type: "expense", date: "2026-08-12", icon: "🌐" },
  { id: "13", label: "Suspicious Link", category: "Security", amount: 0, type: "expense", date: "2026-08-13", icon: "⚠️", flagged: true },
];

const defaultGoals: Goal[] = [
  { id: "1", name: "Laptop Fund", target: 120000, current: 48520, deadline: "2026-12-31", icon: "💻", color: "#6366F1" },
  { id: "2", name: "Emergency Fund", target: 200000, current: 85000, deadline: "2027-06-30", icon: "🛡️", color: "#10B981" },
  { id: "3", name: "Travel Fund", target: 60000, current: 22000, deadline: "2027-03-15", icon: "✈️", color: "#06B6D4" },
  { id: "4", name: "Bike Purchase", target: 180000, current: 35000, deadline: "2027-09-01", icon: "🏍️", color: "#F59E0B" },
];

interface DataContextType {
  state: AppState;
  setMode: (mode: "personal" | "business") => void;
  addTransaction: (tx: Transaction) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [state] = useState<AppState>({
    balance: 48520,
    monthlyIncome: 80000,
    monthlyExpense: 55000,
    resilienceScore: 78,
    transactions: defaultTransactions,
    goals: defaultGoals,
    mode: "personal",
  });

  const [mode, setModeState] = useState<"personal" | "business">("personal");

  const setMode = (m: "personal" | "business") => setModeState(m);

  const addTransaction = () => {
    // placeholder
  };

  return (
    <DataContext.Provider value={{ state: { ...state, mode }, setMode, addTransaction }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within DataProvider");
  return ctx;
}
