import { InjuryNewsCard } from "@/components/dashboard/InjuryNewsCard";
import { MyLeaguesCard } from "@/components/dashboard/MyLeaguesCard";
import { TodaysTasksCard } from "@/components/dashboard/TodaysTasksCard";
import { WeeklyMatchupsCard } from "@/components/dashboard/WeeklyMatchupsCard";
import { BottomNav } from "@/components/layout/BottomNav";
import { Header } from "@/components/layout/Header";
import { getDashboardData } from "@/lib/data";

export default function Home() {
  const { leagues, teams, matchups, news } = getDashboardData();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="mx-auto max-w-lg space-y-4 px-4 pb-[calc(var(--nav-height)+env(safe-area-inset-bottom)+1rem)] pt-[calc(var(--header-height)+1.25rem)]">
        <div className="mb-2">
          <p className="text-xs font-medium uppercase tracking-widest text-accent">
            Dashboard
          </p>
          <p className="mt-1 text-sm text-muted">
            Your fantasy command center
          </p>
        </div>

        <TodaysTasksCard />
        <WeeklyMatchupsCard
          matchups={matchups}
          teams={teams}
          leagues={leagues}
        />
        <MyLeaguesCard leagues={leagues} />
        <InjuryNewsCard news={news} />
      </main>

      <BottomNav active="home" />
    </div>
  );
}
