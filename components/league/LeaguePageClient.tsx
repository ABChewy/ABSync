"use client";

import Link from "next/link";

import { Header } from "@/components/layout/Header";
import { BottomNav } from "@/components/layout/BottomNav";
import { SectionCard } from "@/components/ui/SectionCard";
import { useSleeper } from "@/hooks/useSleeper";

type Props = {
  leagueId: string;
};

export function LeaguePageClient({ leagueId }: Props) {
  const { leagues, loading } = useSleeper();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading league...
      </div>
    );
  }

  const league = leagues.find(
    (l) => l.league_id === leagueId
  );

  if (!league) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        League not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="mx-auto max-w-lg px-5 pb-[calc(var(--nav-height)+2rem)] pt-[calc(var(--header-height)+1.75rem)]">
        <section className="mb-8">
          <p className="text-sm text-muted">
            League
          </p>

          <h1 className="mt-1 text-3xl font-bold">
            {league.name}
          </h1>

          <p className="mt-2 text-sm text-muted">
            {league.total_rosters} Teams • {league.season}
          </p>
        </section>

        <SectionCard title="League">
          <Link
            href={`/league/${league.league_id}/roster`}
            className="block rounded-xl border border-white/10 p-4 transition-colors hover:bg-white/5"
          >
            <h3 className="font-medium">
              Roster
            </h3>

            <p className="mt-1 text-sm text-muted">
              View your starting lineup and bench.
            </p>
          </Link>
        </SectionCard>
      </main>

      <BottomNav active="leagues" />
    </div>
  );
}