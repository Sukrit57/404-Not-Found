"use client";

import { useAuth } from "@/lib/auth-context";
import { HumanVerificationPortal } from "@/components/auth/HumanVerificationPortal";
import { AppShell } from "@/components/layout/AppShell";
import { DashboardView } from "@/components/dashboard/DashboardView";
import { SentinelView } from "@/components/sentinel/SentinelView";
import { TwinView } from "@/components/twin/TwinView";
import { GoalsView } from "@/components/goals/GoalsView";
import { BusinessView } from "@/components/business/BusinessView";
import { CopilotView } from "@/components/copilot/CopilotView";

export default function HomePage() {
  const { auth } = useAuth();

  if (!auth.isAuthenticated) {
    return <HumanVerificationPortal />;
  }

  return (
    <AppShell>
      {(activeView) => {
        switch (activeView) {
          case "dashboard":
            return <DashboardView />;
          case "sentinel":
            return <SentinelView />;
          case "twin":
            return <TwinView />;
          case "goals":
            return <GoalsView />;
          case "business":
            return <BusinessView />;
          case "copilot":
            return <CopilotView />;
          default:
            return <DashboardView />;
        }
      }}
    </AppShell>
  );
}
