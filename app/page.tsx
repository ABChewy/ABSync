import { InjuryNewsCard } from "@/components/dashboard/InjuryNewsCard";
import { MyLeaguesCard } from "@/components/dashboard/MyLeaguesCard";
import { TodaysTasksCard } from "@/components/dashboard/TodaysTasksCard";
import { WeeklyMatchupsCard } from "@/components/dashboard/WeeklyMatchupsCard";
import { BottomNav } from "@/components/layout/BottomNav";
import { Header } from "@/components/layout/Header";
import { LeagueSelector } from "@/components/selectors/LeagueSelector";
import { getDashboardData } from "@/lib/data";

export default function Home() {
  const { leagues, teams, matchups, news } = getDashboardData();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="mx-auto max-w-lg px-5 pb-[calc(var(--nav-height)+env(safe-area-inset-bottom)+2rem)] pt-[calc(var(--header-height)+1.75rem)]">

        {/* Welcome */}
        <section className="mb-8">
          <p className="text-sm text-muted">
            Welcome back
          </p>

          <h1 className="mt-1 text-3xl font-bold tracking-tight">
            Season Dashboard
          </h1>

          <p className="mt-2 text-sm text-muted">
            {leagues.length} leagues • Everything you need in one place
          </p>
        </section>

        {/* League Selector */}
        <LeagueSelector />

        <div className="space-y-6">
          <TodaysTasksCard />

          <WeeklyMatchupsCard
            matchups={matchups}
            teams={teams}
            leagues={leagues}
          />

          <MyLeaguesCard leagues={leagues} />

          <InjuryNewsCard news={news} />
        </div>

      </main>

      <BottomNav active="home" />
    </div>
  );
}