import { notFound } from "next/navigation";

import { BottomNav } from "@/components/layout/BottomNav";
import { Header } from "@/components/layout/Header";
import { LineupSlot } from "@/components/ui/LineupSlot";
import { PlayerCard } from "@/components/ui/PlayerCard";

import { getLeague } from "@/lib/data";
import {
  getLeagueRoster,
  getPlayers,
} from "@/lib/sleeper";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

const STARTER_SLOTS = [
  "QB",
  "RB",
  "RB",
  "WR",
  "WR",
  "TE",
  "FLEX",
  "FLEX",
  "SUPER",
];

export default async function RosterPage({
  params,
}: Props) {
  const { id } = await params;

  const league = getLeague(id);

  if (!league) {
    notFound();
  }

  const rosters = await getLeagueRoster(id);

  const roster =
    rosters.find(
      (r: any) => r.owner_id === league.user_id
    ) ?? rosters[0];

  const starters = roster.starters.filter(
    (id: string | null) => id
  );

  const bench = roster.players.filter(
    (id: string) => !starters.includes(id)
  );

  const allPlayers = await getPlayers(roster.players);

  const playerMap = new Map(
    allPlayers.map((player) => [
      player.player_id,
      player,
    ])
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="mx-auto max-w-lg px-5 pb-[calc(var(--nav-height)+2rem)] pt-[calc(var(--header-height)+1.75rem)]">

        <section className="mb-8">
          <p className="text-sm text-muted">
            Roster
          </p>

          <h1 className="mt-1 text-3xl font-bold">
            {league.name}
          </h1>

          <p className="mt-2 text-sm text-muted">
            {roster.players.length} Players
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold">
            Starting Lineup
          </h2>

          <div className="space-y-3">
            {starters.map((playerId: string, index: number) => {
              const player = playerMap.get(playerId);

              if (!player) {
                return null;
              }

              return (
                <LineupSlot
                  key={playerId}
                  player={player}
                  slot={
                    STARTER_SLOTS[index] ?? "BN"
                  }
                />
              );
            })}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="mb-4 text-xl font-semibold">
            Bench
          </h2>

          <div className="space-y-3">
            {bench.map((playerId: string) => {
              const player = playerMap.get(playerId);

              if (!player) {
                return null;
              }

              return (
                <PlayerCard
                  key={playerId}
                  player={player}
                />
              );
            })}
          </div>
        </section>

      </main>

      <BottomNav active="leagues" />
    </div>
  );
}