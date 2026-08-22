"use client";

import { useState } from "react";
import { Bell, Search, Menu, X } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { Badge } from "@/components/ui/Badge";

interface TopBarProps {
  onMenuToggle?: () => void;
  mobileMenuOpen?: boolean;
}

export function TopBar({ onMenuToggle, mobileMenuOpen }: TopBarProps) {
  const { auth } = useAuth();
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <header className="sticky top-0 z-30 glass-panel-static border-b border-white/5 px-4 md:px-6 py-3">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={onMenuToggle}
            className="p-2 rounded-lg hover:bg-white/5 transition-colors text-nexa-text-muted"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="w-8 h-8 rounded-lg bg-nexa-indigo flex items-center justify-center">
            <span className="text-white font-bold text-xs">N</span>
          </div>
        </div>

        <div className="flex-1 max-w-md hidden sm:block">
          <div
            className={`
              relative flex items-center rounded-xl transition-all duration-200
              ${searchFocused ? "bg-white/8 ring-1 ring-nexa-indigo/30" : "bg-white/5"}
            `}
          >
            <Search size={16} className="ml-3 text-nexa-text-muted" />
            <input
              type="text"
              placeholder="Search transactions, goals..."
              className="w-full bg-transparent px-3 py-2 text-sm text-nexa-text-primary placeholder-nexa-text-muted outline-none"
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 mr-2">
            <div className="w-2 h-2 rounded-full bg-nexa-emerald animate-pulse" />
            <span className="text-xs text-nexa-text-muted font-mono">System Nominal</span>
          </div>

          <button className="relative p-2 rounded-lg hover:bg-white/5 transition-colors text-nexa-text-muted">
            <Bell size={18} />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-nexa-crimson" />
          </button>

          <div className="flex items-center gap-2 pl-3 border-l border-white/10">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-nexa-indigo to-nexa-cyan flex items-center justify-center">
              <span className="text-white font-semibold text-xs">ST</span>
            </div>
            <div className="hidden lg:block">
              <p className="text-sm font-medium text-nexa-text-primary leading-tight">
                {auth.user?.name || "User"}
              </p>
              <p className="text-[10px] text-nexa-text-muted">Personal Account</p>
            </div>
            <Badge label="PRO" variant="info" size="sm" />
          </div>
        </div>
      </div>
    </header>
  );
}
