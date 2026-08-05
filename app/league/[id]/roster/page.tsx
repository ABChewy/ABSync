import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { notFound } from "next/navigation";

import { Header } from "@/components/layout/Header";
import { BottomNav } from "@/components/layout/BottomNav";
import { SectionCard } from "@/components/ui/SectionCard";
import { PlayerCard } from "@/components/ui/PlayerCard";
import { getLeague, getRoster } from "@/lib/data";

type Props = {
  params: {
    id: string;
  };
};

const POSITION_ORDER = [
  "QB",
  "RB",
  "WR",
  "TE",
  "FLEX",
  "SUPER FLEX",
  "K",
  "DEF",
  "BENCH",
];

export default function RosterPage({ params }: Props) {
  const league = getLeague(params.id);

  if (!league) {
    notFound();
  }

  const roster = getRoster(league.id);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="mx-auto max-w-lg px-5 pb-[calc(var(--nav-height)+2rem)] pt-[calc(var(--header-height)+1.75rem)]">
        <Link
          href={`/league/${league.id}`}
          className="mb-6 inline-flex items-center gap-2 text-sm text-[#4A9EFF] hover:underline"
        >
          <ChevronLeft size={16} />
          {league.name}
        </Link>

        <section className="mb-8">
          <p className="text-sm text-muted">League</p>

          <h1 className="mt-1 text-3xl font-bold">
            Roster
          </h1>

          <p className="mt-2 text-sm text-muted">
            {league.name}
          </p>
        </section>

        <SectionCard title="Roster">
          {roster.length === 0 ? (
            <p className="text-muted">
              No roster data available.
            </p>
          ) : (
            <div className="space-y-6">
              {POSITION_ORDER.map((position) => {
                const players = roster.filter(
                  (player) => player.position === position
                );

                if (players.length === 0) return null;

                return (
                  <div key={position}>
                    <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#4A9EFF]">
                      {position}
                    </h3>

                    <div className="space-y-2">
                      {players.map((player) => (
                        <PlayerCard
                          key={`${position}-${player.name}`}
                          name={player.name}
                          position={player.position}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </SectionCard>
      </main>

      <BottomNav active="leagues" />
    </div>
  );
}