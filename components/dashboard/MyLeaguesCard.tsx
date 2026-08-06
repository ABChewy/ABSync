"use client";

import Link from "next/link";

import type { SleeperLeague } from "@/types/sleeper";

type Props = {
  leagues: SleeperLeague[];
};

export function MyLeaguesCard({ leagues }: Props) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">
          My Leagues
        </h2>

        <span className="text-sm text-muted">
          {leagues.length}
        </span>
      </div>

      {leagues.length === 0 ? (
        <p className="text-sm text-muted">
          No leagues connected.
        </p>
      ) : (
        <div className="space-y-3">
          {leagues.map((league) => (
            <Link
              key={league.league_id}
              href={`/league/${league.league_id}`}
              className="block rounded-xl border border-white/10 p-4 transition-colors hover:bg-white/5"
            >
              <div className="font-medium">
                {league.name}
              </div>

              <div className="mt-1 text-sm text-muted">
                {league.total_rosters} Teams • {league.season}
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}