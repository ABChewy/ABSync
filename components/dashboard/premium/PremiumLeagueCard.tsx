import Image from "next/image";
import Link from "next/link";

import { AppCard } from "@/components/ui/AppCard";
import { StandingBadge } from "./StandingBadge";

type PremiumLeagueCardProps = {
  leagueId: string;
  leagueName: string;
  teamName: string;

  avatar?: string | null;

  wins: number;
  losses: number;
  ties: number;

  standing: number;
  totalTeams: number;

  pointsFor: number;
  pointsAgainst: number;
};

export function PremiumLeagueCard({
  leagueId,
  leagueName,
  teamName,
  avatar,
  wins,
  losses,
  ties,
  standing,
  totalTeams,
  pointsFor,
  pointsAgainst,
}: PremiumLeagueCardProps) {
  return (
    <Link href={`/league/${leagueId}`} className="block">
      <AppCard className="overflow-hidden p-6">

        <div className="flex items-start gap-4">

          <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl bg-[#4A9EFF]/15">

            {avatar ? (
              <Image
                src={`https://sleepercdn.com/avatars/${avatar}`}
                alt={leagueName}
                width={64}
                height={64}
              />
            ) : (
              <span className="text-3xl">🏈</span>
            )}

          </div>

          <div className="flex-1">

            <div className="flex items-start justify-between gap-4">

              <div>
                <h2 className="text-xl font-bold">
                  {leagueName}
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                  {teamName}
                </p>
              </div>

              <StandingBadge
                standing={standing}
                totalTeams={totalTeams}
              />

            </div>

          </div>

        </div>

        <div className="mt-8 flex items-end justify-between">

          <div>

            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
              Record
            </p>

            <div className="mt-2 text-5xl font-bold leading-none">
              {wins}-{losses}
              {ties > 0 ? `-${ties}` : ""}
            </div>

          </div>

          <div className="space-y-4 text-right">

            <div>
              <div className="text-xs uppercase tracking-widest text-slate-500">
                PF
              </div>

              <div className="mt-1 text-lg font-semibold">
                {pointsFor.toFixed(2)}
              </div>
            </div>

            <div>
              <div className="text-xs uppercase tracking-widest text-slate-500">
                PA
              </div>

              <div className="mt-1 text-lg font-semibold">
                {pointsAgainst.toFixed(2)}
              </div>
            </div>

          </div>

        </div>

        <div className="mt-8 rounded-2xl border border-dashed border-white/10 bg-black/15 p-4">

          <div className="flex items-center justify-between">

            <div>

              <div className="text-xs uppercase tracking-widest text-slate-500">
                This Week
              </div>

              <div className="mt-2 text-sm text-slate-400">
                Matchup information coming next
              </div>

            </div>

            <div className="text-2xl">
              🏈
            </div>

          </div>

        </div>

        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">

          <span className="text-sm text-slate-400">
            View League
          </span>

          <span className="text-lg text-[#4A9EFF]">
            →
          </span>

        </div>

      </AppCard>
    </Link>
  );
}