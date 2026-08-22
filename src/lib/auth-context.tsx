"use client";

import { createContext, useContext, useState, useCallback, useRef, useEffect, ReactNode } from "react";

interface AuthState {
  isAuthenticated: boolean;
  user: {
    name: string;
    email: string;
    balance: number;
  } | null;
}

interface AuthContextType {
  auth: AuthState;
  login: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_USER = {
  name: "Sukrit Thapaliya",
  email: "sukrit@nexa.finops",
  balance: 48520,
};

function readStoredAuth(): AuthState {
  if (typeof window === "undefined") return { isAuthenticated: false, user: null };
  try {
    const stored = localStorage.getItem("nexa_auth");
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed.isAuthenticated && parsed.user) return parsed;
    }
  } catch { /* ignore */ }
  return { isAuthenticated: false, user: null };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<AuthState>({ isAuthenticated: false, user: null });
  const initRef = useRef(false);

  // Hydrate from localStorage once after mount (client-only)
  useEffect(() => {
    if (!initRef.current) {
      initRef.current = true;
      const stored = readStoredAuth();
      if (stored.isAuthenticated) {
        // Use flushSync-free async update via microtask
        Promise.resolve().then(() => setAuth(stored));
      }
    }
  }, []);

  const login = useCallback(() => {
    const state: AuthState = { isAuthenticated: true, user: DEMO_USER };
    setAuth(state);
    localStorage.setItem("nexa_auth", JSON.stringify(state));
  }, []);

  const logout = useCallback(() => {
    const state: AuthState = { isAuthenticated: false, user: null };
    setAuth(state);
    localStorage.removeItem("nexa_auth");
  }, []);

  return <AuthContext.Provider value={{ auth, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
