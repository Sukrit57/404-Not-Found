"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Shield,
  Target,
  TrendingUp,
  Briefcase,
  Bot,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "sentinel", label: "Sentinel", icon: Shield },
  { id: "twin", label: "Digital Twin", icon: Target },
  { id: "goals", label: "Goals & Map", icon: TrendingUp },
  { id: "business", label: "Business", icon: Briefcase },
  { id: "copilot", label: "AI Copilot", icon: Bot },
];

export function Sidebar({ activeView, onViewChange }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const { logout } = useAuth();

  return (
    <aside
      className={`
        hidden md:flex flex-col h-screen sticky top-0
        glass-panel-static border-r border-white/5
        transition-all duration-300 ease-out z-20
        ${collapsed ? "w-[72px]" : "w-[240px]"}
      `}
    >
      <div className={`flex items-center gap-3 p-4 ${collapsed ? "justify-center" : ""}`}>
        <div className="w-9 h-9 rounded-xl bg-nexa-indigo flex items-center justify-center flex-shrink-0">
          <span className="text-white font-bold text-sm">N</span>
        </div>
        {!collapsed && (
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-nexa-text-primary font-bold text-lg tracking-tight"
          >
            NEXA
          </motion.span>
        )}
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`
                w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium
                transition-all duration-200 relative
                ${collapsed ? "justify-center" : ""}
                ${
                  isActive
                    ? "bg-nexa-indigo/15 text-nexa-indigo"
                    : "text-nexa-text-muted hover:text-nexa-text-primary hover:bg-white/5"
                }
              `}
            >
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-nexa-indigo shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
              )}
              <Icon size={18} />
              {!collapsed && <span>{item.label}</span>}
            </button>
          );
        })}
      </nav>

      <div className="px-3 pb-4 space-y-1">
        <button
          className={`
            w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm
            text-nexa-text-muted hover:text-nexa-text-primary hover:bg-white/5
            transition-all duration-200 ${collapsed ? "justify-center" : ""}
          `}
        >
          <Settings size={18} />
          {!collapsed && <span>Settings</span>}
        </button>
        <button
          onClick={logout}
          className={`
            w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm
            text-nexa-crimson/70 hover:text-nexa-crimson hover:bg-nexa-crimson/10
            transition-all duration-200 ${collapsed ? "justify-center" : ""}
          `}
        >
          <LogOut size={18} />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>

      <button
        onClick={() => setCollapsed(!collapsed)}
        className="mx-3 mb-4 p-2 rounded-lg hover:bg-white/5 transition-colors flex items-center justify-center text-nexa-text-muted"
      >
        {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>
    </aside>
  );
}
