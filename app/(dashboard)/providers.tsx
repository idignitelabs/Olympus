"use client";

import { Suspense } from "react";
import { TeamMembersProvider } from "@/hooks/use-team-members";
import { BusinessProvider } from "@/contexts/business-context";

export function DashboardProviders({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={null}>
      <BusinessProvider>
        <TeamMembersProvider>{children}</TeamMembersProvider>
      </BusinessProvider>
    </Suspense>
  );
}
