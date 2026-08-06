"use client";

import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import { Header } from "@/components/layout/Header";
import { BottomNav } from "@/components/layout/BottomNav";
import { SectionCard } from "@/components/ui/SectionCard";
import { useSleeper } from "@/hooks/useSleeper";

type Props = {
  leagueId: string;
};

export function RosterPageClient({ leagueId }: Props) {
  const { leagues, loading } = useSleeper();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading roster...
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

        <Link
          href={`/league/${league.league_id}`}
          className="mb-6 inline-flex items-center gap-2 text-sm text-[#4A9EFF] hover:underline"
        >
          <ChevronLeft size={16} />
          {league.name}
        </Link>

        <section className="mb-8">
          <p className="text-sm text-muted">
            League
          </p>

          <h1 className="mt-1 text-3xl font-bold">
            Roster
          </h1>

          <p className="mt-2 text-sm text-muted">
            Live roster integration coming next.
          </p>
        </section>

        <SectionCard title="Roster">
          <p className="text-muted">
            This page is connected to the correct league.
            Live Sleeper roster data will be loaded next.
          </p>
        </SectionCard>

      </main>

      <BottomNav active="leagues" />
    </div>
  );
}