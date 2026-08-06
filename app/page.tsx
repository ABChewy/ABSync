"use client";

import { Header } from "@/components/layout/Header";
import { BottomNav } from "@/components/layout/BottomNav";
import { PremiumDashboard } from "@/components/dashboard/premium/PremiumDashboard";

import { useDashboard } from "@/hooks/useDashboard";

export default function Home() {
  const {
    connected,
    loading,
    leagues,
  } = useDashboard();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="mx-auto max-w-lg px-5 pb-[calc(var(--nav-height)+2rem)] pt-[calc(var(--header-height)+1.75rem)]">

        {!connected && (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            Connect your Sleeper account in Settings to begin.
          </div>
        )}

        {connected && loading && (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            Loading dashboard...
          </div>
        )}

        {connected && !loading && (
          <PremiumDashboard
            leagues={leagues}
          />
        )}

      </main>

      <BottomNav active="home" />
    </div>
  );
}